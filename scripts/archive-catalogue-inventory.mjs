#!/usr/bin/env node
/* Read-only M13 inventory of the modular archive catalogue. */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { validateRecordSchema } from "./archive-schema.mjs";

export const ARCHIVE_GROUP_FILES = Object.freeze({
  videos: "data/archive/collections/videos.js",
  photos: "data/archive/collections/photos.js",
  utau: "data/archive/collections/utau.js",
  music: "data/archive/collections/music.js",
  sound: "data/archive/collections/sound.js",
  fieldSound: "data/archive/collections/field-recordings.js",
  notes: "data/archive/collections/notes.js",
  text: "data/archive/collections/texts.js",
  performance: "data/archive/collections/performances.js",
});

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const hasValue = (value) => value !== undefined && value !== null && value !== "";

function datePrecision(value) {
  if (typeof value !== "string" || !value.trim()) return "unknown";
  if (/^\d{4}$/.test(value)) return "year";
  if (/^\d{4}-\d{2}$/.test(value)) return "month";
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return "day";
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return "minute";
  return "unclassified";
}

function isSafeLocalPath(value) {
  return typeof value === "string" &&
    value.trim() !== "" &&
    !/^[a-z][a-z0-9+.-]*:/i.test(value) &&
    !value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\") &&
    !value.split("/").includes("..");
}

function collectFieldPaths(value, prefix, counts) {
  if (!isObject(value)) return;
  for (const [key, child] of Object.entries(value)) {
    const field = prefix ? prefix + "." + key : key;
    if (hasValue(child)) counts.set(field, (counts.get(field) || 0) + 1);
    if (isObject(child)) collectFieldPaths(child, field, counts);
  }
}

/**
 * Build a deterministic, read-only inventory. The function never annotates or
 * mutates canonical records. fileExists may return true/false/null; null means
 * that path existence was not checked.
 */
export function buildArchiveCatalogueInventory({ groups, fileExists = () => null } = {}) {
  if (!isObject(groups)) throw new TypeError("groups must be an object of canonical arrays.");
  if (typeof fileExists !== "function") throw new TypeError("fileExists must be a function.");

  const groupEntries = Object.entries(groups);
  const records = [];
  const groupCounts = [];
  const invalidGroups = [];

  for (const [group, items] of groupEntries) {
    if (!Array.isArray(items)) {
      invalidGroups.push(group);
      groupCounts.push({ group, source: ARCHIVE_GROUP_FILES[group] || null, count: 0 });
      continue;
    }
    groupCounts.push({ group, source: ARCHIVE_GROUP_FILES[group] || null, count: items.length });
    for (const record of items) records.push({ group, record });
  }

  const idCounts = new Map();
  const types = new Map();
  const categories = new Map();
  const fields = new Map();
  const datePrecisions = new Map([
    ["minute", 0], ["day", 0], ["month", 0], ["year", 0], ["unknown", 0], ["unclassified", 0],
  ]);
  const mediaReferences = new Map();
  const schemaErrors = [];
  let missingIdCount = 0;
  let metadataRelatedReferenceCount = 0;
  let documentReferenceCount = 0;

  for (const { group, record } of records) {
    if (!isObject(record)) {
      missingIdCount += 1;
      schemaErrors.push({ group, id: null, errors: ["record must be an object"] });
      continue;
    }

    if (typeof record.id === "string" && record.id.trim()) {
      idCounts.set(record.id, (idCounts.get(record.id) || 0) + 1);
    } else {
      missingIdCount += 1;
    }

    const type = String(record.type || "(missing)").toLowerCase();
    const category = String(record.category || "(missing)");
    types.set(type, (types.get(type) || 0) + 1);
    categories.set(category, (categories.get(category) || 0) + 1);
    const precision = datePrecision(record.date);
    datePrecisions.set(precision, (datePrecisions.get(precision) || 0) + 1);
    collectFieldPaths(record, "", fields);

    const errors = validateRecordSchema(record);
    if (errors.length) schemaErrors.push({ group, id: record.id || null, errors });

    if (Array.isArray(record.metadata?.related)) {
      metadataRelatedReferenceCount += record.metadata.related.length;
    }
    if (hasValue(record.documentId)) documentReferenceCount += 1;

    for (const field of ["file", "image"]) {
      const value = record[field];
      if (!isSafeLocalPath(value)) continue;
      if (!mediaReferences.has(value)) {
        mediaReferences.set(value, { path: value, references: 0, exists: fileExists(value) });
      }
      mediaReferences.get(value).references += 1;
    }
  }

  const duplicateIds = [...idCounts.entries()]
    .filter(([, count]) => count > 1)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([id, count]) => ({ id, count }));

  const mediaPaths = [...mediaReferences.values()]
    .sort((left, right) => left.path.localeCompare(right.path));
  const missingMediaPaths = mediaPaths
    .filter((item) => item.exists === false)
    .map((item) => item.path);

  const toSortedObject = (map) => Object.fromEntries(
    [...map.entries()].sort(([left], [right]) => String(left).localeCompare(String(right)))
  );

  return {
    schemaVersion: 1,
    summary: {
      groupCount: groupEntries.length,
      recordCount: records.length,
      uniqueIdCount: idCounts.size,
      missingIdCount,
    },
    groups: groupCounts,
    types: toSortedObject(types),
    categories: toSortedObject(categories),
    datePrecision: toSortedObject(datePrecisions),
    fieldCoverage: [...fields.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([field, presentCount]) => ({ field, presentCount })),
    references: {
      metadataRelated: metadataRelatedReferenceCount,
      documentId: documentReferenceCount,
    },
    media: {
      uniqueLocalPaths: mediaPaths.length,
      referenceCount: mediaPaths.reduce((total, item) => total + item.references, 0),
      missingPathCount: missingMediaPaths.length,
      paths: mediaPaths,
      missingPaths: missingMediaPaths,
    },
    integrity: {
      duplicateIds,
      invalidGroups,
      schemaErrorCount: schemaErrors.length,
      schemaErrors,
    },
  };
}

export function loadCanonicalArchiveGroups(root) {
  const context = vm.createContext({ window: {} });
  for (const file of Object.values(ARCHIVE_GROUP_FILES)) {
    vm.runInContext(readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  return context.window.JIHANKI_ARCHIVE_GROUPS;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const root = process.cwd();
  const groups = loadCanonicalArchiveGroups(root);
  const inventory = buildArchiveCatalogueInventory({
    groups,
    fileExists: (relative) => existsSync(path.resolve(root, relative)),
  });
  process.stdout.write(JSON.stringify(inventory, null, 2) + "\n");
  if (
    inventory.integrity.duplicateIds.length ||
    inventory.integrity.invalidGroups.length ||
    inventory.integrity.schemaErrorCount
  ) {
    process.exitCode = 1;
  }
}
