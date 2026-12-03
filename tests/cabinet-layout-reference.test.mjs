import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

function cssRule(source, selector) {
  const start = source.indexOf(selector + " {");
  assert.ok(start >= 0, "stylesheet must define " + selector);
  const open = source.indexOf("{", start);
  const close = source.indexOf("}", open);
  assert.ok(close > open, "CSS rule must close for " + selector);
  return source.slice(open + 1, close);
}

function value(block, property) {
  const match = block.match(
    new RegExp("\\b" + property + ":\\s*([^;]+);"),
  );
  assert.ok(match, "expected CSS property " + property);
  return match[1].trim();
}

function px(block, property) {
  const raw = value(block, property);
  const match = raw.match(/^([0-9.]+)px$/);
  assert.ok(match, "expected pixel " + property + ", received " + raw);
  return Number(match[1]);
}

function near(actual, expected, tolerance, label) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    label + " (actual " + actual + ", expected " + expected + ")",
  );
}

function figmaClassRule(source, className) {
  return cssRule(source, "." + className);
}

test("Interaction Zone Map is the sole production physical layout source", async () => {
  const [html, mapping, figma] = await Promise.all([
    read("index.html"),
    read("css/machine-ui-mapping.css"),
    read("css/layout/interaction_zone_map/css/main.css"),
  ]);
  assert.ok(html.includes('href="css/machine-ui-mapping.css"'));
  assert.ok(
    html.indexOf('href="css/machine-ui-mapping.css"') >
      html.indexOf('href="css/crt-game.css"'),
    "measured mapping must load after legacy styles",
  );
  assert.ok(!html.includes("css/layout/game_ui_direction/css/main.css"));
  assert.ok(!html.includes("css/layout/interaction_zone_map/css/main.css"));

  const crt = cssRule(mapping, "#screen");
  const figmaCrt = figmaClassRule(figma, "v2_12");
  for (const property of ["left", "top", "width", "height"]) {
    near(
      px(crt, property),
      px(figmaCrt, property),
      0.01,
      "CRT " + property + " must match Interaction Zone Map",
    );
  }

  const content = cssRule(mapping, "#screen-content");
  near(px(content, "left"), 22, 0.01, "safe content local x");
  near(px(content, "top"), 20, 0.01, "safe content local y");
  near(
    Number(mapping.match(/--jhk-crt-content-width:\s*([0-9.]+)px/)?.[1]),
    466 / 2.307479,
    0.02,
    "safe content unscaled width",
  );
  near(
    Number(mapping.match(/--jhk-crt-content-height:\s*([0-9.]+)px/)?.[1]),
    336 / 2.436441,
    0.02,
    "safe content unscaled height",
  );
});

