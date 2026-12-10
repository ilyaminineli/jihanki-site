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
          hotspots: [
            { id: "relay-plate", action: "inspect", label: "Relay plate" },
            { id: "return-pipe", action: "listen", label: "Return pipe" },
            {
              id: "paper-slot",
              action: "use",
              requiredObjectId: "paper",
              label: "Paper slot",
            },
          ],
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
        useTargets: ["paper-slot"],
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

function legacySnapshot(overrides = {}) {
  return {
    schemaVersion: 1,
    currentSceneId: "interior",
    visitedSceneIds: ["cabinet", "interior"],
    inventoryObjectIds: ["paper"],
    inspectedObjectIds: ["paper"],
    inspectedSpotIds: ["relay-plate"],
    heardSpotIds: ["return-pipe"],
    usedSpotIds: ["paper-slot"],
    waitedSpotIds: [],
    viewedArchiveRecordIds: [],
    flags: { "paper-seated": true },
    questStates: {},
    notebookEntries: [
      {
        id: "field-001",
        type: "visitor-impression",
        truthLayer: "interpretive",
        text: "The return channel seems to remember pressure.",
        sourceRecordIds: [],
        createdAt: "2026-12-01T11:00:00.000Z",
      },
    ],
    settings: { reducedMotion: true },
    eventLog: [
      {
        type: "object-used",
        detail: { objectId: "paper", spotId: "paper-slot" },
        at: "2026-12-01T11:01:00.000Z",
      },
    ],
    ...overrides,
  };
}

test("compatible legacy ESM saves migrate once and keep the original keys untouched", async () => {
  const api = await apiPromise;
  const storage = new MemoryStorage();
  const legacy = JSON.stringify(legacySnapshot());
  storage.setItem("jihanki.game.save.v1", legacy);

  const engine = api.create({ ...definition(), storage });
  const snapshot = engine.getSnapshot();
  assert.equal(snapshot.currentSceneId, "interior");
  assert.deepEqual(plain(snapshot.visitedSceneIds), ["cabinet", "interior"]);
  assert.deepEqual(plain(snapshot.inventoryObjectIds), ["paper"]);
  assert.ok(snapshot.inspectedHotspotIds.includes("relay-plate"));
  assert.ok(snapshot.heardHotspotIds.includes("return-pipe"));
  assert.deepEqual(plain(snapshot.usedObjectTargets), [
    { objectId: "paper", targetId: "paper-slot" },
  ]);
  assert.equal(snapshot.notebookEntries[0].kind, "visitor-impression");
  assert.equal(
    snapshot.notebookEntries[0].text,
    "The return channel seems to remember pressure.",
  );
  assert.equal(snapshot.settings.reducedMotion, true);
  assert.equal(snapshot.persistence.loadedFrom, "legacy-primary");
  assert.equal(storage.getItem("jihanki.game.save.v1"), legacy);
  assert.ok(storage.getItem("jihanki.game-engine.save.v1"));
  const receipt = JSON.parse(
    storage.getItem("jihanki.game-engine.legacy-esm-import.v1"),
  );
  assert.equal(receipt.status, "migrated");
  assert.equal(receipt.source, "primary");
  assert.equal(receipt.dropped.inspectedObjectIds, 1);

  engine.reset();
  const afterReset = api.create({ ...definition(), storage }).getSnapshot();
  assert.equal(afterReset.currentSceneId, "cabinet");
  assert.equal(afterReset.persistence.loadedFrom, "new");
  assert.equal(storage.getItem("jihanki.game.save.v1"), legacy);
});

