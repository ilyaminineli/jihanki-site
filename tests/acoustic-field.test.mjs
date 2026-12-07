import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createBrowserHarness } from "./helpers/browser-harness.mjs";

test("Sound Lab is replaced by the Acoustic Field with FIELD, INSTRUMENT and TRACE", async () => {
  const harness = createBrowserHarness();
  await harness.load("data/archive.js");
  await harness.load("js/archive-catalogue.js");
  await harness.load("js/geography.js");
  await harness.load("js/soundscape.js");

  const soundLab = harness.window.JIHANKI_SOUNDSCAPE;
  assert.ok(soundLab, "the active Sound Lab module is registered");
  const markup = soundLab.render();

  for (const label of ["FIELD", "INSTRUMENT", "TRACE", "ACOUSTIC FIELD"]) {
    assert.match(markup, new RegExp(label), "the replacement exposes " + label);
  }
  for (const obsolete of ["MAKE A MIX", "FIELD SOURCES", "data-field-channel", "ARCHIVE LISTENING"]) {
    assert.ok(!markup.includes(obsolete), "the previous Sound Lab approach must be absent: " + obsolete);
  }
});

test("Acoustic Field navigation is built from canonical archive places and records", async () => {
  const harness = createBrowserHarness();
  await harness.load("data/archive.js");
  await harness.load("js/archive-catalogue.js");
  await harness.load("js/geography.js");
  await harness.load("js/soundscape.js");

  const soundLab = harness.window.JIHANKI_SOUNDSCAPE;
  const records = soundLab.tracks();
  const placeNames = soundLab.places().map((place) => place.name);

  assert.ok(records.some((record) => record.id === "sound-10"));
  assert.ok(records.some((record) => record.id === "eli-texture-aoki-bird-1"));
  assert.ok(records.some((record) => record.id === "nagahama-vox-story"));
  assert.ok(placeNames.includes("Aokigahara"));
  assert.ok(placeNames.includes("Nagahama"));
  assert.ok(placeNames.includes("LOCATION UNRESOLVED"));
  assert.ok(!placeNames.some((name) => /^N\\s*35\\./.test(name)), "no synthetic coordinates are exposed as places");
});

test("Sound Lab runtime no longer mounts the old Listening Room module", async () => {
  const index = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const machine = await readFile(new URL("../js/machine.js", import.meta.url), "utf8");
  const styles = await readFile(new URL("../css/sound-lab.css", import.meta.url), "utf8");

  assert.ok(!index.includes('src="js/listening-room.js"'), "the retired player is not loaded in the visitor runtime");
  assert.ok(!machine.includes("JIHANKI_LISTENING_ROOM"), "the machine host does not mount or dispose the retired player");
  assert.match(styles, /--jhk-font-label/, "the replacement inherits the modular JIHANKI typography tokens");
  assert.match(styles, /--jhk-screen/, "the replacement inherits the modular JIHANKI CRT surface tokens");
});

test("shared audio controller exposes one Sound Lab layer processing path", async () => {
  const source = await readFile(new URL("../js/audio.js", import.meta.url), "utf8");
  assert.match(source, /createSoundLabLayer/);
  assert.match(source, /bindMedia/);
});
