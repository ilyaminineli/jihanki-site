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
    ...source.matchAll(/(?:import|export)\s+(?:[^'"]*?\s+from\s*)?["']([^"']+)["']/g)
  ];
  const dependencies = [];
  for (const match of imports) {
    const specifier = match[1];
    if (!specifier.startsWith(".")) continue;
    const dependencyUrl = new URL(specifier, fileUrl);
    const relative = dependencyUrl.pathname.replace(/^\//, "");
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
  const moduleTags = [...html.matchAll(/<script\b(?=[^>]*type=["']module["'])(?=[^>]*src=["']([^"']+)["'])[^>]*>/gi)];
  assert.ok(moduleTags.length, "index.html must load the integrated game module from the machine application");
  const graphs = await Promise.all(moduleTags.map(match =>
    collectModuleGraph(match[1].replace(/^\.\//, ""))
  ));
  return graphs.join("\n");
}test("the canonical index entry preserves the original physical JIHANKI cabinet", async () => {
  const html = await readProjectFile("index.html");

  assert.match(html, /id="jihanki"/, "the original cabinet shell must remain in the entry document");
  assert.match(html, /id="machine-image"/, "the original cabinet artwork must remain present");
  assert.match(html, /id="screen"/, "the original CRT must remain present");
  assert.match(html, /id="screen-content"/, "the original CRT content surface must remain present");
  assert.match(html, /id="products"/, "the physical selector bank must remain present");
  assert.match(html, /id="coin-button"/, "the physical coin control must remain present");
  assert.match(html, /id="home-button"/, "the physical HOME control must remain present");
  assert.match(html, /id="memory-button"/, "the physical pickup control must remain present");

  const selectorBank = html.match(/<div id="products">([\s\S]*?)<\/div>/);
  assert.ok(selectorBank, "the selector bank must have a stable container");
  const selectorCount = [...selectorBank[1].matchAll(/class="product"/g)].length;
  assert.equal(selectorCount, 8, "all eight existing physical selectors must remain available");
});

test("index.html does not launch a separate game application (P0)", async () => {
  const html = await readProjectFile("index.html");

  assert.doesNotMatch(
    html,
    /<a\b[^>]*href=["'][^"']*game\.html(?:[?#][^"']*)?["']/i,
    "P0: the original machine must not launch game.html"
  );
  assert.doesNotMatch(html, /<iframe\b/i, "P0: the game must not be embedded as a second application");
  assert.doesNotMatch(
    html,
    /class=["'][^"']*(?:game-shell|game-page|game-header|game-footer)[^"']*["']/i,
    "P0: index.html must not contain a replacement game shell"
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
    "game rendering must target the existing CRT content surface"
  );
});

test("the cabinet renderer uses the original CRT and leaves physical control ownership with the machine", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  const html = await readProjectFile("index.html");

  assert.match(host, /getElementById\(["']screen-content["']\)/,
    "the game renderer must mount in the original CRT");
  assert.match(host, /getElementById\(["']home-button["']\)/,
    "the in-CRT game adapter must integrate the existing HOME control");
  assert.match(host, /getElementById\(["']memory-button["']\)/,
    "the in-CRT game adapter must arbitrate the existing pickup control");
  assert.match(machine, /querySelectorAll\(["']\.product["']\)/,
    "the original machine handler must continue to own the eight physical selectors");
  assert.match(machine, /getElementById\(["']coin-button["']\)\.addEventListener/,
    "the original machine handler must continue to own COIN");
  for (const id of ["video", "photo", "note", "yokai", "music", "sound", "text", "other"]) {
    assert.ok(html.includes('id="' + id + '"'), "the original selector #" + id + " must remain present");
  }
});
test("index.html loads the public game engine before the cabinet host adapter", async () => {
  const html = await readProjectFile("index.html");
  const requiredScripts = [
    "js/game-conditions.js",
    "js/game-state.js",
    "js/game-save.js",
    "js/game-engine.js"
  ];
  const positions = requiredScripts.map(path => html.indexOf(path));

  assert.ok(positions.every(position => position >= 0),
    "the canonical host must load all Systems-owned engine scripts");
  assert.deepEqual(
    positions,
    [...positions].sort((a, b) => a - b),
    "engine dependencies must load in the Systems contract order"
  );

  const hostAdapterPosition = html.indexOf("js/game/cabinet-host.mjs");
  assert.ok(hostAdapterPosition >= 0, "the integrated cabinet adapter must be loaded");
  assert.ok(
    hostAdapterPosition > positions[positions.length - 1],
    "the host adapter must load only after the public engine factory is ready"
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
    "js/receipts.js"
  ]) {
    assert.ok(html.includes(required), "the original application must continue loading " + required);
  }
});

test("the integrated host adapter is loaded from the original cabinet application", async () => {
  const gameModules = await integratedGameModules();
  assert.match(gameModules, /MODULE: [^\n]*cabinet-host\.mjs/,
    "the in-CRT cabinet adapter must be in the canonical module graph");
});

test("physical HOME uses the engine's unconditional, progress-preserving return", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  assert.match(host, /engine\.returnToStart\s*\(/,
    "HOME must call engine.returnToStart(), not depend on a scene-specific exit or leave game mode");
});

test("the eight selectors preserve their archive labels and category semantics in game mode", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const design = await readProjectFile("docs/CABINET_FORECOURT_GAME_DESIGN.md");
  assert.ok(design.includes("| Existing selector | Existing label / category | Meaning while game mode is active |"), "the Game Designer must publish the binding table");
  assert.doesNotMatch(host, /label\.textContent\s*=\s*nextLabel/,
    "the game adapter must not relabel the physical selector bank as game-only actions");
  assert.doesNotMatch(host, /FORECOURT_SELECTORS|CHANNEL_SELECTORS/,
    "game progression must not replace the eight existing archive-category meanings");
  assert.doesNotMatch(host, /intercept\(button/,
    "selector activations must remain owned by the original machine/category handler");
});

test("COIN remains an archive credit and game pickup yields to archive/service transactions", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");

  assert.match(machine,
    /getElementById\(["']coin-button["']\)\.addEventListener\(["']click["'],\s*\(\)\s*=>\s*\{\s*acceptCoin\(["']physical["']\)/,
    "the original COIN control must continue accepting archive credits through the machine transaction model");
  assert.doesNotMatch(host, /coin-button|coinButton/,
    "the game adapter must not replace or intercept the original COIN handler");

  const start = host.indexOf("if (pickupButton)");
  const end = host.indexOf('document.addEventListener("keydown"', start);
  assert.ok(start >= 0 && end > start, "the game pickup arbitration handler must be present");
  const pickup = host.slice(start, end);
  assert.match(pickup, /machineInMaintenance\(\)/,
    "the original maintenance/service gesture must bypass game pickup");
  assert.match(pickup, /purchasePending/,
    "a pending archive transaction must take priority over a game delivery");
  assert.match(pickup, /sceneId\s*!==\s*["']cabinet-forecourt["']/,
    "the game object is only available in the Forecourt state");
  assert.match(pickup, /obj-carbon-slip/,
    "the Carbon Slip cannot be collected twice");
  assert.match(pickup, /id\s*===\s*["']pickup-tray["']/,
    "game delivery must be represented by the authored pickup-tray hotspot");
  const guardPositions = [
    pickup.indexOf("machineInMaintenance()"),
    pickup.indexOf("purchasePending"),
    pickup.indexOf("const sceneId"),
    pickup.indexOf("const held"),
    pickup.indexOf("const spot"),
    pickup.indexOf("event.preventDefault()"),
    pickup.indexOf('engine.performAction("pickup-tray")')
  ];
  assert.ok(guardPositions.every(position => position >= 0),
    "all game-delivery and archive-transaction guards must be present");
  assert.deepEqual(guardPositions, [...guardPositions].sort((a, b) => a - b),
    "do not consume the physical pickup event until all game/maintenance/archive guards establish a pending Carbon Slip delivery");
});
test("game entry is contextual to the canonical PHOTO record, not a separate launch surface", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  assert.match(host, /FOLLOW RETURN TRACE/,
    "the canonical photo-02 record should offer the contextual game-world entry");
  assert.doesNotMatch(host, /OPEN MACHINE TRACE/,
    "do not add a separate generic game launch button to the machine home display");
});

test("game-world transitions do not use browser navigation", async () => {
  const gameModules = await integratedGameModules();

  assert.doesNotMatch(
    gameModules,
    /(?:window\.)?location\.(?:href|assign|replace)|window\.open\s*\(/,
    "scene transitions must be machine-state changes, not browser navigation"
  );
});
