import test from "node:test";
import assert from "node:assert/strict";
import { buildArchiveCatalogueInventory } from "../scripts/archive-catalogue-inventory.mjs";

test("catalogue inventory is deterministic and reports source groups, fields and date precision", () => {
  const groups = {
    photos: [{
      id: "photo-01",
      title: "A photograph",
      type: "image",
      category: "photo",
      date: "2026-08-03",
      file: "media/photo.jpg",
      metadata: { locations: ["Lake Saiko"], related: ["video-01"] },
    }],
    videos: [{
      id: "video-01",
      title: "A moving image",
      type: "video",
      category: "film",
      date: "2026-08",
      file: "media/missing.mp4",
    }],
    sound: [{
      id: "sound-01",
      title: "A field recording",
      type: "audio",
      category: "field-recording",
      file: "media/photo.jpg",
    }],
  };
  const original = structuredClone(groups);
  const inventory = buildArchiveCatalogueInventory({
    groups,
    fileExists: (value) => value === "media/photo.jpg",
  });

  assert.deepEqual(inventory.summary, {
    groupCount: 3,
    recordCount: 3,
    uniqueIdCount: 3,
    missingIdCount: 0,
  });
  assert.deepEqual(inventory.groups.map(({ group, count }) => ({ group, count })), [
    { group: "photos", count: 1 },
    { group: "videos", count: 1 },
    { group: "sound", count: 1 },
  ]);
  assert.deepEqual(inventory.types, { audio: 1, image: 1, video: 1 });
  assert.deepEqual(inventory.datePrecision, {
    day: 1,
    minute: 0,
    month: 1,
    unclassified: 0,
    unknown: 1,
    year: 0,
  });
  assert.equal(inventory.fieldCoverage.find((item) => item.field === "metadata.locations").presentCount, 1);
  assert.equal(inventory.fieldCoverage.find((item) => item.field === "metadata.related").presentCount, 1);
  assert.deepEqual(inventory.references, { metadataRelated: 1, documentId: 0 });
  assert.equal(inventory.media.uniqueLocalPaths, 2);
  assert.equal(inventory.media.referenceCount, 3);
  assert.deepEqual(inventory.media.missingPaths, ["media/missing.mp4"]);
  assert.deepEqual(inventory.integrity.duplicateIds, []);
  assert.equal(inventory.integrity.schemaErrorCount, 0);
  assert.deepEqual(groups, original);
});

test("catalogue inventory reports duplicate IDs, invalid groups and schema errors without repairing them", () => {
  const groups = {
    photos: [
      { id: "same-id", type: "image", file: "media/one.jpg" },
      { id: "same-id", type: "image", file: "media/two.jpg" },
      { id: "bad-record", type: "image" },
    ],
    malformed: null,
  };
  const inventory = buildArchiveCatalogueInventory({ groups });

  assert.deepEqual(inventory.integrity.duplicateIds, [{ id: "same-id", count: 2 }]);
  assert.deepEqual(inventory.integrity.invalidGroups, ["malformed"]);
  assert.equal(inventory.integrity.schemaErrorCount, 1);
  assert.equal(inventory.summary.recordCount, 3);
  assert.equal(inventory.summary.uniqueIdCount, 2);
});


test("the read-only loader reaches the live nine canonical groups and retains the 383-record baseline", async () => {
  const { loadCanonicalArchiveGroups } = await import("../scripts/archive-catalogue-inventory.mjs");
  const { groups: unused } = {};
  const live = loadCanonicalArchiveGroups(process.cwd());
  assert.deepEqual(
    Object.keys(live),
    ["videos", "photos", "utau", "music", "sound", "fieldSound", "notes", "text", "performance"],
  );
  assert.equal(Object.values(live).reduce((sum, entries) => sum + entries.length, 0), 383);
});
