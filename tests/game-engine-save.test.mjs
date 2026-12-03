import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const plain = (value) => JSON.parse(JSON.stringify(value));

const apiPromise = (async () => {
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
  return context.JIHANKI_GAME_ENGINE;
})();

function definition() {
  return {
    world: {
      id: "save-test",
      startingSceneId: "cabinet",
      scenes: [
        {
          id: "cabinet",
          title: "Cabinet",
          truthLayer: "fictional",
          exits: ["interior"],
          hotspots: [{ id: "slip", action: "collect", objectId: "paper" }],
        },
        {
          id: "interior",
          title: "Interior",
          truthLayer: "fictional",
          exits: ["cabinet"],
          hotspots: [],
        },
      ],
    },
    objects: [
      {
        id: "paper",
        name: "Paper",
        description: "A slip.",
        truthLayer: "fictional",
        sourceRecordIds: [],
        inspectionText: "A slip.",
        persistent: true,
        useTargets: [],
        sceneId: "cabinet",
      },
    ],
    quests: [],
  };
}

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

test("save persists across engine instances in a distinct namespaced key", async () => {
  const api = await apiPromise,
    storage = new MemoryStorage();
  const engine = api.create({ ...definition(), storage });
  engine.collect("paper");
  engine.enterScene("interior");
  assert.equal(engine.save().accepted, true);
  assert.ok(storage.getItem("jihanki.game-engine.save.v1"));
  assert.equal(storage.getItem("jihanki.game.save.v1"), null);
  assert.equal(storage.getItem("jihanki.collection.v1"), null);
  const reloaded = api.create({ ...definition(), storage });
  assert.equal(reloaded.getSnapshot().currentSceneId, "interior");
  assert.deepEqual(plain(reloaded.getSnapshot().inventoryObjectIds), ["paper"]);
});

test("export and validated import preserve state without changing archive keys", async () => {
  const api = await apiPromise,
    storage = new MemoryStorage();
  const engine = api.create({ ...definition(), storage });
  engine.collect("paper");
  const exported = engine.exportSave();
  storage.setItem("jihanki.collection.v1", "unchanged");
  engine.reset();
  const imported = engine.importSave(exported);
  assert.equal(imported.accepted, true);
  assert.deepEqual(plain(imported.snapshot.inventoryObjectIds), ["paper"]);
  assert.equal(storage.getItem("jihanki.collection.v1"), "unchanged");
  const rejected = engine.importSave("{bad-json");
  assert.equal(rejected.accepted, false);
});

test("corrupt primary is preserved and the last valid backup is restored", async () => {
  const api = await apiPromise,
    storage = new MemoryStorage();
  const first = api.create({ ...definition(), storage });
  first.collect("paper");
  first.save();
  first.enterScene("interior");
  first.save();
  const backup = storage.getItem("jihanki.game-engine.backup.v1");
  assert.ok(backup);
  storage.setItem("jihanki.game-engine.save.v1", "{broken");
  const recovered = api.create({ ...definition(), storage });
  assert.equal(recovered.getSnapshot().currentSceneId, "interior");
  assert.ok(storage.getItem("jihanki.game-engine.recovery.v1"));
  assert.notEqual(storage.getItem("jihanki.game-engine.save.v1"), "{broken");
  assert.equal(storage.getItem("jihanki.game-engine.backup.v1"), backup);
});

