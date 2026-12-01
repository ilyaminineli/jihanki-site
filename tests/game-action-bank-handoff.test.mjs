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
  assert.match(bank, /role="group"/,
    "the eight scene-specific controls must expose a semantic group to assistive technology");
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
test("the eight round controls use decorative SVG glyphs and full scene-specific accessible names", async () => {
  const index = await readProjectFile("index.html");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const bankStart = index.indexOf('<div id="game-action-buttons"');
  const bankEnd = index.indexOf("</div>", bankStart);
  assert.ok(bankStart >= 0 && bankEnd > bankStart, "the icon bank must remain in the original cabinet");
  const bank = index.slice(bankStart, bankEnd + 6);

  const iconSlots = [...bank.matchAll(/<span class="game-action-icon" data-game-action-label aria-hidden="true"><\/span>/g)];
  assert.equal(iconSlots.length, 8, "each physical action button must contain one decorative icon slot");

  const glyphStart = host.indexOf("const GAME_ACTION_GLYPHS = Object.freeze({");
  const mappingStart = host.indexOf("const GAME_ACTIONS_BY_SCENE", glyphStart);
  assert.ok(glyphStart >= 0 && mappingStart > glyphStart, "the host must define its SVG glyph bank before scene mappings");
  const glyphBlock = host.slice(glyphStart, mappingStart);
  const glyphNames = [...glyphBlock.matchAll(/^\s{2}([A-Za-z][A-Za-z0-9]*):\s*'<svg\b/gm)].map(match => match[1]);
  assert.deepEqual(glyphNames, [
    "aperture", "photograph", "soundWaves", "threshold", "pause", "status", "pocket",
    "notebook", "relay", "pipe", "slip", "coolingFan", "compare"
  ], "the shared glyph bank must contain all 13 authored pictograms");

  const svgTemplates = [...glyphBlock.matchAll(/^\s{2}[A-Za-z][A-Za-z0-9]*:\s*'(<svg[\s\S]*?<\/svg>)',?$/gm)]
    .map(match => match[1]);
  assert.equal(svgTemplates.length, 13, "every glyph definition must contain one complete inline SVG");
  for (const svg of svgTemplates) {
    assert.match(svg, /class="game-action-glyph"/);
    assert.match(svg, /viewBox="0 0 24 24"/);
    assert.match(svg, /aria-hidden="true"/, "pictograms are decorative, not duplicate accessible labels");
    assert.match(svg, /focusable="false"/, "inline SVGs must not enter keyboard focus order");
    assert.doesNotMatch(svg, /<title\b|aria-label=/i, "accessible wording belongs to the native button");
  }

  const mappingEnd = host.indexOf("const screenObserver", mappingStart);
  assert.ok(mappingEnd > mappingStart, "the two scene maps must be present");
  const mapping = host.slice(mappingStart, mappingEnd);
  const accessibleNames = [...mapping.matchAll(/accessibleName:\s*"([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(accessibleNames, [
    "Inspect cabinet face",
    "Open the documentary photograph",
    "Listen to the forecourt signal",
    "Enter the Return Channel",
    "Wait at the Forecourt",
    "Open game status",
    "Open the game Pocket",
    "Open the game Field Notebook",
    "Inspect the relay plate",
    "Listen at the return pipe",
    "Use the Carbon Slip at the slot",
    "Operate the cooling relay",
    "Compare the three marks",
    "Wait by the return pipe",
    "Open the game Pocket",
    "Open the game Field Notebook"
  ], "each of the 16 scene-specific actions must retain its complete accessible wording");

  const glyphReferences = [...mapping.matchAll(/glyph:\s*"([^"]+)"/g)].map(match => match[1]);
  assert.equal(glyphReferences.length, 16, "each scene action must select a pictogram");
  assert.ok(glyphReferences.every(name => glyphNames.includes(name)),
    "every scene action must reference an existing glyph template");
});

test("long orientation and secondary panel content remain in compact CRT disclosures", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const css = await readProjectFile("css/crt-game.css");

  const sceneStart = host.indexOf("function renderScene()");
  const pocketStart = host.indexOf("function renderPocket()", sceneStart);
  const notebookStart = host.indexOf("function renderNotebook()", pocketStart);
  const statusStart = host.indexOf("function renderStatus()", notebookStart);
  const nextFunction = host.indexOf("function renderGame(", statusStart);
  assert.ok(sceneStart >= 0 && pocketStart > sceneStart && notebookStart > pocketStart &&
    statusStart > notebookStart && nextFunction > statusStart,
    "the CRT scene and three compact game panels must have separate renderers");

  const scene = host.slice(sceneStart, pocketStart);
  const pocket = host.slice(pocketStart, notebookStart);
  const notebook = host.slice(notebookStart, statusStart);
  const status = host.slice(statusStart, nextFunction);

  assert.match(scene, /class="crt-game crt-game-scene"/);
  assert.match(scene, /<details class="crt-game-orientation"><summary>READ ORIENTATION<\/summary>/);
  assert.match(scene, /USE THE ROUND CABINET CONTROLS TO OPERATE THIS DISPLAY/);
  assert.doesNotMatch(scene, /crt-game-tools|data-game-panel=/,
    "secondary panels must be opened by the physical cabinet action bank, not a competing CRT toolbar");

  assert.match(pocket, /<details class="crt-game-item-detail"><summary>INSPECT OBJECT<\/summary>/);
  assert.match(pocket, /data-game-return/,
    "Pocket must provide an explicit return to the machine display");

  assert.match(notebook, /entries\.slice\(0,\s*2\)/);
  assert.match(notebook, /<details class="crt-game-history"><summary>EARLIER ENTRIES/);
  assert.match(notebook, /<details class="crt-game-composer"><summary>LEAVE A FIELD IMPRESSION \/ INTERPRETIVE<\/summary>/);
  assert.match(notebook, /maxlength="500"/);
  assert.match(notebook, /never uploaded or added to canonical Notes/i);
  assert.match(notebook, /data-game-notebook-return/);

  assert.match(status, /<details class="crt-game-save-scope"><summary>WHAT THIS SAVE CONTAINS<\/summary>/);
  assert.match(status, /<details class="crt-game-save-tools"><summary>SAVE TOOLS \/ EXPORT, IMPORT, RESET<\/summary>/);
  assert.match(status, /data-game-export/);
  assert.match(status, /data-game-import/);
  assert.match(status, /data-game-reset/);
  assert.match(status, /data-game-return/);

  assert.match(css, /#screen-content \.crt-game-stage\s*\{[^}]*height:\s*78px/);
  assert.match(css, /#screen-content \.crt-game-orientation summary:focus-visible/);
  assert.match(css, /#screen-content \.crt-game-composer > summary:focus-visible/);
  assert.match(css, /#screen-content \.crt-game-panel \.crt-game-back\s*\{[^}]*position:\s*sticky/);
});

test("the existing home CRT and canonical PHOTO record route remain unchanged", async () => {
  const machine = await readProjectFile("js/machine.js");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const styles = await readProjectFile("css/archive-system.css");
  const start = machine.indexOf("function showHome()");
  const end = machine.indexOf("function showMessage", start);
  assert.ok(start >= 0 && end > start, "the original JIHANKI home renderer remains the entry surface");
  const home = machine.slice(start, end);
  assert.match(home, /data-home-action="map"/);
  assert.match(home, /data-home-action="collection"/);
  assert.match(home, /data-home-action="installation"/);
  assert.match(home, /data-home-action="search"/);
  assert.match(home, /data-home-action="audio"/);
  assert.match(home, /data-home-action="temporal"/);
  assert.doesNotMatch(home, /home-trace-guide|photo-trace/,
    "the home CRT must not gain a new game card or direct game launcher");
  assert.doesNotMatch(styles, /\.home-trace-guide/,
    "the established CRT styling must not be redesigned for the trace");

  assert.match(host, /currentRecordId !== "photo-02"/,
    "trace entry must remain contextual to the existing canonical photo-02 record");
  assert.match(host, /actions\.append\(button\)/,
    "the existing record action area retains FOLLOW RETURN TRACE");
  assert.doesNotMatch(host, /metadata\.insertAdjacentElement/,
    "the archive record layout must not be rearranged by the game host");
});

test("the eight game actions map to the measured existing round cabinet buttons", async () => {
  const reference = await readProjectFile("css/layout/jihanki_layout.css");
  const css = await readProjectFile("css/game-action-buttons.css");
  const index = await readProjectFile("index.html");
  const positions = [
    ["button_1", "game-action-1", 126, 883],
    ["button_2", "game-action-2", 282, 883],
    ["button_3", "game-action-3", 437, 883],
    ["button_4", "game-action-4", 593, 883],
    ["button_5", "game-action-5", 126, 1213],
    ["button_6", "game-action-6", 282, 1213],
    ["button_7", "game-action-7", 437, 1213],
    ["button_8", "game-action-8", 593, 1213]
  ];
  for (const [referenceId, id, left, top] of positions) {
    const measured = measurementBlock(reference, referenceId);
    const buttonRule = rule(css, "#" + id);
    assert.equal(px(measured, "left"), left);
    assert.equal(px(measured, "top"), top);
    assert.equal(px(measured, "width"), 62.76);
    assert.equal(px(measured, "height"), 60.24);
    assert.equal(px(buttonRule, "left"), left, id + " must match the guide's X position");
    assert.equal(px(buttonRule, "top"), top, id + " must match the guide's Y position");
  }
  assert.match(css, /background:\s*transparent/,
    "game actions must overlay the artwork without replacing the existing physical buttons");
  assert.match(css, /border-radius:\s*50%/,
    "the hit areas must match the round physical button faces");
  assert.match(index, /id="game-action-buttons"/);
  assert.equal([...index.matchAll(/id="game-action-[1-8]"/g)].length, 8);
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
