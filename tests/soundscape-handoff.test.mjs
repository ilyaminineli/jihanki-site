import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { createBrowserHarness } from "./helpers/browser-harness.mjs";

const configUrl = new URL("../data/game-soundscape.json", import.meta.url);
const manifestUrl = new URL("../data/media-manifest.json", import.meta.url);

class FakeAudio {
  static instances = [];

  constructor(src = "") {
    this.src = src;
    this.paused = true;
    this.loop = false;
    this.preload = "";
    this.volume = 1;
    this.playbackRate = 1;
    this.muted = false;
    this.listeners = new Map();
    FakeAudio.instances.push(this);
  }

  canPlayType() {
    return "probably";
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
    return Promise.resolve();
  }
  pause() {
    this.paused = true;
  }
  load() {}
}

function fakeDocument() {
  const listeners = new Map();
  return {
    hidden: false,
    addEventListener(name, callback) {
      const callbacks = listeners.get(name) || [];
      callbacks.push(callback);
      listeners.set(name, callbacks);
    },
    emit(name) {
      for (const callback of listeners.get(name) || []) callback();
    },
  };
}

test("soundscape handoff references existing shared audio APIs and archive sources", async () => {
  const config = JSON.parse(await readFile(configUrl, "utf8"));
  const manifest = JSON.parse(await readFile(manifestUrl, "utf8"));
  const harness = createBrowserHarness();
  await harness.load("data/archive.js");

  const archive = harness.window.JIHANKI_ARCHIVE;
  const byId = new Map(archive.map((record) => [record.id, record]));
  const manifestPaths = new Set(manifest.files.map((entry) => entry.path));

  assert.equal(config.schemaVersion, 1);
  assert.equal(config.id, "cabinet-yard-soundscape");
  assert.equal(config.sceneId, "cabinet-yard");
  assert.equal(config.classification, "interpretive");
  assert.equal(config.activation.application, "index.html");
  assert.match(
    config.activation.start,
    /original js\/audio\.js document pointerdown gesture/i,
  );
  assert.match(
    config.activation.start,
    /no separate game start screen or page transition/i,
  );
  assert.equal(config.activation.runtimeApi, "JIHANKI_AUDIO.start");
  assert.equal(config.runtimeIntegration.page, "index.html");
  assert.equal(config.runtimeIntegration.audioModule, "js/audio.js");

  assert.equal(config.activation.mute.runtimeApi, "JIHANKI_AUDIO.toggleMute");
  assert.equal(config.activation.mute.readApi, "JIHANKI_AUDIO.isMuted");
  assert.equal(config.activation.mute.preferenceKey, "jihanki.audio.muted.v1");

  const cues = new Map(config.cues.map((cue) => [cue.id, cue]));
  assert.deepEqual(cues.get("control-operated").args, ["button"]);
  assert.deepEqual(cues.get("coin-accepted").args, ["coinDrop"]);
  assert.deepEqual(cues.get("machine-item-taken").args, [
    ["takeOff", "pickupClose"],
  ]);
  assert.deepEqual(cues.get("receipt-issued").args, ["ticket"]);

  const expectedSourceIds = [
    "jihanki-sfx-coin-drop",
    "jihanki-sfx-take-off",
    "jihanki-sfx-pickup-close",
    "jihanki-sfx-obtain-ticket",
    "eli-texture-road-crickets",
  ];
  for (const id of expectedSourceIds) {
    assert.ok(byId.has(id), "sound source archive ID should exist: " + id);
    const record = byId.get(id);
    const sourcePath = record.file || record.image;
    assert.ok(
      sourcePath,
      "sound source should have a source media path: " + id,
    );
    assert.ok(
      manifestPaths.has(sourcePath),
      "sound source should be in media manifest: " + sourcePath,
    );
  }

  assert.equal(config.optionalFieldListening.enabled, false);
  assert.equal(config.optionalFieldListening.progression.required, false);
  // These two legacy names remain as compatibility metadata only; the live
  // Systems engine contract is asserted below and must not be inferred from them.
  assert.equal(
    config.integrationEvents.status,
    "proposed-contract-align-with-systems-engineer-before-wiring",
  );
  assert.match(
    config.integrationEvents.note,
    /not emitted by the Systems engine/i,
  );
  assert.match(
    config.integrationEvents.note,
    /actual game action event types are machine-operated and object-collected/i,
  );

  const engineEventMap = config.gameEngineEventMap;
  assert.equal(
    engineEventMap.status,
    "engine-event-vocabulary-aligned; audio-dispatch-remains-host-owned",
  );
  assert.equal(
    engineEventMap.engineAudioOwnership,
    "The Systems engine is logic-only and does not play audio. The Web Developer's original cabinet host adapter owns all JIHANKI_AUDIO calls.",
  );
  assert.deepEqual(engineEventMap.eventShape, [
    "event.type",
    "event.detail",
    "event.events",
  ]);

  const mappedEvents = new Map(
    engineEventMap.events.map((event) => [event.type, event]),
  );
  assert.ok(
    mappedEvents.has("object-collected"),
    "the Systems event map must use the exact collection event name",
  );
  assert.ok(
    mappedEvents.has("machine-operated"),
    "the Systems event map must use the exact machine-operation event name",
  );
  assert.equal(
    mappedEvents.get("object-collected").condition,
    "detail.objectId === 'obj-carbon-slip' and the event is not a quest-reward",
  );
  assert.equal(
    mappedEvents.get("machine-operated").rule,
    "The active cue is emitted once directly after the accepted performHotspot() result when the hotspot action is operate and has a flagId. The engine subscription payload is not used for audio; do not add a duplicate event-listener cue.",
  );

  const collectionCue = cues.get("machine-item-taken");
  assert.equal(collectionCue.event, "object-collected");
  assert.equal(collectionCue.engineEventType, "object-collected");
  assert.deepEqual(collectionCue.engineEventDetail, {
    objectId: "obj-carbon-slip",
  });
  assert.equal(
    collectionCue.dispatchMode,
    "direct-host-result-after-accepted-engine-command",
  );
  assert.match(
    collectionCue.runtimeCondition,
    /engine\.performAction\('pickup-tray'\) is accepted/,
  );
  assert.match(collectionCue.runtimeCondition, /item was not already held/);

  const operationCue = cues.get("machine-operated");
  assert.equal(operationCue.event, "machine-operated");
  assert.equal(operationCue.engineEventType, "machine-operated");
  assert.deepEqual(operationCue.engineEventDetail, {
    hotspotId: "cooling-switch",
  });
  assert.equal(
    operationCue.dispatchMode,
    "direct-host-result-after-accepted-engine-command",
  );
  assert.match(
    operationCue.runtimeCondition,
    /engine\.performAction\(spotId\) is accepted/,
  );
  assert.match(operationCue.runtimeCondition, /spot\.action === 'operate'/);
  assert.match(operationCue.runtimeCondition, /truthy spot\.flagId/);

  const engineSource = await readFile(
    new URL("../js/game-engine.js", import.meta.url),
    "utf8",
  );
  assert.match(
    engineSource,
    /N\(\s*"object-collected",\s*\{\s*objectId:\s*e\s*\}/,
    "the Systems engine must emit object-collected with its objectId detail",
  );
  assert.match(
    engineSource,
    /N\(\s*"machine-operated",\s*\{\s*hotspotId:\s*s\.id\s*\}/,
    "the Systems engine must emit machine-operated with its hotspotId detail",
  );
});

test("Sound Lab view tabs use the shared document-level cabinet press cue without a duplicate local handler", async () => {
  const source = await readFile(
    new URL("../js/soundscape.js", import.meta.url),
    "utf8",
  );
  for (const view of ["field", "instrument", "trace"]) {
    assert.match(source, new RegExp('data-sound-view="' + view + '"'));
  }
  assert.doesNotMatch(source, /data-jihanki-sfx="custom" data-sound-view=/);
  assert.match(
    source,
    /const s = e\.target\.closest\?\.\("\[data-sound-view\]"\);\s*if \(s\) return O\(t, a, s\.dataset\.soundView\)/,
    "view buttons route through the Soundscape-owned view transition",
  );
  assert.doesNotMatch(
    source,
    /e\.target\.closest\?\.\("\[data-sound-view\]"\)[\s\S]{0,180}JIHANKI_AUDIO\?\.sfx/,
    "view navigation does not add a second local sound-effect handler",
  );
});

test("Sound Lab owns a flush full-viewport artifact surface on desktop and mobile", async () => {
  const css = await readFile(
    new URL("../css/sound-lab.css", import.meta.url),
    "utf8",
  );
  const overlayRules = [
    ...css.matchAll(/#artifact:has\(\.sound-installation\)\s*\{([^}]*)\}/g),
  ].map((match) => match[1]);
  const panelRules = [
    ...css.matchAll(
      /#artifact:has\(\.sound-installation\)\s+\.artifact-window\s*\{([^}]*)\}/g,
    ),
  ].map((match) => match[1]);
  const mobileRuleIndex = Math.max(
    css.lastIndexOf("@media (width<=760px)"),
    css.lastIndexOf("@media (max-width: 760px)"),
  );
  assert.ok(
    overlayRules.length,
    "Sound Lab must define a dedicated artifact overlay",
  );
  assert.ok(
    panelRules.length >= 2,
    "desktop and mobile need explicit viewport rules",
  );
  assert.match(overlayRules.at(-1), /align-items:\s*stretch/);
  assert.match(overlayRules.at(-1), /justify-content:\s*stretch/);
  assert.match(overlayRules.at(-1), /padding:\s*0/);
  assert.match(panelRules.at(-2), /width:\s*100%/);
  assert.match(panelRules.at(-2), /max-width:\s*none/);
  assert.match(panelRules.at(-2), /height:\s*100dvh/);
  assert.match(panelRules.at(-2), /max-height:\s*100dvh/);
  assert.match(panelRules.at(-1), /width:\s*100%/);
  assert.match(panelRules.at(-1), /height:\s*100dvh/);
  assert.match(panelRules.at(-1), /max-height:\s*100dvh/);
  assert.match(
    panelRules.at(-1),
    /safe-area-inset-(?:top|right|bottom|left)/,
    "mobile safe areas belong to internal content padding, not outer frame gutters",
  );
  assert.ok(
    mobileRuleIndex >= 0,
    "mobile override must remain inside a responsive media query",
  );
  assert.doesNotMatch(
    css,
    /width:\s*min\(1240px,\s*calc\(100vw\s*-\s*48px\)\)/,
  );
  assert.doesNotMatch(css, /height:\s*(?:90|92)dvh/);
});

test("shared machine audio module exposes soundscape APIs, profiles and existing cue keys", async () => {
  FakeAudio.instances = [];
  const document = fakeDocument();
  const events = [];
  const window = {
    setInterval() {
      return 1;
    },
    setTimeout() {
      return 1;
    },
    JIHANKI_EVENTS: {
      record(type, detail) {
        events.push({ type, detail });
      },
    },
  };
  const harness = createBrowserHarness({
    window,
    globals: { Audio: FakeAudio, document },
  });

  await harness.load("js/audio.js");

  const audio = harness.window.JIHANKI_AUDIO;
  assert.ok(audio);
  const soundLayerMedia = { muted: false };
  assert.equal(
    audio.createSoundLabLayer(soundLayerMedia),
    null,
    "browsers without Web Audio should retain direct-media fallback",
  );
  audio.toggleMute(true);
  assert.equal(
    soundLayerMedia.muted,
    true,
    "shared JIHANKI mute should also mute direct Sound Lab media",
  );
  audio.toggleMute(false);
  assert.equal(
    soundLayerMedia.muted,
    false,
    "unmuting JIHANKI should restore Sound Lab media",
  );
  audio.releaseSoundLabLayer(soundLayerMedia);
  for (const method of [
    "start",
    "setState",
    "getState",
    "toggleMute",
    "isMuted",
    "sfx",
    "eventCue",
    "hasCue",
    "eventSequence",
    "createSoundLabLayer",
    "releaseSoundLabLayer",
    "stop",
  ])
    assert.equal(typeof audio[method], "function");

  assert.equal(audio.hasCue("coinDrop"), true);
  assert.equal(audio.hasCue("memoryResonance"), false);
  assert.equal(audio.hasCue("not-a-registered-cue"), false);

  assert.equal(audio.getState().state, "idle");
  assert.equal(audio.setState("service"), "service");
  assert.equal(audio.getState().state, "service");
  assert.equal(audio.setState("idle"), "idle");

  const loop = FakeAudio.instances[0];
  assert.equal(loop.loop, true);
  assert.match(loop.src, /jihanki-music-loop\.opus$/);

  const countBeforeMute = FakeAudio.instances.length;
  audio.toggleMute(true);
  assert.equal(audio.isMuted(), true);
  audio.eventCue("coinDrop");
  audio.sfx("button");
  assert.equal(
    FakeAudio.instances.length,
    countBeforeMute,
    "muted cues must not create new audio instances",
  );

  audio.toggleMute(false);
  assert.equal(audio.isMuted(), false);
  audio.eventCue("coinDrop");
  assert.match(FakeAudio.instances.at(-1).src, /coin_drop\.opus$/);

  audio.sfx("button");
  assert.match(FakeAudio.instances.at(-1).src, /button-sound\.opus$/);

  const countBeforeSequence = FakeAudio.instances.length;
  audio.eventSequence(["takeOff", "pickupClose"]);
  assert.equal(FakeAudio.instances.length, countBeforeSequence + 1);
  assert.match(FakeAudio.instances.at(-1).src, /take_off\.opus$/);
  FakeAudio.instances.at(-1).emit("ended");
  assert.equal(FakeAudio.instances.length, countBeforeSequence + 2);
  assert.match(FakeAudio.instances.at(-1).src, /pickup_close\.opus$/);

  assert.ok(events.some((event) => event.type === "ambient-muted"));
  assert.ok(events.some((event) => event.type === "ambient-unmuted"));
});

test("shared mute stops active one-shots and permanently cancels a queued pickup sequence", async () => {
  FakeAudio.instances = [];
  const document = fakeDocument();
  const events = [];
  const window = {
    setInterval() {
      return 1;
    },
    setTimeout() {
      return 1;
    },
    JIHANKI_EVENTS: {
      record(type, detail) {
        events.push({ type, detail });
      },
    },
  };
  const harness = createBrowserHarness({
    window,
    globals: { Audio: FakeAudio, document },
  });
  await harness.load("js/audio.js");

  const audio = harness.window.JIHANKI_AUDIO;
  assert.ok(audio);
  const loop = FakeAudio.instances[0];
  assert.equal(loop.loop, true);

  audio.sfx("button");
  const buttonCue = FakeAudio.instances.at(-1);
  audio.eventCue("coinDrop");
  const eventCue = FakeAudio.instances.at(-1);
  audio.eventSequence(["takeOff", "pickupClose"]);
  const pickupCue = FakeAudio.instances.at(-1);

  assert.match(buttonCue.src, /button-sound\.opus$/);
  assert.match(eventCue.src, /coin_drop\.opus$/);
  assert.match(pickupCue.src, /take_off\.opus$/);
  for (const cue of [buttonCue, eventCue, pickupCue]) {
    assert.equal(
      cue.paused,
      false,
      "each one-shot should be active before mute",
    );
  }

  const instanceCountAtMute = FakeAudio.instances.length;
  audio.toggleMute(true);
  assert.equal(audio.isMuted(), true);
  assert.equal(loop.muted, true);
  for (const cue of [buttonCue, eventCue, pickupCue]) {
    assert.equal(
      cue.paused,
      true,
      "shared mute must stop every active one-shot",
    );
    assert.equal(cue.currentTime, 0, "stopped one-shots must be rewound");
  }
  assert.equal(
    FakeAudio.instances.length,
    instanceCountAtMute,
    "enabling mute must not construct replacement audio objects",
  );

  // Unmute before the first pickup cue's normal ended event. Its old queue must
  // remain cancelled rather than advancing to pickupClose after sound is restored.
  audio.toggleMute(false);
  assert.equal(audio.isMuted(), false);
  assert.equal(loop.muted, false);
  pickupCue.emit("ended");
  assert.equal(
    FakeAudio.instances.length,
    instanceCountAtMute,
    "unmuting must not resume a sequence invalidated by the mute transition",
  );

  const countBeforeMutedCalls = FakeAudio.instances.length;
  audio.toggleMute(true);
  audio.sfx("button");
  audio.eventCue("coinDrop");
  audio.eventSequence(["takeOff", "pickupClose"]);
  assert.equal(
    FakeAudio.instances.length,
    countBeforeMutedCalls,
    "new one-shots and sequences must remain blocked while muted",
  );

  assert.ok(events.some((event) => event.type === "ambient-muted"));
  assert.ok(events.some((event) => event.type === "ambient-unmuted"));
});

test("cabinet host emits exactly one button cue only for accepted flagged operate hotspots", async () => {
  const hostSource = await readFile(
    new URL("../js/game/cabinet-host.mjs", import.meta.url),
    "utf8",
  );
  const start = hostSource.indexOf("function Ee(e) {");
  const end = hostSource.indexOf("\nfunction ge(", start);
  assert.ok(
    start >= 0 && end > start,
    "the active cabinet host must retain its production hotspot-action handler",
  );
  const productionFunction = hostSource.slice(start, end).trim();

  function executeCase({
    spot,
    accepted,
    reason = "quest-conditions-not-met",
  }) {
    const cueCalls = [];
    const actionCalls = [];
    const timeline = [];
    let renderCalls = 0;
    const state = {
      machineDisplay: { hotspots: [spot] },
      flags: spot.flagId ? { [spot.flagId]: true } : {},
    };
    const result = accepted
      ? { accepted: true, result: { response: "ACTION ACCEPTED." } }
      : { accepted: false, reason };
    const context = {
      V() {
        return state;
      },
      A: {
        getSnapshot() {
          return state;
        },
        performAction(id) {
          actionCalls.push(id);
          timeline.push("performAction");
          return result;
        },
      },
      C: null,
      b: null,
      le() {
        renderCalls += 1;
      },
      O: "",
      window: {
        JIHANKI_AUDIO: {
          sfx(name) {
            cueCalls.push(name);
            timeline.push("sfx:" + name);
          },
        },
      },
      recordById() {
        return null;
      },
    };
    const performHotspot = vm.runInNewContext(
      "(" + productionFunction + ")",
      context,
      {
        filename: "js/game/cabinet-host.mjs",
      },
    );
    performHotspot(spot.id);
    return {
      cueCalls,
      actionCalls,
      timeline,
      renderCalls,
      notice: context.O,
    };
  }

  const acceptedOperate = executeCase({
    spot: {
      id: "cooling-switch",
      action: "operate",
      flagId: "cooling-relay-on",
      onText: "RELAY OPERATED.",
      offText: "RELAY RETURNED TO IDLE.",
    },
    accepted: true,
  });
  assert.deepEqual(acceptedOperate.actionCalls, ["cooling-switch"]);
  assert.deepEqual(
    acceptedOperate.cueCalls,
    ["button"],
    "one accepted flagged operate action must dispatch exactly one shared button cue",
  );
  assert.deepEqual(
    acceptedOperate.timeline,
    ["performAction", "sfx:button"],
    "audio must dispatch only after the engine accepts the operation",
  );
  assert.equal(acceptedOperate.notice, "RELAY OPERATED.");

  const rejectedOperate = executeCase({
    spot: {
      id: "cooling-switch",
      action: "operate",
      flagId: "cooling-relay-on",
      incompleteText: "RELAY CONDITIONS NOT MET.",
    },
    accepted: false,
  });
  assert.deepEqual(rejectedOperate.actionCalls, ["cooling-switch"]);
  assert.deepEqual(
    rejectedOperate.cueCalls,
    [],
    "a rejected operate action must not dispatch a button cue",
  );
  assert.deepEqual(rejectedOperate.timeline, ["performAction"]);
  assert.equal(rejectedOperate.notice, "RELAY CONDITIONS NOT MET.");
  assert.equal(rejectedOperate.renderCalls, 1);

  const acceptedUnflaggedOperate = executeCase({
    spot: {
      id: "unflagged-relay",
      action: "operate",
      response: "UNFLAGGED OPERATION.",
    },
    accepted: true,
  });
  assert.deepEqual(
    acceptedUnflaggedOperate.cueCalls,
    [],
    "an accepted operate action without a flagId must remain silent",
  );

  const acceptedFlaggedInspection = executeCase({
    spot: {
      id: "flagged-inspection",
      action: "inspect",
      flagId: "inspection-complete",
      response: "INSPECTION COMPLETE.",
    },
    accepted: true,
  });
  assert.deepEqual(
    acceptedFlaggedInspection.cueCalls,
    [],
    "a flagged non-operate action must remain silent",
  );
});

test("optional game interaction accents are gated by registered assets and accepted actions", async () => {
  const config = JSON.parse(await readFile(configUrl, "utf8"));
  const host = await readFile(
    new URL("../js/game/cabinet-host.mjs", import.meta.url),
    "utf8",
  );
  const audio = await readFile(
    new URL("../js/audio.js", import.meta.url),
    "utf8",
  );
  const layer = config.gameInteractionSoundLayer;
  assert.equal(layer.status, "host-hooks-integrated-awaiting-audio-assets");
  assert.equal(layer.progression.required, false);
  assert.equal(
    layer.progression.soundAloneMustNotUnlockEssentialProgression,
    true,
  );
  const assets = new Map(layer.assets.map((asset) => [asset.cueKey, asset]));
  assert.equal(
    assets.get("memoryResonance").trigger.includes("uno-misaki-two-views"),
    true,
  );
  assert.equal(
    assets.get("electricalHum").condition.includes("cooling-relay-on"),
    true,
  );
  assert.equal(
    assets
      .get("metallicBellCluster")
      .trigger.includes("uno-misaki-field-to-work"),
    true,
  );
  for (const asset of layer.assets) {
    assert.equal(asset.runtimeAssetRegistered, undefined);
    assert.match(
      asset.targetPath,
      /^media\/sound\/jihanki-sfx\/additional\/.+\.opus$/,
    );
  }
  // Keep these checks independent of Prettier's local identifier choices.
  assert.match(
    host,
    /function\s+\w+\((\w+)\)\s*\{\s*const\s+(\w+)\s*=\s*window\.JIHANKI_AUDIO;\s*\2\?\.hasCue\?\.\(\1\)\s*&&\s*\2\.eventCue\?\.\(\1\)/,
  );
  assert.match(host, /"uno-misaki-two-views"\s*:\s*"memoryResonance"/);
  assert.match(host, /"uno-misaki-field-to-work"\s*:\s*"metallicBellCluster"/);
  assert.match(
    host,
    /"cooling-switch"\s*===\s*\w+\.id\s*&&\s*\w+\s*&&\s*\w+\("electricalHum"\)/,
  );
  assert.match(host, /!0\s*!==\s*\w+\.result\?\.alreadyConnected/);
  assert.match(audio, /memoryResonance: 0\.18/);
  assert.match(audio, /electricalHum: 0\.12/);
  assert.match(audio, /metallicBellCluster: 0\.16/);
});
