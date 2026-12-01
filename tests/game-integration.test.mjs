import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { createFakeGameBrowser, createFakeStorage } from "./helpers/fake-game-browser.mjs";

const world = JSON.parse(await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"));
const archiveSource = await readFile(new URL("../data/archive.js", import.meta.url), "utf8");
const archiveContext = vm.createContext({ window: {} });
vm.runInContext(archiveSource, archiveContext, { filename: "data/archive.js" });
const archive = Array.from(archiveContext.window.JIHANKI_ARCHIVE, record => ({ ...record }));
const photoTwo = archive.find(record => record.id === "photo-02");

function findSpot(browser, id) {
  const button = browser.elements["hotspot-layer"]
    .querySelectorAll("button.game-hotspot")
    .find(candidate => candidate.dataset.spotId === id);
  assert.ok(button, "expected visible hotspot: " + id);
  return button;
}

function clickSpot(browser, id) {
  findSpot(browser, id).click();
}

test("game page boots from the canonical archive and completes the current three-condition slice", async () => {
  assert.ok(photoTwo, "photo-02 must remain in the canonical archive");
  assert.equal(photoTwo.title, "A single machine under shelter");

  const storage = createFakeStorage();
  const browser = createFakeGameBrowser({ world, archive, storage });

  try {
    await browser.loadApp();

    const ui = browser.elements;
    assert.equal(ui["start-screen"].hidden, false);
    assert.equal(ui["game-interface"].hidden, true);
    assert.equal(ui["scene-title"].textContent, "Cabinet Forecourt");
    assert.equal(ui["hotspot-layer"].querySelectorAll("button.game-hotspot").length, 6);
    assert.equal(browser.audio.startCalls, 0, "ambient playback must not start during boot");
    assert.equal(storage.getItem("jihanki.game.save.v1"), null, "boot must not manufacture an interaction save");

    ui["begin-game"].click();
    assert.equal(ui["game-interface"].hidden, false);
    assert.equal(browser.audio.startCalls, 1, "ambient playback starts on the explicit begin gesture");
    assert.equal(browser.audio.states.at(-1), "idle");

    clickSpot(browser, "photo-two");
    assert.equal(ui["record-overlay"].hidden, false);
    assert.match(ui["record-panel-body"].textContent, /DOCUMENTARY SOURCE \/ photo-02/);
    assert.match(ui["record-panel-body"].textContent, /A single machine under shelter/);
    assert.ok(JSON.parse(storage.getItem("jihanki.game.save.v1")).viewedArchiveRecordIds.includes("photo-02"));
    ui["record-close"].click();
    assert.equal(ui["record-overlay"].hidden, true);

    clickSpot(browser, "pickup-tray");
    clickSpot(browser, "pickup-tray");
    assert.equal(ui["inventory-count"].textContent, "1", "repeated collection must not duplicate the object");
    assert.equal(browser.audio.sequences.length, 1, "pickup audio is emitted only for the first collection");
    assert.deepEqual(browser.audio.sequences[0], ["takeOff", "pickupClose"]);

    clickSpot(browser, "service-seam");
    assert.equal(ui["scene-title"].textContent, "Return Channel");
    assert.equal(browser.audio.states.at(-1), "service");
    assert.match(ui["quest-status"].textContent, /0 of 3|1 of 3/);

    clickSpot(browser, "three-cut-marks");
    assert.match(ui["interaction-message"].textContent, /marks do not line up yet/);
    assert.doesNotMatch(ui["quest-status"].textContent, /recorded/);

    clickSpot(browser, "relay-plate");
    clickSpot(browser, "three-cut-marks");
    assert.match(ui["interaction-message"].textContent, /marks do not line up yet \(2\/3\)/);

    const beforeListening = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.ok(beforeListening.inspectedSpotIds.includes("relay-plate"));
    assert.ok(beforeListening.inventoryObjectIds.includes("obj-carbon-slip"));
    assert.ok(!beforeListening.heardSpotIds.includes("return-pipe"));
    assert.ok(!beforeListening.usedSpotIds.includes("slip-slot"), "seating the slip is optional, not a quest condition");

    clickSpot(browser, "return-pipe");
    assert.match(ui["interaction-message"].textContent, /three soft pulses/i);
    const afterListening = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.ok(afterListening.heardSpotIds.includes("return-pipe"));

    clickSpot(browser, "three-cut-marks");
    assert.match(ui["quest-status"].textContent, /recorded/);
    assert.equal(ui["inventory-count"].textContent, "2");
    const completed = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.equal(completed.questStates["quest-three-marks"].status, "complete");
    assert.ok(completed.inventoryObjectIds.includes("obj-return-rubbing"));
    assert.equal(completed.flags["return-channel-pattern-read"], true);
    assert.ok(completed.notebookEntries.some(entry => entry.type === "discovery" && entry.truthLayer === "fictional"));

    ui["notebook-toggle"].click();
    assert.equal(ui["notebook-panel"].hidden, false);
    assert.match(ui["notebook-list"].textContent, /DISCOVERY \/ FICTIONAL/);

    ui["field-note"].value = "The paper feels like a measurement of a room I cannot see.";
    const submit = ui["field-note-form"].dispatch("submit");
    assert.equal(submit.defaultPrevented, true);
    const withImpression = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    const impression = withImpression.notebookEntries.at(-1);
    assert.equal(impression.truthLayer, "interpretive");
    assert.equal(impression.type, "visitor-impression");
    assert.equal(impression.text, "The paper feels like a measurement of a room I cannot see.");

    ui["mute-toggle"].click();
    assert.equal(browser.audio.muted, true);
    assert.equal(ui["mute-toggle"].getAttribute("aria-pressed"), "true");
    assert.equal(ui["mute-toggle"].textContent, "SOUND / OFF");

    ui["motion-toggle"].click();
    assert.equal(browser.document.body.classList.contains("reduce-motion"), true);
    assert.equal(ui["motion-toggle"].getAttribute("aria-pressed"), "true");
    assert.equal(JSON.parse(storage.getItem("jihanki.game.save.v1")).settings.reducedMotion, true);

    const firstState = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.equal(firstState.currentSceneId, "machine-interior");

    browser.cleanup();
    const reloaded = createFakeGameBrowser({ world, archive, storage });
    try {
      await reloaded.loadApp();
      reloaded.elements["begin-game"].click();
      assert.equal(reloaded.elements["scene-title"].textContent, "Return Channel");
      assert.equal(reloaded.elements["inventory-count"].textContent, "2");
      assert.equal(reloaded.elements["notebook-count"].textContent, String(firstState.notebookEntries.length));
      assert.equal(JSON.parse(storage.getItem("jihanki.game.save.v1")).currentSceneId, "machine-interior");

      reloaded.elements["return-cabinet"].click();
      assert.equal(reloaded.elements["scene-title"].textContent, "Cabinet Forecourt");
      assert.equal(reloaded.audio.states.at(-1), "idle");

      const hotspots = reloaded.elements["hotspot-layer"].querySelectorAll("button.game-hotspot");
      assert.ok(hotspots.every(button => button.tagName === "BUTTON" && button.type === "button"));
      hotspots[0].focus();
      reloaded.document.dispatch("keydown", { key: "d" });
      assert.equal(reloaded.document.activeElement, hotspots[1], "WASD focus navigation should work");
    } finally {
      reloaded.cleanup();
    }
  } catch (error) {
    browser.cleanup();
    throw error;
  }
});

test("game shell, archive entry, focus, mobile and reduced-motion hooks are present", async () => {
  const [gameHtml, archiveHtml, css, serviceWorker] = await Promise.all([
    readFile(new URL("../game.html", import.meta.url), "utf8"),
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../css/game.css", import.meta.url), "utf8"),
    readFile(new URL("../sw.js", import.meta.url), "utf8")
  ]);

  assert.match(gameHtml, /id="scene-stage"[^>]*aria-label="Explorable machine space"/);
  assert.match(gameHtml, /id="interaction-message"[^>]*role="status"[^>]*aria-live="polite"/);
  assert.match(gameHtml, /id="record-overlay"[^>]*hidden/);
  assert.match(gameHtml, /id="return-cabinet"/);
  assert.match(gameHtml, /id="import-file"[^>]*accept="application\/json/);
  assert.match(gameHtml, /type="module" src="\.\/js\/game\/app\.mjs"/);

  assert.match(archiveHtml, /<a[^>]+href="\.\/game\.html"[^>]*>[^<]*CABINET FORECOURT/);
  assert.match(archiveHtml, /href="css\/forecourt-entry\.css"/);

  assert.match(css, /:focus-visible/);
  assert.match(css, /@media\(max-width:760px\)/);
  assert.match(css, /@media\(max-width:420px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /body\.reduce-motion/);

  for (const path of [
    "./game.html", "./js/game/entry.mjs", "./js/game/core.mjs", "./js/game/save.mjs",
    "./js/game/app.mjs", "./data/game/world.json", "./data/game/schemas.json",
    "./css/game.css", "./css/forecourt-entry.css"
  ]) assert.ok(serviceWorker.includes('"' + path + '"'), "service-worker shell must include " + path);
});

test("ArrowLeft and ArrowRight cycle focus between visible hotspots", { todo: "Known Web Developer defect: event.key is lowercased before comparison against mixed-case ArrowRight/ArrowLeft literals." }, async () => {
  const browser = createFakeGameBrowser({ world, archive });
  try {
    await browser.loadApp();
    browser.elements["begin-game"].click();
    const hotspots = browser.elements["hotspot-layer"].querySelectorAll("button.game-hotspot");
    hotspots[0].focus();
    browser.document.dispatch("keydown", { key: "ArrowRight" });
    assert.equal(browser.document.activeElement, hotspots[1]);
  } finally {
    browser.cleanup();
  }
});

test("the agreed JIHANKI_GAME_ENGINE factory API is exposed to the renderer", { todo: "Current app imports pure functions from core.mjs directly and does not expose the shared window.JIHANKI_GAME_ENGINE.create contract." }, async () => {
  const browser = createFakeGameBrowser({ world, archive });
  try {
    await browser.loadApp();
    assert.equal(typeof browser.window.JIHANKI_GAME_ENGINE?.create, "function");
  } finally {
    browser.cleanup();
  }
});
