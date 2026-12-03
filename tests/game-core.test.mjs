import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  validateWorld,
  createInitialState,
  applySpotAction,
  returnToCabinet,
  getQuestProgress,
  inspectInventoryObject,
  recordImpression,
  setGameSetting,
  validateState,
} from "../js/game/core.mjs";
import {
  loadSave,
  saveState,
  migrateSnapshot,
  importSave,
  resetSave,
  SAVE_KEY,
  BACKUP_KEY,
  RECOVERY_KEY,
} from "../js/game/save.mjs";

const world = JSON.parse(
  await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
);
const schemas = JSON.parse(
  await readFile(new URL("../data/game/schemas.json", import.meta.url), "utf8"),
);
const archive = [
  { id: "photo-02", title: "A single machine under shelter" },
  { id: "photo-251", title: "Uno-Misaki Tunnel — named portal" },
  { id: "photo-206", title: "Uno-Misaki Tunnel — illuminated interior" },
  { id: "daily-2026-07-25", title: "Water / Uno-Misaki — 25 July 2026" },
  { id: "sound-12", title: "Uno-Misaki — bicycle bell" },
  { id: "tunnel", title: "TUNNEL — UNO-MISAKI" },
];

class MemoryStorage {
  constructor() {
    this.values = new Map();
  }
  getItem(key) {
    return this.values.has(key) ? this.values.get(key) : null;
  }
  setItem(key, value) {
    this.values.set(key, String(value));
  }
  removeItem(key) {
    this.values.delete(key);
  }
}

test("world data passes structural and stable archive-reference validation", () => {
  assert.deepEqual(validateWorld(world, archive), []);
  assert.equal(schemas.$defs.truthLayer.enum.includes("documentary"), true);
  assert.equal(world.archiveRecordIds[0], "photo-02");
});

test("validator rejects missing archive IDs and invalid scene references", () => {
  const invalid = structuredClone(world);
  invalid.scenes[0].spots.find(
    (spot) => spot.id === "photo-two",
  ).archiveRecordId = "missing-record";
  assert.ok(
    validateWorld(invalid, archive).some((error) =>
      error.includes("archiveRecordId"),
    ),
  );
  const invalidExit = structuredClone(world);
  invalidExit.scenes[0].spots.find(
    (spot) => spot.id === "service-seam",
  ).targetSceneId = "missing-scene";
  assert.ok(
    validateWorld(invalidExit, archive).some((error) =>
      error.includes("targetSceneId"),
    ),
  );
});

test("scene entry and reliable return are deterministic", () => {
  let state = createInitialState(world);
  const entered = applySpotAction(
    state,
    "service-seam",
    world,
    archive,
    "2026-12-01T10:00:00.000Z",
  );
  assert.equal(entered.accepted, true);
  assert.equal(entered.state.currentSceneId, "machine-interior");
  assert.ok(entered.state.visitedSceneIds.includes("machine-interior"));
  const returned = returnToCabinet(
    entered.state,
    world,
    "2026-12-01T10:01:00.000Z",
  );
  assert.equal(returned.accepted, true);
  assert.equal(returned.state.currentSceneId, world.startingSceneId);
});

test("archive inspection references the canonical record without copying it into inventory", () => {
  const state = createInitialState(world);
  const opened = applySpotAction(
    state,
    "photo-two",
    world,
    archive,
    "2026-12-01T10:00:00.000Z",
  );
  assert.equal(opened.accepted, true);
  assert.deepEqual(opened.effect, { archiveRecordId: "photo-02" });
  assert.ok(opened.state.viewedArchiveRecordIds.includes("photo-02"));
  assert.deepEqual(opened.state.inventoryObjectIds, []);
});

test("collecting and using a game object is idempotent and separate from archive records", () => {
  let state = createInitialState(world);
  state = applySpotAction(state, "pickup-tray", world, archive).state;
  state = applySpotAction(state, "pickup-tray", world, archive).state;
  assert.deepEqual(state.inventoryObjectIds, ["obj-carbon-slip"]);
  state = applySpotAction(state, "service-seam", world, archive).state;
  const used = applySpotAction(state, "slip-slot", world, archive);
  assert.equal(used.accepted, true);
  assert.equal(used.state.flags["carbon-slip-seated"], true);
  assert.ok(used.state.usedSpotIds.includes("slip-slot"));
  const inspected = inspectInventoryObject(
    used.state,
    "obj-carbon-slip",
    world,
  );
  assert.equal(inspected.accepted, true);
  assert.ok(inspected.state.inspectedObjectIds.includes("obj-carbon-slip"));
});

