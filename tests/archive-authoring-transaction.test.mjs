import test from "node:test";
import assert from "node:assert/strict";
import { previewArchiveRecordTransaction } from "../scripts/archive-authoring-transaction.mjs";

function fixture() {
  const original = {
    id: "photo-01",
    title: "Vending machine glow",
    type: "image",
    category: "photo",
    file: "media/photo.jpg",
    date: "2026-07-29",
    metadata: { locations: ["Aokigahara"], related: [] },
  };
  return {
    original,
    groups: {
      photos: [structuredClone(original)],
      videos: [],
    },
  };
}

function transaction(original, proposedRecord) {
  return {
    schemaVersion: 1,
    operation: "update",
    recordId: original.id,
    sourceGroup: "photos",
    expectedBefore: structuredClone(original),
    proposedRecord: structuredClone(proposedRecord),
  };
}

test("a valid one-record edit returns an immutable, reviewable diff without writing", () => {
  const { original, groups } = fixture();
  const before = structuredClone(groups);
  const proposed = { ...structuredClone(original), title: "Vending machine after dark" };
  const result = previewArchiveRecordTransaction({
    transaction: transaction(original, proposed),
    groups,
  });

  assert.equal(result.status, "ready-for-review");
  assert.equal(result.writesPerformed, false);
  assert.equal(result.canonicalSource, "data/archive/collections/photos.js");
  assert.deepEqual(result.changedFields, ["title"]);
  assert.deepEqual(result.changes[0], {
    field: "title",
    before: { present: true, value: "Vending machine glow" },
    after: { present: true, value: "Vending machine after dark" },
  });
  assert.deepEqual(result.previewRecord, proposed);
  assert.deepEqual(groups, before);
});

test("a stale before-snapshot is rejected before preview", () => {
  const { original, groups } = fixture();
  const stale = { ...structuredClone(original), description: "Stale local description" };
  const proposed = { ...structuredClone(original), title: "Changed title" };
  const result = previewArchiveRecordTransaction({
    transaction: transaction(stale, proposed),
    groups,
  });

  assert.equal(result.status, "rejected");
  assert.ok(result.diagnostics.some((item) => item.code === "STALE_BEFORE_SNAPSHOT"));
});

test("stable IDs cannot be changed by an update transaction", () => {
  const { original, groups } = fixture();
  const proposed = { ...structuredClone(original), id: "photo-replacement" };
  const result = previewArchiveRecordTransaction({
    transaction: transaction(original, proposed),
    groups,
  });

  assert.equal(result.status, "rejected");
  assert.ok(result.diagnostics.some((item) => item.code === "STABLE_ID_CHANGE_FORBIDDEN"));
});

test("schema-invalid proposals are rejected without repairing the source", () => {
  const { original, groups } = fixture();
  const proposed = { ...structuredClone(original), date: "2026-02-30" };
  const before = structuredClone(groups);
  const result = previewArchiveRecordTransaction({
    transaction: transaction(original, proposed),
    groups,
  });

  assert.equal(result.status, "rejected");
  assert.ok(result.diagnostics.some((item) => item.code === "ARCHIVE_SCHEMA_INVALID"));
  assert.deepEqual(groups, before);
});

test("missing and ambiguous canonical records are rejected", () => {
  const { original, groups } = fixture();
  const valid = transaction(original, { ...structuredClone(original), title: "Updated" });
  const missing = previewArchiveRecordTransaction({
    transaction: { ...valid, recordId: "missing" },
    groups,
  });
  assert.ok(missing.diagnostics.some((item) => item.code === "RECORD_NOT_FOUND"));

  groups.photos.push(structuredClone(original));
  const ambiguous = previewArchiveRecordTransaction({ transaction: valid, groups });
  assert.ok(ambiguous.diagnostics.some((item) => item.code === "RECORD_ID_AMBIGUOUS"));
});

test("no-op proposals and invalid operations are not accepted", () => {
  const { original, groups } = fixture();
  const noOp = previewArchiveRecordTransaction({
    transaction: transaction(original, original),
    groups,
  });
  assert.ok(noOp.diagnostics.some((item) => item.code === "TRANSACTION_NO_CHANGES"));

  const wrongOperation = previewArchiveRecordTransaction({
    transaction: { ...transaction(original, { ...original, title: "Updated" }), operation: "delete" },
    groups,
  });
  assert.ok(wrongOperation.diagnostics.some((item) => item.code === "TRANSACTION_OPERATION_UNSUPPORTED"));
});