test("persistence snapshot reports save-load recovery diagnostics", async () => {
  const api = await apiPromise;

  const corruptOnlyStorage = new MemoryStorage();
  corruptOnlyStorage.setItem("jihanki.game-engine.save.v1", "{broken");
  const freshAfterCorruption = api.create({
    ...definition(),
    storage: corruptOnlyStorage,
  });
  const freshDiagnostics = freshAfterCorruption.getSnapshot().persistence;
  assert.equal(freshDiagnostics.loadedFrom, "new");
  assert.equal(freshDiagnostics.recovered, true);
  assert.equal(freshDiagnostics.loadWarning, "corrupt-json");
  assert.equal(freshDiagnostics.available, true);
  assert.equal(freshDiagnostics.readOnly, false);
  assert.equal(
    JSON.parse(corruptOnlyStorage.getItem("jihanki.game-engine.recovery.v1"))
      .raw,
    "{broken",
  );

  const invalidBackupStorage = new MemoryStorage();
  invalidBackupStorage.setItem(
    "jihanki.game-engine.backup.v1",
    "{broken-backup",
  );
  const freshAfterInvalidBackup = api.create({
    ...definition(),
    storage: invalidBackupStorage,
  });
  const invalidBackupDiagnostics =
    freshAfterInvalidBackup.getSnapshot().persistence;
  assert.equal(invalidBackupDiagnostics.loadedFrom, "new");
  assert.equal(invalidBackupDiagnostics.recovered, true);
  assert.equal(
    invalidBackupDiagnostics.loadWarning,
    "invalid-backup-corrupt-json",
  );
  assert.equal(
    JSON.parse(invalidBackupStorage.getItem("jihanki.game-engine.recovery.v1"))
      .raw,
    "{broken-backup",
  );

  const backupStorage = new MemoryStorage();
  const firstSession = api.create({
    ...definition(),
    storage: backupStorage,
  });
  firstSession.collect("paper");
  firstSession.save();
  // Entering a scene persists automatically and preserves the earlier
  // cabinet state as the last-known-good backup.
  firstSession.enterScene("interior");
  assert.ok(backupStorage.getItem("jihanki.game-engine.backup.v1"));
  backupStorage.setItem("jihanki.game-engine.save.v1", "{broken");

  const restored = api.create({
    ...definition(),
    storage: backupStorage,
  });
  const backupDiagnostics = restored.getSnapshot().persistence;
  assert.equal(backupDiagnostics.loadedFrom, "backup");
  assert.equal(backupDiagnostics.recovered, true);
  assert.equal(backupDiagnostics.loadWarning, "corrupt-json");
  assert.equal(restored.getSnapshot().currentSceneId, "cabinet");
  assert.deepEqual(plain(restored.getSnapshot().inventoryObjectIds), ["paper"]);
});

test("version-zero state migrates while preserving valid scene and inventory", async () => {
  const api = await apiPromise,
    storage = new MemoryStorage();
  storage.setItem(
    "jihanki.game-engine.save.v1",
    JSON.stringify({
      format: "jihanki-game-engine-save",
      schemaVersion: 0,
      worldId: "save-test",
      state: {
        schemaVersion: 0,
        worldId: "save-test",
        currentSceneId: "interior",
        visitedSceneIds: ["cabinet", "interior"],
        inventoryObjectIds: ["paper"],
      },
    }),
  );
  const engine = api.create({ ...definition(), storage });
  assert.equal(engine.getSnapshot().currentSceneId, "interior");
  assert.deepEqual(plain(engine.getSnapshot().inventoryObjectIds), ["paper"]);
  assert.equal(engine.save().accepted, true);
});

test("future-version primary is preserved and the engine opens read-only", async () => {
  const api = await apiPromise,
    storage = new MemoryStorage();
  const future = JSON.stringify({
    format: "jihanki-game-engine-save",
    schemaVersion: 7,
    worldId: "save-test",
    state: {},
  });
  storage.setItem("jihanki.game-engine.save.v1", future);
  const engine = api.create({ ...definition(), storage });
  assert.equal(engine.getSnapshot().persistence.readOnly, true);
  assert.equal(engine.getSnapshot().persistence.loadedFrom, "new");
  assert.equal(engine.getSnapshot().persistence.recovered, true);
  assert.equal(engine.getSnapshot().persistence.loadWarning, "future-version");
  assert.equal(engine.collect("paper").accepted, false);
  assert.equal(engine.save().accepted, false);
  assert.equal(storage.getItem("jihanki.game-engine.save.v1"), future);
  const exported = JSON.parse(engine.exportSave());
  assert.equal(exported.schemaVersion, 7);
  assert.equal(exported.worldId, "save-test");
});

