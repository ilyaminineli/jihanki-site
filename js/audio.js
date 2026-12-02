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
  let muted = false;
  let manualDuck = false;
  let lastSfx = 0;
  let machineState = "idle";
  let stableState = "idle";
  let stateGeneration = 0;
  const activeMedia = new Set();
  const activeOneShots = new Set();
  const boundMedia = new WeakSet();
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
    if (!loop.paused) return;
    try {
      const promise = loop.play();
      if (promise?.catch) promise.catch(() => {});
    } catch (_) {}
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
    const wasMuted = muted;
    muted = typeof forceValue === "boolean" ? forceValue : !muted;
    if (muted && !wasMuted) {
      // Mute interrupts active one-shots and invalidates their queued sequence.
      // Unmuting later must not resume a pickup sequence the visitor stopped.
      eventSequenceGeneration += 1;
      stopActiveOneShots();
    }
    try {
      localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
    } catch (_) {}
    loop.muted = muted;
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
  function bindMedia(root) {
    if (!root) return;
    root.querySelectorAll("audio,video").forEach((media) => {
      if (boundMedia.has(media)) return;
      boundMedia.add(media);
      const release = () => activeMedia.delete(media);
      media.addEventListener("play", () => activeMedia.add(media));
      media.addEventListener("pause", release);
      media.addEventListener("ended", release);
      media.addEventListener("emptied", release);
      media.addEventListener("abort", release);
      media.addEventListener("error", release);
    });
  }
  function clearMedia() {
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
  function sfx(name) {
    if (muted) return;
    const now = Date.now();
    if (now - lastSfx < 45) return;
    lastSfx = now;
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

  window.JIHANKI_AUDIO = {
    start,
    setState,
    getState() {
      return {
        state: machineState,
        muted,
        foregroundCount: activeMedia.size,
        targetVolume: targetVolume(),
      };
    },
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
    suppressForPanel,
    stop() {
      loop.pause();
      requested = false;
    },
  };
  document.addEventListener("pointerdown", start, {
    passive: true,
    once: true,
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && requested && loop.paused && !muted) start();
  });
})();