test("the eight rectangular archive slots remain clickable category navigation", async () => {
  const [html, mapping, figma, machine] = await Promise.all([
    read("index.html"),
    read("css/machine-ui-mapping.css"),
    read("css/layout/interaction_zone_map/css/main.css"),
    read("js/machine.js"),
  ]);
  const expected = [
    ["video", "video", "v2_27", "v2_30"],
    ["photo", "photo", "v2_33", "v2_36"],
    ["note", "utau", "v2_39", "v2_42"],
    ["yokai", "text", "v2_45", "v2_48"],
    ["music", "music", "v2_51", "v2_54"],
    ["sound", "sound", "v2_57", "v2_60"],
    ["text", "text-index", "v2_63", "v2_66"],
    ["other", "performance", "v2_69", "v2_72"],
  ];
  const start = html.indexOf('<div id="products"');
  const end = html.indexOf("</div>", start);
  const slotMarkup = html.slice(start, end);
  assert.equal((slotMarkup.match(/class="product memory-slot"/g) || []).length, 8);
  assert.match(mapping, /#products \.product\.memory-slot[\s\S]*pointer-events: auto/);
  assert.match(mapping, /#products[\s\S]*pointer-events: none/);
  assert.match(machine, /document\.querySelectorAll\("\.product"\)/);
  assert.doesNotMatch(html, /id="product-selectors"/);

  const categories = new Set();
  for (const [id, category, bayClass, roundClass] of expected) {
    const buttonStart = slotMarkup.indexOf('id="' + id + '"');
    assert.ok(buttonStart >= 0, id + " archive slot exists");
    assert.ok(
      slotMarkup.slice(buttonStart, buttonStart + 500).includes('data-category="' + category + '"'),
      id + " retains its archive category",
    );
    categories.add(category);
    const live = cssRule(mapping, "#" + id);
    const figmaBay = figmaClassRule(figma, bayClass);
    for (const property of ["left", "top"]) {
      near(px(live, property), px(figmaBay, property), 0.01, id + " slot " + property);
    }
    const common = cssRule(mapping, "#products .product.memory-slot");
    near(px(common, "width"), px(figmaBay, "width"), 0.01, id + " slot width");
    near(px(common, "height"), px(figmaBay, "height"), 0.01, id + " slot height");
  }
  assert.equal(categories.size, 8);
});

test("the eight round physical buttons are a separate game-mode action bank", async () => {
  const [html, mapping, figma, host] = await Promise.all([
    read("index.html"),
    read("css/machine-ui-mapping.css"),
    read("css/layout/interaction_zone_map/css/main.css"),
    read("js/game/cabinet-host.mjs"),
  ]);
  const bankStart = html.indexOf('<div\n        id="game-action-buttons"');
  assert.ok(bankStart >= 0, "separate game action bank exists");
  const bankEnd = html.indexOf("</div>", bankStart);
  const bank = html.slice(bankStart, bankEnd);
  assert.equal((html.match(/id="game-action-[1-8]"/g) || []).length, 8);
  assert.match(bank, /aria-hidden="true"/);
  assert.match(bank, /hidden/);
  assert.match(mapping, /#game-action-buttons[\s\S]*z-index: 55/);
  assert.match(host, /gameActionBank\.hidden = !visible/);
  assert.doesNotMatch(host, /productSelectorBank/);

  const buttonMap = [
    ["game-action-1", "v2_30"],
    ["game-action-2", "v2_36"],
    ["game-action-3", "v2_42"],
    ["game-action-4", "v2_48"],
    ["game-action-5", "v2_54"],
    ["game-action-6", "v2_60"],
    ["game-action-7", "v2_66"],
    ["game-action-8", "v2_72"],
  ];
  const common = cssRule(mapping, "#game-action-buttons .game-action-button");
  for (const [id, className] of buttonMap) {
    const live = cssRule(mapping, "#" + id);
    const figmaGeometry = figmaClassRule(figma, className);
    for (const property of ["left", "top", "width", "height"]) {
      near(px(live, property), px(figmaGeometry, property), 0.01, id + " " + property);
    }
  }
  near(px(common, "width"), 74, 0.01, "round control target width");
  near(px(common, "height"), 74, 0.01, "round control target height");
});

test("coin, HOME and pickup retain distinct physical control ownership", async () => {
  const [html, mapping, shell] = await Promise.all([
    read("index.html"),
    read("css/machine-ui-mapping.css"),
    read("css/machine-shell.css"),
  ]);
  assert.match(mapping, /#coin-button[\s\S]*left: calc\(810px - max\(29px/);
  assert.match(mapping, /#coin-button[\s\S]*top: calc\(800px - max\(31px/);
  assert.match(mapping, /#coin-button[\s\S]*width: max\(58px/);
  assert.match(mapping, /#memory-button[\s\S]*left: calc\(453\.5px - max\(269\.5px/);
  assert.match(mapping, /#memory-button[\s\S]*top: calc\(1445px - max\(61px/);
  assert.match(mapping, /#memory-button[\s\S]*width: 539px/);
  const home = cssRule(shell, "#home-button");
  near(px(home, "left"), 750.1, 0.01, "HOME physical position remains unchanged");
  near(px(home, "top"), 1234.22, 0.01, "HOME physical position remains unchanged");
  assert.ok(html.includes('id="home-button"'));
});

test("future controls remain hidden and disabled placeholders", async () => {
  const [html, mapping] = await Promise.all([
    read("index.html"),
    read("css/machine-ui-mapping.css"),
  ]);
  for (const id of [
    "refund-credit-placeholder",
    "archive-access-placeholder",
    "audio-toggle-placeholder",
    "return-lever-placeholder",
    "service-lock-placeholder",
    "credit-indicator-placeholder",
  ]) {
    const start = html.indexOf('id="' + id + '"');
    assert.ok(start >= 0, id + " placeholder exists");
    const tagEnd = html.indexOf(">", start);
    const tag = html.slice(start, tagEnd + 1);
    assert.match(tag, /hidden/);
    assert.match(mapping, new RegExp("#" + id));
  }
  const archivePlaceholder = html.slice(
    html.indexOf('id="archive-access-placeholder"'),
    html.indexOf(">", html.indexOf('id="archive-access-placeholder"')) + 1,
  );
  assert.match(archivePlaceholder, /disabled/);
  assert.match(archivePlaceholder, /aria-hidden="true"/);
});

test("current game scenes and future modes share the mapped A1–A4 CRT grid", async () => {
  const mapping = await read("css/machine-ui-mapping.css");
  for (const zone of ["a1", "a2", "a3", "a4"])
    assert.match(mapping, new RegExp("\\.crt-game-zone-" + zone));
  assert.match(mapping, /grid-template-rows:[\s\S]*calc\(44px/);
  assert.match(mapping, /minmax\(0, calc\(184px/);
  assert.match(mapping, /calc\(52px/);
  assert.match(mapping, /calc\(32px/);
  assert.match(mapping, /row-gap: calc\(8px/);
});
