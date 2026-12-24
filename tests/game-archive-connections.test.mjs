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

test("Memory Weave supports visual-first and field-work-first routes without lowering either evidence gate", async () => {
  const routes = [
    {
      name: "visual-first",
      openingOrder: ["photo-251", "photo-206"],
      firstConnection: "uno-misaki-two-views",
      firstEndpoints: ["photo-251", "photo-206"],
      secondConnection: "uno-misaki-field-to-work",
      secondEndpoints: ["daily-2026-07-25", "sound-12", "tunnel"],
      remainingOrder: ["daily-2026-07-25", "sound-12", "tunnel"],
    },
    {
      name: "field-work-first",
      openingOrder: ["daily-2026-07-25", "sound-12", "tunnel"],
      firstConnection: "uno-misaki-field-to-work",
      firstEndpoints: ["daily-2026-07-25", "sound-12", "tunnel"],
      secondConnection: "uno-misaki-two-views",
      secondEndpoints: ["photo-251", "photo-206"],
      remainingOrder: ["photo-206", "photo-251"],
    },
  ];

  for (const route of routes) {
    const { api, world, storage } = await setup();
    const engine = api.create({ world, storage });

    const premature = engine.connectArchiveRecords(route.firstConnection);
    assert.equal(
      premature.accepted,
      false,
      route.name +
        " cannot confirm a connection before any endpoint is reviewed",
    );
    assert.equal(premature.reason, "connection-evidence-not-reviewed");

    for (const id of route.openingOrder) {
      const viewed = engine.viewArchiveRecord(id);
      assert.equal(viewed.accepted, true, route.name + " must open " + id);
    }

    const first = engine.connectArchiveRecords(route.firstConnection);
    assert.equal(
      first.accepted,
      true,
      route.name + " first relationship should be evidence-ready",
    );
    assert.equal(first.result.connectionId, route.firstConnection);

    const secondTooEarly = engine.connectArchiveRecords(route.secondConnection);
    assert.equal(
      secondTooEarly.accepted,
      false,
      route.name +
        " must not confirm the other relationship before its own endpoints are reviewed",
    );
    assert.equal(secondTooEarly.reason, "connection-evidence-not-reviewed");

    for (const id of route.remainingOrder) {
      const viewed = engine.viewArchiveRecord(id);
      assert.equal(viewed.accepted, true, route.name + " must open " + id);
    }
    const second = engine.connectArchiveRecords(route.secondConnection);
    assert.equal(
      second.accepted,
      true,
      route.name + " second relationship should be evidence-ready",
    );
    assert.equal(second.result.connectionId, route.secondConnection);

    const snapshot = engine.getSnapshot();
    assert.deepEqual(
      Array.from(snapshot.viewedArchiveRecordIds).sort(),
      [
        "daily-2026-07-25",
        "photo-206",
        "photo-251",
        "sound-12",
        "tunnel",
      ].sort(),
      route.name + " must remain within the existing five canonical sources",
    );
    assert.deepEqual(
      Array.from(snapshot.confirmedArchiveConnectionIds).sort(),
      ["uno-misaki-field-to-work", "uno-misaki-two-views"].sort(),
      route.name + " must resolve the same two evidence-gated connections",
    );

    const restored = api.create({ world, storage });
    const restoredSnapshot = restored.getSnapshot();
    assert.deepEqual(
      Array.from(restoredSnapshot.confirmedArchiveConnectionIds).sort(),
      ["uno-misaki-field-to-work", "uno-misaki-two-views"].sort(),
      route.name +
        " must preserve both connection confirmations through a new engine instance",
    );
    for (const endpoints of [route.firstEndpoints, route.secondEndpoints]) {
      const note = restoredSnapshot.notebookEntries.find(
        (entry) =>
          entry.kind === "connection-discovery" &&
          JSON.stringify(Array.from(entry.sourceRecordIds)) ===
            JSON.stringify(endpoints),
      );
      assert.ok(
        note,
        route.name + " must retain each connection's exact endpoint provenance",
      );
    }
  }
});

test("reviewing all five Memory Weave sources does not preserve either relationship", async () => {
  const { api, world, storage } = await setup();
  const engine = api.create({ world, storage });
  for (const recordId of [
    "photo-251",
    "photo-206",
    "daily-2026-07-25",
    "sound-12",
    "tunnel",
  ]) {
    assert.equal(engine.viewArchiveRecord(recordId).accepted, true);
  }
  const snapshot = engine.getSnapshot();
  assert.deepEqual(Array.from(snapshot.viewedArchiveRecordIds).sort(), [
    "daily-2026-07-25",
    "photo-206",
    "photo-251",
    "sound-12",
    "tunnel",
  ]);
  assert.deepEqual(Array.from(snapshot.confirmedArchiveConnectionIds), []);
  assert.equal(
    snapshot.notebookEntries.some(
      (entry) => entry.kind === "connection-discovery",
    ),
    false,
  );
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
