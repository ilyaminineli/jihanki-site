import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  resolveCabinetTraceActions,
  resolveCabinetTraceLabel,
  resolveCabinetTraceSymbol,
} from "../js/game/action-map.mjs";
import vm from "node:vm";

const world = JSON.parse(
  await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
);

function scene(id) {
  const value = world.scenes.find((item) => item.id === id);
  assert.ok(value, "the authored scene exists: " + id);
  return value;
}

function sceneDisplay(id) {
  const value = scene(id);
  return { ...value, sceneId: value.id };
}

test("Cabinet Forecourt trace actions fill B1–B6 in the authored priority order", () => {
  assert.deepEqual(
    resolveCabinetTraceActions(sceneDisplay("cabinet-forecourt")).map(
      (spot) => spot.id,
    ),
    [
      "photo-two",
      "forecourt-hum",
      "service-seam",
      "archive-thread-entry",
      "cabinet-face",
      "pickup-tray",
    ],
  );
});

test("Return Channel trace actions fill B1–B7 in the authored priority order", () => {
  assert.deepEqual(
    resolveCabinetTraceActions(sceneDisplay("machine-interior")).map(
      (spot) => spot.id,
    ),
    [
      "slip-slot",
      "relay-plate",
      "return-pipe",
      "cooling-switch",
      "pulse-cycle-selector",
      "three-cut-marks",
      "channel-return",
    ],
  );
});

test("Memory Weave trace actions fill all eight physical slots in the authored priority order", () => {
  assert.deepEqual(
    resolveCabinetTraceActions(sceneDisplay("memory-weave")).map(
      (spot) => spot.id,
    ),
    [
      "thread-photo-portal",
      "thread-photo-interior",
      "thread-diary",
      "thread-bell",
      "thread-work",
      "connect-tunnel-views",
      "connect-field-work",
      "return-from-memory-weave",
    ],
  );
});

test("trace action ordering does not mutate the scene definition", () => {
  const value = scene("memory-weave");
  const before = value.spots.map((spot) => spot.id);
  resolveCabinetTraceActions({ ...value, sceneId: value.id });
  assert.deepEqual(
    value.spots.map((spot) => spot.id),
    before,
  );
});

test("unknown scenes still receive a stable spatial order and no more than eight slots", () => {
  const display = {
    sceneId: "future-scene",
    spots: [
      { id: "right", position: { x: 80, y: 30 } },
      { id: "lower-left", position: { x: 20, y: 70 } },
      { id: "upper-left", position: { x: 20, y: 10 } },
      { id: "lower-right", position: { x: 80, y: 80 } },
      { id: "centre", position: { x: 50, y: 50 } },
      { id: "extra-1", position: { x: 25, y: 10 } },
      { id: "extra-2", position: { x: 30, y: 10 } },
      { id: "extra-3", position: { x: 35, y: 10 } },
      { id: "extra-4", position: { x: 40, y: 10 } },
    ],
  };
  assert.deepEqual(
    resolveCabinetTraceActions(display).map((spot) => spot.id),
    [
      "upper-left",
      "lower-left",
      "extra-1",
      "extra-2",
      "extra-3",
      "extra-4",
      "centre",
      "right",
    ],
  );
});

