/* Ambient loop and foreground-media suppression. */
(function () {
  const SOUND = {
    button: "media/sound/jihanki-sfx/button-sound.opus",
    buttonFallback: "media/sound/jihanki-sfx/button-sound.opus",
    coin: "media/sound/jihanki-sfx/entering-money.opus",
    coinFallback: "media/sound/jihanki-sfx/entering-money.opus",
    home: "media/sound/jihanki-sfx/homebutton.opus",
    homeFallback: "media/sound/jihanki-sfx/homebutton.opus",
    loop: "media/sound/jihanki-sfx/jihanki-music-loop.opus",
    loopFallback: "media/sound/jihanki-sfx/jihanki-music-loop.opus",
    coinDrop: "media/sound/jihanki-sfx/additional/coin_drop.opus",
    ticket: "media/sound/jihanki-sfx/additional/obtain_ticket.opus",
    pickupClose: "media/sound/jihanki-sfx/additional/pickup_close.opus",
    takeOff: "media/sound/jihanki-sfx/additional/take_off.opus",
  };
  const PROFILES = {
    idle: { volume: 0.095, rate: 1.0 },
    browsing: { volume: 0.07, rate: 0.995 },
    reading: { volume: 0.04, rate: 0.985 },
    dispensing: { volume: 0.145, rate: 1.01 },
    service: { volume: 0.035, rate: 0.975 },
    collection: { volume: 0.06, rate: 0.99 },
    anomaly: { volume: 0.025, rate: 0.97 },
  };
  const MUTE_KEY = "jihanki.audio.muted.v1";
  const loop = new Audio();
  loop.loop = true;
  loop.preload = "none";
  let fallback = loop.canPlayType('audio/ogg; codecs="opus"') === "";
  let requested = false;
  let ambientPlayError = null;
  let muted = false;
  let manualDuck = false;
  const lastSfxByName = new Map();
  const recentButtonPresses = new WeakMap();
  let machineState = "idle";
  let stableState = "idle";
  let stateGeneration = 0;
  const activeMedia = new Set();
  const activeOneShots = new Set();
  const boundMedia = new WeakSet();
  const registeredMedia = new Set();
  const mediaOwners = new WeakMap();
  const mediaMutePreferences = new WeakMap();
  const mediaSessions = new Map();
  const panelSuppression = new Set();
  let eventSequenceGeneration = 0;

  try {
    muted = localStorage.getItem(MUTE_KEY) === "1";
  } catch (_) {}
  loop.src = fallback ? SOUND.loopFallback : SOUND.loop;
  loop.muted = muted;
  loop.volume = PROFILES.idle.volume;
  loop.playbackRate = PROFILES.idle.rate;

  loop.addEventListener("error", () => {
    if (!fallback) {
      fallback = true;
      loop.src = SOUND.loopFallback;
      loop.load();
      if (requested) start();
    }
  });

  function targetVolume() {
    if (muted || activeMedia.size > 0) return 0;
    if (panelSuppression.size > 0) return 0;
    const profile = PROFILES[machineState] || PROFILES.idle;
    return profile.volume * (manualDuck ? 0.28 : 1);
  }
  function start() {
    requested = true;
    ambientPlayError = null;
    if (!loop.paused) return;
    try {
      const promise = loop.play();
      if (promise?.catch) {
        promise.catch((error) => {
          ambientPlayError = {
            name: String(error?.name || "PlaybackError").slice(0, 80),
            message: String(
              error?.message || "Ambient playback was rejected.",
            ).slice(0, 180),
          };
        });
      }
    } catch (error) {
      ambientPlayError = {
        name: String(error?.name || "PlaybackError").slice(0, 80),
        message: String(
          error?.message || "Ambient playback was rejected.",
        ).slice(0, 180),
      };
    }
  }
  function setState(next, durationMs) {
    const state = PROFILES[next] ? next : "idle";
    const previous = machineState;
    const transient = Number.isFinite(durationMs) && durationMs > 0;
    if (!transient) stableState = state;
    if (state !== machineState) {
      machineState = state;
      const profile = PROFILES[state];
      try {
        loop.playbackRate = profile.rate;
      } catch (_) {}
      window.JIHANKI_EVENTS?.record("ambient-state-changed", {
        from: previous,
        to: state,
      });
    }
    const generation = ++stateGeneration;
    if (transient) {
      const returnState = stableState;
      window.setTimeout(() => {
        if (generation === stateGeneration) setState(returnState);
      }, durationMs);
    }
    return machineState;
  }
  function toggleMute(forceValue) {
    const nextMuted = typeof forceValue === "boolean" ? forceValue : !muted;
    const wasMuted = muted;

    if (nextMuted && !wasMuted) {
      // Global mute is an interruption, not a pause queue. Foreground media
      // stays stopped after unmute and can only resume after another gesture.
      eventSequenceGeneration += 1;
      stopActiveOneShots();
      muted = true;
      registeredMedia.forEach((media) => {
        if (!mediaMutePreferences.has(media))
          mediaMutePreferences.set(media, !!media.muted);
        try {
          media.pause();
          media.muted = true;
        } catch (_) {}
      });
    }

    muted = nextMuted;
    try {
      localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
    } catch (_) {}

    loop.muted = muted;
    registeredMedia.forEach((media) => {
      try {
        media.muted = muted || !!mediaMutePreferences.get(media);
      } catch (_) {}
    });
    soundLabMedia.forEach((media) => {
      try {
        media.muted = muted || !!mediaMutePreferences.get(media);
      } catch (_) {}
    });
    if (soundLabBus) {
      try {
        soundLabBus.gain.setTargetAtTime(
          muted ? 0 : 1,
          soundLabContext.currentTime,
          0.02,
        );
      } catch (_) {}
    }
    if (!muted) start();
    window.JIHANKI_EVENTS?.record(
      muted ? "ambient-muted" : "ambient-unmuted",
      {},
    );
    return muted;
  }
  function duck(value) {
    manualDuck = !!value;
  }
  function collectMedia(root) {
    if (!root) return [...registeredMedia];
    const media = [];
    if (
      root.matches?.("audio,video") ||
      (typeof root.play === "function" && typeof root.pause === "function")
    )
      media.push(root);
    root.querySelectorAll?.("audio,video").forEach((element) => {
      if (!media.includes(element)) media.push(element);
    });
    return media;
  }

  function resolveMediaOwner(media) {
    const explicit = media.dataset?.audioSessionOwner;
    if (explicit) return String(explicit);
    // Source audition is a foreground lane; only instrument layers share a mix owner.
    if (media.matches?.("[data-sound-preview]"))
      return "acoustic-field-preview";
    if (media.closest?.("[data-sound-audio-bank]")) return "acoustic-field";
    if (media.closest?.(".sound-installation")) return "acoustic-field-preview";
    return "foreground-media";
  }

  function refreshSession(session) {
    if (!session) return;
    session.active = [...session.elements].some(
      (media) => !media.paused && !media.ended,
    );
    if (!session.elements.size) mediaSessions.delete(session.owner);
  }

  function registerMediaElement(media) {
    if (!media) return;
    registeredMedia.add(media);
    if (!mediaOwners.has(media))
      mediaOwners.set(media, resolveMediaOwner(media));
    if (!mediaMutePreferences.has(media))
      mediaMutePreferences.set(media, !!media.muted);
    try {
      media.muted = muted || !!mediaMutePreferences.get(media);
    } catch (_) {}

    if (boundMedia.has(media)) return;
    if (typeof media.addEventListener !== "function") return;
    boundMedia.add(media);
    media.addEventListener("play", () => {
      const owner = mediaOwners.get(media) || resolveMediaOwner(media);
      if (muted) {
        try {
          media.pause();
          media.muted = true;
        } catch (_) {}
        return;
      }
      acquire({
        owner,
        element: media,
        mode: owner === "acoustic-field" ? "mix" : "foreground",
      });
      activeMedia.add(media);
    });
    const releaseActive = () => {
      activeMedia.delete(media);
      const owner = mediaOwners.get(media);
      const session = owner ? mediaSessions.get(owner) : null;
      refreshSession(session);
    };
    ["pause", "ended", "emptied", "abort", "error"].forEach((eventName) =>
      media.addEventListener(eventName, releaseActive),
    );
    media.addEventListener("volumechange", () => {
      // The global machine mute is authoritative; otherwise remember native
      // media-control mute/zero-volume choices as local preferences.
      if (muted) {
        if (!media.muted) media.muted = true;
        return;
      }
      mediaMutePreferences.set(media, !!media.muted || media.volume === 0);
    });
  }

  function acquire({ owner, element, elements, mode = "foreground" } = {}) {
    const key = String(owner || "").trim();
    if (!key) throw new TypeError("An audio session owner is required.");
    const requested = [
      ...(element ? [element] : []),
      ...(Array.isArray(elements) ? elements : []),
    ].filter(Boolean);
    let session = mediaSessions.get(key);
    if (!session) {
      session = { owner: key, mode, elements: new Set(), active: false };
      mediaSessions.set(key, session);
    }
    session.mode = mode === "mix" ? "mix" : "foreground";

    requested.forEach((media) => {
      registerMediaElement(media);
      mediaOwners.set(media, key);
      session.elements.add(media);
    });

    // Foreground sessions are single-playback lanes even when two archive
    // records share an owner. The Acoustic Field mix owner is the exception.
    if (session.mode !== "mix") {
      session.elements.forEach((media) => {
        if (requested.includes(media) || media.paused) return;
        try {
          media.pause();
        } catch (_) {}
      });
      refreshSession(session);
    }

    mediaSessions.forEach((other, otherOwner) => {
      if (otherOwner === key) return;
      other.elements.forEach((media) => {
        if (!media.paused) {
          try {
            media.pause();
          } catch (_) {}
        }
      });
      refreshSession(other);
    });
    session.active = [...session.elements].some(
      (media) => !media.paused && !media.ended,
    );
    return Object.freeze({
      owner: key,
      release: () => release(key),
    });
  }

  function release(owner) {
    const key = String(owner || "").trim();
    const session = mediaSessions.get(key);
    if (!session) return false;
    [...session.elements].forEach((media) => forgetMediaElement(media, true));
    mediaSessions.delete(key);
    return true;
  }

  function forgetMediaElement(media, resetPlayback = false) {
    if (!media) return;
    const owner = mediaOwners.get(media);
    try {
      media.pause();
      if (resetPlayback) media.currentTime = 0;
    } catch (_) {}
    activeMedia.delete(media);
    registeredMedia.delete(media);
    mediaOwners.delete(media);
    const session = owner ? mediaSessions.get(owner) : null;
    if (session) {
      session.elements.delete(media);
      refreshSession(session);
    }
  }

  function releaseMedia(root) {
    const targets = collectMedia(root);
    targets.forEach((media) => forgetMediaElement(media, true));
    manualDuck = false;
    return targets.length;
  }

  function setMediaMuted(media, value) {
    if (!media) return false;
    registerMediaElement(media);
    mediaMutePreferences.set(media, !!value);
    try {
      media.muted = muted || !!value;
    } catch (_) {
      return false;
    }
    return true;
  }

  function setMediaVolume(media, value) {
    if (!media) return false;
    registerMediaElement(media);
    const next = Math.max(0, Math.min(1, Number(value) || 0));
    try {
      media.volume = next;
      if (next === 0) mediaMutePreferences.set(media, true);
      else {
        mediaMutePreferences.set(media, false);
        media.muted = muted;
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function bindMedia(root) {
    collectMedia(root).forEach(registerMediaElement);
  }

  function clearMedia(root) {
    if (root) {
      releaseMedia(root);
      return;
    }
    [...mediaSessions.keys()].forEach(release);
    [...registeredMedia].forEach((media) => forgetMediaElement(media, true));
    activeMedia.clear();
    manualDuck = false;
  }
  function suppressForPanel(panelId, enabled) {
    if (!panelId) return;
    if (enabled) panelSuppression.add(panelId);
    else panelSuppression.delete(panelId);
  }
  function trackOneShot(audio) {
    activeOneShots.add(audio);
    const release = () => activeOneShots.delete(audio);
    if (typeof audio.addEventListener === "function") {
      ["ended", "error", "abort", "emptied"].forEach((type) => {
        audio.addEventListener(type, release, { once: true });
      });
    }
    return release;
  }
  function stopActiveOneShots() {
    const playing = Array.from(activeOneShots);
    activeOneShots.clear();
    playing.forEach((audio) => {
      try {
        audio.pause();
      } catch (_) {}
      try {
        audio.currentTime = 0;
      } catch (_) {}
    });
  }
  function sfx(name, sourceControl) {
    if (muted) return;
    const now = Date.now();
    const previousCue = lastSfxByName.get(name) || 0;
    if (
      name === "button" &&
      sourceControl &&
      typeof sourceControl === "object"
    ) {
      const previousControl = recentButtonPresses.get(sourceControl) || 0;
      if (now - previousControl < 45) return;
      recentButtonPresses.set(sourceControl, now);
    } else if (now - previousCue < 45) {
      return;
    }
    lastSfxByName.set(name, now);
    const src =
      fallback && SOUND[name + "Fallback"]
        ? SOUND[name + "Fallback"]
        : SOUND[name];
    if (!src) return;
    let release = () => {};
    try {
      const audio = new Audio(src);
      release = trackOneShot(audio);
      audio.volume = name === "coin" ? 0.55 : 0.4;
      const promise = audio.play();
      if (promise?.catch) promise.catch(release);
    } catch (_) {
      release();
    }
  }
  function eventCue(name) {
    if (muted) return;
    const src = SOUND[name];
    if (!src) return;
    let release = () => {};
    try {
      const cue = new Audio(src);
      release = trackOneShot(cue);
      cue.preload = "none";
      cue.volume = name === "coinDrop" ? 0.48 : 0.42;
      const promise = cue.play();
      if (promise?.catch) promise.catch(release);
      window.JIHANKI_EVENTS?.record("machine-audio-cue", { cue: name });
    } catch (_) {
      release();
    }
  }

  function eventSequence(names) {
    if (muted || !Array.isArray(names)) return;
    const queue = names.filter((name) =>
      Object.prototype.hasOwnProperty.call(SOUND, name),
    );
    const generation = eventSequenceGeneration;
    let index = 0;

    function playNext() {
      if (
        muted ||
        generation !== eventSequenceGeneration ||
        index >= queue.length
      )
        return;
      const name = queue[index++];
      let advanced = false;
      let release = () => {};
      const advance = () => {
        if (advanced) return;
        advanced = true;
        release();
        if (muted || generation !== eventSequenceGeneration) return;
        playNext();
      };
      try {
        const cue = new Audio(SOUND[name]);
        release = trackOneShot(cue);
        cue.preload = "auto";
        cue.volume = name === "coinDrop" ? 0.48 : 0.42;
        cue.addEventListener("ended", advance, { once: true });
        cue.addEventListener("error", advance, { once: true });
        const promise = cue.play();
        if (promise?.catch) promise.catch(advance);
        window.JIHANKI_EVENTS?.record("machine-audio-cue", {
          cue: name,
          sequence: true,
        });
      } catch (_) {
        advance();
      }
    }

    playNext();
  }

  // Smooth ambient level changes.
  window.setInterval(() => {
    const target = targetVolume();
    const fade = target === 0 ? 0.24 : 0.16;
    const next = loop.volume + (target - loop.volume) * fade;
    try {
      loop.volume = Math.abs(target - next) < 0.001 ? target : next;
    } catch (_) {}
  }, 60);

  // Sound Lab layers share one Web Audio context and one master bus.
  let soundLabContext = null;
  let soundLabBus = null;
  const soundLabGraphs = new WeakMap();
  const soundLabMedia = new Set();

  function encodeReversedWav(decoded) {
    const channels = decoded.numberOfChannels;
    const frames = decoded.length;
    const dataBytes = frames * channels * 2;
    const buffer = new ArrayBuffer(44 + dataBytes);
    const view = new DataView(buffer);
    const write = (offset, value) => {
      for (let index = 0; index < value.length; index += 1)
        view.setUint8(offset + index, value.charCodeAt(index));
    };
    write(0, "RIFF");
    view.setUint32(4, 36 + dataBytes, true);
    write(8, "WAVE");
    write(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, channels, true);
    view.setUint32(24, decoded.sampleRate, true);
    view.setUint32(28, decoded.sampleRate * channels * 2, true);
    view.setUint16(32, channels * 2, true);
    view.setUint16(34, 16, true);
    write(36, "data");
    view.setUint32(40, dataBytes, true);
    const channelData = Array.from({ length: channels }, (_, index) =>
      decoded.getChannelData(index),
    );
    let offset = 44;
    for (let frame = 0; frame < frames; frame += 1) {
      const sourceFrame = frames - frame - 1;
      for (let channel = 0; channel < channels; channel += 1) {
        const sample = Math.max(
          -1,
          Math.min(1, channelData[channel][sourceFrame]),
        );
        view.setInt16(
          offset,
          Math.round(sample < 0 ? sample * 32768 : sample * 32767),
          true,
        );
        offset += 2;
      }
    }
    return buffer;
  }

  function createSoundLabLayer(media) {
    if (!media) return null;
    soundLabMedia.add(media);
    if (!mediaMutePreferences.has(media))
      mediaMutePreferences.set(media, !!media.muted);
    mediaOwners.set(media, "acoustic-field");
    registerMediaElement(media);
    media.muted = muted || !!mediaMutePreferences.get(media);
    const Context = window.AudioContext || window.webkitAudioContext;
    if (typeof Context !== "function") return null;
    if (soundLabGraphs.has(media)) return soundLabGraphs.get(media);
    try {
      if (!soundLabContext) {
        soundLabContext = new Context();
        soundLabBus = soundLabContext.createGain();
        soundLabBus.gain.value = muted ? 0 : 1;
        soundLabBus.connect(soundLabContext.destination);
      }
      const context = soundLabContext;
      const source = context.createMediaElementSource(media);
      const dry = context.createGain();
      const delay = context.createDelay(1.5);
      const feedback = context.createGain();
      const wet = context.createGain();
      const gain = context.createGain();
      const panner =
        typeof context.createStereoPanner === "function"
          ? context.createStereoPanner()
          : null;
      dry.gain.value = 1;
      delay.delayTime.value = 0.34;
      feedback.gain.value = 0.22;
      wet.gain.value = 0;
      gain.gain.value = 0.72;
      source.connect(dry);
      source.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wet);
      dry.connect(gain);
      wet.connect(gain);
      if (panner) {
        gain.connect(panner);
        panner.connect(soundLabBus);
      } else gain.connect(soundLabBus);

      let reversedSourceUrl = null;
      const api = Object.freeze({
        supportsPan: !!panner,
        getReversedSource: async () => {
          if (reversedSourceUrl) return reversedSourceUrl;
          const originalSrc =
            media.dataset?.soundLabOriginalSrc || media.currentSrc || media.src;
          if (!originalSrc || typeof window.fetch !== "function")
            throw new Error("REVERSE NEEDS A LOADABLE SOURCE FILE.");
          const response = await window.fetch(originalSrc);
          if (!response.ok)
            throw new Error("SOURCE COULD NOT BE READ FOR REVERSE.");
          const decoded = await context.decodeAudioData(
            await response.arrayBuffer(),
          );
          const pcmBytes = decoded.length * decoded.numberOfChannels * 2;
          if (pcmBytes > 32 * 1024 * 1024)
            throw new Error("REVERSE LIMIT / DECODED SOURCE EXCEEDS 32 MB.");
          const wav = encodeReversedWav(decoded);
          const urlApi = window.URL || URL;
          reversedSourceUrl = urlApi.createObjectURL(
            new Blob([wav], { type: "audio/wav" }),
          );
          return reversedSourceUrl;
        },
        setGain(value) {
          gain.gain.setTargetAtTime(
            Math.max(0, Math.min(1, Number(value) || 0)),
            context.currentTime,
            0.025,
          );
          return true;
        },
        setPan(value) {
          if (!panner) return false;
          panner.pan.setTargetAtTime(
            Math.max(-1, Math.min(1, Number(value) || 0)),
            context.currentTime,
            0.025,
          );
          return true;
        },
        setEcho(enabled) {
          wet.gain.setTargetAtTime(
            enabled ? 0.22 : 0,
            context.currentTime,
            0.04,
          );
          return true;
        },
        destroy() {
          [source, dry, delay, feedback, wet, gain, panner]
            .filter(Boolean)
            .forEach((node) => {
              try {
                node.disconnect();
              } catch (_) {}
            });
          soundLabGraphs.delete(media);
          soundLabMedia.delete(media);
          if (reversedSourceUrl) {
            try {
              (window.URL || URL).revokeObjectURL?.(reversedSourceUrl);
            } catch (_) {}
            reversedSourceUrl = null;
          }
        },
      });
      soundLabGraphs.set(media, api);
      if (context.state === "suspended" && typeof context.resume === "function")
        context.resume().catch(() => {});
      return api;
    } catch (_) {
      return null;
    }
  }

  function releaseSoundLabLayer(media) {
    if (!media) return;
    const graph = soundLabGraphs.get(media);
    graph?.destroy?.();
    soundLabGraphs.delete(media);
    soundLabMedia.delete(media);
    forgetMediaElement(media, true);
  }

  function getSessionState() {
    const sessions = [...mediaSessions.values()].map((session) => ({
      owner: session.owner,
      mode: session.mode,
      active: [...session.elements].some(
        (media) => !media.paused && !media.ended,
      ),
      elementCount: session.elements.size,
    }));
    return {
      muted,
      activeOwners: sessions
        .filter((session) => session.active)
        .map((session) => session.owner),
      sessions,
      activeElementCount: [...registeredMedia].filter(
        (media) => !media.paused && !media.ended,
      ).length,
    };
  }

  window.JIHANKI_AUDIO = {
    start,
    setState,
    getState() {
      return {
        state: machineState,
        muted,
        foregroundCount: activeMedia.size,
        targetVolume: targetVolume(),
        ambientPlaying: !loop.paused,
        ambientRequested: requested,
        ambientPlayError: ambientPlayError ? { ...ambientPlayError } : null,
        activeOwners: getSessionState().activeOwners,
      };
    },
    acquire,
    release,
    releaseMedia,
    setMediaMuted,
    setMediaVolume,
    getSessionState,

    toggleMute,
    isMuted() {
      return muted;
    },
    duck,
    clearMedia,
    sfx,
    eventCue,
    eventSequence,
    bindMedia,
    createSoundLabLayer,
    releaseSoundLabLayer,
    suppressForPanel,
    stop() {
      loop.pause();
      requested = false;
    },
  };
  // Cabinet press feedback is delegated at the document level so every
  // dynamically rendered JIHANKI control receives the same physical cue.
  // Controls with bespoke transactional audio opt out via data-jihanki-sfx="custom".
  document.addEventListener(
    "click",
    (event) => {
      const control = event.target?.closest?.(
        'button, input[type="button"], input[type="submit"], input[type="reset"], [role="button"]',
      );
      if (
        !control ||
        control.disabled ||
        control.getAttribute?.("aria-disabled") === "true" ||
        control.getAttribute?.("data-jihanki-sfx") === "custom"
      )
        return;
      window.JIHANKI_AUDIO?.sfx?.("button", control);
    },
    true,
  );

  document.addEventListener("pointerdown", start, {
    passive: true,
    once: true,
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && requested && loop.paused && !muted) start();
  });
})();