test("reset clears only the engine save namespace", async () => {
  const api = await apiPromise,
    storage = new MemoryStorage();
  for (const key of [
    "jihanki.game-engine.save.v1",
    "jihanki.game-engine.backup.v1",
    "jihanki.game-engine.recovery.v1",
  ]) {
    storage.setItem(key, "x");
  }
  storage.setItem("jihanki.receipts.v1", "receipt");
  storage.setItem("jihanki.collection.v1", "collection");
  const engine = api.create({ ...definition(), storage });
  assert.equal(engine.reset().accepted, true);
  assert.equal(storage.getItem("jihanki.receipts.v1"), "receipt");
  assert.equal(storage.getItem("jihanki.collection.v1"), "collection");
  assert.equal(storage.getItem("jihanki.game-engine.save.v1"), null);
});

test("storage denial falls back to volatile memory without breaking interactions", async () => {
  const api = await apiPromise;
  const denied = {
    getItem() {
      throw new Error("denied");
    },
    setItem() {
      throw new Error("denied");
    },
    removeItem() {
      throw new Error("denied");
    },
  };
  const engine = api.create({ ...definition(), storage: denied });
  assert.equal(engine.getSnapshot().persistence.available, false);
  assert.equal(engine.getSnapshot().persistence.loadedFrom, "new");
  assert.equal(engine.getSnapshot().persistence.recovered, false);
  assert.equal(
    engine.getSnapshot().persistence.loadWarning,
    "storage-unavailable",
  );
  assert.equal(engine.collect("paper").accepted, true);
  assert.deepEqual(plain(engine.getSnapshot().inventoryObjectIds), ["paper"]);
  assert.equal(engine.save().accepted, false);
});

test("non-persistent objects remain in the current session but are omitted from saves and exports", async () => {
  const api = await apiPromise,
    storage = new MemoryStorage();
  const content = definition();
  content.objects.push({
    id: "temporary-token",
    name: "Temporary Token",
    description: "A short-lived token.",
    truthLayer: "fictional",
    sourceRecordIds: [],
    inspectionText: "It will not persist.",
    persistent: false,
    useTargets: [],
    sceneId: "cabinet",
  });
  const engine = api.create({ ...content, storage });
  assert.equal(engine.collect("temporary-token").accepted, true);
  assert.ok(
    engine.getSnapshot().inventoryObjectIds.includes("temporary-token"),
  );
  const exported = JSON.parse(engine.exportSave());
  assert.deepEqual(plain(exported.state.inventoryObjectIds), []);
  const reloaded = api.create({ ...content, storage });
  assert.deepEqual(plain(reloaded.getSnapshot().inventoryObjectIds), []);
});

test("reset on volatile storage does not falsely report persistent storage", async () => {
  const api = await apiPromise;
  const denied = {
    getItem() {
      throw new Error("denied");
    },
    setItem() {
      throw new Error("denied");
    },
    removeItem() {
      throw new Error("denied");
    },
  };
  const engine = api.create({ ...definition(), storage: denied });
  assert.equal(engine.reset().accepted, true);
  assert.equal(engine.getSnapshot().persistence.available, false);
});

test("machine HOME return is persisted without clearing game progress", async () => {
  const api = await apiPromise,
    storage = new MemoryStorage();
  const engine = api.create({ ...definition(), storage });
  engine.collect("paper");
  engine.enterScene("interior");
  const returned = engine.returnToStart();
  assert.equal(returned.accepted, true);
  const reloaded = api.create({ ...definition(), storage });
  assert.equal(reloaded.getSnapshot().currentSceneId, "cabinet");
  assert.deepEqual(plain(reloaded.getSnapshot().inventoryObjectIds), ["paper"]);
  assert.ok(reloaded.getSnapshot().visitedSceneIds.includes("interior"));
});

test("a save for another world is rejected without replacing current progress", async () => {
  const api = await apiPromise,
    storage = new MemoryStorage();
  const engine = api.create({ ...definition(), storage });
  engine.collect("paper");
  const before = storage.getItem("jihanki.game-engine.save.v1");
  const foreign = JSON.parse(engine.exportSave());
  foreign.worldId = "another-world";
  const result = engine.importSave(foreign);
  assert.equal(result.accepted, false);
  assert.equal(storage.getItem("jihanki.game-engine.save.v1"), before);
  assert.deepEqual(plain(engine.getSnapshot().inventoryObjectIds), ["paper"]);
});
