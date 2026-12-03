import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

function cssRule(source, selector) {
  const start = source.indexOf(selector + " {");
  assert.ok(start >= 0, "mapping stylesheet must define " + selector);
  const open = source.indexOf("{", start);
  const close = source.indexOf("}", open);
  assert.ok(close > open, "CSS rule must close for " + selector);
  return source.slice(open + 1, close);
}

function px(block, property) {
  const match = block.match(
    new RegExp("(?:^|\\n)\\s*" + property + ":\\s*([0-9.]+)px\\s*;"),
  );
  assert.ok(match, "expected pixel " + property + " declaration");
  return Number(match[1]);
}

function near(actual, expected, tolerance, message) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    message + " (actual " + actual + ", expected " + expected + ")",
  );
}

test("the Figma CRT bounds and safe content geometry are the active machine mapping", async () => {
  const [html, mapping] = await Promise.all([
    read("index.html"),
    read("css/machine-ui-mapping.css"),
  ]);
  assert.ok(html.includes('href="css/machine-ui-mapping.css"'));
  assert.ok(
    html.indexOf('href="css/machine-ui-mapping.css"') >
      html.indexOf('href="css/crt-game.css"'),
    "the measured mapping must load after legacy component styles",
  );
  const screen = cssRule(mapping, "#screen");
  near(px(screen, "left"), 194, 0.01, "CRT left");
  near(px(screen, "top"), 160, 0.01, "CRT top");
  near(px(screen, "width"), 510, 0.01, "CRT width");
  near(px(screen, "height"), 380, 0.01, "CRT height");

  const content = cssRule(mapping, "#screen-content");
  near(px(content, "left"), 22, 0.01, "CRT safe inset left");
  near(px(content, "top"), 20, 0.01, "CRT safe inset top");
  const tokens = mapping.match(/--jhk-crt-content-width:\\s*([0-9.]+)px/)?.[1];
  const height = mapping.match(/--jhk-crt-content-height:\\s*([0-9.]+)px/)?.[1];
  near(Number(tokens), 201.96, 0.01, "unscaled CRT content width");
  near(Number(height), 137.91, 0.01, "unscaled CRT content height");
  assert.match(mapping, /calc\(44px \/ var\(--jhk-crt-scale-y\)\)/);
  assert.match(mapping, /calc\(184px \/ var\(--jhk-crt-scale-y\)\)/);
  assert.match(mapping, /calc\(52px \/ var\(--jhk-crt-scale-y\)\)/);
  assert.match(mapping, /calc\(32px \/ var\(--jhk-crt-scale-y\)\)/);
});

test("the eight printed ticket bays are passive and match the Figma positions", async () => {
  const [html, mapping] = await Promise.all([
    read("index.html"),
    read("css/machine-ui-mapping.css"),
  ]);
  const bays = [
    ["video", 80, 625],
    ["photo", 240, 625],
    ["utau", 400, 625],
    ["text", 560, 625],
    ["music", 80, 951],
    ["sound", 240, 951],
    ["notes", 400, 951],
    ["performance", 560, 951],
  ];
  const commonBay = cssRule(mapping, "#products .memory-bay");
  near(px(commonBay, "width"), 136, 0.01, "preview bay width");
  near(px(commonBay, "height"), 245, 0.01, "preview bay height");
  const ticket = cssRule(mapping, "#products .memory-ticket");
  near(px(ticket, "left"), 12, 0.01, "ticket inset left");
  near(px(ticket, "top"), 33, 0.01, "ticket inset top");
  near(px(ticket, "width"), 112, 0.01, "ticket width");
  near(px(ticket, "height"), 150, 0.01, "ticket height");

  const productsStart = html.indexOf('<div id="products"');
  const productsEnd = html.indexOf("</div>", productsStart);
  const products = html.slice(productsStart, productsEnd);
  assert.match(products, /aria-hidden="true"/);
  assert.doesNotMatch(products, /<button\b/);
  for (const [id, left, top] of bays) {
    const rule = cssRule(mapping, "#memory-bay-" + id);
    near(px(rule, "left"), left, 0.01, "memory bay " + id + " left");
    near(px(rule, "top"), top, 0.01, "memory bay " + id + " top");
    assert.ok(html.includes('id="memory-bay-' + id + '"'));
  }
});

