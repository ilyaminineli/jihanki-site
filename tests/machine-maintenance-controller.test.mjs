import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

async function loadController() {
  const source = await readFile(
    new URL("../js/machine/maintenance-controller.js", import.meta.url),
    "utf8",
  );
  const window = {};
  vm.runInNewContext(source, vm.createContext({ window }));
  return window.JIHANKI_MACHINE_MAINTENANCE_CONTROLLER;
}

function makeHarness(overrides = {}) {
  let now = 1000;
  let nextTimer = 1;
  let active = false;
  const timers = new Map();
  const calls = [];
  const options = {
    now: () => now,
    setTimer(callback, delay) {
      const id = nextTimer++;
      timers.set(id, { callback, dueAt: now + delay });
      calls.push(["timer-start", delay]);
      return id;
    },
    clearTimer(id) {
      timers.delete(id);
      calls.push(["timer-cancel", id]);
    },
    isServiceActive: () => active,
    enterService() {
      calls.push(["enter-service"]);
      active = true;
      return true;
    },
    exitService() {
      calls.push(["exit-service"]);
      active = false;
      return true;
    },
    onSequenceArmed: () => calls.push(["sequence-armed"]),
    ...overrides.options,
  };

  return {
    calls,
    timers,
    options,
    get now() {
      return now;
    },
    set now(value) {
      now = value;
    },
    advance(ms) {
      const target = now + ms;
      while (true) {
        const due = [...timers.entries()]
          .filter(([, timer]) => timer.dueAt <= target)
          .sort((a, b) => a[1].dueAt - b[1].dueAt)[0];
        if (!due) break;
        timers.delete(due[0]);
        now = due[1].dueAt;
        due[1].callback();
      }
      now = target;
    },
    setActive(value) {
      active = Boolean(value);
    },
  };
}

async function arm(controller) {
  for (const key of ["HOME", "HOME", "HOME", "COIN", "COIN"]) {
    controller.recordPhysicalInput(key);
  }
}

test("only the exact HOME, HOME, HOME, COIN, COIN sequence arms maintenance", async () => {
  const api = await loadController();
  const h = makeHarness();
  const controller = api.create(h.options);

  assert.equal(controller.recordPhysicalInput("HOME"), false);
  h.advance(200);
  controller.recordPhysicalInput("HOME");
  h.advance(200);
  controller.recordPhysicalInput("HOME");
  h.advance(200);
  controller.recordPhysicalInput("COIN");
  h.advance(200);
  assert.equal(controller.recordPhysicalInput("COIN"), true);
  assert.equal(controller.isAuthorized(), true);
  assert.deepEqual(
    h.calls.filter((call) => call[0] === "sequence-armed"),
    [["sequence-armed"]],
  );
});

test("an input sequence older than the rolling seven-second window cannot unlock service", async () => {
  const api = await loadController();
  const h = makeHarness();
  const controller = api.create(h.options);

  controller.recordPhysicalInput("HOME");
  h.advance(7000);
  controller.recordPhysicalInput("HOME");
  controller.recordPhysicalInput("HOME");
  controller.recordPhysicalInput("COIN");
  assert.equal(controller.recordPhysicalInput("COIN"), false);
  assert.equal(controller.isAuthorized(), false);
  assert.equal(
    h.calls.some((call) => call[0] === "sequence-armed"),
    false,
  );
});

test("wrong ordering and unrelated inputs cannot arm maintenance", async () => {
  const api = await loadController();
  const h = makeHarness();
  const controller = api.create(h.options);

  for (const key of ["HOME", "COIN", "HOME", "HOME", "COIN"]) {
    controller.recordPhysicalInput(key);
  }
  assert.equal(controller.isAuthorized(), false);
  assert.equal(controller.recordPhysicalInput("PICKUP"), false);
  assert.equal(
    h.calls.some((call) => call[0] === "sequence-armed"),
    false,
  );
});

