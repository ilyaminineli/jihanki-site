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
  matches(selector) {
    return (
      selector === "[data-sound-preview]" && this.isAcousticPreview === true
    );
  }
  closest(selector) {
    if (selector === "[data-sound-audio-bank]" && this.inSoundAudioBank)
      return {};
    if (selector === ".sound-installation" && this.inSoundInstallation)
      return {};
    return null;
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
  static playedSources = [];
  static nextLoopPlayError = null;
  constructor(src = "") {
    super();
    this.src = src;
    this.loop = false;
    this.playbackRate = 1;
  }
  play() {
    FakeAudio.playedSources.push(this.src);
    if (this.loop && FakeAudio.nextLoopPlayError) {
      const error = FakeAudio.nextLoopPlayError;
      FakeAudio.nextLoopPlayError = null;
      return Promise.reject(error);
    }
    return super.play();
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
  const listeners = new Map();
  return {
    hidden: false,
    addEventListener(name, callback, options) {
      const callbacks = listeners.get(name) || [];
      callbacks.push({ callback, options });
      listeners.set(name, callbacks);
    },
    dispatch(name, event) {
      for (const listener of listeners.get(name) || [])
        listener.callback(event);
    },
  };
}

async function loadAudio() {
  const document = makeDocument();
  FakeAudio.playedSources = [];
  FakeAudio.nextLoopPlayError = null;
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
      document,
    },
  });
  await harness.load("js/audio.js");
  const audio = harness.window.JIHANKI_AUDIO;
  Object.defineProperty(audio, "__testDocument", { value: document });
  return audio;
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
  assert.equal(
    audio.getSessionState().activeOwners.join(","),
    "archive-record-track-a",
  );
  assert.equal(audio.getState().targetVolume, 0);

  await trackB.play();
  assert.equal(
    trackA.paused,
    true,
    "starting a second foreground track stops the first",
  );
  assert.equal(trackB.paused, false);
  assert.equal(
    audio.getSessionState().activeOwners.join(","),
    "archive-record-track-b",
  );
  assert.equal(audio.getState().foregroundCount, 1);

  trackB.pause();
  assert.equal(audio.getState().foregroundCount, 0);
  assert.equal(audio.getSessionState().activeOwners.join(","), "");
  assert.ok(audio.getState().targetVolume > 0);
});

test("artifact panel suppression keeps ambient silent before a player starts and restores it on close", async () => {
  const audio = await loadAudio();

  assert.ok(audio.getState().targetVolume > 0);
  audio.suppressForPanel("artifact-panel", true);
  assert.equal(audio.getState().targetVolume, 0);
  assert.equal(audio.isMuted(), false);
  assert.equal(audio.getState().foregroundCount, 0);

  audio.suppressForPanel("artifact-panel", false);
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
  assert.equal(
    audio.getSessionState().activeOwners.join(","),
    "acoustic-field",
  );

  await archiveTrack.play();
  assert.equal(layerA.paused, true);
  assert.equal(layerB.paused, true);
  assert.equal(archiveTrack.paused, false);
  assert.equal(
    audio.getSessionState().activeOwners.join(","),
    "archive-record-track",
  );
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
  assert.equal(
    individuallyMuted.muted,
    true,
    "individual mute preference survives global mute",
  );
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
  assert.equal(
    audio.getSessionState().activeOwners.join(","),
    "acoustic-field",
  );
  audio.releaseMedia(makeRoot(layerB));
  assert.equal(audio.getSessionState().activeOwners.join(","), "");
});

test("foreground tracks sharing one owner still arbitrate to a single active element", async () => {
  const audio = await loadAudio();
  const trackA = new FakeMedia();
  const trackB = new FakeMedia();
  trackA.dataset.audioSessionOwner = "archive-media";
  trackB.dataset.audioSessionOwner = "archive-media";
  audio.bindMedia(makeRoot(trackA, trackB));

  await trackA.play();
  await trackB.play();

  assert.equal(
    trackA.paused,
    true,
    "a second foreground track stops the first even under the same owner",
  );
  assert.equal(trackB.paused, false);
  assert.equal(audio.getSessionState().activeOwners.join(","), "archive-media");
  assert.equal(audio.getState().foregroundCount, 1);
});

test("Acoustic Field preview yields to the instrument, while instrument layers continue to mix", async () => {
  const audio = await loadAudio();
  const preview = new FakeMedia();
  preview.isAcousticPreview = true;
  const layerA = new FakeMedia();
  const layerB = new FakeMedia();
  layerA.dataset.audioSessionOwner = "acoustic-field";
  layerB.dataset.audioSessionOwner = "acoustic-field";
  audio.bindMedia(makeRoot(preview, layerA, layerB));

  await preview.play();
  await layerA.play();
  assert.equal(
    preview.paused,
    true,
    "starting an instrument layer stops the source audition",
  );

  await layerB.play();
  assert.equal(layerA.paused, false, "instrument layer one remains active");
  assert.equal(layerB.paused, false, "instrument layer two joins the mix");
  assert.equal(
    audio.getSessionState().activeOwners.join(","),
    "acoustic-field",
  );

  await preview.play();
  assert.equal(
    layerA.paused,
    true,
    "source audition stops instrument layer one",
  );
  assert.equal(
    layerB.paused,
    true,
    "source audition stops instrument layer two",
  );
  assert.equal(preview.paused, false);
  assert.equal(
    audio.getSessionState().activeOwners.join(","),
    "acoustic-field-preview",
  );
});

