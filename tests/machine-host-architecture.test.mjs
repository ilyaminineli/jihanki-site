import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);

async function readProjectFile(relativePath) {
  return readFile(new URL(relativePath, root), "utf8");
}

async function collectModuleGraph(relativePath, visited = new Set()) {
  const fileUrl = new URL(relativePath, root);
  if (visited.has(fileUrl.href)) return "";
  visited.add(fileUrl.href);

  const source = await readFile(fileUrl, "utf8");
  const imports = [
    ...source.matchAll(
      /(?:import|export)\s+(?:[^'"]*?\s+from\s*)?["']([^"']+)["']/g,
    ),
  ];
  const dependencies = [];
  for (const match of imports) {
    const specifier = match[1];
    if (!specifier.startsWith(".")) continue;
    const dependencyUrl = new URL(specifier, fileUrl);
    const relative = decodeURIComponent(
      dependencyUrl.pathname.slice(root.pathname.length),
    );
    dependencies.push(await collectModuleGraph(relative, visited));
  }
  return ["MODULE: " + relativePath, source, ...dependencies].join("\n");
}

async function readLegacyGamePage() {
  try {
    return await readProjectFile("game.html");
  } catch (error) {
    if (error && error.code === "ENOENT") return null;
    throw error;
  }
}

async function integratedGameModules() {
  const html = await readProjectFile("index.html");
  const moduleTags = [
    ...html.matchAll(
      /<script\b(?=[^>]*type=["']module["'])(?=[^>]*src=["']([^"']+)["'])[^>]*>/gi,
    ),
  ];
  assert.ok(
    moduleTags.length,
    "index.html must load the integrated game module from the machine application",
  );
  const graphs = await Promise.all(
    moduleTags.map((match) =>
      collectModuleGraph(match[1].replace(/^\.\//, "")),
    ),
  );
  return graphs.join("\n");
}
test("the canonical index entry preserves the original physical JIHANKI cabinet", async () => {
  const html = await readProjectFile("index.html");

  assert.match(
    html,
    /id="jihanki"/,
    "the original cabinet shell must remain in the entry document",
  );
  assert.match(
    html,
    /id="machine-image"/,
    "the original cabinet artwork must remain present",
  );
  assert.match(html, /id="screen"/, "the original CRT must remain present");
  assert.match(
    html,
    /id="screen-content"/,
    "the original CRT content surface must remain present",
  );
  assert.match(
    html,
    /id="products"/,
    "the physical selector bank must remain present",
  );
  assert.match(
    html,
    /id="coin-button"/,
    "the physical coin control must remain present",
  );
  assert.match(
    html,
    /id="home-button"/,
    "the physical HOME control must remain present",
  );
  assert.match(
    html,
    /id="memory-button"/,
    "the physical pickup control must remain present",
  );

  assert.match(
    html,
    /<div id="products"[^>]*>/,
    "the archive slot bank must have a stable container",
  );
  const selectorCount = [...html.matchAll(/class="product"/g)].length;
  assert.equal(
    selectorCount,
    8,
    "all eight existing physical selectors must remain available",
  );
});

test("index.html does not launch a separate game application (P0)", async () => {
  const html = await readProjectFile("index.html");

  assert.doesNotMatch(
    html,
    /<a\b[^>]*href=["'][^"']*game\.html(?:[?#][^"']*)?["']/i,
    "P0: the original machine must not launch game.html",
  );
  assert.doesNotMatch(
    html,
    /<iframe\b/i,
    "P0: the game must not be embedded as a second application",
  );
  assert.doesNotMatch(
    html,
    /class=["'][^"']*(?:game-shell|game-page|game-header|game-footer)[^"']*["']/i,
    "P0: index.html must not contain a replacement game shell",
  );
});

test("game.html is not retained as a separately playable application (P0)", async () => {
  const html = await readLegacyGamePage();
  if (html === null) return;

  assert.doesNotMatch(html, /class=["'][^"']*game-page[^"']*["']/i);
  assert.doesNotMatch(html, /class=["'][^"']*game-shell[^"']*["']/i);
  assert.doesNotMatch(html, /id="game-interface"/i);
  assert.doesNotMatch(html, /id="begin-game"/i);
  assert.doesNotMatch(html, /src=["'][^"']*js\/game\/app\.mjs["']/i);
});

test("the offline application shell does not precache a separate game page or game-only stylesheet (P0)", async () => {
  const serviceWorker = await readProjectFile("sw.js");

  assert.doesNotMatch(serviceWorker, /["'][./]*game\.html["']/i);
  assert.doesNotMatch(serviceWorker, /["'][./]*css\/game\.css["']/i);
});

test("the game renderer mounts in the existing CRT content surface", async () => {
  const gameModules = await integratedGameModules();

  assert.match(
    gameModules,
    /(?:#screen-content|screen-content)/,
    "game rendering must target the existing CRT content surface",
  );
});

test("the cabinet renderer uses the original CRT and leaves physical control ownership with the machine", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  const html = await readProjectFile("index.html");

  assert.match(
    host,
    /getElementById\(["']screen-content["']\)/,
    "the game renderer must mount in the original CRT",
  );
  assert.match(
    host,
    /getElementById\(["']home-button["']\)/,
    "the in-CRT game adapter must integrate the existing HOME control",
  );
  assert.match(
    host,
    /getElementById\(["']memory-button["']\)/,
    "the in-CRT game adapter must arbitrate the existing pickup control",
  );
  assert.match(
    machine,
    /querySelectorAll\(["']\.product["']\)/,
    "the original machine handler must continue to own the eight physical selectors",
  );
  assert.match(
    machine,
    /getElementById\(["']coin-button["']\)\.addEventListener/,
    "the original machine handler must continue to own COIN",
  );
  for (const id of [
    "video",
    "photo",
    "note",
    "yokai",
    "music",
    "sound",
    "text",
    "other",
  ]) {
    assert.ok(
      html.includes('id="' + id + '"'),
      "the original selector #" + id + " must remain present",
    );
  }
});
test("index.html loads the public game engine before the cabinet host adapter", async () => {
  const html = await readProjectFile("index.html");
  const requiredScripts = [
    "js/game-conditions.js",
    "js/game-state.js",
    "js/game-save.js",
    "js/game-engine.js",
  ];
  const positions = requiredScripts.map((path) => html.indexOf(path));

  assert.ok(
    positions.every((position) => position >= 0),
    "the canonical host must load all Systems-owned engine scripts",
  );
  assert.deepEqual(
    positions,
    [...positions].sort((a, b) => a - b),
    "engine dependencies must load in the Systems contract order",
  );

  const hostAdapterPosition = html.indexOf("js/game/cabinet-host.mjs");
  assert.ok(
    hostAdapterPosition >= 0,
    "the integrated cabinet adapter must be loaded",
  );
  assert.ok(
    hostAdapterPosition > positions[positions.length - 1],
    "the host adapter must load only after the public engine factory is ready",
  );
});

test("the archive and machine runtime remain loaded by the canonical entry point", async () => {
  const html = await readProjectFile("index.html");

  for (const required of [
    "data/archive.js",
    "js/interaction-model.js",
    "js/machine.js",
    "js/audio.js",
    "js/maintenance.js",
    "js/collection.js",
    "js/receipts.js",
  ]) {
    assert.ok(
      html.includes(required),
      "the original application must continue loading " + required,
    );
  }
});

test("the integrated host adapter is loaded from the original cabinet application", async () => {
  const gameModules = await integratedGameModules();
  assert.match(
    gameModules,
    /MODULE: [^\n]*cabinet-host\.mjs/,
    "the in-CRT cabinet adapter must be in the canonical module graph",
  );
});

test("physical HOME exits game mode to JIHANKI home while preserving game progress", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  const interaction = await readProjectFile("js/interaction-model.js");
  const handlerStart = host.indexOf("if (homeButton)");
  const handlerEnd = host.indexOf("if (pickupButton)", handlerStart);
  assert.ok(
    handlerStart >= 0 && handlerEnd > handlerStart,
    "the game-mode HOME adapter must be present",
  );
  const handler = host.slice(handlerStart, handlerEnd);

  assert.match(
    handler,
    /!gameMode\s*\|\|\s*machineInMaintenance\(\)/,
    "the game host must defer to machine/service ownership outside active gameplay",
  );
  assert.match(
    handler,
    /exitGameModeFromHost\(["']HOME["']\)/,
    "physical HOME must use the shared machine-mode exit path",
  );
  assert.doesNotMatch(
    handler,
    /engine\.returnToStart\s*\(/,
    "physical HOME must not return to the game's Forecourt start scene",
  );

  const exitHelper = host.slice(
    host.indexOf("function exitGameModeFromHost"),
    handlerStart,
  );
  assert.match(
    exitHelper,
    /window\.JIHANKI_MACHINE\?\.exitGameMode\?\.\(\)/,
    "the adapter must call the existing machine-owned EXIT_GAME_MODE API",
  );
  assert.match(exitHelper, /gameMode\s*=\s*false/);
  assert.match(exitHelper, /gameViewDisplayed\s*=\s*false/);
  assert.match(
    exitHelper,
    /syncGameActionButtons\(\)/,
    "the secondary game-action bank must become hidden/inert after exit",
  );
  assert.doesNotMatch(
    exitHelper,
    /engine\.reset\s*\(/,
    "leaving game mode must preserve the game save",
  );

  assert.match(
    machine,
    /function exitGameMode\(\)[\s\S]*?applyTransition\(["']EXIT_GAME_MODE["']\)[\s\S]*?showHome\(\)/,
    "the original machine must own the accepted transition and normal-home renderer",
  );
  assert.match(
    machine,
    /if \(!outcome\.accepted\) return outcome/,
    "the machine must return rejected transitions without discarding the current view",
  );
  assert.match(
    interaction,
    /case ["']EXIT_GAME_MODE["']:[\s\S]*?state\.purchasePending[\s\S]*?transaction\.status === ["']pending["']/,
    "the existing machine transition must protect pending archive transactions",
  );

  const keydownStart = host.lastIndexOf('"keydown",');
  const keydown = host.slice(keydownStart);
  assert.match(
    keydown,
    /!artifact\?\.classList\.contains\(["']open["']\)/,
    "Escape must leave the established archive-record dialog close action intact",
  );
  assert.match(
    keydown,
    /exitGameModeFromHost\(["']ESCAPE["']\)/,
    "Escape from an active game scene must use the same safe mode exit as physical HOME",
  );
  assert.doesNotMatch(keydown, /engine\.returnToStart\s*\(/);
});
test("the eight physical selectors preserve archive navigation inside game mode", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const design = await readProjectFile(
    "docs/design/CABINET_FORECOURT_GAME_DESIGN.md",
  );
  const html = await readProjectFile("index.html");
  const machine = await readProjectFile("js/machine.js");

  const selectorRows = [
    /\|\s*`#video`\s*\|\s*VIDEO\s*\/\s*`video`/,
    /\|\s*`#photo`\s*\|\s*PHOTO\s*\/\s*`photo`/,
    /\|\s*`#note`\s*\|\s*UTAU\s*\/\s*`utau`/,
    /\|\s*`#yokai`\s*\|\s*DOCS\s*\/\s*`text`/,
    /\|\s*`#music`\s*\|\s*MUSIC\s*\/\s*`music`/,
    /\|\s*`#sound`\s*\|\s*SOUND\s*\/\s*`sound`/,
    /\|\s*`#text`\s*\|\s*NOTES\s*\/\s*`text-index`/,
    /\|\s*`#other`\s*\|\s*PERF\s*\/\s*`performance`/,
  ];
  for (const row of selectorRows) {
    assert.match(design, row, "Game Design §5 must preserve " + row);
  }
  assert.match(
    html,
    /<div id="products"[^>]*>/,
    "the original archive slot bank must remain in index.html",
  );
  assert.equal(
    [...html.matchAll(/class="product"/g)].length,
    8,
    "all eight original archive slots must remain",
  );
  const htmlSelectors = [
    ["video", "video", "VIDEO"],
    ["photo", "photo", "PHOTO"],
    ["note", "utau", "UTAU"],
    ["yokai", "text", "DOCS"],
    ["music", "music", "MUSIC"],
    ["sound", "sound", "SOUND"],
    ["text", "text-index", "NOTES"],
    ["other", "performance", "PERF"],
  ];
  for (const [id, category, label] of htmlSelectors) {
    const idIndex = html.indexOf('id="' + id + '"');
    const buttonStart = html.lastIndexOf("<button", idIndex);
    const buttonEnd = html.indexOf("</button>", idIndex);
    assert.ok(
      buttonStart >= 0 && buttonEnd > idIndex,
      "slot #" + id + " must remain a complete native button",
    );
    const button = html.slice(buttonStart, buttonEnd);
    assert.match(button, new RegExp('data-category="' + category + '"'));
    assert.ok(
      button.includes('<span class="product-label">' + label + "</span>"),
      "slot #" + id + " must show its true archive category",
    );
  }

  assert.match(
    machine,
    /querySelectorAll\(["']\.product["']\)/,
    "the original machine remains the owner of selector click events",
  );
  assert.match(
    machine,
    /const category = button\.dataset\.category;[\s\S]*showCategory\(category\)/,
    "selectors must continue opening their canonical archive categories",
  );
  assert.doesNotMatch(
    host,
    /querySelectorAll\(["']\.product["']\)|addEventListener\(["']click["'][\s\S]*?\.product/,
    "the game host must not replace or intercept the physical archive selector handlers",
  );
  assert.match(
    host,
    /function addScreenReturnControl[\s\S]*BACK TO TRACE/,
    "when an archive category occupies the CRT in game mode, the host must add BACK TO TRACE",
  );
  assert.match(
    host,
    /function ensureArchiveReturnControls[\s\S]*gameViewDisplayed = false/,
    "the host must distinguish an archive CRT view from the game scene without discarding its saved scene",
  );
  assert.match(
    host,
    /FOLLOW RETURN TRACE/,
    "the canonical photo-02 viewer must offer the contextual trace entry",
  );
});
test("COIN remains machine-owned archive credit and is never game currency", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");

  assert.match(
    machine,
    /getElementById\(["']coin-button["']\)\.addEventListener\(["']click["'],\s*\(\)\s*=>\s*\{\s*acceptCoin\(["']physical["']\)/,
    "the original COIN control must continue accepting archive credits through the machine transaction model",
  );
  assert.doesNotMatch(
    host,
    /coin-button|coinButton/,
    "the game host must not consume COIN as a quest key or game currency",
  );
});

test("physical pickup collects only the pending Forecourt Carbon Slip and yields to archive/service state", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  const start = host.indexOf("if (pickupButton)");
  const end = host.indexOf('  "keydown",', start);
  assert.ok(
    start >= 0 && end > start,
    "the game pickup arbitration handler must be present",
  );
  const pickup = host.slice(start, end);

  assert.match(
    pickup,
    /!gameMode\s*\|\|\s*!gameViewDisplayed\s*\|\|\s*machineInMaintenance\(\)/,
    "ordinary archive and hidden maintenance interactions must pass through to the original pickup handler",
  );
  assert.match(
    pickup,
    /purchasePending|transaction\?\.status\s*===\s*["']pending["']/,
    "a game delivery must not be combined with an in-flight archive transaction",
  );
  assert.match(
    pickup,
    /pendingGameDelivery\s*\(\s*data\s*\)/,
    "game pickup must require the explicit pending-delivery predicate",
  );
  assert.match(
    pickup,
    /engine\.performAction\(["']pickup-tray["']\)/,
    "the physical control, not the CRT hotspot, must perform the collect action",
  );
  assert.match(
    host,
    /function pendingGameDelivery/,
    "the host must make the game-delivery state explicit",
  );
  assert.match(
    host,
    /obj-carbon-slip/,
    "pickup must be tied to the authored Carbon Slip object",
  );
  assert.match(
    machine,
    /memoryButton\.addEventListener\(["']pointerdown["']/,
    "the original machine must retain the physical service long-hold handler",
  );
});

test("MEMORY / PICK UP opens the game Pocket in Return Channel and does not dispense archive stock", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const start = host.indexOf("if (pickupButton)");
  const end = host.indexOf('  "keydown",', start);
  const pickup = host.slice(start, end);

  assert.match(
    pickup,
    /machine-interior[\s\S]*openGamePanel\(["']pocket["']\)/,
    "Return Channel pickup must open the game-local Pocket panel",
  );
});

test("a second Forecourt pickup reports the held Carbon Slip without invoking archive dispense", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const start = host.indexOf("if (pickupButton)");
  const end = host.indexOf('  "keydown",', start);
  const pickup = host.slice(start, end);
  const held = pickup.indexOf("const held");
  assert.ok(
    held >= 0,
    "the pickup handler must check whether the object is already held",
  );
  const heldBranch = pickup.slice(held, pickup.indexOf("const spot", held));
  assert.match(
    heldBranch,
    /ALREADY|already held|retrieved/i,
    "a second pickup must produce an explicit already-held status",
  );
  assert.match(
    heldBranch,
    /event\.preventDefault\(\)/,
    "the already-held branch must not fall through into random archive dispense",
  );
  assert.match(
    heldBranch,
    /stopImmediatePropagation\(\)/,
    "the already-held game pickup must not trigger the original dispense handler",
  );
});
test("game entry is contextual to the canonical PHOTO record, not a separate launch surface", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  assert.match(
    host,
    /FOLLOW RETURN TRACE/,
    "the canonical photo-02 record should offer the contextual game-world entry",
  );
  assert.doesNotMatch(
    host,
    /OPEN MACHINE TRACE/,
    "do not add a separate generic game launch button to the machine home display",
  );
});

test("game-world transitions do not use browser navigation", async () => {
  const gameModules = await integratedGameModules();

  assert.doesNotMatch(
    gameModules,
    /(?:window\.)?location\.(?:href|assign|replace)|window\.open\s*\(/,
    "scene transitions must be machine-state changes, not browser navigation",
  );
});

test("the existing artifact window provides readable long-form content and optional desktop-wide mode", async () => {
  const html = await readProjectFile("index.html");
  const machine = await readProjectFile("js/machine.js");
  const artifactStyles = await readProjectFile("css/artifact.css");
  const mediaRecordStyles = await readProjectFile("css/media-record.css");
  const chronologyStyles = await readProjectFile("css/chronology.css");
  const relationStyles = await readProjectFile("css/memory-map.css");
  const gameDialogStyles = await readProjectFile("css/game-dialog.css");

  assert.match(
    html,
    /id="artifact-width-toggle"/,
    "the machine-owned artifact window must expose a width control",
  );
  assert.match(
    html,
    /role="group"\s+aria-label="Machine window controls"/,
    "window controls must be grouped accessibly",
  );
  assert.match(
    html,
    /aria-pressed="false"\s*>\s*WIDE VIEW\s*</,
    "wide mode must start disabled and communicate its state",
  );

  assert.ok(
    machine.includes(
      "function setArtifactWideMode(enabled, announceChange = false)",
    ),
    "wide-mode state must remain owned by the existing machine controller",
  );
  assert.ok(
    machine.includes("setArtifactWideMode(!isWide, true)"),
    "the control must toggle the existing machine window, not create another overlay",
  );
  assert.ok(
    machine.includes(
      'const ARTIFACT_WIDTH_MODE_KEY = "jihanki.artifact-width-mode.v1"',
    ),
    "wide mode must use a namespaced session preference",
  );
  assert.ok(
    machine.includes("function readArtifactWidePreference()") &&
      machine.includes(
        "window.sessionStorage?.getItem(ARTIFACT_WIDTH_MODE_KEY)",
      ),
    "the selected width must be restored from the current tab session",
  );
  assert.ok(
    machine.includes("window.sessionStorage?.setItem(") &&
      machine.includes('artifactWidePreference ? "wide" : "standard"'),
    "an explicit width choice must be retained for the current tab session",
  );
  const closeStart = machine.indexOf("function closeArtifact(");
  const closeEnd = machine.indexOf("function bindImageFallback", closeStart);
  assert.doesNotMatch(
    machine.slice(closeStart, closeEnd),
    /artifact-window--wide|artifact-width-toggle/,
    "closing one record must not reset the selected width",
  );
  assert.ok(
    artifactStyles.includes("width: min(720px, calc(100vw - 24px))"),
    "the existing standard machine-window width remains the default",
  );
  assert.ok(
    artifactStyles.includes("width: min(1600px, calc(100vw - 64px))"),
    "desktop wide mode must use the existing artifact window at near-full viewport width",
  );
  assert.ok(
    mediaRecordStyles.includes(".media-record-kicker") &&
      mediaRecordStyles.includes(".media-record-credit dd") &&
      mediaRecordStyles.includes(".media-record-meta small"),
    "wide view must enlarge technical media labels, credits, duration and format metadata",
  );
  assert.ok(
    chronologyStyles.includes(".temporal-record-date") &&
      chronologyStyles.includes("font-size: 11px") &&
      chronologyStyles.includes(".temporal-record-copy small"),
    "wide chronology metadata must be readable rather than retaining 7px labels",
  );
  assert.ok(
    relationStyles.includes(".relation-card--text-only"),
    "related records without image media must use text-first cards instead of fake image tiles",
  );
  assert.ok(
    /#artifact-content \.game-dialog-panel\s*\{\s*font-size:\s*15px;\s*line-height:\s*1\.75;/.test(
      gameDialogStyles,
    ),
    "long-form and list reading content must use a larger font and comfortable line height",
  );
  assert.ok(
    gameDialogStyles.includes("max-width: 92ch"),
    "expanded text must retain a comfortable reading measure",
  );
  assert.ok(
    artifactStyles.includes("@media (max-width: 760px)"),
    "the width control must have a narrow-screen fallback",
  );
  assert.ok(
    /#artifact-width-toggle\s*\{\s*display:\s*none;\s*\}/,
    "mobile retains the standard constrained window without a wide-mode control",
  );
});

test("HOME releases game-host presentation state before the machine renders HOME", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const start = host.indexOf("function exitGameModeFromHost(source)");
  const end = host.indexOf("if (homeButton)", start);
  const exit = host.slice(start, end);
  assert.ok(
    exit.indexOf("gameMode = false") < exit.indexOf("exitGameMode?.()"),
  );
  assert.match(exit, /previousPresentation/);
  assert.match(
    exit,
    /if \(!result\?\.accepted\)[\s\S]*gameMode = previousPresentation\.gameMode/,
  );
});

test("Atlas Chronicle owns timeline navigation and preserves direct record opening", async () => {
  const machine = await readProjectFile("js/machine.js");
  const atlas = await readProjectFile("js/atlas.js");
  assert.match(atlas, /temporal\.render\(\)/);
  assert.match(machine, /function openAtlas\(/);
  assert.match(machine, /data-temporal-open/);
  assert.doesNotMatch(machine, /function rememberTemporalReturn\(/);
  assert.doesNotMatch(machine, /function returnToTemporal\(/);
  assert.doesNotMatch(machine, /data-return-temporal/);
});
test("the machine opens the geographic Places map by default", async () => {
  const machine = await readProjectFile("js/machine.js");
  assert.match(machine, /const selectedMode = mode \|\| "geography"/);
  assert.match(machine, /JIHANKI_MAP\.render\(selectedMode\)/);
});

test("the machine exposes a guarded contextual Atlas adapter with an exact source-record return", async () => {
  const machine = await readProjectFile("js/machine.js");
  assert.ok(machine.includes("function canOpenAtlasFromRecord(view, recordId)"));
  assert.ok(machine.includes("canOpenAtlasFromRecord,"));
  assert.ok(machine.includes('String(activeArtifact?.item?.id || "") !== id'));
  const admissionStart = machine.indexOf("function canOpenAtlasFromRecord(view, recordId)");
  const admissionEnd = machine.indexOf("function openAtlasFromRecord(view, state, recordId)", admissionStart);
  const admissionSource = machine.slice(admissionStart, admissionEnd);
  assert.ok(!admissionSource.includes('artifact.classList.contains("open")'));
  assert.ok(machine.includes("function openAtlasFromRecord(view, state, recordId)"));
  assert.ok(machine.includes('String(activeArtifact?.item?.id || "") !== id'));
  assert.ok(machine.includes("openAtlasFromRecord,"));
  assert.ok(machine.includes("function returnToExperienceRecord()"));
  assert.ok(machine.includes("if (!rememberAtlasReturn()) return false;"));
  assert.ok(machine.includes("openItem(record);"));
  assert.ok(machine.includes("data-return-experience-record"));
  assert.ok(machine.includes("window.JIHANKI_EXPERIENCE?.renderForRecord?.(item.id)"));
  assert.ok(machine.includes("preserveExperienceReturn: options.preserveExperienceReturn === true"));
});