test("legacy completed prerequisite state is downgraded to ready when the current solution condition is unproven", async () => {
  const api = await apiPromise;
  const storage = new MemoryStorage();
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const legacy = {
    schemaVersion: 1,
    currentSceneId: "machine-interior",
    visitedSceneIds: ["cabinet-forecourt", "machine-interior"],
    inventoryObjectIds: ["obj-carbon-slip", "obj-return-rubbing"],
    inspectedObjectIds: [],
    inspectedSpotIds: ["relay-plate"],
    heardSpotIds: ["return-pipe"],
    usedSpotIds: ["slip-slot"],
    waitedSpotIds: [],
    viewedArchiveRecordIds: [],
    flags: {
      "carbon-slip-seated": true,
      "cooling-relay-on": true,
    },
    questStates: {
      "quest-three-marks": {
        status: "complete",
        completedAt: "2026-12-01T11:02:00.000Z",
        rewardGranted: true,
      },
    },
    notebookEntries: [],
    settings: { reducedMotion: false },
    eventLog: [],
  };
  storage.setItem("jihanki.game.save.v1", JSON.stringify(legacy));

  const engine = api.create({ world, storage });
  const snapshot = engine.getSnapshot();
  assert.equal(snapshot.questProgress["quest-three-marks"].status, "ready");
  assert.equal(
    snapshot.questProgress["quest-three-marks"].rewardGranted,
    false,
  );
  assert.equal(snapshot.questProgress["quest-three-marks"].completedAt, null);
  assert.ok(snapshot.inventoryObjectIds.includes("obj-return-rubbing"));
  assert.notEqual(snapshot.flags["three-pulse-cycle-selected"], true);
  assert.equal(snapshot.persistence.loadedFrom, "legacy-primary");
});

test("legacy backup is used when its primary is corrupt and both legacy keys remain unchanged", async () => {
  const api = await apiPromise;
  const storage = new MemoryStorage();
  const corrupt = "{broken-legacy-primary";
  const backup = JSON.stringify(
    legacySnapshot({ currentSceneId: "cabinet", visitedSceneIds: ["cabinet"] }),
  );
  storage.setItem("jihanki.game.save.v1", corrupt);
  storage.setItem("jihanki.game.save.backup.v1", backup);

  const engine = api.create({ ...definition(), storage });
  assert.equal(engine.getSnapshot().currentSceneId, "cabinet");
  assert.equal(engine.getSnapshot().persistence.loadedFrom, "legacy-backup");
  assert.equal(engine.getSnapshot().persistence.recovered, true);
  assert.equal(storage.getItem("jihanki.game.save.v1"), corrupt);
  assert.equal(storage.getItem("jihanki.game.save.backup.v1"), backup);
  assert.equal(
    JSON.parse(storage.getItem("jihanki.game-engine.legacy-esm-import.v1"))
      .source,
    "backup",
  );
});

test("unsupported legacy saves are preserved and never re-imported after reset", async () => {
  const api = await apiPromise;
  const storage = new MemoryStorage();
  const future = JSON.stringify(legacySnapshot({ schemaVersion: 9 }));
  storage.setItem("jihanki.game.save.v1", future);

  const engine = api.create({ ...definition(), storage });
  assert.equal(
    engine.getSnapshot().persistence.loadWarning,
    "legacy-save-preserved",
  );
  assert.equal(engine.getSnapshot().currentSceneId, "cabinet");
  assert.equal(storage.getItem("jihanki.game.save.v1"), future);
  assert.equal(
    JSON.parse(storage.getItem("jihanki.game-engine.legacy-esm-import.v1"))
      .status,
    "preserved-unmigrated",
  );

  const reloadedBeforeReset = api
    .create({ ...definition(), storage })
    .getSnapshot();
  assert.equal(
    reloadedBeforeReset.persistence.loadWarning,
    "legacy-save-preserved",
  );

  engine.reset();
  const afterReset = api.create({ ...definition(), storage }).getSnapshot();
  assert.equal(afterReset.currentSceneId, "cabinet");
  assert.equal(afterReset.persistence.loadWarning, null);
  assert.equal(
    JSON.parse(storage.getItem("jihanki.game-engine.legacy-esm-import.v1"))
      .status,
    "preserved-after-user-reset",
  );
  assert.equal(storage.getItem("jihanki.game.save.v1"), future);
});

