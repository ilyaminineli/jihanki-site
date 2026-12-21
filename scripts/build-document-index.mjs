#!/usr/bin/env node
/* Generate deterministic public search terms and date-indexed event pointers. */
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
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
    ...(document.searchAliases || []),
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

export function searchShardKey(id) {
  const first =
    [
      ...String(id || "")
        .normalize("NFC")
        .toLocaleLowerCase(),
    ][0] || "";
  return /^[a-z]$/u.test(first)
    ? first
    : /^[0-9]$/u.test(first)
      ? "0-9"
      : "other";
}

export function termShardKey(gram) {
  const first =
    [
      ...String(gram || "")
        .normalize("NFC")
        .toLocaleLowerCase(),
    ][0] || "";
  return /^[a-z]$/u.test(first)
    ? first
    : /^[0-9]$/u.test(first)
      ? "0-9"
      : "other";
}

export function createNgrams(value) {
  const chars = [...String(value || "")];
  const grams = new Set();
  for (const size of [2, 3]) {
    for (let i = 0; i <= chars.length - size; i += 1)
      grams.add(chars.slice(i, i + size).join(""));
  }
  return [...grams];
}

export function buildSearchShards(searchDocuments) {
  const documentGroups = new Map();
  const gramGroups = new Map();
  for (const entry of searchDocuments) {
    const key = searchShardKey(entry.id);
    if (!documentGroups.has(key)) documentGroups.set(key, []);
    documentGroups.get(key).push(entry);
    for (const term of entry.terms) {
      for (const gram of createNgrams(term)) {
        if (!gramGroups.has(gram)) gramGroups.set(gram, new Set());
        gramGroups.get(gram).add(key);
      }
    }
  }

  const documentShards = [...documentGroups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, documents]) => ({
      key,
      path: "documents/search-index/documents/" + key + ".json",
      documents: documents.sort((a, b) => a.id.localeCompare(b.id)),
    }));
  const documentShardBits = new Map(
    documentShards.map(({ key }, index) => [key, 2 ** index]),
  );
  const termBuckets = new Map();
  for (const [gram, documentKeys] of gramGroups) {
    const key = termShardKey(gram);
    if (!termBuckets.has(key)) termBuckets.set(key, []);
    const mask = [...documentKeys].reduce(
      (value, documentKey) => value + (documentShardBits.get(documentKey) || 0),
      0,
    );
    termBuckets.get(key).push({ gram, mask });
  }
  const termShards = [...termBuckets.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, grams]) => ({
      key,
      path: "documents/search-index/terms/" + key + ".json",
      grams: grams.sort((a, b) => a.gram.localeCompare(b.gram)),
    }));

  return {
    manifest: {
      schemaVersion: 1,
      strategy: "alphabetical-document-shards-with-ngram-shard-bitmasks",
      documentCount: searchDocuments.length,
      documentShards: documentShards.map(({ key, path, documents }) => ({
        key,
        path,
        count: documents.length,
      })),
      termShardCount: termShards.length,
      termShards: termShards.map(({ key, path, grams }) => ({
        key,
        path,
        count: grams.length,
      })),
    },
    documentShards: Object.fromEntries(
      documentShards.map(({ key, documents }) => [
        key,
        { schemaVersion: 1, prefix: key, documents },
      ]),
    ),
    termShards: Object.fromEntries(
      termShards.map(({ key, grams }) => [
        key,
        { schemaVersion: 1, prefix: key, grams },
      ]),
    ),
  };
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
  const searchIndex = { schemaVersion: 1, documents: searchDocuments };
  return {
    searchIndex,
    searchShards: buildSearchShards(searchDocuments),
    eventIndex: { schemaVersion: 1, events },
  };
}

