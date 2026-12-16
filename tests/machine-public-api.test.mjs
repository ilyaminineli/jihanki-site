import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

async function loadApi() {
  const source = await readFile(
    new URL("../js/machine/public-api.js", import.meta.url),
    "utf8",
  );
  const window = {};
  vm.runInNewContext(source, vm.createContext({ window }));
  return window.JIHANKI_MACHINE_API;
}

function makeOperations(names) {
  return Object.fromEntries(names.map((name) => [name, () => name]));
}

test("the public façade exposes the established JIHANKI_MACHINE method contract in stable order", async () => {
  const api = await loadApi();
  const operations = makeOperations(api.METHOD_NAMES);
  const machine = api.create(operations);

  assert.deepEqual(Object.keys(machine), [...api.METHOD_NAMES]);
  assert.deepEqual(
    Object.keys(machine).map((name) => machine[name]()),
    [...api.METHOD_NAMES],
  );
  assert.equal(Object.isFrozen(machine), true);
  assert.equal(Object.getPrototypeOf(machine), Object.prototype);
});

test("the façade preserves the exact machine-owned operation references", async () => {
  const api = await loadApi();
  const operations = makeOperations(api.METHOD_NAMES);
  const machine = api.create(operations);

  for (const name of api.METHOD_NAMES) {
    assert.equal(machine[name], operations[name]);
  }
});

test("construction rejects every missing method instead of publishing a partial API", async () => {
  const api = await loadApi();
  for (const missing of api.METHOD_NAMES) {
    const operations = makeOperations(api.METHOD_NAMES);
    delete operations[missing];
    assert.throws(
      () => api.create(operations),
      (error) => error instanceof TypeError &&
        error.message.includes("requires " + missing + "()"),
    );
  }
});

test("non-function methods are rejected and unknown implementation keys do not leak into the public API", async () => {
  const api = await loadApi();
  const operations = makeOperations(api.METHOD_NAMES);
  operations.openItem = {};
  operations.internalDebug = () => true;

  assert.throws(() => api.create(operations), /requires openItem\(\)/);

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
  assert.match(source, /openItem: de/);
  assert.match(source, /purchase: ue/);
  assert.match(source, /dispense: me/);
  assert.match(source, /getState: \(\) =>/);
  assert.doesNotMatch(source, /window\.JIHANKI_MACHINE\s*=\s*\{/);
});

test("the machine API façade does not acquire state, DOM, persistence, rendering or audio ownership", async () => {
  const source = await readFile(
    new URL("../js/machine/public-api.js", import.meta.url),
    "utf8",
  );

  assert.doesNotMatch(
    source,
    /document\.|localStorage|sessionStorage|JIHANKI_INTERACTION|JIHANKI_AUDIO|innerHTML|addEventListener/,
  );
});
