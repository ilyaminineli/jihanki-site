import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolveCabinetTraceActions } from "../js/game/action-map.mjs";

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
    resolveCabinetTraceActions(sceneDisplay("cabinet-forecourt")).map((spot) => spot.id),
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
    resolveCabinetTraceActions(sceneDisplay("machine-interior")).map((spot) => spot.id),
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
    resolveCabinetTraceActions(sceneDisplay("memory-weave")).map((spot) => spot.id),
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
  assert.deepEqual(value.spots.map((spot) => spot.id), before);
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
