import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

async function createNavigationHarness({
  machineView = "atlas",
  artifactOpen = true,
  mapSnapshot = { mode: "geography", x: -120, y: 45, scale: 1.4 },
} = {}) {
  const source = await read("js/machine/navigation-coordinator.js");
  const window = {
    JIHANKI_ATLAS: {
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
    },
  };
  vm.runInNewContext(source, vm.createContext({ window }));
  let currentMapSnapshot = mapSnapshot;
  const navigation = window.JIHANKI_MACHINE_NAVIGATION.create({
    atlas: window.JIHANKI_ATLAS,
    getMachineView: () => machineView,
    isArtifactOpen: () => artifactOpen,
    captureMapSnapshot: () => currentMapSnapshot,
    getMachineScrollTop: () => 72,
    getContentScrollTop: () => 118,
  });
  return {
    navigation,
    window,
    setMapSnapshot(snapshot) {
      currentMapSnapshot = snapshot;
    },
  };
}

test("machine navigation owns three independent, clone-safe state domains", async () => {
  const { navigation } = await createNavigationHarness();

  navigation.setAtlasState("chronicle", {
    focusRecordId: "photo-251",
    recordId: "photo-251",
  });
  navigation.setExperienceReturn({
    recordId: "photo-251",
    title: "Uno-Misaki Tunnel — named portal",
  });

  const state = navigation.snapshot();
  assert.equal(state.atlasState.view, "chronicle");
  assert.equal(state.atlasState.focusRecordId, "photo-251");
  assert.equal(state.experienceReturn.recordId, "photo-251");
  assert.equal(state.atlasReturn, null);

  state.atlasState.view = "territory";
  state.experienceReturn.recordId = "mutated";
  const reread = navigation.snapshot();
  assert.equal(reread.atlasState.view, "chronicle");
  assert.equal(reread.experienceReturn.recordId, "photo-251");
});

test("R is a one-shot caller snapshot and repeated record opens replace it deterministically", async () => {
  const { navigation, setMapSnapshot } = await createNavigationHarness();

  navigation.setAtlasState("chronicle", {
    focusRecordId: "photo-251",
    mapSnapshot: null,
  });
  const first = navigation.captureAtlasReturn();
  assert.equal(first.previousAtlasState.view, "chronicle");
  assert.equal(first.windowScrollTop, 72);
  assert.equal(first.contentScrollTop, 118);
  assert.equal(
    JSON.stringify(first.mapSnapshot),
    JSON.stringify({
      mode: "geography",
      x: -120,
      y: 45,
      scale: 1.4,
    }),
  );

  navigation.consumeAtlasReturn();
  assert.equal(navigation.getAtlasReturn(), null);

  const secondMapSnapshot = {
    mode: "geography",
    x: 90,
    y: -34,
    scale: 1.8,
  };
  setMapSnapshot(secondMapSnapshot);
  navigation.setAtlasState("territory", {
    place: "Uno-Misaki Tunnel",
    mapSnapshot: secondMapSnapshot,
  });
  const second = navigation.captureAtlasReturn();
  assert.equal(second.previousAtlasState.view, "territory");
  assert.equal(second.previousAtlasState.place, "Uno-Misaki Tunnel");
  assert.equal(second.mapSnapshot.x, 90);

  const consumed = navigation.consumeAtlasReturn();
  assert.equal(consumed.previousAtlasState.place, "Uno-Misaki Tunnel");
  assert.equal(navigation.consumeAtlasReturn(), null);
});

test("H survives a consumed R and explicit caller preservation, but ordinary close invalidates it", async () => {
  const { navigation } = await createNavigationHarness();

  navigation.setAtlasState("chronicle", { focusRecordId: "photo-251" });
  navigation.setExperienceReturn({
    recordId: "photo-251",
    title: "Uno-Misaki Tunnel — named portal",
  });
  navigation.captureAtlasReturn();
  navigation.consumeAtlasReturn();

  assert.equal(navigation.getExperienceReturn().recordId, "photo-251");
  navigation.clearReturnContexts({ preserveExperienceReturn: true });
  assert.equal(navigation.getAtlasReturn(), null);
  assert.equal(navigation.getExperienceReturn().recordId, "photo-251");

  navigation.captureAtlasReturn();
  navigation.clearReturnContexts();
  assert.equal(navigation.getAtlasReturn(), null);
  assert.equal(navigation.getExperienceReturn(), null);
});

test("return capture refuses unrelated machine views and closed artifact windows", async () => {
  const closed = await createNavigationHarness({
    machineView: "atlas",
    artifactOpen: false,
  });
  assert.equal(closed.navigation.captureAtlasReturn(), null);
  assert.equal(closed.navigation.getAtlasReturn(), null);

  const wrongView = await createNavigationHarness({
    machineView: "idle",
    artifactOpen: true,
  });
  assert.equal(wrongView.navigation.captureAtlasReturn(), null);
  assert.equal(wrongView.navigation.getAtlasReturn(), null);
});

