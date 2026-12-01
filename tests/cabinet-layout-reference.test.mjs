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

function cssRule(source, selector) {
  const start = source.indexOf(selector + " {");
  assert.ok(start >= 0, "live stylesheet must define " + selector);
  const open = source.indexOf("{", start);
  const close = source.indexOf("}", open);
  assert.ok(close > open, "live CSS rule must close for " + selector);
  return source.slice(open + 1, close);
}

function px(block, property) {
  const match = block.match(new RegExp("(?:^|\\n)\\s*" + property + ":\\s*([0-9.]+)px\\s*;"));
  assert.ok(match, "expected a pixel " + property + " declaration");
  return Number(match[1]);
}

function near(actual, expected, tolerance, message) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    message + " (actual " + actual + ", reference " + expected + ")"
  );
}

test("new cabinet layout measurements match the live artwork, CRT and side-control geometry", async () => {
  const reference = await readProjectFile("css/layout/jihanki_layout.css");
  const shell = await readProjectFile("css/machine-shell.css");
  const screen = await readProjectFile("css/machine-screen.css");

  const comparisons = [
    { label: "cabinet artwork", ref: "jihanki_img", css: shell, selector: "#jihanki" },
    { label: "CRT", ref: "screen", css: screen, selector: "#screen" },
    { label: "MEMORY / PICK UP", ref: "pick_up", css: shell, selector: "#memory-button" },
    { label: "HOME", ref: "home_button", css: shell, selector: "#home-button" },
    { label: "COIN", ref: "coin_insert", css: shell, selector: "#coin-button" }
  ];

  for (const item of comparisons) {
    const measured = measurementBlock(reference, item.ref);
    const implemented = cssRule(item.css, item.selector);
    for (const property of ["left", "top", "width", "height"]) {
      near(
        px(implemented, property),
        px(measured, property),
        0.01,
        item.label + " " + property + " must match the supplied layout measurement"
      );
    }
  }
});

test("the existing eight archive selectors align with the supplied eight slot measurements", async () => {
  const reference = await readProjectFile("css/layout/jihanki_layout.css");
  const shell = await readProjectFile("css/machine-shell.css");

  const selectors = [
    ["slot_1", "#video"], ["slot_2", "#photo"], ["slot_3", "#note"], ["slot_4", "#yokai"],
    ["slot_5", "#music"], ["slot_6", "#sound"], ["slot_7", "#text"], ["slot_8", "#other"]
  ];
  const commonProduct = cssRule(shell, ".product");

  for (const [slot, selector] of selectors) {
    const measured = measurementBlock(reference, slot);
    const implemented = cssRule(shell, selector);
    near(px(commonProduct, "width"), px(measured, "width"), 0.01, selector + " slot width");
    near(px(commonProduct, "height"), px(measured, "height"), 0.01, selector + " slot height");
    near(px(implemented, "left"), px(measured, "left"), 1.0, selector + " horizontal slot position");
    near(px(implemented, "top"), px(measured, "top"), 1.0, selector + " vertical slot position");
  }
});

test("the additional eight small-button measurements are preserved as reference geometry, not invented control mappings", async () => {
  const reference = await readProjectFile("css/layout/jihanki_layout.css");
  const html = await readProjectFile("index.html");

  const columns = [126, 282, 437, 593];
  const rows = [883, 1213];

  for (let index = 1; index <= 8; index += 1) {
    const measured = measurementBlock(reference, "button_" + index);
    const column = (index - 1) % 4;
    const row = Math.floor((index - 1) / 4);
    assert.equal(px(measured, "width"), 62.76, "button_" + index + " width");
    assert.equal(px(measured, "height"), 60.24, "button_" + index + " height");
    assert.equal(px(measured, "left"), columns[column], "button_" + index + " column");
    assert.equal(px(measured, "top"), rows[row], "button_" + index + " row");
  }

  // The export gives these controls generic positional names only. It supplies
  // no HTML IDs, category labels or semantic action mapping. Keep it out of the
  // live cascade until the owner/Web Developer confirms what these controls are.
  for (const selectorId of ["video", "photo", "note", "yokai", "music", "sound", "text", "other"]) {
    assert.equal(reference.includes("#" + selectorId), false,
      "generic button_" + "n" + " measurements must not invent a selector mapping");
  }
  assert.equal(reference.includes("data-category"), false,
    "the measurement export does not define archive categories");
  assert.equal(reference.includes("aria-label"), false,
    "the measurement export does not define accessible control names");
  assert.equal(html.includes('id="button_1"'), false,
    "the current application does not yet contain separately mapped button_1 markup");
  assert.equal(html.includes("css/layout/jihanki_layout.css"), false,
    "the raw measurement export must not be loaded directly as a stylesheet");
});
