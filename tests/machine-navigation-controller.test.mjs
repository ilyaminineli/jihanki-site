import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

function node(selector, dataset = {}, attributes = []) {
  const set = new Set(attributes);
  return {
    dataset,
    hasAttribute(name) {
      return set.has(name);
    },
    closest(query) {
      return query === selector ? this : null;
    },
  };
}

async function harness({ initialView = "chronicle" } = {}) {
  const [coordinatorSource, controllerSource] = await Promise.all([
    read("js/machine/navigation-coordinator.js"),
    read("js/machine/navigation-controller.js"),
  ]);
  let machineView = "atlas";
  let artifactOpen = true;
  let mapSnapshot = { mode: "geography", x: -120, y: 45, scale: 1.4 };
  const atlas = {
    normalizeState(view, state = {}) {
      return {
        ...state,
        view,
        focusRecordId: state.focusRecordId || null,
        recordId: view === "constellations" ? state.recordId || null : null,
        place: view === "territory" ? state.place || null : null,
        trailId: view === "trajectories" ? state.trailId || null : null,
      };
    },
  };
  const window = { JIHANKI_ATLAS: atlas };
  vm.runInNewContext(coordinatorSource, vm.createContext({ window }));
  vm.runInNewContext(controllerSource, vm.createContext({ window }));

  const navigation = window.JIHANKI_MACHINE_NAVIGATION.create({
    atlas,
    getMachineView: () => machineView,
    isArtifactOpen: () => artifactOpen,
    captureMapSnapshot: () => mapSnapshot,
    getMachineScrollTop: () => 72,
    getContentScrollTop: () => 118,
  });
  navigation.setAtlasState(initialView, { focusRecordId: "photo-251" });

  const events = [];
  const records = new Map([
    [
      "photo-251",
      { id: "photo-251", title: "Uno-Misaki Tunnel — named portal" },
    ],
    [
      "photo-206",
      { id: "photo-206", title: "Uno-Misaki Tunnel — illuminated interior" },
    ],
  ]);
  const windowScroller = { scrollTop: 0 };
  const contentScroller = { scrollTop: 0 };
  const controller = window.JIHANKI_MACHINE_NAVIGATION_CONTROLLER.create({
    navigation,
    captureAtlasReturn() {
      return navigation.captureAtlasReturn();
    },
    resolveRecord(id) {
      return records.get(String(id)) || null;
    },
    openRecord(record) {
      events.push(["open-record", record.id]);
      machineView = "record";
      artifactOpen = true;
    },
    renderAtlas(view, state) {
      events.push(["render-atlas", view, state || null]);
      navigation.setAtlasState(view, state || {});
      machineView = "atlas";
      artifactOpen = true;
    },
    notify(message) {
      events.push(["notify", message]);
    },
    getMachineView: () => machineView,
    getArchiveRecords: () => [...records.values()],
    returnMap() {
      events.push(["return-map"]);
    },
    windowScroller,
    contentScroller,
    restoreMapSnapshot(snapshot) {
      events.push(["restore-map", snapshot]);
      mapSnapshot = snapshot;
    },
    signalAtlasReturn(state) {
      events.push(["signal-return", state.view]);
    },
  });

  return {
    controller,
    navigation,
    events,
    records,
    windowScroller,
    contentScroller,
    setMachineView(view, open = true) {
      machineView = view;
      artifactOpen = open;
    },
    setMapSnapshot(snapshot) {
      mapSnapshot = snapshot;
    },
  };
}

test("Atlas lens buttons apply explicit clears before lens-specific state normalization", async () => {
  const { controller, navigation, events } = await harness({
    initialView: "constellations",
  });
  navigation.setAtlasState("constellations", {
    recordId: "photo-251",
    focusRecordId: "photo-251",
    place: "Uno-Misaki Tunnel",
    trailId: "trail-1",
  });

  const handled = controller.handleClick(
    node("[data-atlas-view]", { atlasView: "territory" }, [
      "data-atlas-clear-record",
      "data-atlas-clear-place",
    ]),
  );

  assert.equal(handled, true);
  assert.deepEqual(events[0].slice(0, 2), ["render-atlas", "territory"]);
  assert.equal(events[0][2].recordId, null);
  assert.equal(events[0][2].focusRecordId, null);
  assert.equal(events[0][2].place, null);
  assert.equal(events[0][2].trailId, null);
  assert.equal(navigation.getAtlasState().view, "territory");
});

test("Constellation record, Territory place and Trajectory trail focus use the correct state domains", async () => {
  const { controller, navigation, events } = await harness();

  assert.equal(
    controller.handleClick(
      node("[data-atlas-record]", { atlasRecord: "photo-206" }),
    ),
    true,
  );
  assert.equal(navigation.getAtlasState().view, "constellations");
  assert.equal(navigation.getAtlasState().recordId, "photo-206");
  assert.equal(navigation.getAtlasState().focusRecordId, "photo-206");

  assert.equal(
    controller.handleClick(
      node("[data-atlas-place]", { atlasPlace: "Uno-Misaki Tunnel" }),
    ),
    true,
  );
  assert.equal(navigation.getAtlasState().view, "territory");
  assert.equal(navigation.getAtlasState().place, "Uno-Misaki Tunnel");

  assert.equal(
    controller.handleClick(
      node("[data-atlas-trail]", { atlasTrail: "trail-2026" }),
    ),
    true,
  );
  assert.equal(navigation.getAtlasState().view, "trajectories");
  assert.equal(navigation.getAtlasState().trailId, "trail-2026");
  assert.equal(events.filter((entry) => entry[0] === "render-atlas").length, 3);
});

