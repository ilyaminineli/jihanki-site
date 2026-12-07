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

test("the eight round controls retain their measured cabinet positions and fixed verb order", async () => {
  const reference = await readProjectFile("css/layout/jihanki_layout.css");
  const design = await readProjectFile(
    "docs/design/CABINET_FORECOURT_GAME_DESIGN.md",
  );
  const actionMap = await readProjectFile("js/game/action-map.mjs");
  const positions = [
    ["button_1", 126, 883],
    ["button_2", 282, 883],
    ["button_3", 437, 883],
    ["button_4", 593, 883],
    ["button_5", 126, 1213],
    ["button_6", 282, 1213],
    ["button_7", 437, 1213],
    ["button_8", 593, 1213],
  ];
  const verbs = [
    ["inspect", "INSPECT"],
    ["follow", "FOLLOW"],
    ["listen", "LISTEN"],
    ["compare", "COMPARE"],
    ["locate", "LOCATE"],
    ["preserve", "PRESERVE"],
    ["context", "CONTEXT"],
    ["return", "RETURN"],
  ];
  assert.ok(design.includes("### Shared eight-button action vocabulary"));
  for (let index = 0; index < positions.length; index += 1) {
    const [id, left, top] = positions[index];
    const measured = measurementBlock(reference, id);
    assert.equal(px(measured, "left"), left, id + " horizontal position");
    assert.equal(px(measured, "top"), top, id + " vertical position");
    assert.equal(px(measured, "width"), 62.76, id + " width");
    assert.equal(px(measured, "height"), 60.24, id + " height");
    assert.ok(actionMap.includes('id: "' + verbs[index][0] + '"'));
    assert.ok(actionMap.includes('label: "' + verbs[index][1] + '"'));
    const designRow = design
      .split("\n")
      .find((line) =>
        line.startsWith("| " + String(index + 1).padStart(2, "0")),
      );
    assert.ok(
      designRow,
      "design document must include action row " + (index + 1),
    );
    const designCells = designRow.split("|").map((cell) => cell.trim());
    assert.equal(designCells[1], String(index + 1).padStart(2, "0"));
    assert.equal(designCells[2], "**" + verbs[index][1] + "**");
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

test("the physical game-action bank uses one shared verb map and stays isolated from machine/archive controls", async () => {
  const html = await readProjectFile("index.html");
  const css = await readProjectFile("css/game-action-buttons.css");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const actionMapSource = await readProjectFile("js/game/action-map.mjs");
  const machine = await readProjectFile("js/machine.js");
  const serviceWorker = await readProjectFile("sw.js");
  const serviceWorkerShell = await readProjectFile("sw-shell.js");
  assert.ok(html.includes('href="css/game-action-buttons.css"'));
  const bankMatch = html.match(
    /<div\s+id="game-action-buttons"[\s\S]*?<\/div>/,
  );
  assert.ok(bankMatch);
  const bank = bankMatch[0];
  assert.match(bank, /role="group"/);
  assert.match(bank, /aria-label="Cabinet game actions"/);
  assert.match(bank, /aria-hidden="true"/);
  assert.match(bank, /\shidden(?:\s|>)/);
  for (let index = 1; index <= 8; index += 1) {
    const id = "game-action-" + index,
      control = "button_" + index;
    const buttonStart = bank.search(new RegExp('<button\\s+id="' + id + '"'));
    assert.ok(buttonStart >= 0, id);
    const buttonEnd = bank.indexOf("</button>", buttonStart);
    const markup = bank.slice(buttonStart, buttonEnd);
    assert.ok(markup.includes('data-game-control="' + control + '"'));
    assert.ok(markup.includes("disabled"));
    assert.ok(markup.includes("data-game-action-label"));
    assert.ok(css.includes("#" + id + " {"));
  }
  const expected = [
    ["inspect", "INSPECT", "aperture"],
    ["follow", "FOLLOW", "threshold"],
    ["listen", "LISTEN", "soundWaves"],
    ["compare", "COMPARE", "compare"],
    ["locate", "LOCATE", "map"],
    ["preserve", "PRESERVE", "bookmark"],
    ["context", "CONTEXT", "notebook"],
    ["return", "RETURN", "threshold"],
  ];
  for (const [id, label, glyph] of expected) {
    assert.match(
      actionMapSource,
      new RegExp(
        'id: "' +
          id +
          '"[\\s\\S]*?label: "' +
          label +
          '"[\\s\\S]*?glyph: "' +
          glyph +
          '"',
      ),
    );
  }
  assert.doesNotMatch(host, /const GAME_ACTIONS_BY_SCENE/);
  assert.match(host, /CABINET_GAME_ACTIONS\[index\]/);
  assert.match(host, /performCabinetAction\(action\.id, button\)/);
  const syncStart = host.indexOf("function syncGameActionButtons()");
  const syncEnd = host.indexOf("\nfunction recordById", syncStart);
  assert.ok(syncStart >= 0 && syncEnd > syncStart);
  const sync = host.slice(syncStart, syncEnd);
  for (const contract of [
    "gameMode",
    "gameViewDisplayed",
    "machineInMaintenance()",
    'artifact?.classList.contains("open")',
    "gameActionBank.hidden = !visible",
    'gameActionBank.setAttribute("aria-hidden", String(!visible))',
    "CABINET_GAME_ACTIONS[index]",
    "resolveCabinetGameAction",
    'button.setAttribute("aria-labelledby", caption.id)',
    'button.setAttribute("aria-describedby", description.id)',
  ])
    assert.ok(sync.includes(contract), "missing sync contract " + contract);
  assert.match(sync, /resolved\.kind === "unavailable"/);
  const handlerStart = host.indexOf("if (gameActionBank) {");
  const handlerEnd = host.indexOf("\n\nif (screen)", handlerStart);
  assert.ok(handlerStart >= 0 && handlerEnd > handlerStart);
  const handler = host.slice(handlerStart, handlerEnd);
  assert.match(
    handler,
    /!gameMode[\s\S]*!gameViewDisplayed[\s\S]*machineInMaintenance\(\)/,
  );
  assert.match(handler, /artifact\?\.classList\.contains\("open"\)/);
  assert.match(handler, /CABINET_GAME_ACTIONS\[index\]/);
  assert.match(handler, /performCabinetAction\(action\.id, button\)/);
  const archiveStart = html.indexOf('<div id="products"');
  const archiveEnd = html.indexOf("</div>", archiveStart);
  const archiveBank = html.slice(archiveStart, archiveEnd);
  assert.equal([...archiveBank.matchAll(/class="product"/g)].length, 8);
  assert.match(
    machine,
    /querySelectorAll\(["']\.product["']\)[\s\S]*showCategory\(category\)/,
  );
  assert.doesNotMatch(
    host,
    /querySelectorAll\(["']\.product["']\)|addEventListener\(["']click["'][\s\S]*?\.product/,
  );
  assert.doesNotMatch(host, /coin-button|coinButton/);
  assert.ok(serviceWorkerShell.includes("./css/game-action-buttons.css"));
  assert.ok(serviceWorkerShell.includes("./js/game/action-map.mjs"));
  assert.match(serviceWorker, /importScripts\(["']\.\/sw-shell\.js["']\)/);
  assert.match(
    serviceWorker,
    /const SHELL_CACHE = "jihanki-shell-" \+ self\.JIHANKI_SHELL_VERSION/,
  );
  assert.match(css, /:focus-visible/);
  assert.match(css, /border-radius:\s*50%/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test("physical round-button activation uses one shared button cue and dispatches the shared action descriptor", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const start = host.indexOf("if (gameActionBank)");
  const end = host.indexOf("if (screen)", start);
  assert.ok(start >= 0 && end > start);
  const handler = host.slice(start, end);
  assert.ok(handler.includes("window.JIHANKI_AUDIO.start();"));
  assert.ok(handler.includes('window.JIHANKI_AUDIO.sfx("button");'));
  assert.ok(handler.includes("const action = CABINET_GAME_ACTIONS[index]"));
  assert.ok(handler.includes("performCabinetAction(action.id, button)"));
  assert.doesNotMatch(handler, /GAME_ACTIONS_BY_SCENE/);
  const actionStart = host.indexOf("function performHotspot(spotId) {");
  const actionEnd = host.indexOf(
    "function addScreenReturnControl()",
    actionStart,
  );
  const performHotspot = host.slice(actionStart, actionEnd);
  const operationResult = performHotspot.indexOf(
    "const result = engine.performAction(spotId)",
  );
  const operationCue = performHotspot.indexOf(
    'window.JIHANKI_AUDIO.sfx("button")',
  );
  assert.ok(operationResult >= 0 && operationCue > operationResult);
  assert.ok(performHotspot.includes('spot.action === "operate"'));
  assert.ok(performHotspot.includes("spot.flagId"));
});

test("the eight round controls use stable accessible verbs and decorative SVG glyphs", async () => {
  const index = await readProjectFile("index.html");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const actionMap = await readProjectFile("js/game/action-map.mjs");
  const bankMatch = index.match(
    /<div\s+id="game-action-buttons"[\s\S]*?<\/div>/,
  );
  assert.ok(bankMatch);
  const iconSlots = [
    ...bankMatch[0].matchAll(
      /<span\s+class="game-action-icon"\s+data-game-action-icon\s+aria-hidden="true"\s*>\s*<\/span>/g,
    ),
  ];
  const verbSlots = [
    ...bankMatch[0].matchAll(
      /<span\s+class="game-action-verb"\s+data-game-action-label\s*>\s*<\/span>/g,
    ),
  ];
  assert.equal(iconSlots.length, 8);
  assert.equal(verbSlots.length, 8);
  const glyphStart = host.indexOf("const GAME_ACTION_GLYPHS = Object.freeze({");
  const observerStart = host.indexOf("const screenObserver", glyphStart);
  assert.ok(glyphStart >= 0 && observerStart > glyphStart);
  const glyphBlock = host.slice(glyphStart, observerStart);
  const glyphNames = [
    ...glyphBlock.matchAll(/^\s{2}([A-Za-z][A-Za-z0-9]*):\s*'<svg\b/gm),
  ].map((match) => match[1]);
  assert.deepEqual(glyphNames, [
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
    "map",
    "bookmark",
  ]);
  const svgTemplates = [
    ...glyphBlock.matchAll(
      /^\s{2}[A-Za-z][A-Za-z0-9]*:\s*'(<svg[\s\S]*?<\/svg>)',?$/gm,
    ),
  ].map((match) => match[1]);
  assert.equal(svgTemplates.length, 15);
  for (const svg of svgTemplates) {
    assert.match(svg, /class="game-action-glyph"/);
    assert.match(svg, /viewBox="0 0 24 24"/);
    assert.match(svg, /aria-hidden="true"/);
    assert.match(svg, /focusable="false"/);
    assert.doesNotMatch(svg, /<title\b|aria-label=/i);
  }
  const expected = [
    ["inspect", "INSPECT", "Inspect the focused object or record"],
    ["follow", "FOLLOW", "Follow the next connected trace or record"],
    ["listen", "LISTEN", "Listen to the current scene or sound record"],
    ["compare", "COMPARE", "Compare the relevant objects or archive records"],
    ["locate", "LOCATE", "Open the geographic Memory Map"],
    ["preserve", "PRESERVE", "Keep the focused record in your personal Museum"],
    ["context", "CONTEXT", "Open the Pocket, Field Notebook and scene tools"],
    ["return", "RETURN", "Go back one level in the current machine context"],
  ];
  for (const [id, label, description] of expected) {
    assert.match(
      actionMap,
      new RegExp('id: "' + id + '"[\\s\\S]*?label: "' + label + '"'),
    );
    assert.ok(actionMap.includes(label + " — " + description));
  }
  assert.doesNotMatch(host, /const GAME_ACTIONS_BY_SCENE/);
  assert.match(host, /button\.setAttribute\("aria-labelledby", caption\.id\)/);
  assert.match(
    host,
    /button\.setAttribute\("aria-describedby", description\.id\)/,
  );
  assert.match(host, /button\.querySelector\("\[data-game-action-icon\]"\)/);
  assert.match(host, /button\.querySelector\("\[data-game-action-label\]"\)/);
});

test("compact CRT panels route long-form content through the existing machine-owned dialog", async () => {
  const html = await readProjectFile("index.html");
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
    /<p class="crt-game-description crt-game-orientation-visible" title="/,
  );
  const actionBank =
    html.match(/<div\s+id="game-action-buttons"[\s\S]*?<\/div>/)?.[0] || "";
  assert.equal(
    (actionBank.match(/class="game-action-caption"/g) || []).length,
    8,
  );
  assert.ok(host.includes('caption.textContent = action ? action.label : "";'));
  assert.match(css, /\.game-action-verb\s*\{\s*display:\s*none/s);
  assert.match(css, /\.game-action-caption/);
  const traceSlotStart = host.indexOf("function syncCabinetSlotIndicators()");
  const traceSlotEnd = host.indexOf(
    "function updateArchiveSlotEvidence()",
    traceSlotStart,
  );
  const traceSlotSync = host.slice(traceSlotStart, traceSlotEnd);
  assert.ok(traceSlotStart >= 0 && traceSlotEnd > traceSlotStart);
  assert.ok(traceSlotSync.includes("resolveCabinetTraceActions"));
  assert.ok(traceSlotSync.includes("RETURN TO YOUR TRACE"));
  assert.ok(
    traceSlotSync.includes(
      'button.classList.toggle("is-game-trace-slot", traceSceneActive);',
    ),
  );
  assert.ok(
    traceSlotSync.includes(
      'button.setAttribute("aria-label", originalAriaLabel);',
    ),
  );
  assert.ok(host.includes("products.addEventListener"));
  assert.ok(host.includes("performHotspot(spotId)"));
  assert.doesNotMatch(
    scene,
    /POCKET\s+\d+|NOTES\s+\d+|crt-game-footnote|crt-game-exit-hint/,
    "the main CRT header and footer must not repeat tiny Pocket/Notes totals or physical Home/Exit labels",
  );
  assert.ok(host.includes('headerStatus +\n    "</span></header>"'));
  assert.match(pocket, /PERSONAL TOOLS/);
  assert.doesNotMatch(pocket, /crt-game-panel-count|OBJECTS<\/span>/);
  assert.match(notebook, /PERSONAL TOOLS/);
  assert.doesNotMatch(
    notebook,
    /crt-game-panel-count| ENTRIES<\/span>|OPEN FIELD NOTEBOOK HISTORY \/ /,
  );
  const contextStart = host.indexOf("function renderContext()");
  const contextEnd = host.indexOf("function renderGame(panel)", contextStart);
  const context = host.slice(contextStart, contextEnd);
  assert.doesNotMatch(context, /ROUND CONTROL 08|crt-game-context-return/);
  assert.match(
    css,
    /#screen-content \.crt-game-context-utilities,[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\)/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-panel \.crt-game-back\s*\{[^}]*position:\s*static/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-composer > summary\s*\{[^}]*min-height:\s*44px/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-header > span:first-child\s*\{[^}]*max-width:\s*calc\(100% - 88px\)/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-system-status\s*\{[^}]*flex:\s*0 0 100%/,
  );
  assert.match(
    css,
    /#game-action-buttons \.game-action-caption\s*\{[^}]*width:\s*143\.13px/,
  );
  assert.match(
    css,
    /#game-action-buttons \.game-action-caption\[data-game-action-caption="button_1"\]\s*\{\s*left:\s*80\.44px;\s*top:\s*832px;/,
  );
  assert.match(
    css,
    /#game-action-buttons \.game-action-caption\[data-game-action-caption="button_5"\]\s*\{\s*left:\s*81\.44px;\s*top:\s*1154px;/,
  );
  assert.match(
    css,
    /#game-action-buttons \.game-action-glyph\s*\{[^}]*stroke-width:\s*2\.15/,
  );
  assert.match(
    css,
    /#game-action-buttons \.game-action-icon\s*\{[^}]*opacity:\s*1/,
  );
  const scrollSelectorsStart = host.indexOf(
    "const GAME_SCROLL_REGION_SELECTORS = Object.freeze([",
  );
  const scrollSelectorsEnd = host.indexOf("]);", scrollSelectorsStart);
  const scrollSelectors = host.slice(scrollSelectorsStart, scrollSelectorsEnd);
  assert.ok(scrollSelectors.includes(".crt-game"));
  assert.ok(scrollSelectors.includes(".crt-game-main"));
  assert.ok(!scrollSelectors.includes("crt-game-trace-rail"));
  assert.match(
    host,
    /gameScrollPositions\.set\(activeGameScrollKey, positions\)/,
  );
  assert.match(host, /region\.scrollTop = position\.top/);
  assert.match(host, /region\.scrollLeft = position\.left/);
  assert.match(host, /restoreGameScroll\(viewKey\)/);
  assert.match(host, /restoreGameScroll\(returnViewKey\)/);
  assert.ok(host.includes('"is-game-trace-slot"'));
  assert.doesNotMatch(
    host,
    /const evidenceText = hasSources|const progressText = hasSources/,
  );
  for (const label of [
    "VIDEO",
    "PHOTO",
    "UTAU",
    "DOCS",
    "MUSIC",
    "SOUND",
    "NOTES",
    "PERF",
  ])
    assert.ok(
      html.includes('aria-label="' + label + " — "),
      "bay accessible name must start with visible label " + label,
    );
  assert.ok(
    host.includes('action: "back"'),
    "game archive records must offer a saved-scene return action",
  );
  assert.ok(host.includes('actionLabel: "BACK TO TRACE"'));
  assert.ok(host.includes('button.querySelector("[data-game-action-icon]")'));
  assert.ok(host.includes('button.querySelector("[data-game-action-label]")'));
  assert.ok(host.includes('verb.textContent = action ? action.label : "";'));
  assert.ok(css.includes(".game-action-verb {"));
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
  assert.match(notebook, /OPEN ALL FIELD NOTES/);
  assert.match(host, /entry\.truthLayer \|\| "INTERPRETIVE"/);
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

  assert.match(
    css,
    /#screen-content \.crt-game-scene\s*\{[^}]*grid-template-rows:\s*18\.06px 75\.52px 21\.35px 13\.13px/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-scene\s*\{[^}]*padding:\s*18\.53px 19\.11px 20\.54px 16\.94px/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-scene \.crt-game-actions-zone\s*\{[^}]*height:\s*21\.35px/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-scene \.crt-game-status\s*\{[^}]*height:\s*13\.13px/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-scene \.crt-game-header\s*\{[^}]*width:\s*100%/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-scene \.crt-game-heading h1\s*\{[^}]*-webkit-line-clamp:\s*2/,
  );
  assert.match(
    host,
    /class="crt-game-main" aria-label="A2 and A3 \/ Expanded scene reader" tabindex="0"/,
  );
  assert.match(css, /\.crt-game-scene \.crt-game-main:focus-visible\s*\{/);
  assert.match(
    css,
    /#screen-content \.crt-game-scene \.crt-game-description\s*\{[^}]*-webkit-line-clamp:\s*3/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-scene \.crt-game-stage\s*\{[^}]*height:\s*7px/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-scene \.crt-game-trace-rail \.crt-game-hotspot-label\s*\{[^}]*-webkit-line-clamp:\s*2/,
  );
  assert.match(
    css,
    /#screen-content \.crt-game-scene \.crt-game-trace-rail \.crt-game-hotspot-label\s*\{[^}]*height:\s*11\.2px/,
  );
  assert.match(css, /#screen \.credit-display\s*\{[^}]*top:\s*18\.53px/);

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
    /#screen-content \.crt-game-panel \.crt-game-back\s*\{[^}]*position:\s*static/,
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
