import test from "node:test";
import assert from "node:assert/strict";
import {
  CABINET_GAME_ACTIONS,
  resolveCabinetGameAction,
  resolveCabinetTraceActions,
  resolveCabinetTraceLabel,
  resolveCabinetTraceSymbol,
} from "../js/game/action-map.mjs";

const world = {
  entryArchiveRecordId: "photo-02",
  archiveRecordIds: [
    "photo-02",
    "photo-251",
    "photo-206",
    "daily-2026-07-25",
    "sound-12",
    "tunnel",
  ],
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
  scenes: [
    {
      id: "cabinet-forecourt",
      spots: [
        { id: "cabinet-face", cabinetAction: "inspect" },
        {
          id: "photo-two",
          action: "archive-record",
          archiveRecordId: "photo-02",
        },
        { id: "pickup-tray", action: "collect", objectId: "obj-carbon-slip" },
        { id: "forecourt-hum", cabinetAction: "listen" },
        { id: "service-seam", cabinetAction: "follow" },
        { id: "archive-thread-entry", cabinetAction: "compare" },
      ],
    },
    {
      id: "machine-interior",
      spots: [
        { id: "relay-plate", cabinetAction: "inspect" },
        { id: "return-pipe", cabinetAction: "listen" },
        { id: "slip-slot", action: "use", requiredObjectId: "obj-carbon-slip" },
        {
          id: "cooling-switch",
          action: "operate",
          mechanismId: "return-channel-three-marks",
          mechanismInputId: "cooling-relay-toggle",
          shortLabel: "COOL RELAY",
        },
        { id: "three-cut-marks", cabinetAction: "compare" },
        { id: "channel-return", cabinetAction: "return" },
        {
          id: "pulse-cycle-selector",
          action: "operate",
          mechanismId: "return-channel-three-marks",
          mechanismInputId: "pulse-cycle-toggle",
          shortLabel: "PIPE CYCLE",
        },
      ],
    },
    {
      id: "memory-weave",
      actionModel: "ordered-archive-connections",
      archiveConnectionIds: [
        "uno-misaki-two-views",
        "uno-misaki-field-to-work",
      ],
      spots: [
        {
          id: "thread-photo-portal",
          action: "archive-record",
          archiveRecordId: "photo-251",
        },
        {
          id: "thread-photo-interior",
          action: "archive-record",
          archiveRecordId: "photo-206",
        },
        {
          id: "thread-diary",
          action: "archive-record",
          archiveRecordId: "daily-2026-07-25",
        },
        {
          id: "thread-bell",
          action: "archive-record",
          archiveRecordId: "sound-12",
          cabinetAction: "listen",
        },
        {
          id: "thread-work",
          action: "archive-record",
          archiveRecordId: "tunnel",
        },
        {
          id: "connect-tunnel-views",
          action: "connect",
          connectionId: "uno-misaki-two-views",
        },
        {
          id: "connect-field-work",
          action: "connect",
          connectionId: "uno-misaki-field-to-work",
        },
        {
          id: "return-from-memory-weave",
          action: "enter",
          cabinetAction: "return",
        },
      ],
    },
  ],
  mechanisms: [
    {
      id: "return-channel-three-marks",
      dimensions: [
        {
          id: "relayPowered",
          flagId: "cooling-relay-on",
          initialValue: false,
          contextLabel: "STATE",
          onLabel: "VIBRATING",
          offLabel: "IDLE",
        },
        {
          id: "threePulseCycle",
          flagId: "three-pulse-cycle-selected",
          initialValue: false,
          contextLabel: "CYCLE",
          onLabel: "THREE / REST",
          offLabel: "STEADY",
        },
      ],
      states: [
        {
          id: "relay-off-steady",
          label: "RELAY OFF / STEADY",
          when: { relayPowered: false, threePulseCycle: false },
        },
        {
          id: "relay-off-three-rest",
          label: "RELAY OFF / THREE / REST",
          when: { relayPowered: false, threePulseCycle: true },
        },
        {
          id: "relay-on-steady",
          label: "RELAY ON / STEADY",
          when: { relayPowered: true, threePulseCycle: false },
        },
        {
          id: "relay-on-three-rest",
          label: "RELAY ON / THREE / REST",
          when: { relayPowered: true, threePulseCycle: true },
        },
      ],
      inputs: [
        {
          id: "cooling-relay-toggle",
          hotspotId: "cooling-switch",
          dimensionId: "relayPowered",
          operation: "toggle",
        },
        {
          id: "pulse-cycle-toggle",
          hotspotId: "pulse-cycle-selector",
          dimensionId: "threePulseCycle",
          operation: "toggle",
        },
      ],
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

test("Memory Weave keeps its other relationship available after one connection is preserved", () => {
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

  const fieldReady = context({
    sceneId: "memory-weave",
    focusedRecordId: "tunnel",
    snapshot: {
      viewedArchiveRecordIds: [
        "photo-251",
        "photo-206",
        "daily-2026-07-25",
        "sound-12",
        "tunnel",
      ],
      confirmedArchiveConnectionIds: ["uno-misaki-two-views"],
    },
  });
  assert.equal(
    resolveCabinetGameAction("compare", fieldReady).target,
    "connect-field-work",
  );
});

test("Memory Weave compares the relationship that contains the focused source regardless of authored connection order", () => {
  const fieldFirst = context({
    sceneId: "memory-weave",
    focusedRecordId: "tunnel",
    snapshot: {
      viewedArchiveRecordIds: [
        "daily-2026-07-25",
        "sound-12",
        "tunnel",
      ],
      confirmedArchiveConnectionIds: [],
    },
  });
  assert.equal(
    resolveCabinetGameAction("compare", fieldFirst).target,
    "connect-field-work",
  );

  const visualSecond = context({
    sceneId: "memory-weave",
    focusedRecordId: "photo-206",
    snapshot: {
      viewedArchiveRecordIds: [
        "daily-2026-07-25",
        "sound-12",
        "tunnel",
        "photo-251",
        "photo-206",
      ],
      confirmedArchiveConnectionIds: [],
    },
  });
  assert.equal(
    resolveCabinetGameAction("compare", visualSecond).target,
    "connect-tunnel-views",
  );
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
    /CURRENT STATE \/ VIBRATING/,
  );
  assert.match(
    tools.find((tool) => tool.target === "pulse-cycle-selector").reason,
    /CURRENT CYCLE \/ THREE \/ REST/,
  );
});

test("archive connection routing is driven by scene-scoped authored endpoints and hotspots", () => {
  const expanded = JSON.parse(JSON.stringify(world));
  const scene = expanded.scenes.find((entry) => entry.id === "memory-weave");
  expanded.archiveRecordIds.push("new-record-a", "new-record-b");
  expanded.archiveConnections.push({
    id: "newly-authored-connection",
    endpointRecordIds: ["new-record-a", "new-record-b"],
  });
  scene.archiveConnectionIds.push("newly-authored-connection");
  scene.spots.push(
    {
      id: "authored-record-a",
      action: "archive-record",
      archiveRecordId: "new-record-a",
    },
    {
      id: "authored-record-b",
      action: "archive-record",
      archiveRecordId: "new-record-b",
    },
    {
      id: "authored-connection-confirm",
      action: "connect",
      connectionId: "newly-authored-connection",
    },
  );
  const initial = context({
    sceneId: "memory-weave",
    world: expanded,
    snapshot: {
      viewedArchiveRecordIds: [],
      confirmedArchiveConnectionIds: [
        "uno-misaki-two-views",
        "uno-misaki-field-to-work",
      ],
    },
  });
  assert.equal(
    resolveCabinetGameAction("inspect", initial).target,
    "authored-record-a",
  );
  const afterFirst = context({
    sceneId: "memory-weave",
    world: expanded,
    focusedRecordId: "new-record-a",
    snapshot: {
      viewedArchiveRecordIds: ["new-record-a"],
      confirmedArchiveConnectionIds: [
        "uno-misaki-two-views",
        "uno-misaki-field-to-work",
      ],
    },
  });
  assert.equal(
    resolveCabinetGameAction("follow", afterFirst).target,
    "authored-record-b",
  );
  const ready = context({
    sceneId: "memory-weave",
    world: expanded,
    focusedRecordId: "new-record-b",
    snapshot: {
      viewedArchiveRecordIds: ["new-record-a", "new-record-b"],
      confirmedArchiveConnectionIds: [
        "uno-misaki-two-views",
        "uno-misaki-field-to-work",
      ],
    },
  });
  assert.equal(
    resolveCabinetGameAction("compare", ready).target,
    "authored-connection-confirm",
  );
});

test("Context derives object and mechanism tools from the current scene", () => {
  const state = context({
    sceneId: "machine-interior",
    snapshot: {
      inventory: [{ id: "obj-carbon-slip" }],
      flags: { "cooling-relay-on": true, "three-pulse-cycle-selected": true },
    },
  });
  const tools = resolveCabinetGameAction("context", state).tools;
  assert.deepEqual(
    tools.map((tool) => tool.target),
    ["slip-slot", "cooling-switch", "pulse-cycle-selector"],
  );
  assert.match(
    tools.find((tool) => tool.target === "cooling-switch").reason,
    /VIBRATING|RELAY ON/,
  );
  assert.match(
    tools.find((tool) => tool.target === "pulse-cycle-selector").reason,
    /THREE \/ REST/,
  );
});

test("trace-bank order, labels and symbols come from authored hotspot metadata", () => {
  const scene = {
    spots: [
      { id: "second", traceOrder: 1, shortLabel: "Second / Trace" },
      { id: "first", traceOrder: 0, shortLabel: "First / Trace", symbol: "↪" },
    ],
  };
  const ordered = resolveCabinetTraceActions(scene);
  assert.deepEqual(
    ordered.map((spot) => spot.id),
    ["first", "second"],
  );
  assert.equal(resolveCabinetTraceLabel(ordered[0]), "FIRST / TRACE");
  assert.equal(resolveCabinetTraceSymbol(ordered[0]), "↪");
});
