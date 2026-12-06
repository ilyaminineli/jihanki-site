import test from "node:test";
import assert from "node:assert/strict";
import {
  CABINET_GAME_ACTIONS,
  resolveCabinetGameAction,
} from "../js/game/action-map.mjs";

const world = {
  archiveConnections: [
    {
      id: "uno-misaki-two-views",
      endpointRecordIds: ["photo-251", "photo-206"],
    },
    {
      id: "uno-misaki-field-to-work",
      endpointRecordIds: ["daily-2026-07-25", "sound-12", "tunnel"],
    },
  ],
};

function context(overrides = {}) {
  return {
    sceneId: "cabinet-forecourt",
    currentPanel: null,
    panelReturnPanel: null,
    focusedRecordId: null,
    snapshot: { viewedArchiveRecordIds: [], confirmedArchiveConnectionIds: [] },
    world,
    ...overrides,
  };
}

test("the physical bank exposes the same eight ordered verbs in every scene", () => {
  assert.deepEqual(
    CABINET_GAME_ACTIONS.map((action) => action.id),
    [
      "inspect",
      "follow",
      "listen",
      "compare",
      "locate",
      "preserve",
      "context",
      "return",
    ],
  );
  assert.deepEqual(
    CABINET_GAME_ACTIONS.map((action) => action.label),
    [
      "INSPECT",
      "FOLLOW",
      "LISTEN",
      "COMPARE",
      "LOCATE",
      "PRESERVE",
      "CONTEXT",
      "RETURN",
    ],
  );
  for (const action of CABINET_GAME_ACTIONS) {
    assert.ok(action.accessibleName.startsWith(action.label + " — "));
    assert.ok(action.glyph);
  }
});

test("Forecourt resolves stable verbs to the authored machine and archive targets", () => {
  assert.equal(
    resolveCabinetGameAction("inspect", context()).target,
    "cabinet-face",
  );
  assert.equal(
    resolveCabinetGameAction("follow", context()).target,
    "service-seam",
  );
  assert.equal(
    resolveCabinetGameAction("listen", context()).target,
    "forecourt-hum",
  );
  assert.equal(
    resolveCabinetGameAction("compare", context()).target,
    "archive-thread-entry",
  );
  assert.equal(resolveCabinetGameAction("locate", context()).kind, "locate");
  assert.equal(
    resolveCabinetGameAction("preserve", context()).recordId,
    "photo-02",
  );
  assert.equal(resolveCabinetGameAction("context", context()).panel, "context");
  assert.equal(
    resolveCabinetGameAction("return", context()).kind,
    "unavailable",
  );
});

test("Return Channel keeps the same verbs and preserves required puzzle tools as Context actions", () => {
  const state = context({ sceneId: "machine-interior" });
  assert.equal(
    resolveCabinetGameAction("inspect", state).target,
    "relay-plate",
  );
  assert.equal(resolveCabinetGameAction("listen", state).target, "return-pipe");
  assert.equal(
    resolveCabinetGameAction("compare", state).target,
    "three-cut-marks",
  );
  assert.equal(
    resolveCabinetGameAction("follow", state).kind,
    "archive-record",
  );
  assert.equal(resolveCabinetGameAction("follow", state).recordId, "photo-02");
  assert.equal(
    resolveCabinetGameAction("preserve", state).recordId,
    "photo-02",
  );
  assert.equal(
    resolveCabinetGameAction("return", state).target,
    "channel-return",
  );
  assert.deepEqual(
    resolveCabinetGameAction("context", state).tools.map((tool) => tool.target),
    ["slip-slot", "cooling-switch", "pulse-cycle-selector"],
  );
});

