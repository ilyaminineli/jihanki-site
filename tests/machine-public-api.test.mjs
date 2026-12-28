import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const EXPECTED_METHODS = [
  "openItem",
  "previewItem",
  "purchase",
  "dispense",
  "showCategory",
  "showLocation",
  "showCollection",
  "enterGameMode",
  "exitGameMode",
  "openGameDialog",
  "closeGameDialog",
  "canOpenAtlasFromRecord",
  "openAtlasFromRecord",
  "openSearch",
  "openMap",
  "openArchaeology",
  "openSoundscape",
  "openMuseum",
  "getState",
];

async function loadApi() {
  const source = await readFile(new URL("../js/machine/public-api.js", import.meta.url), "utf8");
  const window = {};
  vm.runInNewContext(source, vm.createContext({ window }));
  return window.JIHANKI_MACHINE_API;
}

function makeOperations(names) {
  return Object.fromEntries(names.map((name) => [name, () => name]));
}

test("the public façade exposes the established JIHANKI_MACHINE method contract in stable order", async () => {
  const api = await loadApi();
  assert.deepEqual([...api.METHOD_NAMES], EXPECTED_METHODS);
  const operations = makeOperations(EXPECTED_METHODS);
  const machine = api.create(operations);

  assert.deepEqual(Object.keys(machine), EXPECTED_METHODS);
  assert.deepEqual(
    Object.keys(machine).map((name) => machine[name]()),
    EXPECTED_METHODS,
  );
  assert.equal(Object.isFrozen(machine), true);
  assert.equal(Object.prototype.toString.call(machine), "[object Object]");
});

test("the façade preserves the exact machine-owned operation references", async () => {
  const api = await loadApi();
  const operations = makeOperations(EXPECTED_METHODS);
  const machine = api.create(operations);

  for (const name of EXPECTED_METHODS) {
    assert.equal(machine[name], operations[name]);
  }
});

test("construction rejects every missing method instead of publishing a partial API", async () => {
  const api = await loadApi();
  for (const missing of EXPECTED_METHODS) {
    const operations = makeOperations(EXPECTED_METHODS);
    delete operations[missing];
    assert.throws(
      () => api.create(operations),
      (error) =>
        error?.name === "TypeError" && error.message.includes("requires " + missing + "()"),
    );
  }
});

test("non-function methods are rejected and unknown implementation keys do not leak into the public API", async () => {
  const api = await loadApi();
  const operations = makeOperations(EXPECTED_METHODS);
  operations.openItem = {};
  operations.internalDebug = () => true;

  assert.throws(
    () => api.create(operations),
    (error) => error?.name === "TypeError" && /requires openItem\(\)/.test(error.message),
  );

  operations.openItem = () => "open";
  const machine = api.create(operations);
  assert.equal("internalDebug" in machine, false);
  assert.equal(Object.hasOwn(machine, "openItem"), true);
});

test("machine host delegates public API assembly without moving operation behavior out of the machine", async () => {
  const [source, html] = await Promise.all([
    readFile(new URL("../js/machine.js", import.meta.url), "utf8"),
    readFile(new URL("../index.html", import.meta.url), "utf8"),
  ]);
  const apiScript = html.indexOf('src="js/machine/public-api.js"');
  const machineScript = html.indexOf('src="js/machine.js"');

  assert.ok(apiScript >= 0 && machineScript > apiScript);
  assert.match(source, /JIHANKI_MACHINE_API\.create\(/);
  assert.match(source, /openItem:\s*\w+/);
  assert.match(source, /previewItem:\s*async function/);
  assert.match(source, /purchase:\s*\w+/);
  assert.match(source, /dispense:\s*\w+/);
  assert.match(source, /getState: \(\) =>/);
  assert.doesNotMatch(source, /window\.JIHANKI_MACHINE\s*=\s*\{/);
});

test("the machine API façade does not acquire state, DOM, persistence, rendering or audio ownership", async () => {
  const source = await readFile(new URL("../js/machine/public-api.js", import.meta.url), "utf8");

  assert.doesNotMatch(
    source,
    /document\.|localStorage|sessionStorage|JIHANKI_INTERACTION|JIHANKI_AUDIO|innerHTML|addEventListener/,
  );
});
