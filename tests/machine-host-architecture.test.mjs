import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);

async function readProjectFile(relativePath) {
  return readFile(new URL(relativePath, root), "utf8");
}

async function collectModuleGraph(relativePath, visited = new Set()) {
  const fileUrl = new URL(relativePath, root);
  const key = fileUrl.href;
  if (visited.has(key)) return "";
  visited.add(key);

  const source = await readFile(fileUrl, "utf8");
  const imports = [
    ...source.matchAll(/(?:import|export)\s+(?:[^'"]*?\s+from\s*)?["']([^"']+)["']/g)
  ];
  const dependencies = [];
  for (const match of imports) {
    const specifier = match[1];
    if (!specifier.startsWith(".")) continue;
    const dependencyUrl = new URL(specifier, fileUrl);
    const dependencyPath = new URL(dependencyUrl.pathname, "file:///");
    const relative = dependencyPath.pathname.replace(/^\//, "");
    dependencies.push(await collectModuleGraph(relative, visited));
  }
  return [source, ...dependencies].join("\n");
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

test("gameplay does not navigate away into a standalone page, iframe or replacement shell (P0)", async () => {
  const html = await readProjectFile("index.html");
  const serviceWorker = await readProjectFile("sw.js");

  assert.doesNotMatch(
    html,
    /<a\b[^>]*href=["'][^"']*game\.html(?:[?#][^"']*)?["']/i,
    "P0: the original machine must not launch game.html"
  );
  assert.doesNotMatch(html, /<iframe\b/i, "P0: the game must not be embedded as a second application");
  assert.doesNotMatch(
    html,
    /class=["'][^"']*(?:game-shell|game-page|game-header|game-footer)[^"']*["']/i,
    "P0: the original page must not be replaced by a game-only shell"
  );
  assert.doesNotMatch(
    serviceWorker,
    /["'][./]*game\.html["']/i,
    "the offline application shell must not precache a separate playable game page"
  );
});

test("the game renderer mounts in the existing CRT and uses the physical machine controls", async () => {
  const html = await readProjectFile("index.html");
  const moduleTag = html.match(/<script\b(?=[^>]*type=["']module["'])(?=[^>]*src=["']([^"']+)["'])[^>]*>/i);
  assert.ok(moduleTag, "index.html must load the integrated game module from the machine application");
  const entryPath = moduleTag[1].replace(/^\.\//, "");
  const gameModules = await collectModuleGraph(entryPath);

  assert.match(
    gameModules,
    /(?:#screen-content|screen-content)/,
    "game rendering must target the existing CRT content surface"
  );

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
  assert.doesNotMatch(
    gameModules,
    /(?:window\.)?location\.(?:href|assign|replace)|window\.open\s*\(/,
    "game transitions must be machine-state changes, not browser navigation"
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
