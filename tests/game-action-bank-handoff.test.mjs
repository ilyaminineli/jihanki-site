import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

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
  const match = block.match(
    new RegExp("(?:^|\\n)\\s*" + property + ":\\s*([0-9.]+)px\\s*;"),
  );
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
  const design = await readProjectFile(
    "docs/design/CABINET_FORECOURT_GAME_DESIGN.md",
  );

  const expected = [
    ["button_1", 126, 883, "FACE", "cabinet-face", "RELAY", "relay-plate"],
    ["button_2", 282, 883, "PHOTO", "photo-two", "PIPE", "return-pipe"],
    ["button_3", 437, 883, "LISTEN", "forecourt-hum", "USE SLIP", "slip-slot"],
    ["button_4", 593, 883, "SEAM", "service-seam", "COOLING", "cooling-switch"],
    [
      "button_5",
      126,
      1213,
      "THREADS",
      "archive-thread-entry",
      "COMPARE",
      "three-cut-marks",
    ],
    [
      "button_6",
      282,
      1213,
      "STATUS",
      "Status panel",
      "CYCLE",
      "pulse-cycle-selector",
    ],
    [
      "button_7",
      437,
      1213,
      "POCKET",
      "game inventory",
      "POCKET",
      "game inventory",
    ],
    [
      "button_8",
      593,
      1213,
      "NOTEBOOK",
      "Field Notebook",
      "NOTEBOOK",
      "Field Notebook",
    ],
  ];

  assert.ok(
    design.includes("### Additional eight-button game-action bank"),
    "the designer must distinguish the action bank from the eight archive selectors",
  );

  for (const [
    id,
    left,
    top,
    forecourtLabel,
    forecourtAction,
    channelLabel,
    channelAction,
  ] of expected) {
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
      channelAction,
    ];
    for (const term of designRow) {
      assert.ok(
        design.includes(term),
        id + " design contract is missing " + term,
      );
    }
  }
});

test("the active world and control grammar contain no inert WAIT action", async () => {
  const world = JSON.parse(await readProjectFile("data/game/world.json"));
  const schema = JSON.parse(await readProjectFile("data/game/schemas.json"));
  const legacyCore = await readProjectFile("js/game/core.mjs");
  const activeEngine = await readProjectFile("js/game-engine.js");
  assert.ok(
    world.scenes.every((scene) =>
      (scene.spots || []).every(
        (spot) =>
          spot.action !== "wait" &&
          spot.id !== "forecourt-wait" &&
          spot.id !== "channel-wait",
      ),
    ),
  );
  assert.equal(
    schema.$defs.spot.properties.action.enum.includes("wait"),
    false,
  );
  assert.doesNotMatch(legacyCore, /"wait"|spot\.action === "wait"/);
  assert.doesNotMatch(activeEngine, /"wait"|action === "wait"/);
});

