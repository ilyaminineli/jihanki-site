/* Semi-automatic field mixer for the JIHANKI sound archive. */
(function () {
  "use strict";

  const AUDIO_EXT = /\.(mp3|wav|ogg|m4a|aac|flac|opus)$/i;
  const CHANNELS = [
    {
      id: "air",
      label: "AIR",
      description: "Forest, roadside, shrine-route and weather textures",
      groups: [
        "Field textures / Aokigahara",
        "Field textures / Roadside",
        "Field textures / Shrine route",
        "Field textures / Weather",
      ],
      enabled: true,
      defaultLevel: 28,
    },
    {
      id: "machine",
      label: "MACHINE",
      description: "Contact, vending-machine and mechanical recordings",
      groups: [
        "Environment / contact",
        "Field effects / Vending machine",
        "Field effects / Bicycle",
      ],
      enabled: true,
      defaultLevel: 28,
    },
    {
      id: "voices",
      label: "VOICES",
      description: "Human, animal and festival field recordings",
      groups: [
        "Voices / animal traces",
        "Field effects / Uno-Misaki",
        "Field effects / Festival",
      ],
      enabled: false,
      defaultLevel: 28,
    },
    {
      id: "tones",
      label: "TONES",
      description:
        "Musical fragments, instrument recordings and possible festival sources",
      groups: [
        "Musical fragments",
        "Musical fragments / Eli",
        "Musical fragments / Saiko village festival (possible)",
      ],
      enabled: false,
      defaultLevel: 28,
    },
  ];

  const runtimes = new WeakMap();
  const bound = new WeakSet();

  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#039;",
        })[char],
    );

  function tracks() {
    const records =
      window.JIHANKI_ARCHIVE_CATALOGUE?.all?.() || window.JIHANKI_ARCHIVE || [];
    return records.filter(
      (item) =>
        item &&
        item.type === "audio" &&
        item.category === "sound" &&
        typeof item.file === "string" &&
        AUDIO_EXT.test(item.file) &&
        !item.metadata?.eventId &&
        !String(item.group || "").startsWith("JIHANKI /"),
    );
  }

  function itemsFor(channel) {
    return tracks().filter((item) =>
      channel.groups.includes(String(item.group || "")),
    );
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
        channels: new Map(),
      };
      CHANNELS.forEach((channel) =>
        state.channels.set(channel.id, {
          order: [],
          index: 0,
          currentId: null,
          lastId: null,
          generation: 0,
        }),
      );
      runtimes.set(root, state);
    }
    return state;
  }

  function channelElement(root, id) {
    return (
      installationRoot(root)?.querySelector(
        '[data-field-channel="' + id + '"]',
      ) || null
    );
  }

  function enabledChannels(root) {
    return CHANNELS.filter(
      (channel) =>
        channelElement(root, channel.id)?.querySelector("[data-field-enabled]")
          ?.checked,
    );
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
    const level = channel.defaultLevel;
    return (
      '<article class="field-source" data-field-channel="' +
      channel.id +
      '">' +
      '<label class="field-source-toggle">' +
      '<input type="checkbox" data-field-enabled aria-label="Include ' +
      esc(channel.label) +
      ' source"' +
      (channel.enabled ? " checked" : "") +
      ">" +
      '<span class="field-source-switch" aria-hidden="true"></span>' +
      '<span class="field-source-heading"><strong>' +
      esc(channel.label) +
      "</strong>" +
      "<small>" +
      esc(channel.description) +
      "</small></span></label>" +
      '<div class="field-source-detail">' +
      '<label class="field-source-level"><span>LEVEL</span>' +
      '<input type="range" min="0" max="100" value="' +
      level +
      '" style="--field-progress:28%" data-field-volume aria-label="' +
      esc(channel.label) +
      ' source level" aria-valuetext="' +
      level +
      ' percent">' +
      "<output data-field-level>" +
      level +
      "%</output></label>" +
      '<span class="field-source-current" data-field-current>' +
      count +
      " RECORDINGS / AUTO</span>" +
      '</div><audio data-field-audio preload="none" hidden></audio></article>'
    );
  }

  function eventCollectionMarkup() {
    const eventTracks = (window.JIHANKI_ARCHIVE || []).filter(
      (item) =>
        item?.metadata?.eventId ===
          "event-2026-08-15-nagahama-furusato-festival" &&
        item.type === "audio" &&
        item.file &&
        AUDIO_EXT.test(item.file),
    );
    return (
      '<section class="festival-audio" aria-labelledby="festival-audio-heading">' +
      '<header class="festival-audio-heading">' +
      '<span class="sound-section-kicker">EVENT RECORDINGS / 15 AUGUST 2026</span>' +
      '<h3 id="festival-audio-heading">Nagahama Furusato Festival</h3>' +
      "<p>Three recordings from the festival: two songs and a spoken story. Preserved as event listening, not used as anonymous mixer material.</p>" +
      "</header>" +
      (eventTracks.length
        ? '<div class="festival-audio-list">' +
          eventTracks
            .map(
              (item, index) =>
                '<article class="festival-audio-track" data-festival-track="' +
                esc(item.id) +
                '">' +
                '<span class="festival-audio-number">' +
                String(index + 1).padStart(2, "0") +
                "</span>" +
                "<div><strong>" +
                esc(item.title) +
                "</strong><small>" +
                esc(item.description) +
                "</small></div>" +
                '<button type="button" data-festival-play="' +
                esc(item.id) +
                '" aria-pressed="false">PLAY</button>' +
                "</article>",
            )
            .join("") +
          "</div>"
        : '<p class="listening-empty">Festival recordings are not catalogued yet.</p>') +
      '<audio data-festival-audio preload="none" hidden></audio>' +
      '<p class="festival-audio-status" data-festival-status role="status" aria-live="polite">Select a recording to listen.</p>' +
      "</section>"
    );
  }

  function render() {
    const count = CHANNELS.reduce(
      (sum, channel) => sum + itemsFor(channel).length,
      0,
    );
    const archive =
      window.JIHANKI_LISTENING_ROOM?.render() ||
      '<section class="listening-room"><p>Archive Listening is unavailable.</p></section>';
    return (
      '<div class="sound-suite">' +
      '<section class="sound-installation" aria-labelledby="sound-lab-heading">' +
      '<header class="sound-section-heading">' +
      '<span class="sound-section-kicker">SOUND LAB / FIELD MIX</span>' +
      '<h2 id="sound-lab-heading">Field mix</h2>' +
      '<p class="sound-lab-explainer">Choose source families, not individual files. JIHANKI moves through a shuffled set of field recordings while keeping each layer independent.</p>' +
      "</header>" +
      '<section class="field-mix" aria-label="Automatic field mix">' +
      '<div class="field-mix-head"><span>FIELD SOURCES</span><span>' +
      count +
      " RECORDINGS</span></div>" +
      '<div class="field-source-grid">' +
      CHANNELS.map(channelMarkup).join("") +
      "</div>" +
      '<div class="field-mix-actions">' +
      '<button type="button" data-install-action="start">MAKE A MIX</button>' +
      '<button type="button" data-install-action="stop" disabled>STOP</button>' +
      "</div>" +
      '<p class="field-mix-status" data-install-status role="status" aria-live="polite">AIR and MACHINE are ready. Add another source family or make a mix.</p>' +
      "</section>" +
      "</section>" +
      eventCollectionMarkup() +
      archive +
      "</div>"
    );
  }

  function setStatus(root, message) {
    const target = installationRoot(root)?.querySelector(
      "[data-install-status]",
    );
    if (target) target.textContent = message;
  }

  function setCurrent(root, id, message) {
    const target = channelElement(root, id)?.querySelector(
      "[data-field-current]",
    );
    if (target) target.textContent = message;
  }

  function updateControls(root) {
    const scope = installationRoot(root);
    if (!scope) return;
    const state = runtime(scope);
    const startButton = scope.querySelector('[data-install-action="start"]');
    const stopButton = scope.querySelector('[data-install-action="stop"]');
    if (startButton) {
      startButton.disabled =
        state.running || enabledChannels(scope).length === 0;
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
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch (_) {}
    audio.removeAttribute("src");
    audio.load();
    state.active.delete(id);
    state.failed.delete(id);
    channelState.currentId = null;
    const config = CHANNELS.find((entry) => entry.id === id);
    setCurrent(scope, id, itemsFor(config).length + " RECORDINGS / AUTO");
  }

  function stop(root, quiet) {
    const scope = installationRoot(root);
    if (!scope) return;
    const state = runtime(scope);
    state.running = false;
    state.generation += 1;
    CHANNELS.forEach((channel) => stopChannel(scope, channel.id));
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
      setStatus(
        scope,
        active
          ? active +
              " source families playing. " +
              state.failed.size +
              " could not be loaded."
          : "The selected recordings could not be loaded. Check the source files.",
      );
    } else if (active) {
      setStatus(
        scope,
        "Playing " + active + " of " + enabled + " selected source families.",
      );
    } else if (state.running) {
      setStatus(scope, "Starting the selected source families.");
    } else {
      setStatus(
        scope,
        enabled +
          (enabled === 1 ? " source family ready." : " source families ready."),
      );
    }
  }

  function advance(root, channelId, generation) {
    const scope = installationRoot(root);
    const state = runtime(scope);
    const channel = CHANNELS.find((entry) => entry.id === channelId);
    const channelState = state.channels.get(channelId);
    const element = channelElement(scope, channelId);
    const enabled = element?.querySelector("[data-field-enabled]")?.checked;
    if (
      !channel ||
      !channelState ||
      !state.running ||
      state.generation !== generation ||
      channelState.generation !== generation ||
      !enabled
    )
      return;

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
    const channel = CHANNELS.find((entry) => entry.id === channelId);
    const channelState = state.channels.get(channelId);
    const element = channelElement(scope, channelId);
    const audio = element?.querySelector("[data-field-audio]");
    const enabled = element?.querySelector("[data-field-enabled]")?.checked;
    if (
      !channel ||
      !channelState ||
      !audio ||
      !state.running ||
      state.generation !== generation ||
      channelState.generation !== generation ||
      !enabled
    )
      return false;

    const item = channelState.order[channelState.index];
    if (!item) {
      state.failed.add(channelId);
      setCurrent(scope, channelId, "NO RECORDING AVAILABLE");
      updateStatus(scope);
      return false;
    }

    const level = element.querySelector("[data-field-volume]");
    audio.volume =
      Math.max(0, Math.min(100, Number(level?.value ?? channel.defaultLevel))) /
      100;
    audio.loop = false;
    audio.src = item.file;
    channelState.currentId = item.id;
    channelState.lastId = item.id;
    setCurrent(scope, channelId, item.title || "UNTITLED RECORDING");

    try {
      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise
          .then(() => {
            if (
              state.generation !== generation ||
              channelState.generation !== generation ||
              channelState.currentId !== item.id ||
              !state.running
            )
              return;
            state.failed.delete(channelId);
            state.active.add(channelId);
            updateStatus(scope);
          })
          .catch(() => {
            if (
              state.generation !== generation ||
              channelState.generation !== generation ||
              channelState.currentId !== item.id ||
              !state.running
            )
              return;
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
      setStatus(
        scope,
        "Choose at least one source family before making a mix.",
      );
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

    CHANNELS.forEach((channel) => {
      const channelState = state.channels.get(channel.id);
      channelState.order = [];
      channelState.index = 0;
      if (!selected.some((entry) => entry.id === channel.id)) return;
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
    window.JIHANKI_EVENTS?.record("field-mix-started", {
      sources: selected.map((channel) => channel.id),
    });
    return state.active.size;
  }

  function bindFestival(scope) {
    const section = scope.querySelector(".festival-audio");
    if (!section || section.dataset.bound === "true") return;
    section.dataset.bound = "true";
    const audio = section.querySelector("[data-festival-audio]");
    const status = section.querySelector("[data-festival-status]");
    if (!audio) return;

    function stopFestival() {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (_) {}
      audio.removeAttribute("src");
      audio.load();
      section
        .querySelectorAll("[data-festival-play]")
        .forEach((button) => button.setAttribute("aria-pressed", "false"));
    }

    section.addEventListener("click", (event) => {
      const button = event.target.closest?.("[data-festival-play]");
      if (!button || !section.contains(button)) return;
      const item = (window.JIHANKI_ARCHIVE || []).find(
        (record) => record.id === button.dataset.festivalPlay,
      );
      if (!item?.file) return;
      const sameTrack = audio.dataset.trackId === item.id;
      if (sameTrack && !audio.paused) {
        audio.pause();
        if (status) status.textContent = "Paused " + item.title + ".";
        button.setAttribute("aria-pressed", "false");
        return;
      }
      window.JIHANKI_SOUNDSCAPE?.stop?.(document, true);
      window.JIHANKI_LISTENING_ROOM?.stop?.(document, true);
      stopFestival();
      audio.src = item.file;
      audio.dataset.trackId = item.id;
      audio.volume = 0.85;
      audio.load();
      const promise = audio.play();
      if (status) status.textContent = "Playing " + item.title + ".";
      button.setAttribute("aria-pressed", "true");
      if (promise?.catch)
        promise.catch(() => {
          if (status)
            status.textContent =
              "Playback could not start. Select PLAY to try again.";
          button.setAttribute("aria-pressed", "false");
        });
    });
    audio.addEventListener("ended", stopFestival);
    audio.addEventListener("error", () => {
      if (status) status.textContent = "This recording could not be loaded.";
      stopFestival();
    });
  }

  function bind(root) {
    const scope = installationRoot(root);
    if (!scope || bound.has(scope)) return false;
    bound.add(scope);
    const state = runtime(scope);

    CHANNELS.forEach((channel) => setChannelVolume(scope, channel.id));
    bindFestival(scope.parentElement || scope);

    scope.querySelectorAll("[data-field-audio]").forEach((audio) => {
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
        if (
          !state.running ||
          !enabled ||
          !channelState ||
          channelState.generation !== state.generation ||
          !channelState.currentId
        )
          return;
        state.active.delete(channelId);
        state.failed.add(channelId);
        setCurrent(scope, channelId, "SOURCE ERROR");
        updateStatus(scope);
      });
    });

    scope.addEventListener("click", (event) => {
      const action = event.target.closest?.("[data-install-action]");
      if (!action || !scope.contains(action)) return;
      if (action.dataset.installAction === "start") start(scope);
      else if (action.dataset.installAction === "stop") {
        stop(scope, false);
        window.JIHANKI_EVENTS?.record("field-mix-stopped", {});
      }
    });

    scope.addEventListener("change", (event) => {
      const toggle = event.target.closest?.("[data-field-enabled]");
      if (!toggle || !scope.contains(toggle)) return;
      const channel = toggle.closest("[data-field-channel]");
      const id = channel?.dataset.fieldChannel;
      if (!id) return;
      if (state.running) {
        if (toggle.checked) {
          const channelConfig = CHANNELS.find((entry) => entry.id === id);
          const channelState = state.channels.get(id);
          channelState.generation = state.generation;
          channelState.order = shuffle(
            itemsFor(channelConfig),
            channelState.lastId,
          );
          channelState.index = 0;
          playChannel(scope, id, state.generation);
        } else {
          stopChannel(scope, id);
          if (!enabledChannels(scope).length) {
            stop(scope, true);
            setStatus(
              scope,
              "No source families selected. Choose one to make a mix.",
            );
          }
        }
      }
      updateControls(scope);
      updateStatus(scope);
    });

    scope.addEventListener("input", (event) => {
      const volume = event.target.closest?.("[data-field-volume]");
      if (!volume || !scope.contains(volume)) return;
      const id = volume.closest("[data-field-channel]")?.dataset.fieldChannel;
      if (id) setChannelVolume(scope, id);
    });

    window.JIHANKI_AUDIO?.bindMedia(scope.parentElement || scope);
    updateControls(scope);
    return true;
  }

  function dispose(root) {
    const scope = installationRoot(root);
    if (scope) {
      stop(scope, true);
      const festival = scope.parentElement?.querySelector(
        ".festival-audio audio",
      );
      if (festival) {
        try {
          festival.pause();
        } catch (_) {}
        festival.removeAttribute("src");
        festival.load();
      }
    }
  }

  function getState(root) {
    const scope = installationRoot(root);
    if (!scope) return { running: false, activeIds: [], failedIds: [] };
    const state = runtime(scope);
    return {
      running: state.running,
      activeIds: [...state.active],
      failedIds: [...state.failed],
    };
  }

  window.JIHANKI_SOUNDSCAPE = {
    tracks,
    render,
    bind,
    start,
    stop,
    dispose,
    getState,
  };
})();