test("numbered category selectors replace the old clickable ticket bays", async () => {
  const [html, mapping] = await Promise.all([
    read("index.html"),
    read("css/machine-ui-mapping.css"),
  ]);
  const expected = [
    ["video", 156, 913],
    ["photo", 313, 913],
    ["note", 470, 913],
    ["yokai", 627, 913],
    ["music", 156, 1248],
    ["sound", 313, 1248],
    ["text", 470, 1248],
    ["other", 627, 1248],
  ];
  const bankStart = html.indexOf('<div id="product-selectors"');
  const bankEnd = html.indexOf("</div>", bankStart);
  const bank = html.slice(bankStart, bankEnd);
  assert.match(bank, /role="group"/);
  assert.equal((bank.match(/class="product"/g) || []).length, 8);
  assert.match(mapping, /width: max\(74px, calc\(44px \/ var\(--scale, 1\)\)\)/);
  assert.match(mapping, /height: max\(74px, calc\(44px \/ var\(--scale, 1\)\)\)/);
  assert.match(mapping, /min-width: 44px/);
  assert.match(mapping, /min-height: 44px/);
  for (const [id, left, top] of expected) {
    const rule = cssRule(mapping, "#" + id);
    near(px(rule, "left"), left, 0.01, id + " selector centre x");
    near(px(rule, "top"), top, 0.01, id + " selector centre y");
    assert.ok(
      bank.includes('id="' + id + '"') &&
        bank.includes('data-slot-key="' + (expected.findIndex((item) => item[0] === id) + 1) + '"'),
      id + " must keep its category identity and keyboard number",
    );
  }
});

test("the game-action bank reuses the same eight physical selector centres", async () => {
  const [html, gameCss, mapping] = await Promise.all([
    read("index.html"),
    read("css/game-action-buttons.css"),
    read("css/machine-ui-mapping.css"),
  ]);
  assert.ok(html.includes('id="game-action-buttons"'));
  const expected = [
    ["game-action-1", 156, 913],
    ["game-action-2", 313, 913],
    ["game-action-3", 470, 913],
    ["game-action-4", 627, 913],
    ["game-action-5", 156, 1248],
    ["game-action-6", 313, 1248],
    ["game-action-7", 470, 1248],
    ["game-action-8", 627, 1248],
  ];
  const common = cssRule(mapping, ".game-action-button");
  assert.match(common, /width: max\(74px/);
  assert.match(common, /height: max\(74px/);
  for (const [id, left, top] of expected) {
    const rule = cssRule(mapping, "#" + id);
    near(px(rule, "left"), left, 0.01, id + " centre x");
    near(px(rule, "top"), top, 0.01, id + " centre y");
  }
  const container = cssRule(gameCss, "#game-action-buttons");
  near(px(container, "width"), 904, 0.01, "action bank canvas width");
  near(px(container, "height"), 1656, 0.01, "action bank canvas height");
  assert.match(mapping, /#product-selectors \.product/);
  assert.match(mapping, /#game-action-buttons \{/);
});

test("live C1, C3 HOME and C4 controls are remapped without activating future placeholders", async () => {
  const [html, mapping] = await Promise.all([
    read("index.html"),
    read("css/machine-ui-mapping.css"),
  ]);
  assert.match(mapping, /#coin-button \{[\s\S]*?left: calc\(810px/);
  assert.match(mapping, /#coin-button \{[\s\S]*?width: max\(58px/);
  assert.match(mapping, /#memory-button \{[\s\S]*?left: calc\(453\.5px/);
  assert.match(mapping, /#memory-button \{[\s\S]*?width: 539px/);
  assert.match(mapping, /#home-button \{[\s\S]*?left: calc\(807\.5px/);
  for (const id of [
    "refund-credit-placeholder",
    "archive-access-placeholder",
    "audio-toggle-placeholder",
    "return-lever-placeholder",
    "service-lock-placeholder",
    "credit-indicator-placeholder",
  ]) {
    assert.match(html, new RegExp('id="' + id + '"[^>]*hidden'));
    assert.match(mapping, new RegExp("#" + id));
  }
  assert.match(
    html,
    /id="home-button"[\s\S]*?aria-label="Home"/,
    "HOME must remain the live cabinet control in the overlapping C3 region",
  );
});

test("the six future CRT states share one reusable A1–A4 grid", async () => {
  const mapping = await read("css/machine-ui-mapping.css");
  const html = await read("index.html");
  assert.ok(html.includes('href="css/machine-ui-mapping.css"'));
  assert.match(mapping, /\.crt-game-zone-a1/);
  assert.match(mapping, /\.crt-game-zone-a2/);
  assert.match(mapping, /\.crt-game-zone-a3/);
  assert.match(mapping, /\.crt-game-zone-a4/);
  assert.match(mapping, /grid-template-rows:[\s\S]*calc\(44px/);
  assert.match(mapping, /minmax\(0, calc\(184px/);
  assert.match(mapping, /calc\(52px/);
  assert.match(mapping, /calc\(32px/);
});
