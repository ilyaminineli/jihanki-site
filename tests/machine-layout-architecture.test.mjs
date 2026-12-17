import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
const read = (name) => readFile(new URL("../" + name, import.meta.url), "utf8");

test("responsive artboard layout is an isolated runtime owner loaded before machine.js", async () => {
  const html = await read("index.html");
  const layout = await read("js/machine-layout.js");
  const machine = await read("js/machine.js");
  const layoutScript = html.indexOf('src="js/machine-layout.js"');
  const machineScript = html.indexOf('src="js/machine.js"');
  assert.ok(layoutScript >= 0 && machineScript > layoutScript);

  const rootClasses = new Set(),
    bodyClasses = new Set(),
    properties = {};
  const listeners = {};
  let width = 904,
    height = 1656;
  const root = {
    get clientWidth() {
      return width;
    },
    classList: {
      toggle(name, enabled) {
        enabled ? rootClasses.add(name) : rootClasses.delete(name);
      },
    },
    style: {
      setProperty(name, value) {
        properties[name] = value;
      },
    },
  };
  const body = {
    classList: {
      toggle(name, enabled) {
        enabled ? bodyClasses.add(name) : bodyClasses.delete(name);
      },
    },
    style: {},
  };
  const viewport = { style: {} };
  const visualViewport = {
    get height() {
      return height;
    },
    addEventListener(name, fn) {
      listeners["visualViewport:" + name] = fn;
    },
  };
  const window = {
    get innerWidth() {
      return width;
    },
    get innerHeight() {
      return height;
    },
    visualViewport,
    addEventListener(name, fn) {
      listeners[name] = fn;
    },
  };
  const document = {
    documentElement: root,
    body,
    getElementById(id) {
      return id === "viewport" ? viewport : null;
    },
  };
  const getComputedStyle = () => ({ getPropertyValue: () => "1" });
  vm.runInNewContext(layout, {
    window,
    document,
    getComputedStyle,
    Number,
    Math,
  });

  const api = window.JIHANKI_MACHINE_LAYOUT;
  assert.deepEqual({ ...api.dimensions }, { width: 904, height: 1656 });
  assert.equal(typeof api.resize, "function");
  assert.equal(typeof listeners.resize, "function");
  assert.equal(typeof listeners.orientationchange, "function");
  assert.equal(typeof listeners["visualViewport:resize"], "function");
  assert.equal(properties["--scale"], "1");
  assert.equal(properties["--sound-hit-width"], "44px");
  assert.equal(properties["--sound-hit-height"], "44px");

  width = 360;
  height = 640;
  api.resize();
  assert.ok(rootClasses.has("machine-scroll"));
  assert.ok(bodyClasses.has("compact-canvas"));
  assert.ok(Number.parseFloat(properties["--scale"]) > 0);
  assert.equal(viewport.style.position, "absolute");
  assert.ok(body.style.minHeight.endsWith("px"));
  assert.doesNotMatch(
    machine,
    /JIHANKI_MACHINE_LAYOUT\.resize\s*=|function resizeJihanki/,
  );
});

test("the layout owner has no archive, transaction, game, audio or maintenance responsibilities", async () => {
  const layout = await read("js/machine-layout.js");
  assert.doesNotMatch(
    layout,
    /JIHANKI_(?:GAME|ARCHIVE|COLLECTION|EVENTS|AUDIO|MAINTENANCE)/,
  );
  assert.doesNotMatch(layout, /credit|purchase|dispense|maintenance/i);
});