test("physical B1–B8 labels are compact uppercase names and preserve full world descriptions", () => {
  const labels = [
    ["photo-two", "PHOTO-02"],
    ["forecourt-hum", "IDLE SIGNAL"],
    ["service-seam", "RETURN SEAM"],
    ["archive-thread-entry", "ARCHIVE LINK"],
    ["cabinet-face", "CABINET FACE"],
    ["pickup-tray", "PICKUP TRAY"],
    ["slip-slot", "CARBON SLIP"],
    ["relay-plate", "RELAY PLATE"],
    ["return-pipe", "RETURN PIPE"],
    ["cooling-switch", "COOL RELAY"],
    ["pulse-cycle-selector", "PIPE CYCLE"],
    ["three-cut-marks", "THREE MARKS"],
    ["channel-return", "RETURN"],
    ["thread-photo-portal", "PORTAL"],
    ["thread-photo-interior", "INTERIOR"],
    ["thread-diary", "DIARY"],
    ["thread-bell", "BELL"],
    ["thread-work", "TUNNEL"],
    ["connect-tunnel-views", "VIEWS"],
    ["connect-field-work", "FIELD"],
    ["return-from-memory-weave", "RETURN"],
  ];
  for (const [id, label] of labels) {
    const authoredSpot = [
      ...scene("cabinet-forecourt").spots,
      ...scene("machine-interior").spots,
      ...scene("memory-weave").spots,
    ].find((spot) => spot.id === id);
    assert.ok(authoredSpot, id + " must exist in world data");
    assert.equal(resolveCabinetTraceLabel(authoredSpot), label);
    assert.equal(label, label.toUpperCase());
    assert.ok(
      label.length <= 12,
      id + " must fit the wider physical bay field",
    );
    if (id.startsWith("thread-") || id.startsWith("connect-")) {
      assert.ok(label.length <= 8, id + " must fit its Memory Weave slot");
    }
  }
  const memoryWeaveDescriptions = new Map([
    ["thread-photo-portal", "Open the named tunnel portal photograph"],
    [
      "thread-photo-interior",
      "Open the illuminated tunnel interior photograph",
    ],
    ["thread-diary", "Open the 25 July field diary"],
    ["thread-bell", "Open the bicycle-bell recording"],
    ["thread-work", "Open the TUNNEL audiovisual work"],
    ["connect-tunnel-views", "Preserve the two-view relationship"],
    ["connect-field-work", "Preserve the field-to-work relationship"],
  ]);
  for (const [id, description] of memoryWeaveDescriptions) {
    const authoredSpot = scene("memory-weave").spots.find(
      (spot) => spot.id === id,
    );
    assert.equal(authoredSpot.label, description);
  }
  assert.equal(
    resolveCabinetTraceLabel({ id: "future-hotspot", shortLabel: "new clue" }),
    "NEW CLUE",
  );
  assert.equal(
    scene("cabinet-forecourt").spots.find((spot) => spot.id === "photo-two")
      .label,
    "Open the documentary photograph",
    "the authored description remains unchanged for reading and accessible descriptions",
  );
  assert.equal(
    resolveCabinetTraceSymbol(
      scene("cabinet-forecourt").spots.find(
        (spot) => spot.id === "service-seam",
      ),
    ),
    "↪",
  );
  assert.equal(
    resolveCabinetTraceSymbol(
      scene("cabinet-forecourt").spots.find(
        (spot) => spot.id === "archive-thread-entry",
      ),
    ),
    "⛓",
  );
  assert.equal(
    resolveCabinetTraceSymbol(
      scene("machine-interior").spots.find(
        (spot) => spot.id === "channel-return",
      ),
    ),
    "↩",
  );
  assert.equal(
    resolveCabinetTraceSymbol(
      scene("memory-weave").spots.find(
        (spot) => spot.id === "return-from-memory-weave",
      ),
    ),
    "↩",
  );
  assert.equal(
    resolveCabinetTraceSymbol(
      scene("cabinet-forecourt").spots.find((spot) => spot.id === "photo-two"),
    ),
    "",
  );
});

test("Return Seam and Archive Link both enter their declared scenes and return without losing visits", async () => {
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
  const context = vm.createContext({ console, localStorage: storage });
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
  const engine = context.JIHANKI_GAME_ENGINE.create({ world, storage });

  const seam = engine.performAction("service-seam");
  assert.equal(
    seam.accepted,
    true,
    "B3 / RETURN SEAM must enter Return Channel",
  );
  assert.equal(engine.getSnapshot().machineDisplay.sceneId, "machine-interior");
  const seamReturn = engine.performAction("channel-return");
  assert.equal(seamReturn.accepted, true);
  assert.equal(
    engine.getSnapshot().machineDisplay.sceneId,
    "cabinet-forecourt",
  );

  const archiveLink = engine.performAction("archive-thread-entry");
  assert.equal(
    archiveLink.accepted,
    true,
    "B4 / ARCHIVE LINK must enter Memory Weave",
  );
  assert.equal(engine.getSnapshot().machineDisplay.sceneId, "memory-weave");
  const archiveReturn = engine.performAction("return-from-memory-weave");
  assert.equal(archiveReturn.accepted, true);
  const finalSnapshot = engine.getSnapshot();
  assert.equal(finalSnapshot.machineDisplay.sceneId, "cabinet-forecourt");
  assert.ok(finalSnapshot.visitedSceneIds.includes("machine-interior"));
  assert.ok(finalSnapshot.visitedSceneIds.includes("memory-weave"));
});
