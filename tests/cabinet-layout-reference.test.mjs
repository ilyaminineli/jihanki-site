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
  const match = block.match(new RegExp("\\b" + property + ":\\s*([^;]+);"));
  assert.ok(match, "expected CSS property " + property);
  return match[1].trim();
}

function px(block, property) {
  const raw = value(block, property);
  const match = raw.match(/^([0-9.]+)px$/);
  assert.ok(match, "expected pixel " + property + ", received " + raw);
  return Number(match[1]);
}

test("the production CRT retains the original cabinet geometry, not Figma coordinates", async () => {
  const [html, screenCss, tokens] = await Promise.all([
    read("index.html"),
    read("css/machine-screen.css"),
    read("css/modular-style.css"),
  ]);
  assert.doesNotMatch(html, /machine-ui-mapping\.css/);
  assert.doesNotMatch(
    html,
    /css\/layout\/(?:interaction_zone_map|game_ui_direction)/,
  );
  const screen = cssRule(screenCss, "#screen");
  assert.equal(px(screen, "left"), 176.91);
  assert.equal(px(screen, "top"), 134.87);
  assert.equal(px(screen, "width"), 549.18);
  assert.equal(px(screen, "height"), 431.25);
  assert.match(tokens, /--jhk-crt-content-width:\s*238px/);
  assert.match(tokens, /--jhk-crt-content-height:\s*177px/);
  assert.match(
    screenCss,
    /transform: scale\(var\(--jhk-crt-scale-x\), var\(--jhk-crt-scale-y\)\)/,
  );
});

test("the eight original rectangular archive bays remain plain category-navigation buttons", async () => {
  const [html, shell, machine] = await Promise.all([
    read("index.html"),
    read("css/machine-shell.css"),
    read("js/machine.js"),
  ]);
  const start = html.indexOf('<div id="products"');
  const end = html.indexOf('id="game-action-buttons"', start);
  assert.ok(
    start >= 0 && end > start,
    "archive category bank exists before the independent game bank",
  );
  const slots = html.slice(start, end);
  assert.equal((slots.match(/class="product"/g) || []).length, 8);
  assert.doesNotMatch(slots, /memory-ticket|memory-slot-code|barcode|B[1-8]/i);
  assert.match(shell, /\.product-label[\s\S]*top: 50%/);
  const expected = [
    ["video", "video", "VIDEO", 80.44, 630.5],
    ["photo", "photo", "PHOTO", 239.44, 630.5],
    ["note", "utau", "UTAU", 398.44, 630.5],
    ["yokai", "text", "DOCS", 557.44, 630.5],
    ["music", "music", "MUSIC", 81.44, 951.5],
    ["sound", "sound", "SOUND", 240.44, 951.5],
    ["text", "text-index", "NOTES", 399.44, 951.5],
    ["other", "performance", "PERF", 558.44, 951.5],
  ];
  for (const [id, category, label, left, top] of expected) {
    const idIndex = slots.indexOf('id="' + id + '"');
    const buttonStart = slots.lastIndexOf("<button", idIndex);
    const buttonEnd = slots.indexOf("</button>", idIndex);
    assert.ok(
      buttonStart >= 0 && buttonEnd > idIndex,
      "slot #" + id + " is a complete button",
    );
    const button = slots.slice(buttonStart, buttonEnd);
    assert.match(button, new RegExp('data-category="' + category + '"'));
    assert.ok(
      button.includes('<span class="product-label">' + label + "</span>"),
    );
    assert.match(button, /aria-label=/);
    assert.match(button, /aria-pressed="false"/);
    const geometry = cssRule(shell, "#" + id);
    assert.equal(px(geometry, "left"), left, id + " left");
    assert.equal(px(geometry, "top"), top, id + " top");
  }
  const common = cssRule(shell, ".product");
  assert.equal(px(common, "width"), 143.13);
  assert.equal(px(common, "height"), 246.5);
  assert.match(common, /pointer-events: auto/);
  assert.match(
    machine,
    /setAttribute\(\s*"aria-pressed"\s*,\s*String\(E === t\)\s*,?\s*\)/,
  );
  assert.doesNotMatch(machine, /memory-ticket-status|is-empty/);
});

