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
  for (const obsolete of [
    "MAKE A MIX",
    "FIELD SOURCES",
    "data-field-channel",
    "ARCHIVE LISTENING",
  ]) {
    assert.ok(
      !markup.includes(obsolete),
      "the previous Sound Lab approach must be absent: " + obsolete,
    );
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
  assert.ok(
    !placeNames.some((name) => /^N\\s*35\\./.test(name)),
    "no synthetic coordinates are exposed as places",
  );
});

test("Sound Lab runtime no longer mounts the old Listening Room module", async () => {
  const index = await readFile(
    new URL("../index.html", import.meta.url),
    "utf8",
  );
  const machine = await readFile(
    new URL("../js/machine.js", import.meta.url),
    "utf8",
  );
  const styles = await readFile(
    new URL("../css/sound-lab.css", import.meta.url),
    "utf8",
  );

  assert.ok(
    !index.includes('src="js/listening-room.js"'),
    "the retired player is not loaded in the visitor runtime",
  );
  assert.ok(
    !machine.includes("JIHANKI_LISTENING_ROOM"),
    "the machine host does not mount or dispose the retired player",
  );
  assert.match(
    styles,
    /--jhk-font-label/,
    "the replacement inherits the modular JIHANKI typography tokens",
  );
  assert.match(
    styles,
    /--jhk-screen/,
    "the replacement inherits the modular JIHANKI CRT surface tokens",
  );
});

test("shared audio controller exposes one Sound Lab layer processing path", async () => {
  const source = await readFile(
    new URL("../js/audio.js", import.meta.url),
    "utf8",
  );
  assert.match(source, /createSoundLabLayer/);
  assert.match(source, /bindMedia/);
});

test("the Instrument exposes reverse as a per-layer operation and preserves it in traces", async () => {
  const source = await readFile(
    new URL("../js/soundscape.js", import.meta.url),
    "utf8",
  );
  assert.match(source, /data-sound-layer-reverse/);
  assert.match(source, /reversed:\s*e\.reversed/);
});

test("the shared audio layer builds and caches a reversed source without changing the archive file", async () => {
  let capturedBlob = null;
  let fetchCount = 0;

  class Parameter {
    value = 0;
    setTargetAtTime(value) {
      this.value = value;
    }
  }
  class AudioNode {
    gain = new Parameter();
    delayTime = new Parameter();
    pan = new Parameter();
    connect() {}
    disconnect() {}
  }
  class FakeMedia {
    constructor(src = "") {
      this.src = src;
      this.currentSrc = src;
      this.dataset = { soundLabOriginalSrc: src };
      this.paused = true;
      this.loop = false;
      this.muted = false;
      this.volume = 1;
      this.playbackRate = 1;
      this.listeners = new Map();
    }
    canPlayType() {
      return "probably";
    }
    addEventListener(name, callback) {
      const entries = this.listeners.get(name) || [];
      entries.push(callback);
      this.listeners.set(name, entries);
    }
    play() {
      this.paused = false;
      return Promise.resolve();
    }
    pause() {
      this.paused = true;
    }
    load() {}
    removeAttribute(name) {
      if (name === "src") this.src = "";
    }
  }
  class FakeAudioContext {
    currentTime = 0;
    state = "running";
    destination = new AudioNode();
    createGain() {
      return new AudioNode();
    }
    createDelay() {
      return new AudioNode();
    }
    createStereoPanner() {
      return new AudioNode();
    }
    createMediaElementSource() {
      return new AudioNode();
    }
    async decodeAudioData() {
      const channel = Float32Array.from([0.25, -0.5, 0.75]);
      return {
        numberOfChannels: 1,
        length: channel.length,
        sampleRate: 48000,
        duration: channel.length / 48000,
        getChannelData() {
          return channel;
        },
      };
    }
  }

  const document = { hidden: false, addEventListener() {} };
  const harness = createBrowserHarness({
    window: {
      AudioContext: FakeAudioContext,
      setInterval() {
        return 1;
      },
      fetch: async () => {
        fetchCount += 1;
        return { ok: true, arrayBuffer: async () => new ArrayBuffer(8) };
      },
    },
    globals: {
      Audio: FakeMedia,
      document,
      Blob,
      URL: {
        createObjectURL(blob) {
          capturedBlob = blob;
          return "blob:reversed-source";
        },
      },
    },
  });

  await harness.load("js/audio.js");
  const media = new FakeMedia("media/sound/example.opus");
  const original = media.src;
  const layer = harness.window.JIHANKI_AUDIO.createSoundLabLayer(media);
  assert.equal(typeof layer?.getReversedSource, "function");

  const reversed = await layer.getReversedSource();
  assert.equal(reversed, "blob:reversed-source");
  assert.equal(
    media.src,
    original,
    "preparing reverse must not mutate the live media element",
  );
  assert.equal(fetchCount, 1);
  const wav = new DataView(await capturedBlob.arrayBuffer());
  assert.equal(
    String.fromCharCode(
      ...new Uint8Array(await capturedBlob.arrayBuffer()).slice(0, 4),
    ),
    "RIFF",
  );
  assert.equal(wav.getInt16(44, true), Math.round(0.75 * 32767));
  assert.equal(wav.getInt16(46, true), Math.round(-0.5 * 32768));
  assert.equal(wav.getInt16(48, true), Math.round(0.25 * 32767));

  assert.equal(
    await layer.getReversedSource(),
    reversed,
    "reversed sources are cached",
  );
  assert.equal(fetchCount, 1);
  layer.destroy();
});