test("HOME reset clears L, R and H without touching renderer modules", async () => {
  const { navigation } = await createNavigationHarness();

  navigation.setAtlasState("territory", {
    place: "Uno-Misaki Tunnel",
    mapSnapshot: { mode: "geography", x: 10, y: -20, scale: 1.6 },
  });
  navigation.setExperienceReturn({ recordId: "photo-251" });
  navigation.captureAtlasReturn();

  navigation.reset();
  assert.equal(navigation.getAtlasReturn(), null);
  assert.equal(navigation.getExperienceReturn(), null);
  assert.equal(navigation.getAtlasState().view, "territory");
  assert.equal(navigation.getAtlasState().place, null);
  assert.equal(navigation.getAtlasState().mapSnapshot, undefined);
});

test("machine and behavior controller delegate navigation lifecycle to the extracted coordinator", async () => {
  const [machine, controller, html] = await Promise.all([
    read("js/machine.js"),
    read("js/machine/navigation-controller.js"),
    read("index.html"),
  ]);

  assert.match(html, /js\/machine\/navigation-coordinator\.js/);
  assert.ok(
    html.indexOf("js/machine/navigation-coordinator.js") <
      html.indexOf("js/machine.js"),
    "the coordinator must load before the machine controller",
  );
  assert.match(machine, /JIHANKI_MACHINE_NAVIGATION\.create/);
  assert.ok(html.includes("js/machine/navigation-controller.js"));
  assert.ok(
    html.indexOf("js/machine/navigation-coordinator.js") <
      html.indexOf("js/machine/navigation-controller.js") &&
      html.indexOf("js/machine/navigation-controller.js") <
        html.indexOf("js/machine.js"),
    "the behavior controller must load after the state coordinator and before machine.js",
  );
  assert.match(machine, /JIHANKI_MACHINE_NAVIGATION_CONTROLLER\.create/);
  assert.match(machine, /navigationController\.handleClick\(e\.target\)/);
  for (const selector of [
    "data-return-experience-record",
    "data-return-atlas",
    "data-atlas-view",
    "data-atlas-record",
    "data-atlas-place",
    "data-atlas-trail",
    "data-atlas-open-record",
    "data-open-atlas",
    "data-temporal-random",
    "data-temporal-open",
  ]) {
    assert.equal(
      machine.includes(`closest("[${selector}]")`),
      false,
      "navigation selector must be owned by navigation-controller: " + selector,
    );
  }
  for (const method of [
    "setAtlasState",
    "getAtlasState",
    "captureAtlasReturn",
    "setExperienceReturn",
    "getExperienceReturn",
    "clearReturnContexts",
    "reset",
  ]) {
    assert.ok(
      machine.includes("navigation." + method),
      "machine controller must delegate " + method,
    );
  }
  assert.doesNotMatch(machine, /R = null|H = null|L = \{ view:/);
  assert.match(machine, /data-return-atlas/);
  assert.match(machine, /data-return-experience-record/);
  assert.match(controller, /navigation\.consumeAtlasReturn\(\)/);
  assert.match(controller, /navigation\.getExperienceReturn\(\)/);
});

test("Atlas and Temporal retain renderer/domain ownership", async () => {
  const [atlas, temporal, coordinator] = await Promise.all([
    read("js/atlas.js"),
    read("js/temporal.js"),
    read("js/machine/navigation-coordinator.js"),
  ]);

  assert.match(atlas, /normalizeState: p/);
  assert.match(atlas, /currentViewMarkup: E/);
  assert.match(atlas, /JIHANKI_TEMPORAL/);
  assert.match(temporal, /data-temporal-open=/);
  assert.match(temporal, /parseDate: n/);
  assert.doesNotMatch(atlas, /JIHANKI_MACHINE_NAVIGATION/);
  assert.doesNotMatch(temporal, /JIHANKI_MACHINE_NAVIGATION|JIHANKI_MACHINE/);
  assert.doesNotMatch(coordinator, /render\(|innerHTML|data-temporal-open/);
});

test("Territory map snapshots remain in Atlas state across place details and record returns", async () => {
  const [machine, coordinator, map] = await Promise.all([
    read("js/machine.js"),
    read("js/machine/navigation-coordinator.js"),
    read("js/map.js"),
  ]);

  assert.match(machine, /currentState\.view === "territory"/);
  assert.match(machine, /currentState\.mapSnapshot/);
  assert.match(machine, /atlasState\.mapSnapshot/);
  assert.match(coordinator, /atlasState\.mapSnapshot \|\| null/);
  assert.match(map, /snapshot: function/);
  assert.match(map, /restore: function/);
});

test("Soundscape remains independent and unchanged by the navigation extraction", async () => {
  const [machine, soundscape] = await Promise.all([
    read("js/machine.js"),
    read("js/soundscape.js"),
  ]);

  assert.match(machine, /JIHANKI_SOUNDSCAPE\.render\(\)/);
  assert.match(machine, /JIHANKI_SOUNDSCAPE\.dispose\(a\)/);
  assert.match(soundscape, /JIHANKI_SOUNDSCAPE/);
  assert.doesNotMatch(
    soundscape,
    /JIHANKI_MACHINE_NAVIGATION|JIHANKI_ATLAS|JIHANKI_TEMPORAL/,
  );
});