test("round physical buttons remain a separate game-only action bank", async () => {
  const [html, controls, host] = await Promise.all([
    read("index.html"),
    read("css/game-action-buttons.css"),
    read("js/game/cabinet-host.mjs"),
  ]);
  const bankStart = html.indexOf('id="game-action-buttons"');
  const bankEnd = html.indexOf("</div>", bankStart);
  const bank = html.slice(bankStart, bankEnd);
  assert.equal((html.match(/id="game-action-[1-8]"/g) || []).length, 8);
  assert.equal((html.match(/class="game-action-caption"/g) || []).length, 8);
  assert.match(bank, /aria-hidden="true"/);
  assert.match(bank, /hidden/);
  assert.equal((html.match(/class="product"/g) || []).length, 8);
  assert.match(host, /g\.hidden = !t/);
  assert.match(host, /g\.setAttribute\("aria-hidden", String\(!t\)\)/);
  assert.match(host, /const t = Boolean\(A && N && h && !J\(\)/);
  assert.doesNotMatch(host, /productSelectorBank/);
  const first = cssRule(controls, "#game-action-1");
  assert.equal(px(first, "left"), 126);
  assert.equal(px(first, "top"), 883);
  const common = cssRule(controls, ".game-action-button");
  assert.equal(px(common, "width"), 62.76);
  assert.equal(px(common, "height"), 60.24);
  const physicalButtons = [
    ...bank.matchAll(/<button\b[^>]*data-game-control="button_[1-8]"[^>]*>/g),
  ];
  assert.equal(physicalButtons.length, 8);
  assert.ok(
    physicalButtons.every((match) =>
      /\bdisabled(?:="disabled")?/.test(match[0]),
    ),
    "all eight physical game controls begin disabled until the game host admits them",
  );
});

test("speculative Figma controls are not inserted into the production cabinet", async () => {
  const html = await read("index.html");
  for (const id of [
    "refund-credit-placeholder",
    "archive-access-placeholder",
    "audio-toggle-placeholder",
    "return-lever-placeholder",
    "service-lock-placeholder",
    "credit-indicator-placeholder",
  ]) {
    assert.doesNotMatch(html, new RegExp(id));
  }
  for (const id of ["coin-button", "home-button", "memory-button"])
    assert.match(html, new RegExp('id="' + id + '"'));
});

test("game scene is a readable CRT reader while trace actions live in the physical cabinet slots", async () => {
  const [host, styles] = await Promise.all([
    read("js/game/cabinet-host.mjs"),
    read("css/crt-game.css"),
  ]);
  for (const cls of [
    "crt-game-shell",
    "crt-game-header",
    "crt-game-reader",
    "crt-game-main",
    "crt-game-status",
  ]) {
    assert.ok(host.includes(cls), "active game host uses " + cls);
    assert.ok(styles.includes("." + cls), "game stylesheet owns " + cls);
  }
  assert.ok(host.includes("resolveCabinetTraceActions"));
  assert.match(
    host,
    /c &&\s*c\.addEventListener\(\s*"click"/,
    "the Cabinet Host owns the capture-phase physical slot arbitration while the game view is active",
  );
  assert.match(
    host,
    /if \(!t \|\| !N \|\| !A \|\| J\(\)\) return/,
    "physical archive slot interception is gated to an active, non-maintenance game session",
  );
  assert.match(host, /e\.preventDefault\(\)/);
  assert.match(host, /e\.stopImmediatePropagation\(\)/);
  assert.match(
    host,
    /const a = String\(t\.dataset\.gameHotspot \|\| ""\);[\s\S]*?Ee\(a\)/,
    "a physical slot dispatches the mapped scene hotspot through the Cabinet Host",
  );
  assert.ok(host.includes("RETURN TO YOUR TRACE"));
  assert.doesNotMatch(
    host,
    /crt-game-actions-zone|crt-game-trace-rail|crt-game-next-action/,
  );
  assert.doesNotMatch(host, /A3 \/ Choose, confirm, or back/);
  assert.match(host, /A2 and A3 \/ Expanded scene reader/);
  assert.match(host, /aria-label="Machine notice ticker"/);
  assert.doesNotMatch(host, /A4 \/ MACHINE NOTICE|crt-game-notice-label/);
  assert.match(
    styles,
    /#screen-content \.crt-game\s*\{[^}]*overflow:\s*hidden auto/s,
    "the CRT host shell retains the scrollable reader surface",
  );
  assert.match(
    styles,
    /\.crt-game-reader\s*\{[\s\S]*?grid-template-rows:\s*minmax\(0,\s*1fr\)\s+24px/,
  );
  assert.match(host, /class="crt-game-reader"/);
});
