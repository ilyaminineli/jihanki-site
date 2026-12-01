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

test("the new physical game-action bank is rendered, scene-mapped and isolated from archive selectors", async () => {
  const design = await readProjectFile("docs/CABINET_FORECOURT_GAME_DESIGN.md");
  const html = await readProjectFile("index.html");
  const css = await readProjectFile("css/game-action-buttons.css");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  const serviceWorker = await readProjectFile("sw.js");

  assert.ok(html.includes('href="css/game-action-buttons.css"'),
    "the original application must load the game-action bank stylesheet");
  const bankMatch = html.match(/<div id="game-action-buttons"[\s\S]*?<\/div>/);
  assert.ok(bankMatch, "the eight-button action bank must be a separate cabinet element");
  const bank = bankMatch[0];
  assert.match(bank, /aria-label="Cabinet game actions"/);
  assert.match(bank, /aria-hidden="true"/);
  assert.match(bank, /\shidden(?:\s|>)/,
    "the game-only physical controls must start hidden in ordinary archive mode");

  for (let index = 1; index <= 8; index += 1) {
    const id = "game-action-" + index;
    const control = "button_" + index;
    const button = bank.match(new RegExp('<button id="' + id + '"[^>]*data-game-control="' + control + '"[^>]*disabled[^>]*>[\\\\s\\\\S]*?<\\\\/button>'));
    assert.ok(button, id + " must exist, begin disabled and carry " + control);
    assert.ok(button[0].includes('data-game-action-label'),
      id + " must have a live visible label slot");
    assert.ok(css.includes("#" + id + " {"),
      id + " must have its own measured position rule");
  }

  const mapping = host.slice(
    host.indexOf("const GAME_ACTIONS_BY_SCENE"),
    host.indexOf("const screenObserver")
  );
  const forecourt = [
    ["FACE", "cabinet-face"], ["PHOTO", "photo-two"], ["LISTEN", "forecourt-hum"],
    ["SEAM", "service-seam"], ["WAIT", "forecourt-wait"], ["STATUS", "status"],
    ["POCKET", "pocket"], ["NOTEBOOK", "notebook"]
  ];
  const channel = [
    ["RELAY", "relay-plate"], ["PIPE", "return-pipe"], ["USE SLIP", "slip-slot"],
    ["COOLING", "cooling-switch"], ["COMPARE", "three-cut-marks"], ["WAIT", "channel-wait"],
    ["POCKET", "pocket"], ["NOTEBOOK", "notebook"]
  ];
  for (const [label, action] of [...forecourt, ...channel]) {
    assert.ok(mapping.includes('label: "' + label + '"'), "scene mapping is missing label " + label);
    assert.ok(mapping.includes('"' + action + '"') || mapping.includes('panel: "' + action + '"'),
      "scene mapping is missing action " + action);
  }

  const syncStart = host.indexOf("function syncGameActionButtons()");
  const syncEnd = host.indexOf("\nfunction recordById", syncStart);
  assert.ok(syncStart >= 0 && syncEnd > syncStart, "the game-action visibility synchronizer must exist");
  const sync = host.slice(syncStart, syncEnd);
  for (const guard of [
    "gameMode",
    "gameViewDisplayed",
    "machineInMaintenance()",
    'artifact?.classList.contains("open")',
    'gameActionBank.hidden = !visible',
    'gameActionBank.setAttribute("aria-hidden", String(!visible))',
    "button.disabled = !visible || !action",
    'button.setAttribute("aria-label"',
    "button.title = label"
  ]) {
    assert.ok(sync.includes(guard), "game-action visibility/accessibility must include " + guard);
  }

  const handlerStart = host.indexOf("if (gameActionBank)");
  const handlerEnd = host.indexOf("if (screen)", handlerStart);
  assert.ok(handlerStart >= 0 && handlerEnd > handlerStart, "the physical action bank click handler must exist");
  const handler = host.slice(handlerStart, handlerEnd);
  assert.match(handler, /!gameMode[\s\S]*!gameViewDisplayed[\s\S]*machineInMaintenance\(\)/,
    "actions must be gated to active game-mode CRT and maintenance must take precedence");
  assert.match(handler, /artifact\?\.classList\.contains\("open"\)/,
    "the game-action bank must not dispatch while an archive record dialog is open");
  assert.match(handler, /GAME_ACTIONS_BY_SCENE\[snapshot\(\)\.machineDisplay\.sceneId\]/,
    "the active scene chooses the corresponding button action map");
  assert.match(handler, /if \(action\.panel\) renderGame\(action\.panel\)/);
  assert.match(handler, /else if \(action\.hotspot\) performHotspot\(action\.hotspot\)/,
    "physical buttons must reuse existing engine hotspot/panel paths");

  const archiveBank = html.match(/<div id="products">([\s\S]*?)<\/div>/);
  assert.ok(archiveBank, "the original archive selector bank must remain present");
  assert.equal([...archiveBank[1].matchAll(/class="product"/g)].length, 8,
    "the action bank must not replace the original eight archive selectors");
  assert.match(machine, /querySelectorAll\(["']\.product["']\)[\s\S]*showCategory\(category\)/,
    "the original machine handler continues to own archive category selection");
  assert.doesNotMatch(host, /querySelectorAll\(["']\.product["']\)|addEventListener\(["']click["'][\s\S]*?\.product/,
    "the game host must not intercept or remap archive selectors");
  assert.ok(serviceWorker.includes("./css/game-action-buttons.css"),
    "the offline shell must cache the new action-bank stylesheet");
  assert.match(serviceWorker, /jihanki-shell-v63/,
    "the shell cache must be versioned for the added stylesheet");
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/,
    "game-action feedback must respect reduced motion");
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