test("the new physical game-action bank is rendered, scene-mapped and isolated from archive selectors", async () => {
  const html = await readProjectFile("index.html");
  const css = await readProjectFile("css/game-action-buttons.css");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  const serviceWorker = await readProjectFile("sw.js");
  const serviceWorkerShell = await readProjectFile("sw-shell.js");

  assert.ok(
    html.includes('href="css/game-action-buttons.css"'),
    "the original application must load the action-bank stylesheet",
  );
  const bankMatch = html.match(
    /<div\s+id="game-action-buttons"[\s\S]*?<\/div>/,
  );
  assert.ok(
    bankMatch,
    "the eight-button action bank must be a separate cabinet element",
  );
  const bank = bankMatch[0];
  assert.match(
    bank,
    /role="group"/,
    "the eight scene-specific controls must expose a semantic group to assistive technology",
  );
  assert.match(bank, /aria-label="Cabinet game actions"/);
  assert.match(bank, /aria-hidden="true"/);
  assert.match(
    bank,
    /\shidden(?:\s|>)/,
    "the game-only controls must start hidden in ordinary archive mode",
  );

  for (let index = 1; index <= 8; index += 1) {
    const id = "game-action-" + index;
    const control = "button_" + index;
    const buttonStart = bank.search(new RegExp('<button\\s+id="' + id + '"'));
    assert.ok(buttonStart >= 0, id + " must be present in the action bank");
    const buttonEnd = bank.indexOf("</button>", buttonStart);
    assert.ok(
      buttonEnd > buttonStart,
      id + " must be a complete button element",
    );
    const markup = bank.slice(buttonStart, buttonEnd);
    assert.ok(
      markup.includes('data-game-control="' + control + '"'),
      id + " must be mapped to " + control,
    );
    assert.ok(
      markup.includes("disabled"),
      id + " must start disabled outside game mode",
    );
    assert.ok(
      markup.includes("data-game-action-label"),
      id + " must have a dynamic visible label slot",
    );
    assert.ok(
      css.includes("#" + id + " {"),
      id + " must have a live measured CSS position rule",
    );
  }

  const mappingStart = host.indexOf("const GAME_ACTIONS_BY_SCENE");
  const mappingEnd = host.indexOf("const screenObserver", mappingStart);
  assert.ok(
    mappingStart >= 0 && mappingEnd > mappingStart,
    "the game host must define both scene action maps",
  );
  const mapping = host.slice(mappingStart, mappingEnd);
  const forecourtCompareStart = mapping.indexOf('label: "THREADS"');
  const forecourtCompareEnd = mapping.indexOf(
    'label: "STATUS"',
    forecourtCompareStart,
  );
  const forecourtCompare = mapping.slice(
    forecourtCompareStart,
    forecourtCompareEnd,
  );
  assert.match(forecourtCompare, /label: "THREADS"/);
  assert.match(forecourtCompare, /hotspot: "archive-thread-entry"/);
  assert.doesNotMatch(forecourtCompare, /disabled: true/);
  assert.doesNotMatch(mapping, /WAIT|forecourt-wait/);
  const expectedActions = [
    ["FACE", "cabinet-face"],
    ["PHOTO", "photo-two"],
    ["LISTEN", "forecourt-hum"],
    ["SEAM", "service-seam"],
    ["THREADS", "archive-thread-entry"],
    ["STATUS", "status"],
    ["POCKET", "pocket"],
    ["NOTEBOOK", "notebook"],
    ["RELAY", "relay-plate"],
    ["PIPE", "return-pipe"],
    ["USE SLIP", "slip-slot"],
    ["COOLING", "cooling-switch"],
    ["COMPARE", "three-cut-marks"],
    ["CYCLE", "pulse-cycle-selector"],
  ];
  for (const [label, action] of expectedActions) {
    assert.ok(
      mapping.includes('label: "' + label + '"'),
      "scene map is missing label " + label,
    );
    assert.ok(
      mapping.includes('"' + action + '"'),
      "scene map is missing action " + action,
    );
  }

  const syncStart = host.indexOf("function syncGameActionButtons()");
  const syncEnd = host.indexOf("\nfunction recordById", syncStart);
  assert.ok(
    syncStart >= 0 && syncEnd > syncStart,
    "the visibility/accessibility synchronizer must exist",
  );
  const sync = host.slice(syncStart, syncEnd);
  for (const contract of [
    "gameMode",
    "gameViewDisplayed",
    "machineInMaintenance()",
    'artifact?.classList.contains("open")',
    "gameActionBank.hidden = !visible",
    'gameActionBank.setAttribute("aria-hidden", String(!visible))',
    "button.disabled = !visible || !action || action.disabled === true",
    'button.setAttribute("aria-label"',
    "button.title = label",
  ]) {
    assert.ok(
      sync.includes(contract),
      "game-action state must include " + contract,
    );
  }

  const handlerStart = host.indexOf("if (gameActionBank)");
  const handlerEnd = host.indexOf("if (screen)", handlerStart);
  assert.ok(
    handlerStart >= 0 && handlerEnd > handlerStart,
    "the game-action click handler must exist",
  );
  const handler = host.slice(handlerStart, handlerEnd);
  assert.match(
    handler,
    /!gameMode[\s\S]*!gameViewDisplayed[\s\S]*machineInMaintenance\(\)/,
    "actions must be gated to active game mode/CRT and yield to maintenance",
  );
  assert.match(
    handler,
    /artifact\?\.classList\.contains\("open"\)/,
    "the action bank must not dispatch while an archive record dialog is open",
  );
  assert.match(
    handler,
    /GAME_ACTIONS_BY_SCENE\[snapshot\(\)\.machineDisplay\.sceneId\]/,
    "the current scene must select the right button map",
  );
  assert.match(
    handler,
    /if \(!action \|\| action\.disabled\) return;/,
    "native disabled controls must also guard direct/synthetic dispatch",
  );
  assert.match(handler, /renderGame\(action\.panel\)/);
  assert.match(
    handler,
    /performHotspot\(action\.hotspot\)/,
    "buttons must reuse the existing engine hotspot and panel paths",
  );

  const archiveStart = html.indexOf('<div id="products"');
  const archiveEnd = html.indexOf("</div>", archiveStart);
  assert.ok(
    archiveStart >= 0 && archiveEnd > archiveStart,
    "the archive selector bank must remain separate",
  );
  const archiveBank = html.slice(archiveStart, archiveEnd);
  assert.equal(
    [...archiveBank.matchAll(/class="product"/g)].length,
    8,
    "all eight original archive selectors must remain present",
  );
  assert.match(
    machine,
    /querySelectorAll\(["']\.product["']\)[\s\S]*showCategory\(category\)/,
    "the original machine handler must continue to own archive selector dispatch",
  );
  assert.doesNotMatch(
    host,
    /querySelectorAll\(["']\.product["']\)|addEventListener\(["']click["'][\s\S]*?\.product/,
    "the game host must not intercept or remap archive selectors",
  );
  assert.doesNotMatch(
    host,
    /coin-button|coinButton/,
    "the game-action bank must not take ownership of COIN",
  );
  assert.ok(
    serviceWorkerShell.includes("./css/game-action-buttons.css"),
    "the service worker must cache the action-bank stylesheet",
  );
  assert.match(serviceWorker, /importScripts\(["']\.\/sw-shell\.js["']\)/);
  assert.match(
    serviceWorker,
    /const SHELL_CACHE = "jihanki-shell-" \+ self\.JIHANKI_SHELL_VERSION/,
  );
  assert.match(css, /:focus-visible/);
  assert.match(
    css,
    /border-radius:\s*50%/,
    "the eight overlays must follow the actual round physical button faces in the cabinet artwork",
  );
  assert.match(
    css,
    /@media\s*\(prefers-reduced-motion:\s*reduce\)/,
    "button feedback must respect reduced-motion preferences",
  );
});
test("physical round-button activation uses one shared button cue without duplicating accepted operation feedback", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const start = host.indexOf("if (gameActionBank)");
  const end = host.indexOf("if (screen)", start);
  assert.ok(
    start >= 0 && end > start,
    "the production physical action-bank handler must exist",
  );
  const handler = host.slice(start, end);

  assert.ok(handler.includes("window.JIHANKI_AUDIO.start();"));
  assert.ok(
    handler.includes('window.JIHANKI_AUDIO.sfx("button");'),
    "an enabled physical round-button activation must emit the shared tactile cue",
  );
  assert.ok(
    handler.includes("performHotspot(action.hotspot)"),
    "physical controls must continue to reuse the production hotspot action path",
  );

  const actionStart = host.indexOf("function performHotspot(spotId) {");
  const actionEnd = host.indexOf(
    "function addScreenReturnControl()",
    actionStart,
  );
  assert.ok(
    actionStart >= 0 && actionEnd > actionStart,
    "the accepted hotspot result path must remain separately identifiable",
  );
  const performHotspot = host.slice(actionStart, actionEnd);
  const operationResult = performHotspot.indexOf(
    "const result = engine.performAction(spotId)",
  );
  const operationCue = performHotspot.indexOf(
    'window.JIHANKI_AUDIO.sfx("button")',
  );
  assert.ok(
    operationResult >= 0 && operationCue > operationResult,
    "the operation-specific cue must remain after engine acceptance, never before it",
  );
  assert.ok(
    performHotspot.includes('spot.action === "operate"') &&
      performHotspot.includes("spot.flagId"),
    "the operation-specific cue must remain limited to accepted flagged operate actions",
  );
});

test("the eight round controls use decorative SVG glyphs and full scene-specific accessible names", async () => {
  const index = await readProjectFile("index.html");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const bankMatch = index.match(
    /<div\s+id="game-action-buttons"[\s\S]*?<\/div>/,
  );
  assert.ok(bankMatch, "the icon bank must remain in the original cabinet");
  const bank = bankMatch[0];

  const iconSlots = [
    ...bank.matchAll(
      /<span\s+class="game-action-icon"\s+data-game-action-label\s+aria-hidden="true"\s*>\s*<\/span>/g,
    ),
  ];
  assert.equal(
    iconSlots.length,
    8,
    "each physical action button must contain one decorative icon slot",
  );

  const glyphStart = host.indexOf("const GAME_ACTION_GLYPHS = Object.freeze({");
  const mappingStart = host.indexOf("const GAME_ACTIONS_BY_SCENE", glyphStart);
  assert.ok(
    glyphStart >= 0 && mappingStart > glyphStart,
    "the host must define its SVG glyph bank before scene mappings",
  );
  const glyphBlock = host.slice(glyphStart, mappingStart);
  const glyphNames = [
    ...glyphBlock.matchAll(/^\s{2}([A-Za-z][A-Za-z0-9]*):\s*'<svg\b/gm),
  ].map((match) => match[1]);
  assert.deepEqual(
    glyphNames,
    [
      "aperture",
      "photograph",
      "soundWaves",
      "threshold",
      "status",
      "pocket",
      "notebook",
      "relay",
      "pipe",
      "pulseCycle",
      "slip",
      "coolingFan",
      "compare",
    ],
    "the shared glyph bank must contain all 14 authored pictograms",
  );

  const svgTemplates = [
    ...glyphBlock.matchAll(
      /^\s{2}[A-Za-z][A-Za-z0-9]*:\s*'(<svg[\s\S]*?<\/svg>)',?$/gm,
    ),
  ].map((match) => match[1]);
  assert.equal(
    svgTemplates.length,
    13,
    "every glyph definition must contain one complete inline SVG",
  );
  for (const svg of svgTemplates) {
    assert.match(svg, /class="game-action-glyph"/);
    assert.match(svg, /viewBox="0 0 24 24"/);
    assert.match(
      svg,
      /aria-hidden="true"/,
      "pictograms are decorative, not duplicate accessible labels",
    );
    assert.match(
      svg,
      /focusable="false"/,
      "inline SVGs must not enter keyboard focus order",
    );
    assert.doesNotMatch(
      svg,
      /<title\b|aria-label=/i,
      "accessible wording belongs to the native button",
    );
  }

  const mappingEnd = host.indexOf("const screenObserver", mappingStart);
  assert.ok(mappingEnd > mappingStart, "the two scene maps must be present");
  const mapping = host.slice(mappingStart, mappingEnd);
  const accessibleNames = [
    ...mapping.matchAll(/accessibleName:\s*"([^"]+)"/g),
  ].map((match) => match[1]);
  assert.deepEqual(
    accessibleNames,
    [
      "Inspect cabinet face",
      "Open the documentary photograph",
      "Listen to the forecourt signal",
      "Enter the Return Channel",
      "Open the Uno-Misaki archive relationship table",
      "Open game status",
      "Open the game Pocket",
      "Open the game Field Notebook",
      "Inspect the relay plate",
      "Listen at the return pipe",
      "Use the Carbon Slip at the slot",
      "Operate the cooling relay",
      "Compare the three marks",
      "Toggle the return-pipe cycle between STEADY and THREE / REST",
      "Open the game Pocket",
      "Open the game Field Notebook",
      "Open the Uno-Misaki portal photograph",
      "Open the Uno-Misaki interior photograph",
      "Open the 25 July field diary",
      "Open the bicycle-bell recording",
      "Open the TUNNEL audiovisual work",
      "Connect the portal and interior photographs",
      "Connect the diary, bicycle bell, and audiovisual work",
      "Return to Cabinet Forecourt",
    ],
    "each scene-specific action must retain its complete accessible wording",
  );

  const glyphReferences = [...mapping.matchAll(/glyph:\s*"([^"]+)"/g)].map(
    (match) => match[1],
  );
  assert.equal(
    glyphReferences.length,
    24,
    "all 24 scene actions across the three CRT scenes must select a pictogram",
  );
  assert.ok(
    glyphReferences.every((name) => glyphNames.includes(name)),
    "every scene action must reference an existing glyph template",
  );
});

test("compact CRT panels route long-form content through the existing machine-owned dialog", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const css = await readProjectFile("css/crt-game.css");

  const sceneStart = host.indexOf("function renderScene()");
  const pocketStart = host.indexOf("function renderPocket()", sceneStart);
  const notebookStart = host.indexOf("function renderNotebook()", pocketStart);
  const statusStart = host.indexOf("function renderStatus()", notebookStart);
  const nextFunction = host.indexOf("function renderGame(", statusStart);
  assert.ok(
    sceneStart >= 0 &&
      pocketStart > sceneStart &&
      notebookStart > pocketStart &&
      statusStart > notebookStart &&
      nextFunction > statusStart,
    "the CRT scene and three compact game panels must have separate renderers",
  );

  const scene = host.slice(sceneStart, pocketStart);
  const pocket = host.slice(pocketStart, notebookStart);
  const notebook = host.slice(notebookStart, statusStart);
  const status = host.slice(statusStart, nextFunction);
  const saveToolsStart = host.indexOf("function renderGameSaveToolsDialog()");
  const saveToolsEnd = host.indexOf(
    "function exportGameSave()",
    saveToolsStart,
  );
  const saveTools = host.slice(saveToolsStart, saveToolsEnd);
  const pocketDialogStart = host.indexOf(
    "function renderPocketDetailsDialog(objectId)",
  );
  const notebookDialogStart = host.indexOf(
    "function renderNotebookHistoryDialog()",
    pocketDialogStart,
  );
  const notebookDialogEnd = host.indexOf(
    "function renderPocket()",
    notebookDialogStart,
  );
  const pocketDialog = host.slice(pocketDialogStart, notebookDialogStart);
  const notebookDialog = host.slice(notebookDialogStart, notebookDialogEnd);

  assert.match(scene, /class="crt-game crt-game-scene/);
  assert.match(
    scene,
    /<details class="crt-game-orientation"><summary>READ ORIENTATION<\/summary>/,
  );
  assert.match(scene, /USE THE ROUND CABINET CONTROLS TO OPERATE THIS DISPLAY/);
  assert.doesNotMatch(
    scene,
    /crt-game-tools|data-game-panel=/,
    "secondary panels must be opened by the physical cabinet action bank, not a competing CRT toolbar",
  );

  // Pocket keeps a short in-CRT preview; full descriptions use the machine window.
  assert.match(pocket, /description\.length > 120/);
  assert.match(pocket, /description\.slice\(0,\s*117\)/);
  assert.match(pocket, /data-game-dialog="pocket-details"/);
  assert.match(pocket, /EXAMINE OBJECT/);
  assert.match(pocket, /data-game-object=/);
  assert.match(pocket, /data-game-return/);
  assert.doesNotMatch(
    pocket,
    /crt-game-item-detail|INSPECT OBJECT/,
    "the superseded inline object-details disclosure must not return",
  );
  assert.ok(
    pocketDialog.includes("function renderPocketDetailsDialog(objectId)"),
  );
  assert.match(
    pocketDialog,
    /item\.description\s*\|\|\s*"No description available\."/,
  );
  assert.match(pocketDialog, /item\.inspectText/);
  assert.match(pocketDialog, /truthLayer/);
  assert.match(
    pocketDialog,
    /does not alter canonical archive records, archive Collection or transaction receipts/i,
  );

  // Notebook keeps two recent entries and an optional collapsed interpretive composer.
  assert.match(notebook, /entries\.slice\(0,\s*2\)/);
  assert.match(notebook, /data-game-dialog="notebook-history"/);
  assert.match(notebook, /OPEN FIELD NOTEBOOK HISTORY/);
  assert.doesNotMatch(
    notebook,
    /crt-game-history|EARLIER ENTRIES/,
    "full history belongs in the machine-owned dialog, not an inline disclosure",
  );
  assert.match(
    notebook,
    /<details class="crt-game-composer"><summary>ADD A FIELD IMPRESSION<\/summary>/,
  );
  assert.match(notebook, /maxlength="500"/);
  assert.match(notebook, /never uploaded or added to canonical Notes/i);
  assert.match(notebook, /data-game-notebook-return/);
  assert.match(notebookDialog, /function renderNotebookHistoryDialog/);
  assert.match(notebookDialog, /notebookEntries/);
  assert.match(
    notebookDialog,
    /This notebook stores discoveries from the game and notes you add here/i,
  );
  assert.match(
    notebookDialog,
    /It does not change archive records or receipts/i,
    "the full history dialog must distinguish game-local entries from canonical archive records and receipts",
  );

  // Save scope, export, import and reset are in the same machine-owned dialog.
  assert.match(status, /data-game-dialog="save-tools"/);
  assert.match(status, /BACKUP \/ IMPORT \/ RESET/);
  assert.match(status, /data-game-return/);
  assert.match(saveTools, /function renderGameSaveToolsDialog/);
  assert.match(saveTools, /game scenes, inventory, quest progress/i);
  assert.match(saveTools, /data-game-export/);
  assert.match(saveTools, /data-game-import/);
  assert.match(saveTools, /data-game-reset/);
  assert.match(saveTools, /role="status" aria-live="polite"/);

  // Successful import/reset closes the machine-owned dialog, replaces the
  // Save / Status panel DOM, then focuses the equivalent fresh dialog opener.
  const refreshStart = host.indexOf("function refreshSaveToolsPanelAndFocus()");
  const refreshEnd = host.indexOf("function resetGameSave()", refreshStart);
  const refresh = host.slice(refreshStart, refreshEnd);
  assert.ok(
    refreshStart >= 0 && refreshEnd > refreshStart,
    "save tools refresh helper must exist before reset/import handlers",
  );
  assert.match(refresh, /const panel = currentPanel \|\| "status"/);
  assert.match(
    refresh,
    /renderGame\(panel\)/,
    "the current CRT panel must be restored after the dialog closes",
  );
  assert.match(
    refresh,
    /screen\?\.querySelector\(['"]\[data-game-dialog="save-tools"\]['"]\)/,
    "the replaced Save / Status dialog opener must be queried from the new panel",
  );
  assert.match(
    refresh,
    /nextOpener\?\.focus\?\.\(\)/,
    "focus must move to the equivalent fresh opener after panel re-render",
  );
  const resetStart = host.indexOf("function resetGameSave()");
  const importStart = host.indexOf(
    "async function importGameSaveFile(",
    resetStart,
  );
  const resetHandler = host.slice(resetStart, importStart);
  const importEnd = host.indexOf("function renderStatus()", importStart);
  const importHandler = host.slice(importStart, importEnd);
  assert.match(
    resetHandler,
    /closeGameDialog\?\.\(["']game-save-tools["']\)[\s\S]*?refreshSaveToolsPanelAndFocus\(\)/,
    "confirmed reset must close the machine dialog before refreshing/focusing the panel",
  );
  assert.match(
    importHandler,
    /closeGameDialog\?\.\(["']game-save-tools["']\)[\s\S]*?refreshSaveToolsPanelAndFocus\(\)/,
    "successful import must close the machine dialog before refreshing/focusing the panel",
  );

  assert.match(
    host,
    /function openMachineGameDialog[\s\S]*?window\.JIHANKI_MACHINE\?\.openGameDialog\?\.\(\{/,
    "the host must use the public machine-owned dialog API",
  );
  const dialogMapStart = host.indexOf("const dialogs = {");
  const dialogMapEnd = host.indexOf(
    "        let dialog = dialogs[id]",
    dialogMapStart,
  );
  const fixedDialogs = host.slice(dialogMapStart, dialogMapEnd);
  assert.ok(
    dialogMapStart >= 0 && dialogMapEnd > dialogMapStart,
    "fixed machine dialogs must have a central mapping",
  );
  assert.ok(
    fixedDialogs.includes('"notebook-history"') &&
      fixedDialogs.includes('"save-tools"'),
    "Notebook history and Save Tools must use stable dialog IDs",
  );

  const pocketRouteBranchStart = host.indexOf('if (id === "pocket-details")');
  const pocketRouteBranchEnd = host.indexOf(
    "openMachineGameDialog(dialog[0]",
    pocketRouteBranchStart,
  );
  const pocketRouteBranch = host.slice(
    pocketRouteBranchStart,
    pocketRouteBranchEnd,
  );
  assert.ok(
    pocketRouteBranchStart >= 0 &&
      pocketRouteBranchEnd > pocketRouteBranchStart &&
      /dialog\s*=\s*\[\s*"pocket-object-details"/.test(pocketRouteBranch) &&
      pocketRouteBranch.includes("renderPocketDetailsDialog(objectId)"),
    "Pocket details must resolve the selected object and use its stable machine-dialog ID",
  );
  assert.match(
    host,
    /openMachineGameDialog\(dialog\[0\],\s*dialog\[1\],\s*dialog\[2\],\s*dialogButton\)/,
    "the initiating control must be supplied as the focus-return target",
  );
  assert.match(
    host,
    /closeGameDialog\?\.\(["']game-save-tools["']\)/,
    "successful save import/reset must close the matching dialog",
  );
  assert.match(
    host,
    /if\s*\(\s*gameViewDisplayed\s*&&\s*!machineState\?\.activeGameDialogId\s*\)\s*renderGame\(currentPanel\)/,
    "engine notifications must not replace the connected opener while a machine dialog is active",
  );
  assert.doesNotMatch(
    host,
    /openSystemPanel|closeArtifact\s*\(/,
    "the Web host must not call private machine functions or own dialog lifecycle",
  );

  assert.match(css, /#screen-content \.crt-game-stage\s*\{[^}]*height:\s*78px/);
  assert.match(
    css,
    /#screen-content \.crt-game-orientation summary:focus-visible/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-composer > summary:focus-visible/,
  );
  assert.match(css, /#screen-content \.crt-game button:focus-visible/);
  assert.match(
    css,
    /#screen-content \.crt-game-panel \.crt-game-back\s*\{[^}]*position:\s*sticky/,
  );
});
test("the existing home CRT and canonical PHOTO record route remain unchanged", async () => {
  const machine = await readProjectFile("js/machine.js");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const styles = await readProjectFile("css/archive-system.css");
  const start = machine.indexOf("function showHome()");
  const end = machine.indexOf("function showMessage", start);
  assert.ok(
    start >= 0 && end > start,
    "the original JIHANKI home renderer remains the entry surface",
  );
  const home = machine.slice(start, end);
  assert.match(home, /data-home-action="map"/);
  assert.match(home, /data-home-action="collection"/);
  assert.match(home, /data-home-action="installation"/);
  assert.match(home, /data-home-action="search"/);
  assert.match(home, /data-home-action="audio"/);
  assert.match(home, /data-home-action="temporal"/);
  assert.doesNotMatch(
    home,
    /home-trace-guide|photo-trace/,
    "the home CRT must not gain a new game card or direct game launcher",
  );
  assert.doesNotMatch(
    styles,
    /\.home-trace-guide/,
    "the established CRT styling must not be redesigned for the trace",
  );

  const openItemStart = machine.indexOf("function openItem(item, receipt)");
  const purchaseStart = machine.indexOf(
    "function purchase(item)",
    openItemStart,
  );
  assert.ok(
    openItemStart >= 0 && purchaseStart > openItemStart,
    "the canonical archive record renderer remains machine-owned",
  );
  const openItem = machine.slice(openItemStart, purchaseStart);
  const titlePosition = openItem.indexOf('<h1 class="artifact-title">');
  const metadataPosition = openItem.indexOf('<div class="artifact-meta">');
  const bodyPosition = openItem.indexOf('<div id="artifact-body">');
  const relationsPosition = openItem.indexOf("renderRelations(item)");
  const actionsPosition = openItem.indexOf(
    '<div class="artifact-actions"></div>',
  );
  assert.ok(
    titlePosition >= 0 &&
      metadataPosition > titlePosition &&
      bodyPosition > metadataPosition &&
      relationsPosition > bodyPosition &&
      actionsPosition > relationsPosition,
    "the machine-owned canonical record keeps its title, metadata, body, relations and generic action structure",
  );

  assert.match(
    host,
    /currentRecordId !== "photo-02"/,
    "trace entry must remain contextual to the existing canonical photo-02 record",
  );
  assert.match(
    host,
    /artifactContent\.querySelector\("\.artifact-meta"\)/,
    "the trace UI must attach to the source record metadata boundary",
  );
  assert.match(
    host,
    /metadata\.insertAdjacentElement\("afterend", panel\)/,
    "the contextual trace panel must sit directly after metadata and before the archive body",
  );
  assert.match(
    host,
    /artifactContent\.querySelector\("\[data-trace-navigation\]"\)/,
    "the host must prevent duplicate trace panels when archive content changes",
  );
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
    ["button_8", "game-action-8", 593, 1213],
  ];
  for (const [referenceId, id, left, top] of positions) {
    const measured = measurementBlock(reference, referenceId);
    const buttonRule = rule(css, "#" + id);
    assert.equal(px(measured, "left"), left);
    assert.equal(px(measured, "top"), top);
    assert.equal(px(measured, "width"), 62.76);
    assert.equal(px(measured, "height"), 60.24);
    assert.equal(
      px(buttonRule, "left"),
      left,
      id + " must match the guide's X position",
    );
    assert.equal(
      px(buttonRule, "top"),
      top,
      id + " must match the guide's Y position",
    );
  }
  assert.match(
    css,
    /background:\s*transparent/,
    "game actions must overlay the artwork without replacing the existing physical buttons",
  );
  assert.match(
    css,
    /border-radius:\s*50%/,
    "the hit areas must match the round physical button faces",
  );
  assert.match(index, /id="game-action-buttons"/);
  assert.equal([...index.matchAll(/id="game-action-[1-8]"/g)].length, 8);
});

test("the cabinet and future action bank share the existing responsive 904 by 1656 viewport scale", async () => {
  const layout = await readProjectFile("js/machine-layout.js");
  const shell = await readProjectFile("css/machine-shell.css");
  const viewport = rule(shell, "#viewport");

  assert.equal(px(viewport, "width"), 904, "the machine canvas width");
  assert.equal(px(viewport, "height"), 1656, "the machine canvas height");
  assert.match(
    viewport,
    /translate\(-50%,\s*-50%\)\s*scale\(var\(--scale,\s*1\)\)/,
    "the full cabinet is scaled as one coordinate system",
  );
  assert.match(
    layout,
    /widthScale\s*=\s*Math\.min\(\s*width\s*\/\s*MACHINE\.width,\s*1\s*\)/,
    "the existing viewport width scale must remain authoritative",
  );
  assert.match(
    layout,
    /fitScale\s*=\s*Math\.min\(\s*width\s*\/\s*MACHINE\.width,\s*height\s*\/\s*MACHINE\.height,\s*1,\s*\)/,
    "the existing viewport height scale must remain authoritative",
  );
  assert.match(
    layout,
    /document\.documentElement\.style\.setProperty\(["']--scale["']/,
    "the live application must set the shared machine scale",
  );
  assert.match(
    layout,
    /classList\.toggle\(["']machine-scroll["'],\s*scrollable\)/,
    "short/narrow viewports must use the existing scrollable machine mode",
  );
});

function extractMachineFunction(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  assert.ok(start >= 0, "missing production function: " + startMarker);
  assert.ok(end > start, "missing production function boundary: " + endMarker);
  return source.slice(start, end).trim();
}

function createGameDialogHarness(machineSource, options = {}) {
  const calls = {
    transitions: [],
    audioStates: [],
    panelSuppression: [],
    events: [],
    announcements: [],
    clearMedia: 0,
    artifactAttributes: {},
  };
  const document = { activeElement: null };
  const classes = new Set(options.artifactOpen ? ["open"] : []);
  const artifact = {
    classList: {
      contains(name) {
        return classes.has(name);
      },
      add(name) {
        classes.add(name);
      },
      remove(name) {
        classes.delete(name);
      },
    },
    setAttribute(name, value) {
      calls.artifactAttributes[name] = String(value);
    },
    removeAttribute(name) {
      delete calls.artifactAttributes[name];
    },
  };
  function focusTarget(name) {
    return {
      name,
      isConnected: true,
      focusCalls: 0,
      focus() {
        this.focusCalls += 1;
        document.activeElement = this;
      },
    };
  }
  const artifactClose = focusTarget("artifact-close");
  const artifactContent = {
    innerHTML: "",
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    },
  };
  let currentAudioState = options.audioState || "service";
  const window = {
    JIHANKI_AUDIO: {
      getState() {
        return { state: currentAudioState };
      },
      setState(state) {
        calls.audioStates.push(state);
        currentAudioState = state;
      },
      suppressForPanel(id, enabled) {
        calls.panelSuppression.push([id, enabled]);
      },
      clearMedia() {
        calls.clearMedia += 1;
      },
    },
    JIHANKI_EVENTS: {
      record(name, detail) {
        calls.events.push({ name, detail });
      },
    },
  };
  const interactionState = {
    overlay: options.overlay || "none",
    purchasePending: Boolean(options.purchasePending),
    transaction: { status: options.transactionStatus || "idle" },
  };
  const context = {
    maintenanceActive: Boolean(options.maintenanceActive),
    interactionState,
    currentView: options.currentView || "game",
    artifact,
    artifactContent,
    artifactClose,
    document,
    window,
    activeGameDialogId: null,
    gameModeOverlayAudioState: null,
    activeCategory: "photo",
    artifactRenderToken: 0,
    activeArtifact: { id: "stale-archive-record" },
    lastFocusedElement: null,
    mapReturnContext: null,
    bindImageFallback() {},
    esc(value) {
      return String(value);
    },
    announce(message) {
      calls.announcements.push(String(message));
    },
    audioStateForView() {
      return "idle";
    },
    applyTransition(type, payload) {
      calls.transitions.push({ type, payload });
      if (type === "OPEN_PANEL") {
        if (interactionState.overlay !== "none") {
          return { accepted: false, reason: "overlay-open" };
        }
        interactionState.overlay = "panel";
      } else if (type === "CLOSE_OVERLAY") {
        interactionState.overlay = "none";
      }
      return { accepted: true, reason: null };
    },
  };

  const openSystemPanel = extractMachineFunction(
    machineSource,
    "  function openSystemPanel(",
    "\n\n  function openGameDialog(",
  );
  const gameDialog = extractMachineFunction(
    machineSource,
    "  function openGameDialog(",
    "\n  async function openSearch(",
  );
  const closeArtifact = extractMachineFunction(
    machineSource,
    "  function closeArtifact(",
    "\n  function bindImageFallback(",
  );
  const executable = [
    openSystemPanel,
    gameDialog,
    closeArtifact,
    "return { openGameDialog, closeGameDialog, closeArtifact };",
  ].join("\n\n");
  const api = vm.runInNewContext(
    "(function () {\n" + executable + "\n})()",
    context,
    {
      filename: "js/machine.js#game-dialog-contract",
    },
  );
  return {
    api,
    context,
    calls,
    document,
    artifact,
    artifactClose,
    artifactContent,
    focusTarget,
  };
}

test("machine-owned game dialog opens in game mode and restores the exact connected opener", async () => {
  const machineSource = await readProjectFile("js/machine.js");
  const harness = createGameDialogHarness(machineSource);
  const opener = harness.focusTarget("notebook-history-button");
  harness.document.activeElement = opener;

  const opened = harness.api.openGameDialog({
    id: "field-notebook-history",
    title: "FIELD NOTEBOOK / FULL HISTORY",
    content: "<section><p>Game-local history</p></section>",
    returnFocus: opener,
  });
  assert.deepEqual(
    { ...opened },
    { accepted: true, reason: null, dialogId: "field-notebook-history" },
  );
  assert.equal(harness.context.currentView, "game");
  assert.equal(harness.context.interactionState.overlay, "panel");
  assert.equal(harness.context.activeGameDialogId, "field-notebook-history");
  assert.equal(harness.artifact.classList.contains("open"), true);
  assert.equal(harness.calls.artifactAttributes["aria-hidden"], "false");
  assert.match(
    harness.artifactContent.innerHTML,
    /FIELD NOTEBOOK \/ FULL HISTORY/,
  );
  assert.match(harness.artifactContent.innerHTML, /Game-local history/);
  assert.equal(harness.context.lastFocusedElement, opener);
  assert.equal(harness.document.activeElement, harness.artifactClose);
  assert.deepEqual(harness.calls.audioStates, ["browsing"]);
  assert.deepEqual(harness.calls.panelSuppression, [["artifact-panel", true]]);
  assert.equal(harness.calls.transitions.length, 1);
  assert.equal(harness.calls.transitions[0].type, "OPEN_PANEL");
  assert.equal(harness.calls.transitions[0].payload.view, "game");
  assert.equal(harness.calls.events.length, 1);
  assert.equal(harness.calls.events[0].name, "game-dialog-opened");
  assert.equal(
    harness.calls.events[0].detail.dialogId,
    "field-notebook-history",
  );

  const mismatch = harness.api.closeGameDialog("other-dialog");
  assert.equal(mismatch.accepted, false);
  assert.equal(mismatch.reason, "game-dialog-not-open");
  assert.equal(harness.artifact.classList.contains("open"), true);
  assert.equal(harness.context.activeGameDialogId, "field-notebook-history");

  const closed = harness.api.closeGameDialog("field-notebook-history");
  assert.deepEqual(
    { ...closed },
    { accepted: true, reason: null, dialogId: "field-notebook-history" },
  );
  assert.equal(harness.context.currentView, "game");
  assert.equal(harness.context.interactionState.overlay, "none");
  assert.equal(harness.context.activeGameDialogId, null);
  assert.equal(harness.artifact.classList.contains("open"), false);
  assert.equal(harness.calls.artifactAttributes["aria-hidden"], "true");
  assert.equal(opener.focusCalls, 1);
  assert.equal(harness.document.activeElement, opener);
  assert.equal(harness.calls.clearMedia, 1);
  assert.deepEqual(harness.calls.panelSuppression, [
    ["artifact-panel", true],
    ["artifact-panel", false],
  ]);
  assert.deepEqual(harness.calls.audioStates, ["browsing", "service"]);
  assert.equal(harness.calls.events.length, 2);
  assert.equal(harness.calls.events[0].name, "game-dialog-opened");
  assert.equal(
    harness.calls.events[0].detail.dialogId,
    "field-notebook-history",
  );
  assert.equal(harness.calls.events[1].name, "game-dialog-closed");
  assert.equal(
    harness.calls.events[1].detail.dialogId,
    "field-notebook-history",
  );
});

test("machine-owned game dialog rejects invalid content, maintenance, transactions, non-game views and existing overlays", async () => {
  const machineSource = await readProjectFile("js/machine.js");
  const valid = {
    id: "field-notebook-history",
    title: "FIELD NOTEBOOK",
    content: "<p>History</p>",
  };
  const cases = [
    {
      options: { ...valid, id: "../archive" },
      state: {},
      reason: "invalid-dialog-id",
    },
    {
      options: { ...valid, title: " " },
      state: {},
      reason: "invalid-dialog-content",
    },
    {
      options: { ...valid, content: " " },
      state: {},
      reason: "invalid-dialog-content",
    },
    {
      options: { ...valid, content: 42 },
      state: {},
      reason: "invalid-dialog-content",
    },
    {
      options: valid,
      state: { maintenanceActive: true },
      reason: "machine-in-service",
    },
    {
      options: valid,
      state: { purchasePending: true },
      reason: "transaction-busy",
    },
    {
      options: valid,
      state: { transactionStatus: "pending" },
      reason: "transaction-busy",
    },
    {
      options: valid,
      state: { currentView: "home" },
      reason: "not-in-game-mode",
    },
    {
      options: valid,
      state: { currentView: "archive" },
      reason: "not-in-game-mode",
    },
    { options: valid, state: { overlay: "record" }, reason: "overlay-open" },
    { options: valid, state: { artifactOpen: true }, reason: "overlay-open" },
  ];
  for (const entry of cases) {
    const harness = createGameDialogHarness(machineSource, entry.state);
    const result = harness.api.openGameDialog(entry.options);
    assert.equal(result.accepted, false, entry.reason);
    assert.equal(result.reason, entry.reason);
    assert.equal(harness.context.activeGameDialogId, null);
    assert.equal(
      harness.artifact.classList.contains("open"),
      entry.state.artifactOpen === true,
    );
    assert.deepEqual(harness.calls.transitions, []);
    assert.deepEqual(harness.calls.audioStates, []);
    assert.deepEqual(harness.calls.panelSuppression, []);
    assert.deepEqual(harness.calls.events, []);
  }
});

test("existing machine close, backdrop and Escape routes close game dialogs through the same lifecycle", async () => {
  const machineSource = await readProjectFile("js/machine.js");
  const harness = createGameDialogHarness(machineSource);
  const opener = harness.focusTarget("save-tools-button");
  harness.document.activeElement = opener;

  assert.equal(
    harness.api.openGameDialog({
      id: "game-save-tools",
      title: "GAME SAVE / BACKUP AND RECOVERY",
      content: "<section>Save tools</section>",
      returnFocus: opener,
    }).accepted,
    true,
  );

  harness.api.closeArtifact();
  assert.equal(harness.artifact.classList.contains("open"), false);
  assert.equal(harness.context.interactionState.overlay, "none");
  assert.equal(harness.context.activeGameDialogId, null);
  assert.equal(opener.focusCalls, 1);
  assert.equal(harness.document.activeElement, opener);
  assert.ok(
    harness.calls.events.some(
      (event) =>
        event.name === "game-dialog-closed" &&
        event.detail.dialogId === "game-save-tools",
    ),
  );

  assert.match(
    machineSource,
    /document\s*\.getElementById\(["']artifact-close["']\)\s*\.addEventListener\(["']click["'],\s*closeArtifact\)/,
    "the existing close button must use the machine-owned close function",
  );
  assert.match(
    machineSource,
    /artifact\.addEventListener\(["']click["'],\s*\(?\s*event\s*\)?\s*=>\s*\{\s*if\s*\(event\.target\s*===\s*artifact\)\s*closeArtifact\(\)/,
    "backdrop dismissal must use the same close function",
  );
  const keydownStart = machineSource.indexOf(
    'document.addEventListener("keydown"',
  );
  const keydownEnd = machineSource.indexOf(
    "function enterGameMode()",
    keydownStart,
  );
  assert.ok(keydownStart >= 0 && keydownEnd > keydownStart);
  const keydown = machineSource.slice(keydownStart, keydownEnd);
  assert.match(
    keydown,
    /event\.key === "Tab"[\s\S]*artifact\.querySelectorAll/,
    "the existing Tab focus trap must stay in place",
  );
  assert.match(
    keydown,
    /event\.key === "Escape"[\s\S]*closeArtifact\(\)/,
    "Escape must close the game dialog using the existing artifact lifecycle",
  );
});