test("Memory Weave INSPECT starts at the first unread endpoint and FOLLOW advances the same relationship", () => {
  const initial = context({ sceneId: "memory-weave" });
  assert.equal(
    resolveCabinetGameAction("inspect", initial).target,
    "thread-photo-portal",
  );
  assert.equal(resolveCabinetGameAction("follow", initial).kind, "unavailable");

  const afterFirst = context({
    sceneId: "memory-weave",
    focusedRecordId: "photo-251",
    snapshot: {
      viewedArchiveRecordIds: ["photo-251"],
      confirmedArchiveConnectionIds: [],
    },
  });
  assert.equal(
    resolveCabinetGameAction("follow", afterFirst).target,
    "thread-photo-interior",
  );
  assert.equal(
    resolveCabinetGameAction("inspect", afterFirst).target,
    "thread-photo-portal",
  );
  assert.equal(
    resolveCabinetGameAction("compare", afterFirst).kind,
    "unavailable",
  );

  const ready = context({
    sceneId: "memory-weave",
    focusedRecordId: "photo-206",
    snapshot: {
      viewedArchiveRecordIds: ["photo-251", "photo-206"],
      confirmedArchiveConnectionIds: [],
    },
  });
  assert.equal(
    resolveCabinetGameAction("compare", ready).target,
    "connect-tunnel-views",
  );
});

test("Memory Weave advances to its next connection only after the current one is confirmed", () => {
  const state = context({
    sceneId: "memory-weave",
    snapshot: {
      viewedArchiveRecordIds: ["photo-251", "photo-206"],
      confirmedArchiveConnectionIds: ["uno-misaki-two-views"],
    },
  });
  assert.equal(
    resolveCabinetGameAction("inspect", state).target,
    "thread-diary",
  );
  assert.equal(resolveCabinetGameAction("compare", state).kind, "unavailable");
});

test("RETURN takes a user one level back from panels before leaving the active scene", () => {
  const child = context({
    sceneId: "machine-interior",
    currentPanel: "notebook",
    panelReturnPanel: "context",
  });
  assert.deepEqual(resolveCabinetGameAction("return", child), {
    id: "return",
    kind: "return-panel",
    panel: "context",
  });
  const hub = context({ sceneId: "machine-interior", currentPanel: "context" });
  assert.equal(resolveCabinetGameAction("return", hub).kind, "return-scene");
  const weave = context({ sceneId: "memory-weave" });
  assert.equal(
    resolveCabinetGameAction("return", weave).target,
    "return-from-memory-weave",
  );
});

test("CONTEXT returns utility panels to the shared hub without changing the scene", () => {
  const state = context({ sceneId: "memory-weave", currentPanel: "pocket" });
  assert.equal(resolveCabinetGameAction("context", state).kind, "panel");
  assert.equal(resolveCabinetGameAction("context", state).panel, "context");
  const hub = context({ sceneId: "memory-weave", currentPanel: "context" });
  assert.equal(resolveCabinetGameAction("context", hub).kind, "noop");
});

test("PRESERVE targets the focused record in Memory Weave and writes only to visitor Museum storage", () => {
  const state = context({
    sceneId: "memory-weave",
    focusedRecordId: "sound-12",
  });
  const action = resolveCabinetGameAction("preserve", state);
  assert.equal(action.kind, "preserve");
  assert.equal(action.recordId, "sound-12");
  assert.equal(action.storage, "visitor-museum");
});

test("unknown or contextually unavailable actions fail closed", () => {
  assert.equal(
    resolveCabinetGameAction("unknown", context()).kind,
    "unavailable",
  );
  assert.equal(
    resolveCabinetGameAction("follow", context({ sceneId: "machine-interior" }))
      .kind,
    "archive-record",
  );
  assert.equal(
    resolveCabinetGameAction(
      "inspect",
      context({
        sceneId: "memory-weave",
        snapshot: {
          viewedArchiveRecordIds: [
            "photo-251",
            "photo-206",
            "daily-2026-07-25",
            "sound-12",
            "tunnel",
          ],
          confirmedArchiveConnectionIds: [
            "uno-misaki-two-views",
            "uno-misaki-field-to-work",
          ],
        },
      }),
    ).kind,
    "unavailable",
  );
});

test("Context tools expose current relay and pipe-cycle state without leaving the panel", () => {
  const state = context({
    sceneId: "machine-interior",
    snapshot: {
      inventory: [{ id: "obj-carbon-slip" }],
      flags: { "cooling-relay-on": true, "three-pulse-cycle-selected": true },
    },
  });
  const tools = resolveCabinetGameAction("context", state).tools;
  assert.match(
    tools.find((tool) => tool.target === "cooling-switch").reason,
    /VIBRATING/,
  );
  assert.match(
    tools.find((tool) => tool.target === "pulse-cycle-selector").reason,
    /THREE \/ REST/,
  );
});