test("canonical Atlas record open captures the exact caller before opening the record", async () => {
  const { controller, navigation, events } = await harness();

  assert.equal(
    controller.handleClick(
      node("[data-atlas-open-record]", { atlasOpenRecord: "photo-251" }),
    ),
    true,
  );

  const state = navigation.getAtlasReturn();
  assert.equal(state.previousAtlasState.view, "chronicle");
  assert.equal(state.previousAtlasState.focusRecordId, "photo-251");
  assert.equal(state.windowScrollTop, 72);
  assert.equal(state.contentScrollTop, 118);
  assert.deepEqual(events[0], ["open-record", "photo-251"]);
});

test("BACK consumes the Atlas caller once and restores lens, map and both scroll positions", async () => {
  const {
    controller,
    navigation,
    events,
    windowScroller,
    contentScroller,
    setMapSnapshot,
  } = await harness();

  const map = { mode: "geography", x: 88, y: -34, scale: 1.8 };
  setMapSnapshot(map);
  navigation.setAtlasState("territory", {
    place: "Uno-Misaki Tunnel",
    mapSnapshot: map,
  });
  // The actual caller snapshot is captured before the machine leaves Atlas.
  navigation.captureAtlasReturn();
  navigation.setAtlasState("territory", { place: "changed-after-open" });
  windowScroller.scrollTop = 0;
  contentScroller.scrollTop = 0;
  events.length = 0;

  assert.equal(controller.handleClick(node("[data-return-atlas]")), true);
  assert.equal(navigation.getAtlasReturn(), null);
  assert.equal(navigation.getAtlasState().view, "territory");
  assert.equal(navigation.getAtlasState().place, "Uno-Misaki Tunnel");
  assert.equal(windowScroller.scrollTop, 72);
  assert.equal(contentScroller.scrollTop, 118);
  assert.equal(events.filter((entry) => entry[0] === "restore-map").length, 1);
  assert.deepEqual(
    events.map((entry) => entry[0]),
    ["render-atlas", "restore-map", "signal-return", "notify"],
  );

  events.length = 0;
  controller.handleClick(node("[data-return-atlas]"));
  assert.equal(
    events.length,
    0,
    "a consumed caller must not replay its return",
  );
});

test("BACK TO SOURCE RECORD returns to the canonical source and preserves its contextual caller", async () => {
  const { controller, navigation, events } = await harness();
  navigation.setExperienceReturn({
    recordId: "photo-251",
    title: "Uno-Misaki Tunnel — named portal",
  });
  navigation.setAtlasState("chronicle", { focusRecordId: "photo-251" });

  assert.equal(
    controller.handleClick(node("[data-return-experience-record]")),
    true,
  );
  assert.equal(events[0][0], "open-record");
  assert.equal(events[0][1], "photo-251");
  assert.equal(navigation.getExperienceReturn().recordId, "photo-251");
  assert.equal(
    navigation.getAtlasReturn().previousAtlasState.view,
    "chronicle",
  );
});

test("missing contextual source clears only its invalid return and reports the condition", async () => {
  const { controller, navigation, events, records } = await harness();
  records.delete("photo-251");
  navigation.setExperienceReturn({ recordId: "photo-251" });

  assert.equal(
    controller.handleClick(node("[data-return-experience-record]")),
    true,
  );
  assert.equal(navigation.getExperienceReturn(), null);
  assert.equal(navigation.getAtlasReturn(), null);
  assert.deepEqual(events, [
    ["notify", "THE SOURCE RECORD IS NO LONGER AVAILABLE."],
  ]);
});

test("Chronicle record opens capture a return only from the Atlas view", async () => {
  const { controller, navigation, events, setMachineView } = await harness();

  controller.handleClick(
    node("[data-temporal-open]", { temporalOpen: "photo-206" }),
  );
  assert.equal(
    navigation.getAtlasReturn().previousAtlasState.view,
    "chronicle",
  );
  assert.equal(events[0][0], "open-record");

  navigation.clearAtlasReturn();
  events.length = 0;
  setMachineView("home", true);
  controller.handleClick(
    node("[data-temporal-open]", { temporalOpen: "photo-251" }),
  );
  assert.equal(navigation.getAtlasReturn(), null);
  assert.deepEqual(events, [["open-record", "photo-251"]]);
});

test("Temporal random, direct Atlas entry and map-return routes preserve their owners", async () => {
  const { controller, navigation, events, setMachineView } = await harness();

  controller.handleClick(node("[data-temporal-random]"));
  assert.equal(events[0][0], "open-record");
  assert.equal(
    navigation.getAtlasReturn().previousAtlasState.view,
    "chronicle",
  );

  events.length = 0;
  controller.handleClick(
    node("[data-open-atlas]", { openAtlas: "trajectories" }),
  );
  assert.equal(navigation.getAtlasState().view, "trajectories");
  assert.deepEqual(events[0].slice(0, 2), ["render-atlas", "trajectories"]);

  events.length = 0;
  controller.handleClick(node("[data-return-map]"));
  assert.deepEqual(events, [["return-map"]]);

  setMachineView("home", true);
  assert.equal(controller.handleClick({ closest: () => null }), false);
});

test("a missing canonical Atlas record is consumed without opening another surface", async () => {
  const { controller, navigation, events, records } = await harness();
  records.delete("photo-251");

  assert.equal(
    controller.handleClick(
      node("[data-atlas-open-record]", { atlasOpenRecord: "photo-251" }),
    ),
    true,
  );
  assert.equal(navigation.getAtlasReturn(), null);
  assert.equal(events.length, 0);
});
