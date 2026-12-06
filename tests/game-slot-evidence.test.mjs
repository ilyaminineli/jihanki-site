import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeCabinetSlotCategory,
  resolveCabinetSlotEvidence,
} from "../js/game/action-map.mjs";

const world = {
  archiveRecordIds: [
    "photo-02",
    "photo-251",
    "photo-206",
    "daily-2026-07-25",
    "sound-12",
    "tunnel",
  ],
};

const archiveRecords = [
  { id: "photo-02", title: "Forecourt photograph", machineCategory: "photo" },
  { id: "photo-251", title: "Named tunnel portal", machineCategory: "photo" },
  { id: "photo-206", title: "Tunnel interior", machineCategory: "photo" },
  { id: "daily-2026-07-25", title: "Field diary", machineCategory: "notes" },
  { id: "sound-12", title: "Bicycle bell", machineCategory: "sound" },
  { id: "tunnel", title: "TUNNEL audiovisual work", machineCategory: "video" },
  {
    id: "unrelated-photo",
    title: "Unrelated photograph",
    machineCategory: "photo",
  },
  { id: "music-01", title: "Unrelated music", machineCategory: "music" },
];

test("physical bay category aliases resolve to the canonical archive category", () => {
  assert.equal(normalizeCabinetSlotCategory("text-index"), "notes");
  assert.equal(normalizeCabinetSlotCategory("image"), "photo");
  assert.equal(normalizeCabinetSlotCategory("voicebank"), "utau");
  assert.equal(normalizeCabinetSlotCategory("sound"), "sound");
});

test("PHOTO bay exposes only its three canonical records used by the active game", () => {
  const model = resolveCabinetSlotEvidence("photo", {
    world,
    archiveRecords,
    snapshot: { viewedArchiveRecordIds: ["photo-02"] },
    label: "PHOTO",
  });
  assert.equal(model.recordCount, 4);
  assert.equal(model.sourceCount, 3);
  assert.equal(model.readCount, 1);
  assert.deepEqual(
    model.sourceRecords.map((record) => [record.id, record.read]),
    [
      ["photo-02", true],
      ["photo-251", false],
      ["photo-206", false],
    ],
  );
  assert.equal(model.allRead, false);
});

test("NOTES, SOUND and VIDEO bays surface their respective game sources", () => {
  for (const [category, expectedId] of [
    ["text-index", "daily-2026-07-25"],
    ["sound", "sound-12"],
    ["video", "tunnel"],
  ]) {
    const model = resolveCabinetSlotEvidence(category, {
      world,
      archiveRecords,
      snapshot: { viewedArchiveRecordIds: [expectedId] },
    });
    assert.equal(model.sourceCount, 1, category);
    assert.equal(model.readCount, 1, category);
    assert.equal(model.sourceRecords[0].id, expectedId);
    assert.equal(model.allRead, true);
  }
});

test("other physical bays remain normal archive selectors without invented game sources", () => {
  for (const category of ["utau", "text", "music", "performance"]) {
    const model = resolveCabinetSlotEvidence(category, {
      world,
      archiveRecords,
      snapshot: { viewedArchiveRecordIds: [] },
    });
    assert.equal(model.sourceCount, 0, category);
    assert.equal(model.allRead, false, category);
  }
});

test("missing archive records are ignored and source records are not mutated", () => {
  const inputRecords = [
    { id: "photo-02", title: "Forecourt photograph", machineCategory: "photo" },
  ];
  const model = resolveCabinetSlotEvidence("photo", {
    world: { archiveRecordIds: ["photo-02", "missing"] },
    archiveRecords: inputRecords,
    snapshot: { viewedArchiveRecordIds: [] },
  });
  assert.equal(model.sourceCount, 1);
  assert.equal(model.recordCount, 1);
  assert.equal(inputRecords[0].traceRead, undefined);
});