async function writeOrCheck(root, mode) {
  const dataRoot = path.resolve(root);
  const generated = await buildIndexes(dataRoot);
  const shardRoot = path.join(dataRoot, "documents/search-index");
  const expectedFiles = new Map();

  expectedFiles.set(
    "events/index.json",
    JSON.stringify(generated.eventIndex, null, 2) + "\n",
  );
  for (const [key, value] of Object.entries(
    generated.searchShards.documentShards,
  ))
    expectedFiles.set(
      "documents/search-index/documents/" + key + ".json",
      JSON.stringify(value, null, 2) + "\n",
    );
  for (const [key, value] of Object.entries(generated.searchShards.termShards))
    expectedFiles.set(
      "documents/search-index/terms/" + key + ".json",
      JSON.stringify(value) + "\n",
    );
  // Write the descriptor last: it is the commit point for the shard set.
  const manifestText =
    JSON.stringify(generated.searchShards.manifest, null, 2) + "\n";
  expectedFiles.set("documents/search-index/index.json", manifestText);

  const legacyPath = path.join(dataRoot, "documents/search-index.json");
  if (mode === "write") {
    // Before retiring the old projection, prove that it is exactly the flat
    // index rebuilt from canonical document bodies. This is the migration gate.
    let legacyText = null;
    try {
      legacyText = await readFile(legacyPath, "utf8");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    if (legacyText !== null) {
      let legacy;
      try {
        legacy = JSON.parse(legacyText);
      } catch {
        throw new Error("Legacy monolithic search index is not valid JSON.");
      }
      if (JSON.stringify(legacy) !== JSON.stringify(generated.searchIndex))
        throw new Error(
          "Legacy search-index parity failed; no files were changed. Rebuild/review the old index before migrating.",
        );
    }

    // Data files first, term postings next, and the manifest last.
    for (const [relative, expected] of expectedFiles) {
      if (relative === "documents/search-index/index.json") continue;
      const target = path.join(dataRoot, relative);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, expected);
    }
    const manifestTarget = path.join(
      dataRoot,
      "documents/search-index/index.json",
    );
    await mkdir(path.dirname(manifestTarget), { recursive: true });
    await writeFile(manifestTarget, manifestText);

    // Remove only the obsolete generated root-level alphabet shard and the
    // legacy aggregate after the replacement projection is complete.
    for (const key of "abcdefghijklmnopqrstuvwxyz") {
      await rm(path.join(shardRoot, key + ".json"), { force: true });
    }
    await rm(path.join(shardRoot, "0-9.json"), { force: true });
    await rm(path.join(shardRoot, "other.json"), { force: true });
    await rm(legacyPath, { force: true });
  } else {
    for (const [relative, expected] of expectedFiles) {
      const target = path.join(dataRoot, relative);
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
    try {
      await readFile(legacyPath, "utf8");
      throw new Error("Legacy monolithic search index still exists.");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    const { readdir } = await import("node:fs/promises");
    for (const name of await readdir(shardRoot)) {
      if (/^(?:[a-z]|0-9|other)\.json$/u.test(name))
        throw new Error("Obsolete root-level search shard remains: " + name);
    }
    for (const subdirectory of ["documents", "terms"]) {
      const directory = path.join(shardRoot, subdirectory);
      const expected = new Set(
        [...expectedFiles.keys()]
          .filter((relative) =>
            relative.startsWith("documents/search-index/" + subdirectory + "/"),
          )
          .map((relative) => path.basename(relative)),
      );
      for (const name of await readdir(directory)) {
        if (/^(?:[a-z]|0-9|other)\.json$/u.test(name) && !expected.has(name))
          throw new Error(
            "Stale search-index shard: " + subdirectory + "/" + name,
          );
      }
    }
  }
  return {
    documents: generated.searchIndex.documents.length,
    documentShards: generated.searchShards.manifest.documentShards.length,
    termShards: generated.searchShards.manifest.termShardCount,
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
          " public documents across " +
          result.documentShards +
          " document shards and " +
          result.termShards +
          " term shards, " +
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
