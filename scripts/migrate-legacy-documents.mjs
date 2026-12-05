#!/usr/bin/env node
/* Lossless one-time extraction of schemaVersion 1 archive documents. */
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const EDITORIAL_FIELDS = [
  "sourceDocuments",
  "sourceProvenance",
  "companionAccountProvenance",
  "claims",
  "citations",
];

function parseArgs(argv) {
  const result = { source: null, outputRoot: null };
  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i];
    if (key === "--source") result.source = argv[++i];
    else if (key === "--output-root") result.outputRoot = argv[++i];
    else if (key === "--help") result.help = true;
    else throw new Error("Unknown argument: " + key);
  }
  return result;
}

function safeId(value) {
  return typeof value === "string" && /^[a-z0-9][a-z0-9-]*$/.test(value);
}

function parseDatePrecision(value) {
  if (typeof value !== "string") return null;
  const match = /^(\d{4})(?:-(\d{2})(?:-(\d{2})(?:T\d{2}:\d{2})?)?)?$/.exec(
    value,
  );
  if (!match) return null;
  const year = Number(match[1]);
  const month = match[2] ? Number(match[2]) : null;
  const day = match[3] ? Number(match[3]) : null;
  if (month !== null && (month < 1 || month > 12))
    throw new Error("Invalid month in date: " + value);
  if (day !== null) {
    const parsed = new Date(Date.UTC(year, month - 1, day));
    if (
      parsed.getUTCFullYear() !== year ||
      parsed.getUTCMonth() !== month - 1 ||
      parsed.getUTCDate() !== day
    )
      throw new Error("Invalid calendar date: " + value);
  }
  return { year, month, day };
}

function eventSlug(document) {
  const match = /^daily-(\d{4})-(\d{2})-(.+)$/.exec(document.id);
  if (match && document.date === match[1] + "-" + match[2]) return match[3];
  return document.id;
}

function bodyPath(document) {
  const isEvent = ["travel-diary", "event-memory"].includes(
    document.documentType,
  );
  if (isEvent) {
    const precision = parseDatePrecision(document.date);
    if (!precision) return "events/undated/" + document.id + "/document.json";
    const year = String(precision.year);
    if (precision.month === null)
      return "events/" + year + "/undated/" + document.id + "/document.json";
    const month = String(precision.month).padStart(2, "0");
    if (precision.day === null)
      return (
        "events/" +
        year +
        "/" +
        month +
        "/" +
        eventSlug(document) +
        "/document.json"
      );
    const dailyId = /^daily-(\d{4})-(\d{2})-(\d{2})$/.exec(document.id);
    if (
      dailyId &&
      (Number(dailyId[1]) !== precision.year ||
        Number(dailyId[2]) !== precision.month ||
        Number(dailyId[3]) !== precision.day)
    )
      throw new Error(
        "Daily document ID/date mismatch: " +
          document.id +
          " / " +
          document.date,
      );
    const day = String(precision.day).padStart(2, "0");
    return (
      "events/" +
      year +
      "/" +
      month +
      "/" +
      day +
      "-" +
      document.id +
      "/document.json"
    );
  }
  const directory =
    {
      "creative-work": "creative",
      "project-dossier": "projects",
      "person-place-memory": "people-places",
      "travel-journal": "journeys",
      "field-note": "field-notes",
      "companion-diary-summary": "people-places",
      "first-person-account": "accounts",
      "internal-research-note": "research/internal",
      "internal-editorial-brief": "editorial/internal",
    }[document.documentType] || "misc";
  return "documents/" + directory + "/" + document.id + "/document.json";
}

function sidecarPath(id) {
  return "editorial/documents/" + id + "/editorial.json";
}

function extractDocument(document) {
  const body = { ...document };
  const editorial = { documentId: document.id };
  let hasEditorial = false;
  for (const field of EDITORIAL_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      editorial[field] = body[field];
      delete body[field];
      hasEditorial = true;
    }
  }
  return { body, editorial: hasEditorial ? editorial : null };
}

