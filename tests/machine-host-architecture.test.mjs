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
  return [source, ...dependencies].join("\n");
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
  const moduleTag = html.match(/<script\b(?=[^>]*type=["']module["'])(?=[^>]*src=["']([^"']+)["'])[^>]*>/i);
  assert.ok(moduleTag, "index.html must load the integrated game module from the machine application");
  return collectModuleGraph(moduleTag[1].replace(/^\.\//, ""));
}

test("the canonical index entry preserves the original physical JIHANKI cabinet", async () => {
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

test("the integrated renderer reuses the eight selectors, coin, HOME and pickup controls", async () => {
  const gameModules = await integratedGameModules();

  for (const control of ["coin-button", "home-button", "memory-button"]) {
    assert.ok(
      gameModules.includes(control),
      "the integrated game module must bind the existing " + control + " control"
    );
  }
  assert.match(
    gameModules,
    /\.product|#products|data-category/,
    "the integrated game module must bind the existing selector bank"
  );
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

  const hostAdapterPosition = html.indexOf("js/game/entry.mjs");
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

test("game-world transitions do not use browser navigation", async () => {
  const gameModules = await integratedGameModules();

  assert.doesNotMatch(
    gameModules,
    /(?:window\.)?location\.(?:href|assign|replace)|window\.open\s*\(/,
    "scene transitions must be machine-state changes, not browser navigation"
  );
});
