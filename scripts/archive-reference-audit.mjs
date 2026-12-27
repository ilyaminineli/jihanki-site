#!/usr/bin/env node
/* Read-only record reference and runtime consumer audit for M13. */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ARCHIVE_GROUP_FILES, loadCanonicalArchiveGroups } from "./archive-catalogue-inventory.mjs";

const TOKENS = Object.freeze([
  ["JIHANKI_ARCHIVE_CATALOGUE", /\bJIHANKI_ARCHIVE_CATALOGUE\b/],
  ["JIHANKI_ARCHIVE", /\bJIHANKI_ARCHIVE\b/],
  ["window.ARCHIVE", /\bwindow\.ARCHIVE\b/],
  ["JIHANKI_RELATIONSHIP_DATA", /\bJIHANKI_RELATIONSHIP_DATA\b/],
  ["JIHANKI_EVENT_DATA", /\bJIHANKI_EVENT_DATA\b/],
  ["JIHANKI_TEMPORAL", /\bJIHANKI_TEMPORAL\b/],
  ["JIHANKI_GEOGRAPHY", /\bJIHANKI_GEOGRAPHY\b/],
  ["JIHANKI_EVENTS", /\bJIHANKI_EVENTS\b/],
]);

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

export function scanArchiveConsumers(sourceFiles = {}) {
  if (!isObject(sourceFiles)) throw new TypeError("sourceFiles must be a path-to-source object.");
  const tokenCounts = Object.fromEntries(TOKENS.map(([token]) => [token, 0]));
  const callSites = [];

  for (const sourcePath of Object.keys(sourceFiles).sort()) {
    const source = sourceFiles[sourcePath];
    if (typeof source !== "string") continue;
    source.split(/\r?\n/).forEach((line, index) => {
      const tokens = TOKENS.filter(([, pattern]) => pattern.test(line)).map(([token]) => token);
      if (!tokens.length) return;
      tokens.forEach((token) => { tokenCounts[token] += 1; });
      callSites.push({
        path: sourcePath,
        line: index + 1,
        tokens,
        excerpt: line.trim().slice(0, 220),
      });
    });
  }

  return {
    method: "static-literal-token-scan",
    limitation: "Heuristic source inventory, not an AST call graph; dynamic aliases and computed access may be missed.",
    sourceFileCount: Object.keys(sourceFiles).length,
    callSiteCount: callSites.length,
    tokenCounts,
    callSites,
  };
}

function resolveReference(targetId, archiveIds, documentIds) {
  const archiveCount = archiveIds.get(targetId) || 0;
  const inDocuments = documentIds.has(targetId);
  if (archiveCount > 1 || (archiveCount > 0 && inDocuments)) return "ambiguous";
  if (archiveCount === 1) return "archive-record";
  if (inDocuments) return "document";
  return "unresolved";
}

export function buildArchiveReferenceAudit({ groups, documents = [], consumerSources = {} } = {}) {
  if (!isObject(groups)) throw new TypeError("groups must be an object.");
  if (!Array.isArray(documents)) throw new TypeError("documents must be an array.");
  const archiveIds = new Map();
  const records = [];
  let missingIdCount = 0;

  for (const [group, items] of Object.entries(groups)) {
    if (!Array.isArray(items)) continue;
    for (const record of items) {
      if (!isObject(record)) { missingIdCount += 1; continue; }
      if (typeof record.id === "string" && record.id.trim()) {
        archiveIds.set(record.id, (archiveIds.get(record.id) || 0) + 1);
      } else {
        missingIdCount += 1;
      }
      records.push({ group, record });
    }
  }

  const documentIds = new Set(documents.map((item) => item?.id).filter((id) => typeof id === "string"));
  const recordRows = records.map(({ group, record }) => ({
    id: typeof record.id === "string" ? record.id : null,
    group,
    canonicalModule: ARCHIVE_GROUP_FILES[group] || null,
    date: record.date ?? null,
    type: record.type ?? null,
    category: record.category ?? null,
    mediaPaths: ["file", "image"].map((field) => record[field]).filter((value) => typeof value === "string" && value),
    locationLabels: Array.isArray(record.metadata?.locations) ? [...record.metadata.locations] : [],
    related: Array.isArray(record.metadata?.related) ? record.metadata.related.map((targetId) => ({
      targetId,
      resolution: resolveReference(targetId, archiveIds, documentIds),
    })) : [],
    document: typeof record.documentId === "string" ? {
      targetId: record.documentId,
      resolution: documentIds.has(record.documentId) ? "document" : "unresolved",
    } : null,
  }));

  const duplicateIds = [...archiveIds.entries()]
    .filter(([, count]) => count > 1)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([id, count]) => ({ id, count }));
  const relatedReferences = recordRows.flatMap((record) => record.related.map((item) => ({
    sourceId: record.id,
    ...item,
  })));
  const documentReferences = recordRows.filter((record) => record.document).map((record) => ({
    sourceId: record.id,
    ...record.document,
  }));

  return {
    schemaVersion: 1,
    summary: {
      recordCount: records.length,
      uniqueRecordIdCount: archiveIds.size,
      missingIdCount,
      documentIndexCount: documentIds.size,
      relatedReferenceCount: relatedReferences.length,
      unresolvedRelatedReferenceCount: relatedReferences.filter((item) => item.resolution === "unresolved").length,
      ambiguousRelatedReferenceCount: relatedReferences.filter((item) => item.resolution === "ambiguous").length,
      documentReferenceCount: documentReferences.length,
      unresolvedDocumentReferenceCount: documentReferences.filter((item) => item.resolution === "unresolved").length,
      locationLabelCount: recordRows.reduce((sum, record) => sum + record.locationLabels.length, 0),
      duplicateIdCount: duplicateIds.length,
    },
    records: recordRows,
    relatedReferences,
    documentReferences,
    duplicateIds,
    consumerAudit: scanArchiveConsumers(consumerSources),
  };
}

function loadConsumerSources(root) {
  const result = {};
  const jsRoot = path.join(root, "js");
  function visit(directory) {
    if (!existsSync(directory)) return;
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) visit(absolute);
      else if (entry.isFile() && /\.(?:js|mjs)$/.test(entry.name)) {
        result[path.relative(root, absolute).split(path.sep).join("/")] = readFileSync(absolute, "utf8");
      }
    }
  }
  visit(jsRoot);
  const indexPath = path.join(root, "index.html");
  if (existsSync(indexPath)) result["index.html"] = readFileSync(indexPath, "utf8");
  return result;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = process.cwd();
  const groups = loadCanonicalArchiveGroups(root);
  const documentIndex = JSON.parse(readFileSync(path.join(root, "data/documents/index.json"), "utf8"));
  const result = buildArchiveReferenceAudit({
    groups,
    documents: documentIndex.documents,
    consumerSources: loadConsumerSources(root),
  });
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
}
