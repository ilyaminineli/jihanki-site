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
  const match = block.match(
    new RegExp("(?:^|\\n)\\s*" + property + ":\\s*([0-9.]+)px\\s*;"),
  );
  assert.ok(match, "expected a pixel " + property + " declaration");
  return Number(match[1]);
}

function near(actual, expected, tolerance, message) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    message + " (actual " + actual + ", reference " + expected + ")",
  );
}

test("new cabinet layout measurements match the live artwork, CRT and side-control geometry", async () => {
  const reference = await readProjectFile("css/layout/jihanki_layout.css");
  const shell = await readProjectFile("css/machine-shell.css");
  const screen = await readProjectFile("css/machine-screen.css");

  const comparisons = [
    {
      label: "cabinet artwork",
      ref: "jihanki_img",
      css: shell,
      selector: "#jihanki",
    },
    { label: "CRT", ref: "screen", css: screen, selector: "#screen" },
    {
      label: "MEMORY / PICK UP",
      ref: "pick_up",
      css: shell,
      selector: "#memory-button",
    },
    { label: "HOME", ref: "home_button", css: shell, selector: "#home-button" },
    { label: "COIN", ref: "coin_insert", css: shell, selector: "#coin-button" },
  ];

  for (const item of comparisons) {
    const measured = measurementBlock(reference, item.ref);
    const implemented = cssRule(item.css, item.selector);
    for (const property of ["left", "top", "width", "height"]) {
      near(
        px(implemented, property),
        px(measured, property),
        0.01,
        item.label +
          " " +
          property +
          " must match the supplied layout measurement",
      );
    }
  }
});

test("the existing eight archive selectors align with the supplied eight slot measurements", async () => {
  const reference = await readProjectFile("css/layout/jihanki_layout.css");
  const shell = await readProjectFile("css/machine-shell.css");

  const selectors = [
    ["slot_1", "#video"],
    ["slot_2", "#photo"],
    ["slot_3", "#note"],
    ["slot_4", "#yokai"],
    ["slot_5", "#music"],
    ["slot_6", "#sound"],
    ["slot_7", "#text"],
    ["slot_8", "#other"],
  ];
  const commonProduct = cssRule(shell, ".product");

  for (const [slot, selector] of selectors) {
    const measured = measurementBlock(reference, slot);
    const implemented = cssRule(shell, selector);
    near(
      px(commonProduct, "width"),
      px(measured, "width"),
      0.01,
      selector + " slot width",
    );
    near(
      px(commonProduct, "height"),
      px(measured, "height"),
      0.01,
      selector + " slot height",
    );
    near(
      px(implemented, "left"),
      px(measured, "left"),
      1.0,
      selector + " horizontal slot position",
    );
    near(
      px(implemented, "top"),
      px(measured, "top"),
      1.0,
      selector + " vertical slot position",
    );
  }
});

test("the measured game-action bank geometry is implemented inside the shared cabinet viewport", async () => {
  const reference = await readProjectFile("css/layout/jihanki_layout.css");
  const html = await readProjectFile("index.html");
  const css = await readProjectFile("css/game-action-buttons.css");

  assert.ok(
    html.includes('href="css/game-action-buttons.css"'),
    "the implemented controls must load their dedicated CSS",
  );
  assert.equal(
    html.includes("css/layout/jihanki_layout.css"),
    false,
    "the raw measurement export must not be loaded as executable CSS",
  );

  const bankMatch = html.match(/<div\s+id="game-action-buttons"[\s\S]*?<\/div>/);
  assert.ok(
    bankMatch,
    "the secondary action bank must exist in the original cabinet DOM",
  );
  const bank = bankMatch[0];
  const container = cssRule(css, "#game-action-buttons");
  assert.ok(
    container.includes("left: 0;"),
    "game-action bank left must be zero on the shared machine canvas",
  );
  assert.ok(
    container.includes("top: 0;"),
    "game-action bank top must be zero on the shared machine canvas",
  );
  near(px(container, "width"), 904, 0.01, "game-action bank canvas width");
  near(px(container, "height"), 1656, 0.01, "game-action bank canvas height");

  const commonButton = cssRule(css, ".game-action-button");
  for (let index = 1; index <= 8; index += 1) {
    const name = "button_" + index;
    const id = "game-action-" + index;
    const measured = measurementBlock(reference, name);
    const buttonRule = cssRule(css, "#" + id);
    const buttonStart = bank.search(
      new RegExp("<button\\s+id=\"" + id + "\""),
    );
    assert.ok(buttonStart >= 0, id + " must exist in the action bank markup");
    const buttonEnd = bank.indexOf("</button>", buttonStart);
    assert.ok(
      buttonEnd > buttonStart,
      id + " must be a complete button element",
    );
    const buttonMarkup = bank.slice(buttonStart, buttonEnd);
    assert.ok(
      buttonMarkup.includes('data-game-control="' + name + '"'),
      id + " must refer to its measured layout position",
    );

    near(px(commonButton, "width"), px(measured, "width"), 0.01, id + " width");
    near(
      px(commonButton, "height"),
      px(measured, "height"),
      0.01,
      id + " height",
    );
    near(
      px(buttonRule, "left"),
      px(measured, "left"),
      0.01,
      id + " horizontal position",
    );
    near(
      px(buttonRule, "top"),
      px(measured, "top"),
      0.01,
      id + " vertical position",
    );
  }
});