test("native media volume changes retain local mute preference across machine-wide mute", async () => {
  const audio = await loadAudio();
  const track = new FakeMedia();
  audio.bindMedia(makeRoot(track));

  track.muted = true;
  track.emit("volumechange");
  audio.toggleMute(true);
  audio.toggleMute(false);

  assert.equal(
    track.muted,
    true,
    "global unmute must preserve the user's local media mute",
  );
});

test("the ambient loop can be restarted after a panel lifecycle pauses it", async () => {
  const audio = await loadAudio();

  assert.equal(audio.getState().ambientPlaying, false);
  audio.start();
  assert.equal(audio.getState().ambientPlaying, true);

  audio.stop();
  assert.equal(audio.getState().ambientPlaying, false);
  audio.start();
  assert.equal(audio.getState().ambientPlaying, true);
  assert.equal(audio.getState().ambientRequested, true);
});

test("ambient playback rejection is observable and clears after a successful retry", async () => {
  const audio = await loadAudio();
  FakeAudio.nextLoopPlayError = Object.assign(
    new Error("Playback requires a user gesture."),
    { name: "NotAllowedError" },
  );

  audio.start();
  await new Promise((resolve) => setImmediate(resolve));

  assert.equal(audio.getState().ambientRequested, true);
  assert.equal(audio.getState().ambientPlaying, false);
  assert.equal(audio.getState().ambientPlayError?.name, "NotAllowedError");
  assert.equal(
    audio.getState().ambientPlayError?.message,
    "Playback requires a user gesture.",
  );

  audio.start();
  await new Promise((resolve) => setImmediate(resolve));

  assert.equal(audio.getState().ambientPlaying, true);
  assert.equal(audio.getState().ambientPlayError, null);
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

test("document-level press feedback covers cabinet buttons and preserves bespoke cues", async () => {
  const audio = await loadAudio();
  const document = audio.__testDocument;
  const buttonSource = "media/sound/jihanki-sfx/button-sound.opus";
  const makeControl = ({
    disabled = false,
    ariaDisabled = null,
    cue = null,
  } = {}) => ({
    disabled,
    getAttribute(name) {
      if (name === "aria-disabled") return ariaDisabled;
      if (name === "data-jihanki-sfx") return cue;
      return null;
    },
  });
  const press = (control) => {
    document.dispatch("click", {
      target: {
        closest(selector) {
          assert.match(selector, /button/);
          return control;
        },
      },
    });
  };

  const firstControl = makeControl();
  const secondControl = makeControl();
  let publicApiCalls = 0;
  const originalSfx = audio.sfx;
  audio.sfx = function (name, sourceControl) {
    if (name === "button") publicApiCalls += 1;
    return originalSfx.call(this, name, sourceControl);
  };
  press(firstControl);
  press(secondControl);
  assert.deepEqual(
    FakeAudio.playedSources,
    [buttonSource, buttonSource],
    "distinct button presses each play a cue, even inside the duplicate guard window",
  );

  audio.sfx("home");
  assert.deepEqual(
    FakeAudio.playedSources,
    [buttonSource, buttonSource, "media/sound/jihanki-sfx/homebutton.opus"],
    "a dedicated HOME cue does not suppress a nearby button cue",
  );

  press(firstControl);
  assert.equal(
    FakeAudio.playedSources.length,
    3,
    "repeated callbacks for the same control are deduplicated",
  );

  press(makeControl());
  assert.equal(
    FakeAudio.playedSources.length,
    4,
    "a new button still sounds immediately after a different cue type",
  );
  assert.equal(
    publicApiCalls,
    4,
    "the document listener routes each press through the public audio API",
  );

  press(makeControl({ cue: "custom" }));
  press(makeControl({ disabled: true }));
  press(makeControl({ ariaDisabled: "true" }));
  assert.equal(
    FakeAudio.playedSources.length,
    4,
    "bespoke, disabled and aria-disabled controls do not get a generic cue",
  );

  audio.toggleMute(true);
  press(makeControl());
  assert.equal(
    FakeAudio.playedSources.length,
    4,
    "global mute continues to suppress button feedback",
  );
});


test("optional game interaction cues stay unavailable until their source assets are registered", async () => {
  const audio = await loadAudio();
  assert.equal(audio.hasCue("button"), true);
  assert.equal(audio.hasCue("memoryResonance"), false);
  assert.equal(audio.hasCue("electricalHum"), false);
  assert.equal(audio.hasCue("metallicBellCluster"), false);
  assert.equal(audio.hasCue(""), false);
});