test("Three Marks requires the live slip, evidence and relay mechanism state before comparison", () => {
  let state = createInitialState(world);
  state = applySpotAction(state, "pickup-tray", world, archive).state;
  state = applySpotAction(state, "service-seam", world, archive).state;
  state = applySpotAction(state, "relay-plate", world, archive).state;
  state = applySpotAction(state, "return-pipe", world, archive).state;

  let progress = getQuestProgress(world, state, "quest-three-marks");
  assert.deepEqual(
    [progress.completed, progress.total, progress.ready],
    [3, 5, false],
  );

  const unseated = applySpotAction(state, "three-cut-marks", world, archive);
  assert.equal(unseated.accepted, false);
  assert.equal(
    unseated.state.questStates["quest-three-marks"].status,
    "active",
  );

  state = applySpotAction(unseated.state, "slip-slot", world, archive).state;
  assert.equal(state.flags["carbon-slip-seated"], true);
  state = applySpotAction(state, "cooling-switch", world, archive).state;
  assert.equal(state.flags["cooling-relay-on"], true);
  progress = getQuestProgress(world, state, "quest-three-marks");
  assert.deepEqual(
    [progress.completed, progress.total, progress.ready],
    [5, 5, true],
  );

  // A previously ready comparison must become unavailable when the live relay state changes.
  state = applySpotAction(state, "cooling-switch", world, archive).state;
  assert.equal(state.flags["cooling-relay-on"], false);
  progress = getQuestProgress(world, state, "quest-three-marks");
  assert.equal(progress.ready, false);
  const relayOff = applySpotAction(state, "three-cut-marks", world, archive);
  assert.equal(relayOff.accepted, false);
  assert.equal(
    relayOff.state.questStates["quest-three-marks"].status,
    "active",
  );

  state = applySpotAction(
    relayOff.state,
    "cooling-switch",
    world,
    archive,
  ).state;
  assert.equal(state.flags["cooling-relay-on"], true);
  assert.equal(getQuestProgress(world, state, "quest-three-marks").ready, true);

  const completed = applySpotAction(
    state,
    "three-cut-marks",
    world,
    archive,
    "2026-12-01T10:05:00.000Z",
  );
  assert.equal(completed.accepted, true);
  assert.equal(
    completed.state.questStates["quest-three-marks"].status,
    "complete",
  );
  assert.ok(completed.state.inventoryObjectIds.includes("obj-return-rubbing"));
  assert.equal(completed.state.flags["return-channel-pattern-read"], true);

  const repeated = applySpotAction(
    completed.state,
    "three-cut-marks",
    world,
    archive,
  );
  assert.equal(repeated.accepted, true);
  assert.equal(
    repeated.state.inventoryObjectIds.filter(
      (id) => id === "obj-return-rubbing",
    ).length,
    1,
  );
});

test("listen and operate use explicit, repeatable state rather than random progression", () => {
  let state = createInitialState(world);
  state = applySpotAction(state, "service-seam", world, archive).state;
  state = applySpotAction(state, "return-pipe", world, archive).state;
  assert.ok(state.heardSpotIds.includes("return-pipe"));
  state = applySpotAction(state, "cooling-switch", world, archive).state;
  assert.equal(state.flags["cooling-relay-on"], true);
  state = applySpotAction(state, "cooling-switch", world, archive).state;
  assert.equal(state.flags["cooling-relay-on"], false);
  state = applySpotAction(state, "pulse-cycle-selector", world, archive).state;
  assert.equal(state.flags["three-pulse-cycle-selected"], true);
});

test("field impressions are local interpretive notes and settings are independent", () => {
  let state = createInitialState(world);
  const result = recordImpression(
    state,
    "The hum seems to continue after I leave.",
    "2026-12-01T10:00:00.000Z",
  );
  assert.equal(result.accepted, true);
  assert.equal(result.state.notebookEntries[0].truthLayer, "interpretive");
  assert.equal(recordImpression(result.state, "   ").accepted, false);
  state = setGameSetting(result.state, "reducedMotion", true).state;
  assert.equal(state.settings.reducedMotion, true);
  assert.equal("muted" in state.settings, false);
  assert.equal(setGameSetting(state, "muted", true).accepted, false);
  assert.deepEqual(validateState(state, world), []);
});

