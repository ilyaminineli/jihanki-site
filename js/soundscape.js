/* Semi-automatic field mixer for the JIHANKI sound archive. */
(function () {
  "use strict";

  const AUDIO_EXT = /\.(mp3|wav|ogg|m4a|aac|flac|opus)$/i;
  const CHANNELS = [
    { id: "air", label: "AIR", description: "Birds / rain", groups: ["Environment / weather"], enabled: true },
    { id: "voices", label: "VOICES", description: "Voices / animal traces", groups: ["Voices / animal traces"], enabled: false },
    { id: "machine", label: "MACHINE", description: "Door / alarms / signals", groups: ["Environment / contact", "Objects / signals"], enabled: true },
    { id: "tones", label: "TONES", description: "Music box / melodic fragments", groups: ["Musical fragments"], enabled: false }
  ];

  const runtimes = new WeakMap();
  const bound = new WeakSet();

  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);

  function tracks() {
    return (window.JIHANKI_ARCHIVE || []).filter(item =>
      item && item.type === "audio" && item.category === "sound" &&
      typeof item.file === "string" && AUDIO_EXT.test(item.file)
    );
  }

  function itemsFor(channel) {
    return tracks().filter(item => channel.groups.includes(String(item.group || "")));
  }

  function installationRoot(root) {
    if (!root) return null;
    if (root.matches?.(".sound-installation")) return root;
    return root.querySelector?.(".sound-installation") || null;
  }

  function runtime(root) {
    let state = runtimes.get(root);
    if (!state) {
      state = {
        running: false,
        generation: 0,
        active: new Set(),
        failed: new Set(),
        channels: new Map()
      };
      CHANNELS.forEach(channel => state.channels.set(channel.id, {
        order: [],
        index: 0,
        currentId: null,
        lastId: null,
        generation: 0
      }));
      runtimes.set(root, state);
    }
    return state;
  }

  function channelElement(root, id) {
    return installationRoot(root)?.querySelector('[data-field-channel="' + id + '"]') || null;
  }

  function enabledChannels(root) {
    return CHANNELS.filter(channel => channelElement(root, channel.id)?.querySelector("[data-field-enabled]")?.checked);
  }

  function shuffle(items, lastId) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    if (result.length > 1 && result[0].id === lastId) {
      const swap = 1 + Math.floor(Math.random() * (result.length - 1));
      [result[0], result[swap]] = [result[swap], result[0]];
    }
    return result;
  }

  function channelMarkup(channel) {
    const count = itemsFor(channel).length;
    return '<article class="field-source" data-field-channel="' + channel.id + '">' +
      '<label class="field-source-toggle">' +
      '<input type="checkbox" data-field-enabled aria-label="Include ' + esc(channel.label) + ' source"' +
      (channel.enabled ? " checked" : "") + '>' +
      '<span class="field-source-switch" aria-hidden="true"></span>' +
      '<span class="field-source-heading"><strong>' + esc(channel.label) + '</strong>' +
      '<small>' + esc(channel.description) + '</small></span></label>' +
      '<div class="field-source-detail">' +
      '<label class="field-source-level"><span>LEVEL</span>' +
      '<input type="range" min="0" max="100" value="28" style="--field-progress:28%" data-field-volume aria-label="' + esc(channel.label) + ' source level" aria-valuetext="28 percent">' +
      '<output data-field-level>28%</output></label>' +
      '<span class="field-source-current" data-field-current>' + count + ' RECORDINGS / AUTO</span>' +
      '</div><audio data-field-audio preload="none" hidden></audio></article>';
  }

  function render() {
    const count = tracks().length;
    const archive = window.JIHANKI_LISTENING_ROOM?.render() ||
      '<section class="listening-room"><p>Archive Listening is unavailable.</p></section>';
    return '<div class="sound-suite">' +
      '<section class="sound-installation" aria-labelledby="sound-lab-heading">' +
      '<header class="sound-section-heading">' +
      '<span class="sound-section-kicker">SOUND LAB / FIELD MIX</span>' +
      '<h2 id="sound-lab-heading">Field mix</h2>' +
      '<p class="sound-lab-explainer">Choose a few kinds of sound. JIHANKI selects the recordings and lets each source move through its own shuffled sequence.</p>' +
      '</header>' +
      '<section class="field-mix" aria-label="Automatic field mix">' +
      '<div class="field-mix-head"><span>FIELD SOURCES</span><span>' + count + ' RECORDINGS</span></div>' +
      '<div class="field-source-grid">' + CHANNELS.map(channelMarkup).join("") + '</div>' +
      '<div class="field-mix-actions">' +
      '<button type="button" data-install-action="start">MAKE A MIX</button>' +
      '<button type="button" data-install-action="stop" disabled>STOP</button>' +
      '</div>' +
      '<p class="field-mix-status" data-install-status role="status" aria-live="polite">AIR and MACHINE are ready. Add or remove source families, then make a mix.</p>' +
      '</section>' +
      '</section>' +
      archive +
      '</div>';
  }

  function setStatus(root, message) {
    const target = installationRoot(root)?.querySelector("[data-install-status]");
    if (target) target.textContent = message;
  }

  function setCurrent(root, id, message) {
    const target = channelElement(root, id)?.querySelector("[data-field-current]");
    if (target) target.textContent = message;
  }

  function updateControls(root) {
    const scope = installationRoot(root);
    if (!scope) return;
    const state = runtime(scope);
    const startButton = scope.querySelector('[data-install-action="start"]');
    const stopButton = scope.querySelector('[data-install-action="stop"]');
    if (startButton) {
      startButton.disabled = state.running || enabledChannels(scope).length === 0;
      startButton.textContent = state.running ? "MIX RUNNING" : "MAKE A MIX";
    }
    if (stopButton) stopButton.disabled = !state.running;
  }

  function setChannelVolume(root, id) {
    const channel = channelElement(root, id);
    const audio = channel?.querySelector("[data-field-audio]");
    const input = channel?.querySelector("[data-field-volume]");
    const output = channel?.querySelector("[data-field-level]");
    if (!channel || !input) return;
    const value = Math.max(0, Math.min(100, Number(input.value)));
    const rounded = Math.round(value);
    if (audio) audio.volume = rounded / 100;
    if (output) output.textContent = rounded + "%";
    input.style.setProperty("--field-progress", rounded + "%");
    input.setAttribute("aria-valuetext", rounded + " percent");
  }

  function stopChannel(root, id) {
    const scope = installationRoot(root);
    const state = runtime(scope);
    const channelState = state.channels.get(id);
    const channel = channelElement(scope, id);
    const audio = channel?.querySelector("[data-field-audio]");
    if (!audio || !channelState) return;
    channelState.generation += 1;
    try { audio.pause(); audio.currentTime = 0; } catch (_) { }
    audio.removeAttribute("src");
    audio.load();
    state.active.delete(id);
    state.failed.delete(id);
    channelState.currentId = null;
    setCurrent(scope, id, itemsFor(CHANNELS.find(entry => entry.id === id)).length + " RECORDINGS / AUTO");
  }

  function stop(root, quiet) {
    const scope = installationRoot(root);
    if (!scope) return;
    const state = runtime(scope);
    state.running = false;
    state.generation += 1;
    CHANNELS.forEach(channel => stopChannel(scope, channel.id));
    updateControls(scope);
    if (!quiet) setStatus(scope, "Mix stopped.");
  }

  function updateStatus(root) {
    const scope = installationRoot(root);
    if (!scope) return;
    const state = runtime(scope);
    const active = state.active.size;
    const enabled = enabledChannels(scope).length;
    if (state.failed.size) {
      setStatus(scope, active
        ? active + " source families playing. " + state.failed.size + " could not be loaded."
        : "The selected recordings could not be loaded. Check the source files.");
    } else if (active) {
      setStatus(scope, "Playing " + active + " of " + enabled + " selected source families.");
    } else if (state.running) {
      setStatus(scope, "Starting the selected source families.");
    } else {
      setStatus(scope, enabled + (enabled === 1 ? " source family ready." : " source families ready."));
    }
  }

  function advance(root, channelId, generation) {
    const scope = installationRoot(root);
    const state = runtime(scope);
    const channel = CHANNELS.find(entry => entry.id === channelId);
    const channelState = state.channels.get(channelId);
    const element = channelElement(scope, channelId);
    const enabled = element?.querySelector("[data-field-enabled]")?.checked;
    if (!channel || !channelState || !state.running || state.generation !== generation ||
      channelState.generation !== generation || !enabled) return;

    channelState.index += 1;
    if (channelState.index >= channelState.order.length) {
      channelState.order = shuffle(itemsFor(channel), channelState.lastId);
      channelState.index = 0;
    }
    playChannel(scope, channelId, generation);
  }

  function playChannel(root, channelId, generation) {
    const scope = installationRoot(root);
    const state = runtime(scope);
    const channel = CHANNELS.find(entry => entry.id === channelId);
    const channelState = state.channels.get(channelId);
    const element = channelElement(scope, channelId);
    const audio = element?.querySelector("[data-field-audio]");
    const enabled = element?.querySelector("[data-field-enabled]")?.checked;
    if (!channel || !channelState || !audio || !state.running ||
      state.generation !== generation || channelState.generation !== generation || !enabled) return false;

    const item = channelState.order[channelState.index];
    if (!item) {
      state.failed.add(channelId);
      setCurrent(scope, channelId, "NO RECORDING AVAILABLE");
      updateStatus(scope);
      return false;
    }

    const level = element.querySelector("[data-field-volume]");
    audio.volume = Math.max(0, Math.min(100, Number(level?.value ?? 28))) / 100;
    audio.loop = false;
    audio.src = item.file;
    channelState.currentId = item.id;
    channelState.lastId = item.id;
    setCurrent(scope, channelId, item.title || "UNTITLED RECORDING");

    try {
      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise.then(() => {
          if (state.generation !== generation || channelState.generation !== generation ||
            channelState.currentId !== item.id || !state.running) return;
          state.failed.delete(channelId);
          state.active.add(channelId);
          updateStatus(scope);
        }).catch(() => {
          if (state.generation !== generation || channelState.generation !== generation ||
            channelState.currentId !== item.id || !state.running) return;
          state.active.delete(channelId);
          state.failed.add(channelId);
          setCurrent(scope, channelId, "SOURCE UNAVAILABLE");
          updateStatus(scope);
        });
      } else {
        state.active.add(channelId);
        state.failed.delete(channelId);
        updateStatus(scope);
      }
    } catch (_) {
      state.active.delete(channelId);
      state.failed.add(channelId);
      setCurrent(scope, channelId, "SOURCE UNAVAILABLE");
      updateStatus(scope);
    }
    return true;
  }

  function start(root) {
    const scope = installationRoot(root);
    if (!scope) return 0;
    const selected = enabledChannels(scope);
    if (!selected.length) {
      setStatus(scope, "Choose at least one source family before making a mix.");
      return 0;
    }

    window.JIHANKI_LISTENING_ROOM?.stop?.(document, true);
    stop(scope, true);
    const state = runtime(scope);
    state.running = true;
    state.generation += 1;
    const generation = state.generation;
    state.active.clear();
    state.failed.clear();

    CHANNELS.forEach(channel => {
      const channelState = state.channels.get(channel.id);
      channelState.order = [];
      channelState.index = 0;
      if (!selected.some(entry => entry.id === channel.id)) return;
      channelState.order = shuffle(itemsFor(channel), channelState.lastId);
      channelState.generation = generation;
      if (!channelState.order.length) {
        state.failed.add(channel.id);
        setCurrent(scope, channel.id, "NO RECORDINGS IN THIS SOURCE");
        return;
      }
      playChannel(scope, channel.id, generation);
    });

    updateControls(scope);
    updateStatus(scope);
    return state.active.size;
  }

  function bind(root) {
    const scope = installationRoot(root);
    if (!scope || bound.has(scope)) return false;
    bound.add(scope);
    const state = runtime(scope);

    CHANNELS.forEach(channel => setChannelVolume(scope, channel.id));

    scope.querySelectorAll("[data-field-audio]").forEach(audio => {
      const channel = audio.closest("[data-field-channel]");
      const channelId = channel?.dataset.fieldChannel;
      if (!channelId) return;
      audio.addEventListener("ended", () => {
        const channelState = state.channels.get(channelId);
        if (!state.running || !channelState || !channelState.currentId) return;
        advance(scope, channelId, channelState.generation);
      });
      audio.addEventListener("error", () => {
        const channelState = state.channels.get(channelId);
        const enabled = channel?.querySelector("[data-field-enabled]")?.checked;
        if (!state.running || !enabled || !channelState ||
          channelState.generation !== state.generation || !channelState.currentId) return;
        state.active.delete(channelId);
        state.failed.add(channelId);
        setCurrent(scope, channelId, "SOURCE ERROR");
        updateStatus(scope);
      });
    });

    scope.addEventListener("click", event => {
      const action = event.target.closest?.("[data-install-action]");
      if (!action || !scope.contains(action)) return;
      if (action.dataset.installAction === "start") start(scope);
      else if (action.dataset.installAction === "stop") stop(scope, false);
    });

    scope.addEventListener("change", event => {
      const toggle = event.target.closest?.("[data-field-enabled]");
      if (!toggle || !scope.contains(toggle)) return;
      const channel = toggle.closest("[data-field-channel]");
      const id = channel?.dataset.fieldChannel;
      if (!id) return;
      if (state.running) {
        if (toggle.checked) {
          const channelConfig = CHANNELS.find(entry => entry.id === id);
          const channelState = state.channels.get(id);
          channelState.generation = state.generation;
          channelState.order = shuffle(itemsFor(channelConfig), channelState.lastId);
          channelState.index = 0;
          playChannel(scope, id, state.generation);
        } else {
          stopChannel(scope, id);
          if (!enabledChannels(scope).length) {
            stop(scope, true);
            setStatus(scope, "No source families selected. Choose one to make a mix.");
          }
        }
      }
      updateControls(scope);
      updateStatus(scope);
    });

    scope.addEventListener("input", event => {
      const volume = event.target.closest?.("[data-field-volume]");
      if (!volume || !scope.contains(volume)) return;
      const id = volume.closest("[data-field-channel]")?.dataset.fieldChannel;
      if (id) setChannelVolume(scope, id);
    });

    window.JIHANKI_AUDIO?.bindMedia(scope);
    updateControls(scope);
    return true;
  }

  function dispose(root) {
    stop(root, true);
  }

  function getState(root) {
    const scope = installationRoot(root);
    if (!scope) return { running: false, activeIds: [], failedIds: [] };
    const state = runtime(scope);
    return {
      running: state.running,
      activeIds: [...state.active],
      failedIds: [...state.failed]
    };
  }

  window.JIHANKI_SOUNDSCAPE = { tracks, render, bind, start, stop, dispose, getState };
})();