import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("the retired standalone URL redirects to the single canonical cabinet interface", async () => {
  const [gameHtml, archiveHtml] = await Promise.all([
    readFile(new URL("../game.html", import.meta.url), "utf8"),
    readFile(new URL("../index.html", import.meta.url), "utf8"),
  ]);

  assert.match(gameHtml, /<meta name="robots" content="noindex, nofollow"/);
  assert.match(
    gameHtml,
    /<meta http-equiv="refresh" content="0; url=\.\/index\.html"/,
  );
  assert.match(gameHtml, /window\.location\.replace\("\.\/index\.html"\)/);
  assert.match(archiveHtml, /id="game-action-buttons"/);
  assert.match(archiveHtml, /type="module" src="js\/game\/cabinet-host\.mjs"/);
});

test("the canonical cabinet host creates its engine through the exported factory API", async () => {
  const [archiveHtml, engineSource, hostSource] = await Promise.all([
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../js/game-engine.js", import.meta.url), "utf8"),
    readFile(new URL("../js/game/cabinet-host.mjs", import.meta.url), "utf8"),
  ]);

  const engineScript = archiveHtml.indexOf(
    '<script src="js/game-engine.js"></script>',
  );
  const hostModule = archiveHtml.indexOf(
    '<script type="module" src="js/game/cabinet-host.mjs"></script>',
  );
  assert.ok(engineScript >= 0, "canonical cabinet must load the game engine");
  assert.ok(
    hostModule > engineScript,
    "cabinet host module must load after the engine factory",
  );
  assert.match(
    engineSource,
    /e\.JIHANKI_GAME_ENGINE\s*=\s*Object\.freeze\(\{\s*API_VERSION:\s*1,\s*create:\s*function\s*\(\s*validateDefinition:/s,
    "the public engine global must expose API_VERSION 1 and create()",
  );
  assert.match(
    hostSource,
    /A\s*=\s*window\.JIHANKI_GAME_ENGINE\.create\(\{\s*world:\s*T,\s*objects:\s*T\.objects,\s*quests:\s*T\.quests,/s,
    "the active CRT host must instantiate its world through the public factory",
  );
});

test("the Save / Status view explains an unsupported legacy save without deleting it", async () => {
  const hostSource = await readFile(
    new URL("../js/game/cabinet-host.mjs", import.meta.url),
    "utf8",
  );
  assert.match(
    hostSource,
    /A previous game save was found, but it could not be safely imported/,
  );
  assert.match(hostSource, /original browser data has been left unchanged/);
});
