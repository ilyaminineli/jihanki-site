import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import {
  createFakeGameBrowser,
  createFakeStorage,
} from "./helpers/fake-game-browser.mjs";

const world = JSON.parse(
  await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
);
const archiveSource = await readFile(
  new URL("../data/archive.js", import.meta.url),
  "utf8",
);
const archiveContext = vm.createContext({ window: {} });
vm.runInContext(
  await readFile(
    new URL("../data/archive/collections/videos.js", import.meta.url),
    "utf8",
  ),
  archiveContext,
  { filename: "data/archive/collections/videos.js" },
);
vm.runInContext(
  await readFile(
    new URL("../data/archive/collections/photos.js", import.meta.url),
    "utf8",
  ),
  archiveContext,
  { filename: "data/archive/collections/photos.js" },
);
vm.runInContext(
  await readFile(
    new URL("../data/archive/collections/utau.js", import.meta.url),
    "utf8",
  ),
  archiveContext,
  { filename: "data/archive/collections/utau.js" },
);
vm.runInContext(
  await readFile(
    new URL("../data/archive/collections/music.js", import.meta.url),
    "utf8",
  ),
  archiveContext,
  { filename: "data/archive/collections/music.js" },
);
vm.runInContext(
  await readFile(
    new URL("../data/archive/collections/sound.js", import.meta.url),
    "utf8",
  ),
  archiveContext,
  { filename: "data/archive/collections/sound.js" },
);
vm.runInContext(
  await readFile(
    new URL("../data/archive/collections/field-recordings.js", import.meta.url),
    "utf8",
  ),
  archiveContext,
  { filename: "data/archive/collections/field-recordings.js" },
);
vm.runInContext(
  await readFile(
    new URL("../data/archive/collections/notes.js", import.meta.url),
    "utf8",
  ),
  archiveContext,
  { filename: "data/archive/collections/notes.js" },
);
vm.runInContext(
  await readFile(
    new URL("../data/archive/collections/texts.js", import.meta.url),
    "utf8",
  ),
  archiveContext,
  { filename: "data/archive/collections/texts.js" },
);
vm.runInContext(
  await readFile(
    new URL("../data/archive/collections/performances.js", import.meta.url),
    "utf8",
  ),
  archiveContext,
  { filename: "data/archive/collections/performances.js" },
);
vm.runInContext(archiveSource, archiveContext, { filename: "data/archive.js" });
const archive = Array.from(archiveContext.window.JIHANKI_ARCHIVE, (record) => ({
  ...record,
}));
const photoTwo = archive.find((record) => record.id === "photo-02");

function findSpot(browser, id) {
  const button = browser.elements["hotspot-layer"]
    .querySelectorAll("button.game-hotspot")
    .find((candidate) => candidate.dataset.spotId === id);
  assert.ok(button, "expected visible hotspot: " + id);
  return button;
}

function clickSpot(browser, id) {
  findSpot(browser, id).click();
}

