import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  createBrowserHarness,
  createMemoryStorage,
} from "./helpers/browser-harness.mjs";

const visitorRecord = {
  id: "photo-02",
  title: "Cabinet Forecourt / contextual source",
  date: "2026",
  type: "image",
  category: "photo",
  author: "eli",
  file: "media/photo/test-photo-02.jpg",
  metadata: { locations: [], related: [] },
};

const visitorKeys = [
  "jihanki.receipts.v1",
  "jihanki.receipt-sequence.v1",
  "jihanki.collection.v1",
  "jihanki.collectibles.v1",
  "jihanki.museum.v1",
  "jihanki.museum.preferences.v1",
];

const gameKeys = [
  "jihanki.game-engine.save.v1",
  "jihanki.game-engine.backup.v1",
  "jihanki.game-engine.recovery.v1",
];

async function loadHostModules(storage) {
  const harness = createBrowserHarness({
    localStorage: storage,
    window: {
      JIHANKI_ARCHIVE: [visitorRecord],
      JIHANKI_EVENTS: { record() {} },
      addEventListener() {},
    },
  });

  for (const path of [
    "js/receipts.js",
    "js/collection.js",
    "js/museum.js",
    "js/game-conditions.js",
    "js/game-state.js",
    "js/game-save.js",
    "js/game-engine.js",
  ]) {
    await harness.load(path);
  }
  return harness;
}

function readKeys(storage, keys) {
  return Object.fromEntries(keys.map((key) => [key, storage.getItem(key)]));
}

test("game save reset and reload preserve real Receipt, Collection and Museum domains", async () => {
  const storage = createMemoryStorage();
  const first = await loadHostModules(storage);
  const receipt = first.window.JIHANKI_RECEIPTS.create(visitorRecord);
  assert.ok(receipt.code.startsWith("JHK-"));
  assert.equal(
    first.window.JIHANKI_COLLECTION.add(visitorRecord, receipt).id,
    "photo-02",
  );
  assert.equal(first.window.JIHANKI_MUSEUM.toggleKeep("photo-02"), true);
  first.window.JIHANKI_MUSEUM.setView("kept", "title", "photo");

  const visitorStateBeforeGame = readKeys(storage, visitorKeys);
  assert.ok(visitorStateBeforeGame["jihanki.receipts.v1"]);
  assert.ok(visitorStateBeforeGame["jihanki.collection.v1"]);
  assert.ok(visitorStateBeforeGame["jihanki.collectibles.v1"]);
  assert.ok(visitorStateBeforeGame["jihanki.museum.v1"]);
  assert.ok(visitorStateBeforeGame["jihanki.museum.preferences.v1"]);

  const archiveSnapshot = structuredClone(visitorRecord);
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const engine = first.window.JIHANKI_GAME_ENGINE.create({ world, storage });
  assert.equal(engine.collect("obj-carbon-slip").accepted, true);
  assert.equal(engine.enterScene("machine-interior").accepted, true);

  // M15's finite mechanism is part of the game save, not a second archive or
  // visitor-state domain. Carry both dimensions through the same storage test.
  assert.equal(engine.performAction("cooling-switch").accepted, true);
  assert.equal(engine.performAction("pulse-cycle-selector").accepted, true);
  const mechanism = () =>
    engine
      .getSnapshot()
      .mechanisms.find((entry) => entry.id === "return-channel-three-marks");
  assert.equal(mechanism().stateId, "relay-on-three-rest");
  assert.equal(engine.save().accepted, true);
  const gameSave = engine.exportSave();
  assert.ok(storage.getItem("jihanki.game-engine.save.v1"));
  assert.deepEqual(readKeys(storage, visitorKeys), visitorStateBeforeGame);
  assert.deepEqual(visitorRecord, archiveSnapshot);

  assert.equal(engine.importSave(gameSave).accepted, true);
  assert.equal(mechanism().stateId, "relay-on-three-rest");
  assert.deepEqual(readKeys(storage, visitorKeys), visitorStateBeforeGame);

  // Simulate a full page reload: the canonical world derives its current
  // mechanism snapshot from the saved version-one flags.
  const reloaded = await loadHostModules(storage);
  assert.equal(
    reloaded.window.JIHANKI_RECEIPTS.get(receipt.id)?.code,
    receipt.code,
  );
  assert.equal(reloaded.window.JIHANKI_COLLECTION.contains("photo-02"), true);
  assert.equal(
    reloaded.window.JIHANKI_COLLECTION.objects()[0]?.receiptCode,
    receipt.code,
  );
  assert.equal(reloaded.window.JIHANKI_MUSEUM.isKept("photo-02"), true);
  assert.equal(reloaded.window.JIHANKI_MUSEUM.preferences().lastTab, "kept");

  const restoredEngine = reloaded.window.JIHANKI_GAME_ENGINE.create({
    world,
    storage,
  });
  const restoredMechanism = restoredEngine
    .getSnapshot()
    .mechanisms.find((entry) => entry.id === "return-channel-three-marks");
  assert.equal(restoredEngine.getSnapshot().currentSceneId, "machine-interior");
  assert.deepEqual(
    Array.from(restoredEngine.getSnapshot().inventoryObjectIds),
    ["obj-carbon-slip"],
  );
  assert.equal(restoredMechanism.stateId, "relay-on-three-rest");
  assert.deepEqual(readKeys(storage, visitorKeys), visitorStateBeforeGame);
  assert.deepEqual(visitorRecord, archiveSnapshot);

  // Reset affects only the game engine namespace. Receipts, archive Collection
  // and personal Museum state survive, as does the canonical archive object.
  assert.equal(restoredEngine.reset().accepted, true);
  for (const key of gameKeys) assert.equal(storage.getItem(key), null);
  assert.deepEqual(readKeys(storage, visitorKeys), visitorStateBeforeGame);
  assert.deepEqual(visitorRecord, archiveSnapshot);

  const afterReset = await loadHostModules(storage);
  assert.equal(
    afterReset.window.JIHANKI_RECEIPTS.get(receipt.id)?.code,
    receipt.code,
  );
  assert.equal(afterReset.window.JIHANKI_COLLECTION.contains("photo-02"), true);
  assert.equal(afterReset.window.JIHANKI_MUSEUM.isKept("photo-02"), true);
  const freshEngine = afterReset.window.JIHANKI_GAME_ENGINE.create({
    world,
    storage,
  });
  assert.equal(freshEngine.getSnapshot().currentSceneId, world.startingSceneId);
  assert.deepEqual(
    Array.from(freshEngine.getSnapshot().inventoryObjectIds),
    [],
  );
  assert.equal(
    freshEngine
      .getSnapshot()
      .mechanisms.find((entry) => entry.id === "return-channel-three-marks")
      .stateId,
    "relay-off-steady",
  );
  assert.deepEqual(readKeys(storage, visitorKeys), visitorStateBeforeGame);

  const nextReceipt = reloaded.window.JIHANKI_RECEIPTS.create(visitorRecord);
  assert.notEqual(nextReceipt.code, receipt.code);
  assert.deepEqual(readKeys(storage, visitorKeys), {
    ...visitorStateBeforeGame,
    "jihanki.receipts.v1": storage.getItem("jihanki.receipts.v1"),
    "jihanki.receipt-sequence.v1": storage.getItem(
      "jihanki.receipt-sequence.v1",
    ),
  });
});