test("authorization expires after eight seconds", async () => {
  const api = await loadController();
  const h = makeHarness();
  const controller = api.create(h.options);

  await arm(controller);
  h.advance(7999);
  assert.equal(controller.isAuthorized(), true);
  h.advance(1);
  assert.equal(controller.isAuthorized(), false);
  assert.equal(controller.startHold(), false);
});

test("a completed 2.6-second hold enters service exactly once and suppresses its click", async () => {
  const api = await loadController();
  const h = makeHarness();
  const controller = api.create(h.options);

  await arm(controller);
  assert.equal(controller.startHold(), true);
  h.advance(2599);
  assert.equal(
    h.calls.some((call) => call[0] === "enter-service"),
    false,
  );
  h.advance(1);
  assert.equal(h.calls.filter((call) => call[0] === "enter-service").length, 1);
  assert.equal(controller.isActive(), true);
  assert.equal(controller.isAuthorized(), false);
  assert.equal(controller.handleMemoryClick(), true);
  assert.equal(controller.isActive(), true);
  assert.equal(controller.handleMemoryClick(), true);
  assert.equal(controller.isActive(), false);
  assert.equal(h.calls.filter((call) => call[0] === "exit-service").length, 1);
  assert.equal(controller.handleMemoryClick(), false);
});

test("pointer release or cancellation before the hold duration cancels service entry", async () => {
  const api = await loadController();
  const h = makeHarness();
  const controller = api.create(h.options);

  await arm(controller);
  assert.equal(controller.startHold(), true);
  h.advance(1000);
  assert.equal(controller.cancelHold(), true);
  h.advance(3000);
  assert.equal(
    h.calls.some((call) => call[0] === "enter-service"),
    false,
  );
  assert.equal(controller.isActive(), false);
  assert.equal(controller.handleMemoryClick(), false);
  assert.equal(controller.cancelHold(), false);
});

test("a hold cannot start without valid authorization or while service is active", async () => {
  const api = await loadController();
  const h = makeHarness();
  const controller = api.create(h.options);

  assert.equal(controller.startHold(), false);
  assert.equal(h.timers.size, 0);
  await arm(controller);
  h.setActive(true);
  assert.equal(controller.startHold(), false);
  assert.equal(h.timers.size, 0);
});

test("a hold begun while authorized still completes if the authorization window expires during the hold", async () => {
  const api = await loadController();
  const h = makeHarness();
  const controller = api.create(h.options);

  await arm(controller);
  h.advance(7000);
  assert.equal(controller.startHold(), true);
  h.advance(2600);
  assert.equal(controller.isActive(), true);
  assert.equal(h.calls.filter((call) => call[0] === "enter-service").length, 1);
});

test("service click exits only an active service view; duplicate exits are ignored", async () => {
  const api = await loadController();
  const h = makeHarness();
  const controller = api.create(h.options);

  assert.equal(controller.exit(), false);
  assert.equal(controller.handleMemoryClick(), false);
  h.setActive(true);
  assert.equal(controller.handleMemoryClick(), true);
  assert.equal(h.calls.filter((call) => call[0] === "exit-service").length, 1);
  assert.equal(controller.exit(), false);
});

test("a rejected service entry does not leave a stale click-suppression flag", async () => {
  const api = await loadController();
  const h = makeHarness({
    options: {
      enterService() {
        h.calls.push(["enter-rejected"]);
        return false;
      },
    },
  });
  const controller = api.create(h.options);

  await arm(controller);
  controller.startHold();
  h.advance(2600);
  assert.equal(controller.handleMemoryClick(), false);
  assert.equal(controller.isActive(), false);
});