test("Cabinet Forecourt discovery logic and save flow remain covered by the legacy DOM harness", async () => {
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
    assert.equal(
      ui["hotspot-layer"].querySelectorAll("button.game-hotspot").length,
      6,
      "the inert WAIT hotspot is removed and the archive-thread entry is available",
    );
    assert.equal(
      browser.audio.startCalls,
      0,
      "ambient playback must not start during boot",
    );
    assert.equal(
      storage.getItem("jihanki.game.save.v1"),
      null,
      "boot must not manufacture an interaction save",
    );

    ui["begin-game"].click();
    assert.equal(ui["game-interface"].hidden, false);
    assert.equal(
      browser.audio.startCalls,
      1,
      "ambient playback starts on the explicit begin gesture",
    );
    assert.equal(browser.audio.states.at(-1), "idle");

    clickSpot(browser, "photo-two");
    assert.equal(ui["record-overlay"].hidden, false);
    assert.match(
      ui["record-panel-body"].textContent,
      /DOCUMENTARY SOURCE \/ photo-02/,
    );
    assert.match(
      ui["record-panel-body"].textContent,
      /A single machine under shelter/,
    );
    assert.ok(
      JSON.parse(
        storage.getItem("jihanki.game.save.v1"),
      ).viewedArchiveRecordIds.includes("photo-02"),
    );
    ui["record-close"].click();
    assert.equal(ui["record-overlay"].hidden, true);

    clickSpot(browser, "pickup-tray");
    clickSpot(browser, "pickup-tray");
    assert.equal(
      ui["inventory-count"].textContent,
      "1",
      "repeated collection must not duplicate the object",
    );
    assert.equal(
      browser.audio.sequences.length,
      1,
      "pickup audio is emitted only for the first collection",
    );
    assert.deepEqual(browser.audio.sequences[0], ["takeOff", "pickupClose"]);

    clickSpot(browser, "service-seam");
    assert.equal(ui["scene-title"].textContent, "Return Channel");
    assert.equal(browser.audio.states.at(-1), "service");
    assert.match(ui["quest-status"].textContent, /1 of 5/);

    clickSpot(browser, "three-cut-marks");
    assert.match(ui["interaction-message"].textContent, /1 of 5/);
    assert.doesNotMatch(ui["quest-status"].textContent, /recorded/);

    clickSpot(browser, "relay-plate");
    clickSpot(browser, "three-cut-marks");
    assert.match(ui["interaction-message"].textContent, /2 of 5/);

    const beforeListening = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.ok(beforeListening.inspectedSpotIds.includes("relay-plate"));
    assert.ok(beforeListening.inventoryObjectIds.includes("obj-carbon-slip"));
    assert.ok(!beforeListening.heardSpotIds.includes("return-pipe"));
    assert.ok(
      !beforeListening.usedSpotIds.includes("slip-slot"),
      "the Carbon Slip must still be seated before the marks can be compared",
    );

    clickSpot(browser, "return-pipe");
    assert.match(ui["interaction-message"].textContent, /three soft pulses/i);
    const afterListening = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.ok(afterListening.heardSpotIds.includes("return-pipe"));
    clickSpot(browser, "three-cut-marks");
    assert.match(ui["interaction-message"].textContent, /3 of 5/);

    clickSpot(browser, "slip-slot");
    const afterSeating = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.ok(afterSeating.usedSpotIds.includes("slip-slot"));
    assert.equal(afterSeating.flags["carbon-slip-seated"], true);
    clickSpot(browser, "three-cut-marks");
    assert.match(ui["interaction-message"].textContent, /4 of 5/);

    clickSpot(browser, "cooling-switch");
    const relayOn = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.equal(relayOn.flags["cooling-relay-on"], true);
    assert.match(ui["quest-status"].textContent, /5 of 5/);

    // Comparison readiness is live: switching the cooling relay off invalidates it.
    clickSpot(browser, "cooling-switch");
    const relayOff = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.equal(relayOff.flags["cooling-relay-on"], false);
    clickSpot(browser, "three-cut-marks");
    assert.match(ui["interaction-message"].textContent, /4 of 5/);
    assert.doesNotMatch(ui["quest-status"].textContent, /recorded/);

    clickSpot(browser, "cooling-switch");
    const relayRestored = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.equal(relayRestored.flags["cooling-relay-on"], true);
    clickSpot(browser, "three-cut-marks");
    assert.match(ui["quest-status"].textContent, /recorded/);
    assert.equal(ui["inventory-count"].textContent, "2");
    const completed = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.equal(completed.questStates["quest-three-marks"].status, "complete");
    assert.ok(completed.inventoryObjectIds.includes("obj-return-rubbing"));
    assert.equal(completed.flags["return-channel-pattern-read"], true);
    assert.ok(
      completed.notebookEntries.some(
        (entry) =>
          entry.type === "discovery" && entry.truthLayer === "fictional",
      ),
    );

    ui["notebook-toggle"].click();
    assert.equal(ui["notebook-panel"].hidden, false);
    assert.match(ui["notebook-list"].textContent, /DISCOVERY \/ FICTIONAL/);

    ui["field-note"].value =
      "The paper feels like a measurement of a room I cannot see.";
    const submit = ui["field-note-form"].dispatch("submit");
    assert.equal(submit.defaultPrevented, true);
    const withImpression = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    const impression = withImpression.notebookEntries.at(-1);
    assert.equal(impression.truthLayer, "interpretive");
    assert.equal(impression.type, "visitor-impression");
    assert.equal(
      impression.text,
      "The paper feels like a measurement of a room I cannot see.",
    );

    ui["mute-toggle"].click();
    assert.equal(browser.audio.muted, true);
    assert.equal(ui["mute-toggle"].getAttribute("aria-pressed"), "true");
    assert.equal(ui["mute-toggle"].textContent, "SOUND / OFF");

    ui["motion-toggle"].click();
    assert.equal(
      browser.document.body.classList.contains("reduce-motion"),
      true,
    );
    assert.equal(ui["motion-toggle"].getAttribute("aria-pressed"), "true");
    assert.equal(
      JSON.parse(storage.getItem("jihanki.game.save.v1")).settings
        .reducedMotion,
      true,
    );

    const firstState = JSON.parse(storage.getItem("jihanki.game.save.v1"));
    assert.equal(firstState.currentSceneId, "machine-interior");

    browser.cleanup();
    const reloaded = createFakeGameBrowser({ world, archive, storage });
    try {
      await reloaded.loadApp();
      reloaded.elements["begin-game"].click();
      assert.equal(
        reloaded.elements["scene-title"].textContent,
        "Return Channel",
      );
      assert.equal(reloaded.elements["inventory-count"].textContent, "2");
      assert.equal(
        reloaded.elements["notebook-count"].textContent,
        String(firstState.notebookEntries.length),
      );
      assert.equal(
        JSON.parse(storage.getItem("jihanki.game.save.v1")).currentSceneId,
        "machine-interior",
      );

      reloaded.elements["return-cabinet"].click();
      assert.equal(
        reloaded.elements["scene-title"].textContent,
        "Cabinet Forecourt",
      );
      assert.equal(reloaded.audio.states.at(-1), "idle");

      const hotspots = reloaded.elements["hotspot-layer"].querySelectorAll(
        "button.game-hotspot",
      );
      assert.ok(
        hotspots.every(
          (button) => button.tagName === "BUTTON" && button.type === "button",
        ),
      );
      hotspots[0].focus();
      reloaded.document.dispatch("keydown", { key: "d" });
      assert.equal(
        reloaded.document.activeElement,
        hotspots[1],
        "WASD focus navigation should work",
      );
    } finally {
      reloaded.cleanup();
    }
  } catch (error) {
    browser.cleanup();
    throw error;
  }
});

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

test("ArrowLeft and ArrowRight cycle focus between visible hotspots", async () => {
  const browser = createFakeGameBrowser({ world, archive });
  try {
    await browser.loadApp();
    browser.elements["begin-game"].click();
    const hotspots = browser.elements["hotspot-layer"].querySelectorAll(
      "button.game-hotspot",
    );
    hotspots[0].focus();
    browser.document.dispatch("keydown", { key: "ArrowRight" });
    assert.equal(browser.document.activeElement, hotspots[1]);
  } finally {
    browser.cleanup();
  }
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
    /root\.JIHANKI_GAME_ENGINE\s*=\s*Object\.freeze\(\{\s*API_VERSION:\s*1,\s*create,\s*validateDefinition,/s,
    "the public engine global must expose API_VERSION 1 and create()",
  );
  assert.match(
    hostSource,
    /engine\s*=\s*window\.JIHANKI_GAME_ENGINE\.create\(\{\s*world,\s*objects:\s*world\.objects,\s*quests:\s*world\.quests,/s,
    "the active CRT host must instantiate its world through the public factory",
  );
});
