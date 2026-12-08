import test from "node:test";
import assert from "node:assert/strict";
import { createBrowserHarness } from "./helpers/browser-harness.mjs";

class FakeMedia {
  constructor() {
    this.paused = true;
    this.ended = false;
    this.muted = false;
    this.volume = 1;
    this.currentTime = 0;
    this.dataset = {};
    this.listeners = new Map();
  }
  addEventListener(name, callback) {
    const callbacks = this.listeners.get(name) || [];
    callbacks.push(callback);
    this.listeners.set(name, callbacks);
  }
  emit(name) {
    for (const callback of this.listeners.get(name) || []) callback();
  }
  play() {
    this.paused = false;
    this.emit("play");
    return Promise.resolve();
  }
  pause() {
    if (this.paused) return;
    this.paused = true;
    this.emit("pause");
  }
  load() {}
}

class FakeAudio extends FakeMedia {
  constructor(src = "") {
    super();
    this.src = src;
    this.loop = false;
    this.playbackRate = 1;
  }
  canPlayType() {
    return "probably";
  }
}

function makeRoot(...media) {
  return {
    querySelectorAll(selector) {
      return selector === "audio,video" ? media : [];
    },
  };
}

function makeDocument() {
  return {
    hidden: false,
    addEventListener() {},
  };
}

async function loadAudio() {
  const harness = createBrowserHarness({
    window: {
      setInterval() {
        return 1;
      },
      setTimeout() {
        return 1;
      },
    },
    globals: {
      Audio: FakeAudio,
      document: makeDocument(),
    },
  });
  await harness.load("js/audio.js");
  return harness.window.JIHANKI_AUDIO;
}

test("foreground audio sessions arbitrate music records and restore ambient suppression on pause", async () => {
  const audio = await loadAudio();
  const trackA = new FakeMedia();
  trackA.dataset.audioSessionOwner = "archive-record-track-a";
  const trackB = new FakeMedia();
  trackB.dataset.audioSessionOwner = "archive-record-track-b";
  audio.bindMedia(makeRoot(trackA, trackB));

  await trackA.play();
  assert.equal(audio.getState().foregroundCount, 1);
  assert.equal(audio.getSessionState().activeOwners.join(","), "archive-record-track-a");
  assert.equal(audio.getState().targetVolume, 0);

  await trackB.play();
  assert.equal(trackA.paused, true, "starting a second foreground track stops the first");
  assert.equal(trackB.paused, false);
  assert.equal(audio.getSessionState().activeOwners.join(","), "archive-record-track-b");
  assert.equal(audio.getState().foregroundCount, 1);

  trackB.pause();
  assert.equal(audio.getState().foregroundCount, 0);
  assert.equal(audio.getSessionState().activeOwners.join(","), "");
  assert.ok(audio.getState().targetVolume > 0);
});

test("the Acoustic Field may mix its own sources but yields to a foreground archive player", async () => {
  const audio = await loadAudio();
  const layerA = new FakeMedia();
  const layerB = new FakeMedia();
  layerA.dataset.audioSessionOwner = "acoustic-field";
  layerB.dataset.audioSessionOwner = "acoustic-field";
  const archiveTrack = new FakeMedia();
  archiveTrack.dataset.audioSessionOwner = "archive-record-track";
  audio.bindMedia(makeRoot(layerA, layerB, archiveTrack));

  await layerA.play();
  await layerB.play();
  assert.equal(layerA.paused, false);
  assert.equal(layerB.paused, false);
  assert.equal(audio.getSessionState().activeOwners.join(","), "acoustic-field");

  await archiveTrack.play();
  assert.equal(layerA.paused, true);
  assert.equal(layerB.paused, true);
  assert.equal(archiveTrack.paused, false);
  assert.equal(audio.getSessionState().activeOwners.join(","), "archive-record-track");
});

test("global mute pauses foreground sessions and unmute never restarts their media", async () => {
  const audio = await loadAudio();
  const track = new FakeMedia();
  track.dataset.audioSessionOwner = "archive-record-track";
  const individuallyMuted = new FakeMedia();
  individuallyMuted.dataset.audioSessionOwner = "archive-record-muted";
  audio.bindMedia(makeRoot(track, individuallyMuted));
  audio.setMediaMuted(individuallyMuted, true);
  await track.play();

  audio.toggleMute(true);
  assert.equal(track.paused, true);
  assert.equal(track.muted, true);
  assert.equal(individuallyMuted.muted, true);
  assert.equal(audio.isMuted(), true);

  audio.toggleMute(false);
  assert.equal(track.paused, true, "unmute is not an implicit play gesture");
  assert.equal(track.muted, false);
  assert.equal(individuallyMuted.muted, true, "individual mute preference survives global mute");
});

test("releasing one Sound Lab layer does not clear another layer in the same mix session", async () => {
  const audio = await loadAudio();
  const layerA = new FakeMedia();
  const layerB = new FakeMedia();
  layerA.dataset.audioSessionOwner = "acoustic-field";
  layerB.dataset.audioSessionOwner = "acoustic-field";
  audio.bindMedia(makeRoot(layerA, layerB));

  await layerA.play();
  await layerB.play();
  assert.equal(audio.releaseMedia(makeRoot(layerA)), 1);
  assert.equal(layerA.paused, true);
  assert.equal(layerB.paused, false);
  assert.equal(audio.getSessionState().activeOwners.join(","), "acoustic-field");
  audio.releaseMedia(makeRoot(layerB));
  assert.equal(audio.getSessionState().activeOwners.join(","), "");
});

test("the shared audio API exposes explicit ownership and media policy helpers", async () => {
  const audio = await loadAudio();
  for (const method of [
    "acquire",
    "release",
    "releaseMedia",
    "setMediaMuted",
    "setMediaVolume",
    "getSessionState",
  ]) {
    assert.equal(typeof audio[method], "function", method + " is exposed");
  }
});
