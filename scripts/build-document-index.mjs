#!/usr/bin/env node
/* Generate deterministic public search terms and date-indexed event pointers. */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

function parseArgs(argv) {
  const result = { root: null, mode: null };
  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i];
    if (key === "--root") result.root = argv[++i];
    else if (key === "--write") result.mode = "write";
    else if (key === "--check") result.mode = "check";
    else if (key === "--help") result.help = true;
    else throw new Error("Unknown argument: " + key);
  }
  return result;
}

async function readJson(file) {
  return JSON.parse(await readFile(file, "utf8"));
}

function safeRelative(relative) {
  return (
    typeof relative === "string" &&
    relative.length > 0 &&
    !path.isAbsolute(relative) &&
    !relative.split("/").includes("..")
  );
}

function blockText(blocks, document, seen = new Set()) {
  const sectionMap = new Map(
    (document.sections || []).map((section) => [section.id, section]),
  );
  return (blocks || [])
    .map((block) => {
      if (!block || typeof block !== "object") return "";
      if (block.type === "include-fragment") {
        const key = "fragment:" + block.fragmentId;
        if (seen.has(key)) return "";
        const next = new Set(seen);
        next.add(key);
        return blockText(
          document.sharedFragments?.[block.fragmentId] || [],
          document,
          next,
        );
      }
      if (block.type === "include-section") {
        const key = "section:" + block.sectionId;
        if (seen.has(key)) return "";
        const next = new Set(seen);
        next.add(key);
        return blockText(
          sectionMap.get(block.sectionId)?.blocks || [],
          document,
          next,
        );
      }
      const values = [block.text, block.label, block.alt, block.caption];
      if (Array.isArray(block.items)) {
        for (const item of block.items) {
          if (typeof item === "string") values.push(item);
          else if (item && typeof item === "object")
            values.push(item.label, item.value, item.alt, item.caption);
        }
      }
      return values
        .filter((value) => typeof value === "string" && value.trim())
        .join(" ");
    })
    .filter(Boolean)
    .join(" ");
}

function publicText(document) {
  const sections = (document.sections || []).map((section) =>
    [section.title, blockText(section.blocks, document)]
      .filter(Boolean)
      .join(" "),
  );
  const fragments = Object.values(document.sharedFragments || {}).map(
    (blocks) => blockText(blocks, document),
  );
  const credits = (document.credits || []).flatMap((item) => [
    item.role,
    item.name,
  ]);
  const testimony = (document.testimony || []).flatMap((item) => [
    item.speaker,
    item.text,
    item.context,
    item.handling,
  ]);
  const presentation = document.presentation || {};
  return [
    document.id,
    document.title,
    document.date,
    document.documentType,
    document.description,
    document.fictionNotice,
    ...(document.tags || []),
    ...(document.notes || []),
    presentation.style,
    presentation.eyebrow,
    presentation.subtitle,
    presentation.heroCaption,
    presentation.heroAlt,
    ...credits,
    ...testimony,
    ...sections,
    ...fragments,
  ]
    .filter((value) => typeof value === "string" && value.trim())
    .join(" ");
}

export function createTerms(value) {
  const text = String(value || "")
    .normalize("NFC")
    .toLocaleLowerCase();
  const terms = new Set();
  const words = text.match(/[\p{L}\p{N}]+(?:[’'._-][\p{L}\p{N}]+)*/gu) || [];
  for (const word of words) {
    terms.add(word);
    for (const part of word.split(/[’'._-]+/u))
      if (part.length > 1) terms.add(part);
  }
  const cjkRuns =
    text.match(/[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaffー]+/gu) || [];
  for (const run of cjkRuns) {
    terms.add(run);
    const chars = [...run];
    for (let i = 0; i < chars.length - 1; i += 1)
      terms.add(chars.slice(i, i + 2).join(""));
  }
  return [...terms]
    .filter((term) => term.length > 1)
    .sort((a, b) => a.localeCompare(b));
}

export async function buildIndexes(root) {
  const dataRoot = path.resolve(root);
  const manifest = await readJson(path.join(dataRoot, "documents/index.json"));
  if (manifest.schemaVersion !== 2 || !Array.isArray(manifest.documents))
    throw new Error("Unsupported document manifest.");
  const ids = new Set();
  const paths = new Set();
  const searchDocuments = [];
  const events = [];
  for (const entry of manifest.documents) {
    if (!entry || typeof entry.id !== "string" || ids.has(entry.id))
      throw new Error("Invalid or duplicate manifest ID: " + String(entry?.id));
    if (!safeRelative(entry.path))
      throw new Error("Unsafe document path for " + entry.id);
    if (paths.has(entry.path))
      throw new Error("Duplicate document body path: " + entry.path);
    ids.add(entry.id);
    paths.add(entry.path);
    const target = path.resolve(dataRoot, entry.path);
    if (!target.startsWith(dataRoot + path.sep))
      throw new Error("Document path escapes data root: " + entry.path);
    const document = await readJson(target);
    if (document.id !== entry.id || !Array.isArray(document.sections))
      throw new Error("Manifest/body mismatch: " + entry.id);
    const visibility = entry.visibility || "public";
    if (visibility !== "internal")
      searchDocuments.push({
        id: entry.id,
        terms: createTerms(publicText(document)),
      });
    if (entry.path.startsWith("events/") && visibility !== "internal")
      events.push({
        id: entry.id,
        title: entry.title,
        date: entry.date,
        documentType: entry.documentType,
        path: entry.path,
      });
  }
  events.sort(
    (a, b) =>
      String(a.date || "").localeCompare(String(b.date || "")) ||
      a.id.localeCompare(b.id),
  );
  searchDocuments.sort((a, b) => a.id.localeCompare(b.id));
  return {
    searchIndex: { schemaVersion: 1, documents: searchDocuments },
    eventIndex: { schemaVersion: 1, events },
  };
}

async function writeOrCheck(root, mode) {
  const generated = await buildIndexes(root);
  const files = [
    ["documents/search-index.json", generated.searchIndex],
    ["events/index.json", generated.eventIndex],
  ];
  for (const [relative, value] of files) {
    const target = path.join(path.resolve(root), relative);
    const expected =
      relative === "documents/search-index.json"
        ? JSON.stringify(value) + "\n"
        : JSON.stringify(value, null, 2) + "\n";
    if (mode === "write") {
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, expected);
    } else {
      let actual;
      try {
        actual = await readFile(target, "utf8");
      } catch (error) {
        if (error.code === "ENOENT")
          throw new Error("Missing generated index: " + relative);
        throw error;
      }
      if (actual !== expected)
        throw new Error(
          "Stale generated index: " + relative + " (run with --write)",
        );
    }
  }
  return {
    documents: generated.searchIndex.documents.length,
    events: generated.eventIndex.events.length,
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  try {
    const args = parseArgs(process.argv.slice(2));
    if (args.help)
      process.stdout.write(
        "Usage: node scripts/build-document-index.mjs --root <data-directory> --write|--check\n",
      );
    else {
      if (!args.root || !args.mode)
        throw new Error(
          "Provide --root and exactly one of --write or --check.",
        );
      const result = await writeOrCheck(args.root, args.mode);
      process.stdout.write(
        "Document indexes " +
          (args.mode === "write" ? "written" : "checked") +
          ": " +
          result.documents +
          " public documents, " +
          result.events +
          " dated events.\n",
      );
    }
  } catch (error) {
    process.stderr.write(
      "Document index build failed: " + error.message + "\n",
    );
    process.exitCode = 1;
  }
}
