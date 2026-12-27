#!/usr/bin/env node
/* Read-only single-record archive authoring preview. */
import { readFileSync } from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { fileURLToPath } from "node:url";
import { validateRecordSchema } from "./archive-schema.mjs";
import { ARCHIVE_GROUP_FILES, loadCanonicalArchiveGroups } from "./archive-catalogue-inventory.mjs";

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const owns = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
const clone = (value) => JSON.parse(JSON.stringify(value));

function diagnostic(code, message, field = null) {
  return { code, message, field };
}

/**
 * Validate a one-record update against an exact canonical before-snapshot.
 * This function creates a preview only; it never mutates the input group data.
 */
export function previewArchiveRecordTransaction({ transaction, groups } = {}) {
  const diagnostics = [];
  if (!isObject(transaction)) {
    return { status: "rejected", diagnostics: [diagnostic("TRANSACTION_INVALID", "Expected a transaction object.")] };
  }
  if (transaction.schemaVersion !== 1) {
    diagnostics.push(diagnostic("TRANSACTION_VERSION_UNSUPPORTED", "Expected schemaVersion 1.", "schemaVersion"));
  }
  if (transaction.operation !== "update") {
    diagnostics.push(diagnostic("TRANSACTION_OPERATION_UNSUPPORTED", "Only single-record update previews are supported.", "operation"));
  }
  const recordId = typeof transaction.recordId === "string" ? transaction.recordId.trim() : "";
  const sourceGroup = typeof transaction.sourceGroup === "string" ? transaction.sourceGroup : "";
  if (!recordId) diagnostics.push(diagnostic("TRANSACTION_RECORD_ID_REQUIRED", "A stable recordId is required.", "recordId"));
  if (!owns(ARCHIVE_GROUP_FILES, sourceGroup)) {
    diagnostics.push(diagnostic("TRANSACTION_SOURCE_GROUP_INVALID", "sourceGroup must name one of the nine canonical archive groups.", "sourceGroup"));
  }
  if (!isObject(transaction.expectedBefore)) {
    diagnostics.push(diagnostic("TRANSACTION_BEFORE_REQUIRED", "expectedBefore must contain the exact canonical record snapshot.", "expectedBefore"));
  }
  if (!isObject(transaction.proposedRecord)) {
    diagnostics.push(diagnostic("TRANSACTION_PROPOSAL_REQUIRED", "proposedRecord must be an object.", "proposedRecord"));
  }
  if (!isObject(groups)) diagnostics.push(diagnostic("CANONICAL_GROUPS_REQUIRED", "Canonical archive groups are required."));
  if (diagnostics.length) return { status: "rejected", diagnostics };

  const sourceRecords = groups[sourceGroup];
  if (!Array.isArray(sourceRecords)) {
    return { status: "rejected", diagnostics: [diagnostic("CANONICAL_GROUP_INVALID", "The selected canonical group is not an array.", sourceGroup)] };
  }

  const matches = sourceRecords.filter((record) => record && record.id === recordId);
  if (matches.length === 0) {
    return { status: "rejected", diagnostics: [diagnostic("RECORD_NOT_FOUND", "The recordId does not exist in the selected canonical group.", "recordId")] };
  }
  if (matches.length > 1) {
    return { status: "rejected", diagnostics: [diagnostic("RECORD_ID_AMBIGUOUS", "The recordId occurs more than once in the selected canonical group.", "recordId")] };
  }

  // VM-loaded canonical records are normalized to ordinary JSON objects before
  // comparison so the transaction contract does not depend on JS realm identity.
  const canonicalRecord = clone(matches[0]);
  const proposed = transaction.proposedRecord;
  if (!isDeepStrictEqual(transaction.expectedBefore, canonicalRecord)) {
    return {
      status: "rejected",
      diagnostics: [diagnostic("STALE_BEFORE_SNAPSHOT", "The canonical record changed after this transaction was prepared; refresh the before-snapshot before previewing again.", "expectedBefore")],
    };
  }

  if (proposed.id !== recordId) {
    diagnostics.push(diagnostic("STABLE_ID_CHANGE_FORBIDDEN", "An update must preserve the existing stable record ID.", "proposedRecord.id"));
  }
  const schemaErrors = validateRecordSchema(proposed);
  for (const error of schemaErrors) diagnostics.push(diagnostic("ARCHIVE_SCHEMA_INVALID", error, "proposedRecord"));

  const changedFields = [...new Set([
    ...Object.keys(canonicalRecord),
    ...Object.keys(proposed),
  ])].sort().filter((field) => !isDeepStrictEqual(
    owns(canonicalRecord, field) ? canonicalRecord[field] : undefined,
    owns(proposed, field) ? proposed[field] : undefined
  ));

  if (changedFields.length === 0) {
    diagnostics.push(diagnostic("TRANSACTION_NO_CHANGES", "The proposed record is identical to the canonical record."));
  }
  if (diagnostics.length) return { status: "rejected", diagnostics };

  const changes = changedFields.map((field) => ({
    field,
    before: owns(canonicalRecord, field)
      ? { present: true, value: clone(canonicalRecord[field]) }
      : { present: false },
    after: owns(proposed, field)
      ? { present: true, value: clone(proposed[field]) }
      : { present: false },
  }));

  return {
    status: "ready-for-review",
    operation: "update",
    recordId,
    sourceGroup,
    canonicalSource: ARCHIVE_GROUP_FILES[sourceGroup],
    changedFields,
    changes,
    previewRecord: clone(proposed),
    writesPerformed: false,
    diagnostics: [],
  };
}

function readTransaction(filePath) {
  return JSON.parse(readFileSync(filePath, "utf8"));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const inputPath = process.argv[2];
  if (!inputPath) {
    process.stderr.write("Usage: node scripts/archive-authoring-transaction.mjs <transaction.json>\n");
    process.exitCode = 2;
  } else {
    try {
      const transaction = readTransaction(inputPath);
      const groups = loadCanonicalArchiveGroups(process.cwd());
      const result = previewArchiveRecordTransaction({ transaction, groups });
      process.stdout.write(JSON.stringify(result, null, 2) + "\n");
      if (result.status !== "ready-for-review") process.exitCode = 1;
    } catch (error) {
      process.stderr.write(String(error?.stack || error) + "\n");
      process.exitCode = 1;
    }
  }
}
