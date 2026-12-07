import test from "node:test";
import assert from "node:assert/strict";
import { createBrowserHarness } from "./helpers/browser-harness.mjs";

test("Sound Lab is a single Acoustic Field module over the canonical sound archive", async () => {
  const harness = createBrowserHarness();
  await harness.load("data/archive.js");
  await harness.load("js/archive-catalogue.js");
  await harness.load("js/geography.js");
  await harness.load("js/soundscape.js");

  const archive = harness.window.JIHANKI_ARCHIVE;
  const expected = archive.filter((item) =>
    item &&
    item.type === "audio" &&
    item.category === "sound" &&
    typeof item.file === "string" &&
    /\.(mp3|wav|ogg|m4a|aac|flac|opus)$/i.test(item.file) &&
    !String(item.group || "").startsWith("JIHANKI /"),
  );
  const soundLab = harness.window.JIHANKI_SOUNDSCAPE;
  assert.deepEqual(
    soundLab.tracks().map((item) => item.id),
    expected.map((item) => item.id),
  );
  for (const id of [
    "sound-10",
    "sound-11",
    "eli-texture-aoki-bird-1",
    "eli-melody-music-box",
    "nagahama-vox-story",
  ]) assert.ok(soundLab.tracks().some((item) => item.id === id), "canonical source: " + id);

  const markup = soundLab.render();
  assert.match(markup, /data-sound-view="field"/);
  assert.match(markup, /data-sound-view="instrument"/);
  assert.match(markup, /data-sound-view="trace"/);
  assert.match(markup, /LOCATION INDEX/);
  assert.match(markup, /ACOUSTIC RELATIONS/);
  assert.match(markup, /LOAD TO INSTRUMENT/);
  assert.doesNotMatch(markup, /MAKE A MIX|FIELD SOURCES|RECORDINGS \/ AUTO|ARCHIVE LISTENING|listening-room/i);
  assert.doesNotMatch(markup, /35\.4827|138\.6361|AOKIGAHARA \/ FOREST/);
  for (const item of expected)
    assert.ok(markup.includes('data-sound-record="' + item.id + '"'), "browsable record: " + item.id);
});

test("Sound Lab stays inside the existing JIHANKI artifact panel", async () => {
  const harness = createBrowserHarness();
  await harness.load("data/archive.js");
  await harness.load("js/archive-catalogue.js");
  await harness.load("js/soundscape.js");
  const markup = harness.window.JIHANKI_SOUNDSCAPE.render();
  assert.match(markup, /class="sound-installation"/);
  assert.match(markup, /data-sound-audio-bank/);
  assert.match(markup, /data-sound-view="trace"/);
  assert.doesNotMatch(markup, /<iframe|<form[^>]+action=/i);
});
