import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);

async function readProjectFile(relativePath) {
  return readFile(new URL(relativePath, root), "utf8");
}

function measurementBlock(source, name) {
  const marker = "/* " + name + " */";
  const start = source.indexOf(marker);
  assert.ok(start >= 0, "layout reference must contain " + marker);
  const bodyStart = start + marker.length;
  const nextMarker = source.indexOf("\n/*", bodyStart);
  return source.slice(bodyStart, nextMarker < 0 ? source.length : nextMarker);
}

function px(block, property) {
  const match = block.match(new RegExp("(?:^|\\n)\\s*" + property + ":\\s*([0-9.]+)px\\s*;"));
  assert.ok(match, "expected a pixel " + property + " declaration");
  return Number(match[1]);
}

function rule(source, selector) {
  const start = source.indexOf(selector + " {");
  assert.ok(start >= 0, "expected CSS rule " + selector);
  const open = source.indexOf("{", start);
  const close = source.indexOf("}", open);
  assert.ok(close > open, "expected a closed CSS rule for " + selector);
  return source.slice(open + 1, close);
}

test("the eight new game-action controls have a complete design mapping matching the supplied measured grid", async () => {
  const reference = await readProjectFile("css/layout/jihanki_layout.css");
  const design = await readProjectFile("docs/CABINET_FORECOURT_GAME_DESIGN.md");

  const expected = [
    ["button_1", 126, 883, "FACE", "cabinet-face", "RELAY", "relay-plate"],
    ["button_2", 282, 883, "PHOTO", "photo-two", "PIPE", "return-pipe"],
    ["button_3", 437, 883, "LISTEN", "forecourt-hum", "USE SLIP", "slip-slot"],
    ["button_4", 593, 883, "SEAM", "service-seam", "COOLING", "cooling-switch"],
    ["button_5", 126, 1213, "WAIT", "forecourt-wait", "COMPARE", "three-cut-marks"],
    ["button_6", 282, 1213, "STATUS", "Status panel", "WAIT", "channel-wait"],
    ["button_7", 437, 1213, "POCKET", "game inventory", "POCKET", "game inventory"],
    ["button_8", 593, 1213, "NOTEBOOK", "Field Notebook", "NOTEBOOK", "Field Notebook"]
  ];

  assert.ok(design.includes("### Additional eight-button game-action bank"),
    "the designer must distinguish the action bank from the eight archive selectors");

  for (const [id, left, top, forecourtLabel, forecourtAction, channelLabel, channelAction] of expected) {
    const measured = measurementBlock(reference, id);
    assert.equal(px(measured, "left"), left, id + " horizontal position");
    assert.equal(px(measured, "top"), top, id + " vertical position");
    assert.equal(px(measured, "width"), 62.76, id + " width");
    assert.equal(px(measured, "height"), 60.24, id + " height");

    const designRow = [
      "`" + id + "`",
      "**" + forecourtLabel + "**",
      forecourtAction,
      "**" + channelLabel + "**",
      channelAction
    ];
    for (const term of designRow) {
      assert.ok(design.includes(term), id + " design contract is missing " + term);
    }
  }
});

test("the new action bank is documented but is not yet present in the runtime; existing archive selectors remain separate", async () => {
  const design = await readProjectFile("docs/CABINET_FORECOURT_GAME_DESIGN.md");
  const html = await readProjectFile("index.html");
  const shell = await readProjectFile("css/machine-shell.css");
  const machine = await readProjectFile("js/machine.js");
  const host = await readProjectFile("js/game/cabinet-host.mjs");

  const bank = html.match(/<div id="products">([\s\S]*?)<\/div>/);
  assert.ok(bank, "the original archive selector bank must remain present");
  assert.equal([...bank[1].matchAll(/class="product"/g)].length, 8,
    "the original eight archive selectors must remain independent of the new action bank");

  for (let index = 1; index <= 8; index += 1) {
    assert.equal(html.includes('id="button_' + index + '"'), false,
      "button_" + index + " is a design handoff, not current HTML");
    assert.equal(shell.includes("#button_" + index), false,
      "button_" + index + " has no live cabinet CSS rule yet");
    assert.equal(machine.includes("button_" + index), false,
      "button_" + index + " has no machine event wiring yet");
    assert.equal(host.includes("button_" + index), false,
      "button_" + index + " has no game-host event wiring yet");
  }

  assert.ok(design.includes("the current `index.html` does not yet contain these eight additional button elements"),
    "the Game Designer must keep the incomplete runtime status explicit");
  assert.match(host, /data-game-hotspot/,
    "in-CRT hotspots remain the current alternate route to authored actions");
  assert.match(host, /data-game-panel/,
    "in-CRT panels remain the current alternate route to Status, Pocket and Notebook");
});

test("the cabinet and future action bank share the existing responsive 904 by 1656 viewport scale", async () => {
  const index = await readProjectFile("index.html");
  const shell = await readProjectFile("css/machine-shell.css");
  const viewport = rule(shell, "#viewport");

  assert.equal(px(viewport, "width"), 904, "the machine canvas width");
  assert.equal(px(viewport, "height"), 1656, "the machine canvas height");
  assert.match(viewport, /translate\(-50%,\s*-50%\)\s*scale\(var\(--scale,\s*1\)\)/,
    "the full cabinet is scaled as one coordinate system");
  assert.match(index, /widthScale\s*=\s*Math\.min\(width\s*\/\s*904,\s*1\)/,
    "the existing viewport width scale must remain authoritative");
  assert.match(index, /heightScale\s*=\s*Math\.min\(height\s*\/\s*1656,\s*1\)/,
    "the existing viewport height scale must remain authoritative");
  assert.match(index, /root\.style\.setProperty\(["']--scale["']/,
    "the live application must set the shared machine scale");
  assert.match(index, /machine-scroll/,
    "short/narrow viewports must use the existing scrollable machine mode");
});