test("an existing production save always wins over a legacy ESM save", async () => {
  const api = await apiPromise;
  const storage = new MemoryStorage();
  const current = api.create({ ...definition(), storage });
  current.collect("paper");
  const currentRaw = storage.getItem("jihanki.game-engine.save.v1");
  const legacy = JSON.stringify(
    legacySnapshot({
      currentSceneId: "interior",
      visitedSceneIds: ["cabinet", "interior"],
    }),
  );
  storage.setItem("jihanki.game.save.v1", legacy);

  const reloaded = api.create({ ...definition(), storage });
  assert.equal(reloaded.getSnapshot().currentSceneId, "cabinet");
  assert.equal(reloaded.getSnapshot().persistence.loadedFrom, "primary");
  assert.equal(storage.getItem("jihanki.game-engine.save.v1"), currentRaw);
  assert.equal(storage.getItem("jihanki.game.save.v1"), legacy);
  assert.equal(
    JSON.parse(storage.getItem("jihanki.game-engine.legacy-esm-import.v1"))
      .status,
    "skipped-existing-production-save",
  );
});

test("import rejects malformed envelope metadata without changing current save or backup", async () => {
  const api = await apiPromise;
  const storage = new MemoryStorage();
  const engine = api.create({ ...definition(), storage });
  engine.collect("paper");
  engine.save();
  const beforeSave = storage.getItem("jihanki.game-engine.save.v1");
  const beforeBackup = storage.getItem("jihanki.game-engine.backup.v1");
  const valid = JSON.parse(engine.exportSave());

  const invalidEnvelopes = [
    { ...valid, format: "other-format" },
    { ...valid, schemaVersion: "not-a-version" },
    { ...valid, worldId: "another-world" },
    { ...valid, state: [] },
    { ...valid, state: { ...valid.state, schemaVersion: 99 } },
  ];

  for (const [index, invalid] of invalidEnvelopes.entries()) {
    const result = engine.importSave(invalid);
    assert.equal(
      result.accepted,
      false,
      "invalid envelope " +
        index +
        " must be rejected: " +
        JSON.stringify(invalid),
    );
    assert.equal(storage.getItem("jihanki.game-engine.save.v1"), beforeSave);
    assert.equal(
      storage.getItem("jihanki.game-engine.backup.v1"),
      beforeBackup,
    );
    assert.deepEqual(plain(engine.getSnapshot().inventoryObjectIds), ["paper"]);
  }
});

test("import validates the persistent projection before commit and preserves the active save on rejection", async () => {
  const api = await apiPromise;
  const storage = new MemoryStorage();
  const engine = api.create({ ...definition(), storage });
  engine.collect("paper");
  engine.save();
  const beforeSave = storage.getItem("jihanki.game-engine.save.v1");
  const beforeBackup = storage.getItem("jihanki.game-engine.backup.v1");
  const invalid = JSON.parse(engine.exportSave());
  invalid.state.visitedSceneIds = ["cabinet", "unknown-scene"];
  const result = engine.importSave(invalid);
  assert.equal(result.accepted, false);
  assert.equal(storage.getItem("jihanki.game-engine.save.v1"), beforeSave);
  assert.equal(storage.getItem("jihanki.game-engine.backup.v1"), beforeBackup);
  assert.deepEqual(plain(engine.getSnapshot().inventoryObjectIds), ["paper"]);
});

test("export includes only persistent inventory and remains importable", async () => {
  const api = await apiPromise;
  const storage = new MemoryStorage();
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
  engine.collect("paper");
  engine.collect("temporary-token");
  const exported = JSON.parse(engine.exportSave());
  assert.deepEqual(plain(exported.state.inventoryObjectIds), ["paper"]);
  assert.equal(engine.importSave(exported).accepted, true);
  assert.deepEqual(plain(engine.getSnapshot().inventoryObjectIds), ["paper"]);
});