export function planMigration(payload) {
  if (
    !payload ||
    payload.schemaVersion !== 1 ||
    !Array.isArray(payload.documents)
  )
    throw new Error("Expected schemaVersion 1 with a documents array.");
  const seenIds = new Set();
  const seenPaths = new Set();
  const plans = payload.documents.map((document) => {
    if (!document || !safeId(document.id))
      throw new Error("Invalid stable document ID: " + String(document?.id));
    if (seenIds.has(document.id))
      throw new Error("Duplicate document ID: " + document.id);
    seenIds.add(document.id);
    if (typeof document.title !== "string" || !document.title.trim())
      throw new Error("Missing document title: " + document.id);
    if (!Array.isArray(document.sections))
      throw new Error("Missing sections array: " + document.id);
    const relativePath = bodyPath(document);
    const extracted = extractDocument(document);
    const editorialRelativePath = extracted.editorial
      ? sidecarPath(document.id)
      : null;
    for (const relative of [
      relativePath,
      ...(editorialRelativePath ? [editorialRelativePath] : []),
    ]) {
      if (path.isAbsolute(relative) || relative.split("/").includes(".."))
        throw new Error("Unsafe generated path: " + relative);
      if (seenPaths.has(relative))
        throw new Error("Output path collision: " + relative);
      seenPaths.add(relative);
    }
    return {
      document,
      body: extracted.body,
      editorial: extracted.editorial,
      path: relativePath,
      editorialPath: editorialRelativePath,
    };
  });
  const manifest = {
    schemaVersion: 2,
    documents: plans.map(({ document, path: relativePath, editorialPath }) => ({
      id: document.id,
      title: document.title,
      date: document.date ?? null,
      documentType: document.documentType ?? "misc",
      status: document.status ?? "draft",
      visibility: document.visibility || "public",
      path: relativePath,
      ...(editorialPath ? { editorialPath } : {}),
    })),
  };
  const outputs = plans.flatMap((entry) => [
    { path: entry.path, content: JSON.stringify(entry.body, null, 2) + "\n" },
    ...(entry.editorial
      ? [
          {
            path: entry.editorialPath,
            content: JSON.stringify(entry.editorial, null, 2) + "\n",
          },
        ]
      : []),
  ]);
  outputs.push({
    path: "documents/index.json",
    content: JSON.stringify(manifest, null, 2) + "\n",
  });
  return { manifest, outputs };
}

async function ensureAbsent(outputRoot, relativePaths) {
  for (const relative of relativePaths) {
    try {
      await access(path.join(outputRoot, relative));
      throw new Error("Refusing to overwrite existing file: " + relative);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
}

export async function migrate({ source, outputRoot }) {
  if (!source || !outputRoot)
    throw new Error(
      "Usage: node scripts/migrate-legacy-documents.mjs --source <legacy.json> --output-root <data-directory>",
    );
  const payload = JSON.parse(await readFile(path.resolve(source), "utf8"));
  const plan = planMigration(payload);
  const root = path.resolve(outputRoot);
  await ensureAbsent(
    root,
    plan.outputs.map((item) => item.path),
  );
  for (const item of plan.outputs) {
    const target = path.join(root, item.path);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, item.content, { flag: "wx" });
  }
  return {
    documents: plan.manifest.documents.length,
    files: plan.outputs.length,
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  try {
    const args = parseArgs(process.argv.slice(2));
    if (args.help) {
      process.stdout.write(
        "Usage: node scripts/migrate-legacy-documents.mjs --source <legacy.json> --output-root <data-directory>\n",
      );
    } else {
      const result = await migrate(args);
      process.stdout.write(
        "Extracted " +
          result.documents +
          " documents into " +
          result.files +
          " files.\n",
      );
    }
  } catch (error) {
    process.stderr.write("Document migration failed: " + error.message + "\n");
    process.exitCode = 1;
  }
}
