import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (name) => readFile(new URL("../" + name, import.meta.url), "utf8");

test("responsive artboard layout is a separate owner loaded before machine.js", async () => {
  const html = await read("index.html");
  const layout = await read("js/machine-layout.js");
  const machine = await read("js/machine.js");
  assert.ok(
    html.indexOf('src="js/machine-layout.js"') <
      html.indexOf('src="js/machine.js"'),
  );
  assert.match(
    layout,
    /const MACHINE = Object\.freeze\(\{ width: 904, height: 1656 \}\)/,
  );
  assert.match(layout, /function resizeJihanki\(\)/);
  assert.match(
    layout,
    /visualViewport\?\.addEventListener\("resize", resizeJihanki\)/,
  );
  assert.match(layout, /--sound-hit-width/);
  assert.match(layout, /--sound-hit-height/);
  assert.doesNotMatch(
    machine,
    /function resizeJihanki|SCREEN_UI_SCALE|const MACHINE = Object\.freeze/,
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
