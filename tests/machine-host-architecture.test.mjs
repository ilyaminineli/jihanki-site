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

test("the legacy standalone ESM engine is absent from the production graph and offline shell", async () => {
  const html = await readProjectFile("index.html");
  const moduleGraph = await integratedGameModules();
  const shellSource = await readProjectFile("sw-shell.js");
  const shellMatch = shellSource.match(
    /self\.JIHANKI_SHELL\s*=\s*Object\.freeze\(([\s\S]*?)\);/,
  );
  assert.ok(
    shellMatch,
    "the generated offline shell must expose its dependency list",
  );
  const shellUrls = JSON.parse(shellMatch[1].replace(/,\s*\]/g, "]"));
  const legacyModules = [
    "js/game/app.mjs",
    "js/game/core.mjs",
    "js/game/save.mjs",
    "js/game/entry.mjs",
  ];

  for (const path of legacyModules) {
    assert.equal(
      html.includes(path),
      false,
      path + " must not be loaded by the canonical entry document",
    );
    assert.equal(
      moduleGraph.includes("MODULE: " + path),
      false,
      path + " must not be reachable from the active ESM host graph",
    );
    assert.equal(
      shellUrls.includes("./" + path),
      false,
      path + " must not be precached as a production shell dependency",
    );
  }

  assert.ok(
    html.includes("js/game/cabinet-host.mjs"),
    "the integrated CRT host remains the production ESM entry",
  );
  assert.ok(
    html.includes("js/game/action-map.mjs") ||
      moduleGraph.includes("MODULE: js/game/action-map.mjs"),
    "the shared action map remains part of the active host graph",
  );
  assert.ok(shellUrls.includes("./js/game/cabinet-host.mjs"));
  assert.ok(shellUrls.includes("./js/game/action-map.mjs"));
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

test("physical HOME exits game mode through the machine owner while preserving game progress", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  const interaction = await readProjectFile("js/interaction-model.js");

  assert.match(host, /m = document\.getElementById\("home-button"\)/);
  assert.match(
    host,
    /m &&\s*m\.addEventListener\(\s*"click",[\s\S]*?he\("HOME"\)/,
    "the physical HOME control remains a host adapter during active gameplay",
  );
  const start = host.indexOf("function he(e)");
  const end = host.indexOf("\n(window.addEventListener", start);
  assert.ok(start >= 0 && end > start, "the current game-exit adapter exists");
  const exit = host.slice(start, end);
  assert.match(exit, /window\.JIHANKI_MACHINE\?\.exitGameMode\?\.\(\)/);
  assert.ok(
    exit.indexOf("(N = !1)") < exit.indexOf("exitGameMode"),
    "host presentation state is released before asking the machine to exit",
  );
  assert.match(
    exit,
    /if \(!a\?\.accepted\)[\s\S]*?\(N = t\.gameMode\)/,
    "rejected machine transitions restore the prior host presentation state",
  );
  assert.doesNotMatch(exit, /A\.reset\(|A\.returnToStart\(/);
  assert.match(exit, /n\.readOnly/);
  assert.match(exit, /n\.available/);
  assert.match(
    machine,
    /exitGameMode: function \(\)[\s\S]*?M\("EXIT_GAME_MODE"\)[\s\S]*?q\(\)/,
    "the machine accepts EXIT_GAME_MODE and renders its canonical HOME state",
  );
  assert.match(
    interaction,
    /EXIT_GAME_MODE:\s*\{\s*from:\s*\["game"\],\s*view:\s*"idle",\s*overlay:\s*"none"/,
    "the interaction model accepts HOME only as a game-to-idle state transition",
  );
  assert.match(
    machine,
    /m\.purchasePending \|\| "pending" === m\.transaction\.status/,
    "entry to game mode is blocked while a purchase transaction is pending",
  );
});
test("the eight physical selectors preserve archive navigation and map to game traces only in active gameplay", async () => {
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
  for (const row of selectorRows) assert.match(design, row);
  assert.equal((html.match(/class="product"/g) || []).length, 8);

  assert.match(machine, /document\.querySelectorAll\("\.product"\)/);
  assert.match(
    machine,
    /const t = e\.dataset\.category;[\s\S]*?"sound" === t \? ne\(\) : re\(t\)/,
    "ordinary selector activation opens the canonical archive category or Soundscape",
  );
  assert.match(
    host,
    /c &&\s*c\.addEventListener\(\s*"click"/,
    "the active game host owns capture-phase selector arbitration while gameplay occupies the CRT",
  );
  assert.match(host, /!N \|\| !A \|\| J\(\)/);
  assert.match(host, /t\.dataset\.gameHotspot/);
  assert.match(host, /de\("RETURN TO YOUR TRACE\."/);
  assert.match(host, /Ee\(a\)/);
  assert.match(host, /FOLLOW RETURN TRACE/);
});
test("COIN remains machine-owned archive credit and never becomes game currency", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  assert.match(
    machine,
    /getElementById\("coin-button"\)\.addEventListener\("click",\s*\(\)\s*=>\s*\{\s*Y\("physical"\)/,
  );
  assert.match(
    machine,
    /function Y\(e\)[\s\S]*?M\("INSERT_CREDIT", \{ source: e \|\| "physical" \}\)/,
  );
  assert.match(machine, /maintenanceController\.recordPhysicalInput\("COIN"\)/);
  assert.doesNotMatch(host, /coin-button|coinButton/);
});
test("physical MEMORY pickup arbitrates game delivery without consuming archive stock or service holds", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");

  assert.match(host, /E = document\.getElementById\("memory-button"\)/);
  assert.match(
    host,
    /E &&\s*E\.addEventListener\(\s*"click"/,
    "the Cabinet Host listens to the existing physical MEMORY control",
  );
  assert.match(host, /if \(!N \|\| !h \|\| J\(\)\) return/);
  assert.match(
    host,
    /t\?\.purchasePending \|\| "pending" === t\?\.transaction\?\.status/,
  );
  assert.match(host, /"machine-interior" === n[\s\S]*?ge\("pocket", E\)/);
  assert.match(host, /"cabinet-forecourt" !== n\) return/);
  assert.match(host, /A\.performAction\("pickup-tray"\)/);
  assert.match(host, /"obj-carbon-slip"/);
  assert.match(host, /function \(e = V\(\)\)[\s\S]*?"pickup-tray" === e\.id/);
  assert.match(machine, /getElementById\("memory-button"\)/);
  assert.match(machine, /maintenanceController\.startHold\(\)/);
  assert.match(machine, /maintenanceController\.cancelHold\(\)/);
});
test("MEMORY / PICK UP opens the game Pocket in Return Channel without entering archive dispense", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  assert.match(
    host,
    /E\s*&&\s*E\.addEventListener\(\s*"click"/,
    "the physical MEMORY button remains the game-local pickup entry point",
  );
  assert.match(
    host,
    /"machine-interior" === n[\s\S]*?ge\("pocket", E\)/,
    "inside Return Channel, MEMORY opens the game Pocket instead of archive stock",
  );
  assert.match(host, /"cabinet-forecourt" !== n\) return/);
  assert.doesNotMatch(host, /window\.JIHANKI_MACHINE\?\.dispense/);
});
test("a second Forecourt pickup reports the already-held Carbon Slip and suppresses archive dispense", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  assert.match(
    host,
    /if \(o\)\s*return\s*\([\s\S]*?THE CARBON SLIP IS ALREADY IN YOUR POCKET\./,
  );
  const heldStart = host.indexOf("if (o)");
  const heldEnd = host.indexOf("const i =", heldStart);
  assert.ok(heldStart >= 0 && heldEnd > heldStart);
  const held = host.slice(heldStart, heldEnd);
  assert.match(held, /e\.preventDefault\(\)/);
  assert.match(held, /e\.stopImmediatePropagation\(\)/);
  assert.doesNotMatch(held, /A\.performAction/);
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

test("the existing artifact window uses a responsive desktop reading surface by default", async () => {
  const html = await readProjectFile("index.html");
  const machine = await readProjectFile("js/machine.js");
  const artifactStyles = await readProjectFile("css/artifact.css");
  const wideStyles = await readProjectFile("css/artifact-wide.css");
  const mediaRecordStyles = await readProjectFile("css/media-record.css");
  const chronologyStyles = await readProjectFile("css/chronology.css");
  const relationStyles = await readProjectFile("css/memory-map.css");
  const gameDialogStyles = await readProjectFile("css/game-dialog.css");

  assert.doesNotMatch(html, /artifact-width-toggle/);
  assert.ok(
    html.includes('role="group"') &&
      html.includes('aria-label="Machine window controls"'),
  );
  assert.match(html, /id="artifact-close"/);
  assert.doesNotMatch(
    machine,
    /artifactWidthToggle|ARTIFACT_WIDTH_MODE_KEY|setArtifactWideMode|artifact-window--wide/,
  );
  assert.ok(artifactStyles.includes("width: min(1240px, 100vw - 48px)"));
  assert.ok(wideStyles.includes(".artifact-window"));
  assert.doesNotMatch(
    wideStyles,
    /artifact-window--wide|artifact-width-toggle/,
  );
  assert.match(mediaRecordStyles, /media-record-controls/);
  assert.match(chronologyStyles, /temporal-timeline/);
  assert.match(relationStyles, /map-place-index/);
  assert.match(gameDialogStyles, /game-dialog/);
});

test("HOME releases game-host presentation state before asking the machine to navigate", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  const start = host.indexOf("function he(e)");
  const end = host.indexOf("\n(window.addEventListener", start);
  assert.ok(start >= 0 && end > start);
  const exit = host.slice(start, end);
  assert.match(exit, /const t = \{/);
  assert.match(exit, /gameMode: N/);
  assert.match(exit, /\(N = !1\)/);
  assert.match(exit, /window\.JIHANKI_MACHINE\?\.exitGameMode\?\.\(\)/);
  assert.match(exit, /if \(!a\?\.accepted\)[\s\S]*?\(N = t\.gameMode\)/);
  assert.match(exit, /const n = V\(\)\.persistence \|\| \{\}/);
  assert.match(exit, /n\.readOnly/);
  assert.match(exit, /n\.available/);
  assert.doesNotMatch(exit, /A\.reset\(|A\.returnToStart\(/);
  assert.match(
    machine,
    /exitGameMode: function \(\)[\s\S]*?M\("EXIT_GAME_MODE"\)[\s\S]*?q\(\)/,
  );
});
test("the contextual Atlas adapter revalidates requested place membership and index presence", async () => {
  const machine = await readProjectFile("js/machine.js");
  const start = machine.indexOf("function $(e, t, a = {})");
  const end = machine.indexOf("function Q()", start);
  assert.ok(start >= 0 && end > start);
  const admission = machine.slice(start, end);
  assert.match(admission, /place-requires-territory-view/);
  assert.match(admission, /place-not-linked-to-source-record/);
  assert.match(admission, /place-not-in-geography-index/);
  assert.match(admission, /JIHANKI_GEOGRAPHY\?\.locations\?\.\(n\)/);
  assert.match(admission, /JIHANKI_GEOGRAPHY\?\.places\?\.\(\)/);
  assert.match(machine, /canOpenAtlasFromRecord: \$/);
  assert.match(machine, /openAtlasFromRecord: function/);
});
test("Atlas Chronicle routes timeline activation through the extracted navigation controller", async () => {
  const machine = await readProjectFile("js/machine.js");
  const atlas = await readProjectFile("js/atlas.js");
  const temporal = await readProjectFile("js/temporal.js");
  const controller = await readProjectFile(
    "js/machine/navigation-controller.js",
  );
  assert.match(atlas, /JIHANKI_TEMPORAL/);
  assert.match(atlas, /a\.render\(\)/);
  assert.match(temporal, /data-temporal-open=/);
  assert.match(controller, /closest\(target, "\[data-temporal-open\]"\)/);
  assert.match(controller, /captureAtlasReturn\(\)/);
  assert.match(machine, /navigationController\.handleClick\(e\.target\)/);
  assert.doesNotMatch(
    machine,
    /rememberTemporalReturn|returnToTemporal|data-return-temporal/,
  );
});
test("the machine opens the geographic Places map by default", async () => {
  const machine = await readProjectFile("js/machine.js");
  assert.match(machine, /const o = e \|\| "geography"/);
  assert.match(machine, /JIHANKI_MAP\.render\(o\)/);
});
test("the machine exposes a guarded contextual Atlas adapter with an exact source-record return", async () => {
  const machine = await readProjectFile("js/machine.js");
  assert.match(machine, /canOpenAtlasFromRecord: \$/);
  assert.match(machine, /openAtlasFromRecord: function/);
  assert.match(machine, /navigation\.setExperienceReturn/);
  assert.match(machine, /navigation\.getExperienceReturn/);
  assert.match(machine, /navigation\.captureAtlasReturn\(\)/);
  assert.match(machine, /data-return-experience-record/);
  assert.match(machine, /data-return-atlas/);
  assert.match(machine, /navigation\.clearExperienceReturn\(\)/);
});