test("save validation rejects malformed notes and unknown source records", () => {
  const state = createInitialState(world);
  const malformedNote = structuredClone(state);
  malformedNote.notebookEntries.push({
    id: "bad",
    type: "note",
    truthLayer: "documentary",
    text: 42,
    createdAt: "now",
  });
  assert.ok(
    validateState(malformedNote, world).some((error) =>
      error.includes("notebookEntries"),
    ),
  );
  const unknownRecord = structuredClone(state);
  unknownRecord.viewedArchiveRecordIds.push("photo-not-in-world");
  assert.ok(
    validateState(unknownRecord, world).some((error) =>
      error.includes("archive record"),
    ),
  );
});

test("save version migration fills version-one fields without changing the selected scene", () => {
  const old = {
    schemaVersion: 0,
    currentSceneId: "machine-interior",
    visitedSceneIds: ["cabinet-forecourt", "machine-interior"],
  };
  const migrated = migrateSnapshot(old, world);
  assert.equal(migrated.ok, true);
  assert.equal(migrated.migrated, true);
  assert.equal(migrated.value.schemaVersion, 1);
  assert.equal(migrated.value.currentSceneId, "machine-interior");
  assert.deepEqual(migrated.value.inventoryObjectIds, []);
});

test("corrupt primary saves are preserved and a valid backup is recovered", () => {
  const storage = new MemoryStorage();
  const backupState = createInitialState(world);
  storage.setItem(SAVE_KEY, "{broken");
  storage.setItem(BACKUP_KEY, JSON.stringify(backupState));
  const loaded = loadSave(storage, world, "2026-12-01T12:00:00.000Z");
  assert.equal(loaded.source, "backup");
  assert.equal(loaded.recovered, true);
  assert.equal(loaded.warning, "corrupt-json");
  assert.ok(storage.getItem(RECOVERY_KEY));
  assert.equal(loaded.state.currentSceneId, world.startingSceneId);
  const afterRecoveryWrite = saveState(
    storage,
    loaded.state,
    "2026-12-01T12:01:00.000Z",
  );
  assert.equal(JSON.parse(storage.getItem(BACKUP_KEY)).schemaVersion, 1);
});

test("save writes a previous snapshot to backup and future imports do not overwrite it", () => {
  const storage = new MemoryStorage();
  let state = createInitialState(world);
  state = saveState(storage, state, "2026-12-01T11:00:00.000Z");
  const first = storage.getItem(SAVE_KEY);
  state.flags["example-state"] = true;
  saveState(storage, state, "2026-12-01T11:01:00.000Z");
  assert.equal(storage.getItem(BACKUP_KEY), first);
  const before = storage.getItem(SAVE_KEY);
  const imported = importSave(
    JSON.stringify({ schemaVersion: 99 }),
    storage,
    world,
  );
  assert.equal(imported.ok, false);
  assert.equal(imported.reason, "future-version");
  assert.equal(storage.getItem(SAVE_KEY), before);
});

test("future-version primary saves are preserved and opened read-only", () => {
  const storage = new MemoryStorage();
  const future = JSON.stringify({
    schemaVersion: 9,
    currentSceneId: world.startingSceneId,
    futureField: "keep-me",
  });
  storage.setItem(SAVE_KEY, future);
  const loaded = loadSave(storage, world, "2026-12-01T12:00:00.000Z");
  assert.equal(loaded.readOnly, true);
  assert.equal(loaded.warning, "future-version");
  assert.equal(storage.getItem(SAVE_KEY), future);
  assert.ok(storage.getItem(RECOVERY_KEY));
});

test("reset clears only the game save namespace", () => {
  const storage = new MemoryStorage();
  for (const key of [SAVE_KEY, BACKUP_KEY, RECOVERY_KEY])
    storage.setItem(key, "game-data");
  storage.setItem("jihanki.receipts.v1", "archive-receipt");
  storage.setItem("jihanki.collection.v1", "archive-collection");
  const result = resetSave(storage, world);
  assert.deepEqual(result.clearedKeys, [SAVE_KEY, BACKUP_KEY, RECOVERY_KEY]);
  assert.equal(storage.getItem(SAVE_KEY), null);
  assert.equal(storage.getItem("jihanki.receipts.v1"), "archive-receipt");
  assert.equal(storage.getItem("jihanki.collection.v1"), "archive-collection");
});
