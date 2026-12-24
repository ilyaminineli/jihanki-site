import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import vm from "node:vm";

const root = process.cwd();
const groupKeys = [
  "videos",
  "photos",
  "utau",
  "music",
  "sound",
  "fieldSound",
  "notes",
  "text",
  "performance",
];
const groupFiles = {
  videos: "data/archive/collections/videos.js",
  photos: "data/archive/collections/photos.js",
  utau: "data/archive/collections/utau.js",
  music: "data/archive/collections/music.js",
  sound: "data/archive/collections/sound.js",
  fieldSound: "data/archive/collections/field-recordings.js",
  notes: "data/archive/collections/notes.js",
  text: "data/archive/collections/texts.js",
  performance: "data/archive/collections/performances.js",
};
const context = vm.createContext({ window: {} });
for (const group of groupKeys) {
  const file = groupFiles[group];
  vm.runInContext(await readFile(resolve(root, file), "utf8"), context, {
    filename: file,
  });
}
vm.runInContext(
  await readFile(resolve(root, "data/archive.js"), "utf8"),
  context,
  { filename: "data/archive.js" },
);
vm.runInContext(
  await readFile(resolve(root, "js/archive-catalogue.js"), "utf8"),
  context,
  { filename: "js/archive-catalogue.js" },
);

test("all nine canonical groups preserve exact order and counts", () => {
  assert.deepEqual(Object.keys(context.window.ARCHIVE), groupKeys);
  assert.deepEqual(
    groupKeys.map((key) => context.window.ARCHIVE[key].length),
    [7, 282, 4, 6, 17, 36, 24, 3, 4],
  );
  assert.equal(context.window.JIHANKI_ARCHIVE.length, 383);
});

test("all canonical IDs are nonempty and unique", () => {
  const ids = context.window.JIHANKI_ARCHIVE.map((record) => record.id);
  assert.equal(ids.length, new Set(ids).size);
  assert.ok(ids.every((id) => typeof id === "string" && id.length));
});

test("modular data equals the reviewed canonical source snapshot field-for-field", async () => {
  const baseline = JSON.parse(
    await readFile(
      resolve(root, "tests/fixtures/archive-catalogue-baseline.json"),
      "utf8",
    ),
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(context.window.ARCHIVE)),
    baseline.groups,
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(context.window.JIHANKI_ARCHIVE)),
    baseline.records,
  );
});

test("migration ledger maps every stable ID to its canonical module", async () => {
  const ledger = JSON.parse(
    await readFile(resolve(root, "data/archive/MIGRATION_LEDGER.json"), "utf8"),
  );
  assert.equal(ledger.records.length, 383);
  for (const row of ledger.records) {
    assert.ok(
      context.window.JIHANKI_ARCHIVE.some((record) => record.id === row.id),
    );
    assert.equal(row.canonicalModule, groupFiles[row.originalGroup]);
    assert.equal(row.eventAssociation, null);
    assert.equal(row.zoneAssociation, null);
  }
});

test("read-only catalogue API preserves group order and resolves canonical records", () => {
  const catalogue = context.window.JIHANKI_ARCHIVE_CATALOGUE;
  assert.ok(Object.isFrozen(catalogue));
  assert.deepEqual(Array.from(catalogue.groups), groupKeys);
  assert.equal(catalogue.count(), 383);
  assert.equal(catalogue.all().length, 383);
  assert.equal(catalogue.get("photo-01"), context.window.ARCHIVE.photos[0]);
  assert.equal(catalogue.get("missing-record-id"), null);
  assert.equal(catalogue.group("photos").length, 282);
  assert.equal(catalogue.group("unknown-group").length, 0);
});

test("catalogue collection methods return independent arrays without changing canonical data", () => {
  const catalogue = context.window.JIHANKI_ARCHIVE_CATALOGUE;
  const all = catalogue.all();
  const photos = catalogue.group("photos");
  all.pop();
  photos.pop();
  assert.equal(catalogue.all().length, 383);
  assert.equal(catalogue.group("photos").length, 282);
  assert.equal(
    catalogue.byCategory("PHOTO").length,
    context.window.JIHANKI_ARCHIVE.filter(
      (record) => String(record.category || "").toUpperCase() === "PHOTO",
    ).length,
  );
});
