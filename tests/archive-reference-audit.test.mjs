import test from "node:test";
import assert from "node:assert/strict";
import { buildArchiveReferenceAudit, scanArchiveConsumers } from "../scripts/archive-reference-audit.mjs";

test("record references resolve against stable archive IDs and the canonical document index", () => {
  const groups = {
    photos: [{
      id: "photo-01",
      type: "image",
      category: "photo",
      file: "media/photo.jpg",
      metadata: {
        locations: ["Lake Saiko"],
        related: ["video-01", "first-jihanki-note", "missing-id"],
      },
    }],
    videos: [{
      id: "video-01",
      type: "video",
      file: "media/video.mp4",
    }],
  };
  const audit = buildArchiveReferenceAudit({
    groups,
    documents: [{ id: "first-jihanki-note" }],
  });

  assert.deepEqual(audit.records[0].related, [
    { targetId: "video-01", resolution: "archive-record" },
    { targetId: "first-jihanki-note", resolution: "document" },
    { targetId: "missing-id", resolution: "unresolved" },
  ]);
  assert.deepEqual(audit.records[0].locationLabels, ["Lake Saiko"]);
  assert.deepEqual(audit.summary, {
    recordCount: 2,
    uniqueRecordIdCount: 2,
    missingIdCount: 0,
    documentIndexCount: 1,
    relatedReferenceCount: 3,
    unresolvedRelatedReferenceCount: 1,
    ambiguousRelatedReferenceCount: 0,
    documentReferenceCount: 0,
    unresolvedDocumentReferenceCount: 0,
    locationLabelCount: 1,
    duplicateIdCount: 0,
  });
});

test("duplicate and ambiguous IDs remain explicit instead of choosing a target", () => {
  const groups = {
    photos: [{ id: "same", metadata: { related: ["same"] } }],
    videos: [{ id: "same" }],
  };
  const audit = buildArchiveReferenceAudit({ groups, documents: [{ id: "same" }] });
  assert.deepEqual(audit.duplicateIds, [{ id: "same", count: 2 }]);
  assert.equal(audit.records[0].related[0].resolution, "ambiguous");
});

test("static consumer scan identifies source path, line and literal API token", () => {
  const audit = scanArchiveConsumers({
    "js/archive-reader.js": [
      "const item = window.ARCHIVE;",
      "const record = window.JIHANKI_ARCHIVE_CATALOGUE.get(id);",
      "const relation = window.JIHANKI_RELATIONSHIP_DATA;",
    ].join("\n"),
  });
  assert.equal(audit.method, "static-literal-token-scan");
  assert.equal(audit.callSiteCount, 3);
  assert.deepEqual(audit.callSites.map(({ line, tokens }) => ({ line, tokens })), [
    { line: 1, tokens: ["window.ARCHIVE"] },
    { line: 2, tokens: ["JIHANKI_ARCHIVE_CATALOGUE"] },
    { line: 3, tokens: ["JIHANKI_RELATIONSHIP_DATA"] },
  ]);
});
