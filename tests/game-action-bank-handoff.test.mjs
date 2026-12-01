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
  const design = await readProjectFile("docs/design/CABINET_FORECOURT_GAME_DESIGN.md");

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
  const html = await readProjectFile("index.html");
  const css = await readProjectFile("css/game-action-buttons.css");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  const serviceWorker = await readProjectFile("sw.js");

  assert.ok(html.includes('href="css/game-action-buttons.css"'),
    "the original application must load the action-bank stylesheet");
  const bankStart = html.indexOf('<div id="game-action-buttons"');
  const bankEnd = html.indexOf("</div>", bankStart);
  assert.ok(bankStart >= 0 && bankEnd > bankStart,
    "the eight-button action bank must be a separate cabinet element");
  const bank = html.slice(bankStart, bankEnd + 6);
  assert.match(bank, /aria-label="Cabinet game actions"/);
  assert.match(bank, /aria-hidden="true"/);
  assert.match(bank, /\shidden(?:\s|>)/,
    "the game-only controls must start hidden in ordinary archive mode");

  for (let index = 1; index <= 8; index += 1) {
    const id = "game-action-" + index;
    const control = "button_" + index;
    const openingTag = '<button id="' + id + '"';
    const buttonStart = bank.indexOf(openingTag);
    assert.ok(buttonStart >= 0, id + " must be present in the action bank");
    const buttonEnd = bank.indexOf("</button>", buttonStart);
    assert.ok(buttonEnd > buttonStart, id + " must be a complete button element");
    const markup = bank.slice(buttonStart, buttonEnd);
    assert.ok(markup.includes('data-game-control="' + control + '"'),
      id + " must be mapped to " + control);
    assert.ok(markup.includes("disabled"),
      id + " must start disabled outside game mode");
    assert.ok(markup.includes("data-game-action-label"),
      id + " must have a dynamic visible label slot");
    assert.ok(css.includes("#" + id + " {"),
      id + " must have a live measured CSS position rule");
  }

  const mappingStart = host.indexOf("const GAME_ACTIONS_BY_SCENE");
  const mappingEnd = host.indexOf("const screenObserver", mappingStart);
  assert.ok(mappingStart >= 0 && mappingEnd > mappingStart,
    "the game host must define both scene action maps");
  const mapping = host.slice(mappingStart, mappingEnd);
  const expectedActions = [
    ["FACE", "cabinet-face"], ["PHOTO", "photo-two"], ["LISTEN", "forecourt-hum"],
    ["SEAM", "service-seam"], ["WAIT", "forecourt-wait"], ["STATUS", "status"],
    ["POCKET", "pocket"], ["NOTEBOOK", "notebook"],
    ["RELAY", "relay-plate"], ["PIPE", "return-pipe"], ["USE SLIP", "slip-slot"],
    ["COOLING", "cooling-switch"], ["COMPARE", "three-cut-marks"], ["WAIT", "channel-wait"]
  ];
  for (const [label, action] of expectedActions) {
    assert.ok(mapping.includes('label: "' + label + '"'), "scene map is missing label " + label);
    assert.ok(mapping.includes('"' + action + '"'), "scene map is missing action " + action);
  }

  const syncStart = host.indexOf("function syncGameActionButtons()");
  const syncEnd = host.indexOf("\nfunction recordById", syncStart);
  assert.ok(syncStart >= 0 && syncEnd > syncStart,
    "the visibility/accessibility synchronizer must exist");
  const sync = host.slice(syncStart, syncEnd);
  for (const contract of [
    "gameMode",
    "gameViewDisplayed",
    "machineInMaintenance()",
    'artifact?.classList.contains("open")',
    "gameActionBank.hidden = !visible",
    'gameActionBank.setAttribute("aria-hidden", String(!visible))',
    "button.disabled = !visible || !action",
    'button.setAttribute("aria-label"',
    "button.title = label"
  ]) {
    assert.ok(sync.includes(contract), "game-action state must include " + contract);
  }

  const handlerStart = host.indexOf("if (gameActionBank)");
  const handlerEnd = host.indexOf("if (screen)", handlerStart);
  assert.ok(handlerStart >= 0 && handlerEnd > handlerStart,
    "the game-action click handler must exist");
  const handler = host.slice(handlerStart, handlerEnd);
  assert.match(handler, /!gameMode[\s\S]*!gameViewDisplayed[\s\S]*machineInMaintenance\(\)/,
    "actions must be gated to active game mode/CRT and yield to maintenance");
  assert.match(handler, /artifact\?\.classList\.contains\("open"\)/,
    "the action bank must not dispatch while an archive record dialog is open");
  assert.match(handler, /GAME_ACTIONS_BY_SCENE\[snapshot\(\)\.machineDisplay\.sceneId\]/,
    "the current scene must select the right button map");
  assert.match(handler, /renderGame\(action\.panel\)/);
  assert.match(handler, /performHotspot\(action\.hotspot\)/,
    "buttons must reuse the existing engine hotspot and panel paths");

  const archiveStart = html.indexOf('<div id="products">');
  const archiveEnd = html.indexOf("</div>", archiveStart);
  assert.ok(archiveStart >= 0 && archiveEnd > archiveStart,
    "the archive selector bank must remain separate");
  const archiveBank = html.slice(archiveStart, archiveEnd);
  assert.equal([...archiveBank.matchAll(/class="product"/g)].length, 8,
    "all eight original archive selectors must remain present");
  assert.match(machine, /querySelectorAll\(["']\.product["']\)[\s\S]*showCategory\(category\)/,
    "the original machine handler must continue to own archive selector dispatch");
  assert.doesNotMatch(host, /querySelectorAll\(["']\.product["']\)|addEventListener\(["']click["'][\s\S]*?\.product/,
    "the game host must not intercept or remap archive selectors");
  assert.doesNotMatch(host, /coin-button|coinButton/,
    "the game-action bank must not take ownership of COIN");
  assert.ok(serviceWorker.includes("./css/game-action-buttons.css"),
    "the service worker must cache the action-bank stylesheet");
  assert.match(serviceWorker, /jihanki-shell-v\d+/,
    "the updated service-worker shell must have a versioned cache");
  assert.match(css, /:focus-visible/);
  assert.match(css, /border-radius:\s*50%/,
    "the eight overlays must follow the actual round physical button faces in the cabinet artwork");
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/,
    "button feedback must respect reduced-motion preferences");
});
test("the home CRT makes the canonical trace route discoverable without adding a separate game launcher", async () => {
  const machine = await readProjectFile("js/machine.js");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const styles = await readProjectFile("css/archive-system.css");
  const start = machine.indexOf("function showHome()");
  const end = machine.indexOf("function showMessage", start);
  assert.ok(start >= 0 && end > start, "the existing JIHANKI home renderer must remain the entry surface");
  const home = machine.slice(start, end);
  assert.match(home, /home-trace-guide/);
  assert.match(home, /PHOTO → A SINGLE MACHINE UNDER SHELTER → FOLLOW RETURN TRACE/);
  assert.match(home, /data-home-action="photo-trace"/);
  assert.match(home, /8 PHYSICAL ACTION BUTTONS \+ FIELD NOTEBOOK INSIDE/);
  assert.match(styles, /\.home-trace-guide/);

  const clickStart = machine.indexOf('screen.addEventListener("click"');
  const clickEnd = machine.indexOf('const collectibleOpen', clickStart);
  const clickHandler = machine.slice(clickStart, clickEnd);
  assert.match(clickHandler, /action === "photo-trace"\) \{ showCategory\("photo"\); return; \}/,
    "the home shortcut must open the canonical PHOTO archive, not launch a second game page");
  assert.doesNotMatch(clickHandler, /enterGameMode|renderGame/,
    "the home shortcut must not bypass the canonical photo record");

  assert.match(host, /currentRecordId !== "photo-02"/,
    "the trace must remain contextual to the documentary photo-02 record");
  assert.match(host, /metadata\.insertAdjacentElement\("afterend", button\)/,
    "FOLLOW RETURN TRACE must be placed beside the record metadata, before long media can push it below the fold");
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