test("machine service-state truth remains owned by the interaction model", async () => {
  const [controllerSource, modelSource] = await Promise.all([
    readFile(
      new URL("../js/machine/maintenance-controller.js", import.meta.url),
      "utf8",
    ),
    readFile(new URL("../js/interaction-model.js", import.meta.url), "utf8"),
  ]);
  const window = {};
  const context = vm.createContext({ window });
  vm.runInContext(modelSource, context);
  vm.runInContext(controllerSource, context);

  let state = window.JIHANKI_INTERACTION.createState();
  const calls = [];
  const controller = window.JIHANKI_MACHINE_MAINTENANCE_CONTROLLER.create({
    now: () => 1000,
    setTimer: (callback) => (calls.push(["timer", callback]), callback),
    clearTimer: () => {},
    isServiceActive: () => state.view === "service",
    enterService() {
      const result = window.JIHANKI_INTERACTION.transition(
        state,
        "ENTER_SERVICE",
      );
      state = result.state;
      return result.accepted;
    },
    exitService() {
      const result = window.JIHANKI_INTERACTION.transition(
        state,
        "EXIT_SERVICE",
      );
      state = result.state;
      return result.accepted;
    },
    onSequenceArmed: () => {},
  });

  assert.equal(controller.isActive(), false);
  for (const key of ["HOME", "HOME", "HOME", "COIN", "COIN"])
    controller.recordPhysicalInput(key);
  controller.startHold();
  calls[0][1]();
  assert.equal(state.view, "service");
  assert.equal(controller.isActive(), true);
  assert.equal(controller.handleMemoryClick(), true);
  assert.equal(
    state.view,
    "service",
    "the entry click is suppressed, not treated as an exit",
  );
  assert.equal(controller.isActive(), true);
  assert.equal(controller.handleMemoryClick(), true);
  assert.equal(state.view, "idle");
  assert.equal(controller.isActive(), false);
});

test("machine host delegates maintenance timing and service view to the maintenance controller", async () => {
  const [machine, html] = await Promise.all([
    readFile(new URL("../js/machine.js", import.meta.url), "utf8"),
    readFile(new URL("../index.html", import.meta.url), "utf8"),
  ]);
  const controllerScript = html.indexOf(
      'src="js/machine/maintenance-controller.js"',
    ),
    machineScript = html.indexOf('src="js/machine.js"');

  assert.ok(
    controllerScript >= 0 && machineScript > controllerScript,
    "maintenance controller must load before machine host",
  );
  assert.match(machine, /JIHANKI_MACHINE_MAINTENANCE_CONTROLLER\.create\(/);
  assert.match(machine, /isServiceActive: \(\) => "service" === m\.view/);
  assert.match(machine, /maintenanceController\.recordPhysicalInput\("HOME"\)/);
  assert.match(machine, /maintenanceController\.recordPhysicalInput\("COIN"\)/);
  assert.match(machine, /maintenanceController\.startHold\(\)/);
  assert.match(machine, /maintenanceController\.cancelHold\(\)/);
  assert.match(machine, /maintenanceController\.handleMemoryClick\(\)/);
  assert.match(machine, /maintenanceController\.exit\(\)/);
  assert.doesNotMatch(
    machine,
    /HOME,HOME,HOME,COIN,COIN|setTimeout\(fe|Date\.now\(\) < v|maintenanceActive: A/,
    "unlock sequence, timer, and duplicate service flag must not remain in machine.js",
  );
  assert.doesNotMatch(
    machine,
    /\bA = !1,\s*v = 0,\s*f = null,\s*N = !1,\s*g = \[\]/,
    "machine host must not duplicate maintenance unlock/active state",
  );
});

test("the machine can present service ambience during entry without owning service state", async () => {
  const api = await loadController();
  const h = makeHarness();
  let controller;
  let activeDuringEntry = false;
  h.options.enterService = () => {
    activeDuringEntry = controller.isActive();
    return true;
  };
  controller = api.create(h.options);
  await arm(controller);
  controller.startHold();
  h.advance(2600);
  assert.equal(activeDuringEntry, true);
  assert.equal(controller.isActive(), false);
});