test("Acoustic Field controls expose accessible selected states and named relationship nodes", async () => {
  const harness = createBrowserHarness();
  await harness.load("data/archive.js");
  await harness.load("js/archive-catalogue.js");
  await harness.load("js/geography.js");
  await harness.load("js/soundscape.js");
  const markup = harness.window.JIHANKI_SOUNDSCAPE.render();

  assert.match(markup, /aria-label="Open recording:/);
  assert.match(
    markup,
    /data-sound-record="[^"]+" aria-pressed="(?:true|false)"/,
  );
  assert.match(
    markup,
    /data-sound-place="[^"]+" aria-pressed="(?:true|false)"/,
  );
});

test("Sound Lab mobile stylesheet provides 44px targets and removes nested record scrolling", async () => {
  const css = await readFile(
    new URL("../css/sound-lab.css", import.meta.url),
    "utf8",
  );
  const compact = css.split(/\s+/).join("");
  const mobileStart = css.lastIndexOf(
    "@container sound-lab (max-width: 759px)",
  );
  const mobile = css
    .slice(mobileStart < 0 ? 0 : mobileStart)
    .split(/\s+/)
    .join("");

  // The current design uses container queries; control target sizing remains
  // shared with desktop rather than duplicated in a viewport-only media query.
  for (const selector of [
    ".sound-lab-nav button",
    ".sound-place-entry",
    ".sound-field-node",
    ".sound-record-entry",
    ".sound-related-record",
    ".sound-layer-controls > button",
    ".sound-layer-controls",
    ".sound-layer-remove",
    ".sound-trace-form input",
    ".sound-saved-trace button",
  ]) {
    assert.ok(
      compact.includes(selector.split(/\s+/).join("")),
      "shared control sizing rule is present for " + selector,
    );
  }
  assert.ok(
    mobile.includes(
      ".sound-field-layout{grid-template-columns:minmax(0,1fr);}",
    ),
    "narrow containers collapse the field layout to one column",
  );
  assert.ok(
    mobile.includes(".sound-record-strip{max-height:none;overflow:visible;}"),
    "narrow containers remove nested record scrolling",
  );
  assert.ok(
    mobile.includes(
      ".sound-layer-controls{grid-template-columns:repeat(2,minmax(0,1fr));}",
    ),
    "narrow containers reflow the instrument controls",
  );
  const layerButtonRule = css.match(
    /\.sound-layer-controls\s*>\s*button\s*\{([^}]+)\}/,
  )?.[1];
  assert.ok(layerButtonRule, "instrument button rule exists");
  assert.match(layerButtonRule, /min-width:\s*0/);
  assert.match(
    layerButtonRule,
    /min-height:\s*46px/,
    "instrument buttons retain comfortable touch targets",
  );
  const fieldNodeRule = compact.match(/\.sound-field-node\{[^}]+\}/)?.[0] || "";
  assert.ok(
    fieldNodeRule.includes("position:absolute") &&
      fieldNodeRule.includes("width:44px") &&
      fieldNodeRule.includes("height:44px"),
    "relationship nodes retain 44px touch targets",
  );
});
