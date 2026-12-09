import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

async function setup() {
  const context = vm.createContext({ console });
  context.window = context;
  for (const path of [
    "js/game-conditions.js",
    "js/game-state.js",
    "js/game-save.js",
    "js/game-engine.js",
  ]) {
    const source = await readFile(
      new URL("../" + path, import.meta.url),
      "utf8",
    );
    vm.runInContext(source, context, { filename: path });
  }
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const values = new Map();
  const storage = {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    },
    removeItem(key) {
      values.delete(key);
    },
  };
  return { api: context.JIHANKI_GAME_ENGINE, world, storage };
}

test("archive connections require their canonical evidence endpoints to be viewed first", async () => {
  const { api, world } = await setup();
  const engine = api.create({ world });
  const early = engine.connectArchiveRecords("uno-misaki-two-views");
  assert.equal(early.accepted, false);
  assert.equal(early.reason, "connection-evidence-not-reviewed");
  assert.deepEqual(
    Array.from(engine.getSnapshot().confirmedArchiveConnectionIds),
    [],
  );

  assert.equal(engine.viewArchiveRecord("photo-251").accepted, true);
  const stillEarly = engine.connectArchiveRecords("uno-misaki-two-views");
  assert.equal(stillEarly.accepted, false);
  assert.equal(stillEarly.reason, "connection-evidence-not-reviewed");

  assert.equal(engine.viewArchiveRecord("photo-206").accepted, true);
  const connected = engine.connectArchiveRecords("uno-misaki-two-views");
  assert.equal(connected.accepted, true);
  assert.equal(connected.result.connectionId, "uno-misaki-two-views");
  assert.deepEqual(
    Array.from(engine.getSnapshot().confirmedArchiveConnectionIds),
    ["uno-misaki-two-views"],
  );
  const note = engine.getSnapshot().notebookEntries.at(-1);
  assert.equal(note.kind, "connection-discovery");
  assert.equal(note.truthLayer, "documentary");
  assert.deepEqual(Array.from(note.sourceRecordIds), [
    "photo-251",
    "photo-206",
  ]);
  assert.match(note.text, /25 July 2026 at 19:41/i);
  assert.match(note.text, /3 August 2026 at 20:15/i);
  assert.match(note.text, /two separate dates/i);
  assert.doesNotMatch(note.text, /same 25 July 2026 visit/i);
  assert.match(note.text, /do not establish a continuous passage/i);
});

test("multi-record field-to-work thread persists, is idempotent, and keeps endpoint provenance", async () => {
  const { api, world, storage } = await setup();
  const engine = api.create({ world, storage });
  for (const id of ["daily-2026-07-25", "sound-12", "tunnel"]) {
    assert.equal(engine.viewArchiveRecord(id).accepted, true);
  }
  const connected = engine.connectArchiveRecords("uno-misaki-field-to-work");
  assert.equal(connected.accepted, true);
  assert.deepEqual(
    Array.from(engine.getSnapshot().confirmedArchiveConnectionIds),
    ["uno-misaki-field-to-work"],
  );
  const firstCount = engine.getSnapshot().notebookEntries.length;
  const repeated = engine.connectArchiveRecords("uno-misaki-field-to-work");
  assert.equal(repeated.accepted, true);
  assert.equal(repeated.result.alreadyConnected, true);
  assert.equal(engine.getSnapshot().notebookEntries.length, firstCount);
  const saved = engine.exportSave();
  const restored = api.create({ world, storage });
  const imported = restored.importSave(saved);
  assert.equal(imported.accepted, true);
  assert.deepEqual(
    Array.from(restored.getSnapshot().confirmedArchiveConnectionIds),
    ["uno-misaki-field-to-work"],
  );
  const note = restored.getSnapshot().notebookEntries.at(-1);
  assert.deepEqual(Array.from(note.sourceRecordIds), [
    "daily-2026-07-25",
    "sound-12",
    "tunnel",
  ]);
  assert.match(note.text, /does not prove that the bicycle bell is audible/i);
});

test("old version-one saves without archive connection state remain loadable", async () => {
  const { api, world, storage } = await setup();
  const engine = api.create({ world, storage });
  const legacySave = JSON.parse(engine.exportSave());
  // Simulate a pre-feature version-1 save envelope.
  delete legacySave.state.confirmedArchiveConnectionIds;
  const imported = engine.importSave(JSON.stringify(legacySave));
  assert.equal(imported.accepted, true);
  assert.deepEqual(
    Array.from(engine.getSnapshot().confirmedArchiveConnectionIds),
    [],
  );
});
