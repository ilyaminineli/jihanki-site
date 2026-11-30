/* Field-recording mixer for the JIHANKI sound archive. */
(function () {
  "use strict";

  const AUDIO_EXT = /\.(mp3|wav|ogg|m4a|aac|flac|opus)$/i;
  const runtimes = new WeakMap();
  const trackStates = new WeakMap();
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

  function installationRoot(root) {
    if (!root) return null;
    if (root.matches?.(".sound-installation")) return root;
    return root.querySelector?.(".sound-installation") || null;
  }

  function runtime(root) {
    let state = runtimes.get(root);
    if (!state) {
      state = { running: false, generation: 0, selectedIds: [], active: new Set(), failed: new Set() };
      runtimes.set(root, state);
    }
    return state;
  }

  function trackState(audio) {
    let state = trackStates.get(audio);
    if (!state) {
      state = { generation: 0 };
      trackStates.set(audio, state);
    }
    return state;
  }

  function groupedTracks() {
    const groups = new Map();
    tracks().forEach(item => {
      const label = String(item.group || "UNSORTED RECORDINGS");
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(item);
    });
    return [...groups.entries()].map(([label, items]) => ({ label, items }));
  }

  function renderSource(item) {
    return '<li class="field-source-item">' +
      '<div class="field-source-copy"><strong>' + esc(item.title || "UNTITLED RECORDING") + '</strong>' +
      '<small>' + esc(item.description || item.date || "") + '</small></div>' +
      '<button type="button" data-install-add="' + esc(item.id) + '" aria-pressed="false">ADD</button>' +
      '</li>';
  }

  function renderGroup(group, index) {
    const count = group.items.length;
    return '<details class="field-source-group"' + (index === 0 ? " open" : "") + '>' +
      '<summary><span>' + esc(group.label) + '</span><small>' + count + (count === 1 ? " RECORDING" : " RECORDINGS") + '</small></summary>' +
      '<ul class="field-source-list">' + group.items.map(renderSource).join("") + '</ul>' +
      '</details>';
  }

  function render() {
    const list = tracks();
    const groups = groupedTracks();
    const archive = window.JIHANKI_LISTENING_ROOM?.render() ||
      '<section class="listening-room"><p>Archive Listening is unavailable.</p></section>';
    return '<div class="sound-suite">' +
      '<section class="sound-installation" aria-labelledby="sound-lab-heading">' +
      '<header class="sound-section-heading">' +
      '<span class="sound-section-kicker">SOUND LAB / FIELD MIX</span>' +
      '<h2 id="sound-lab-heading">Field mix</h2>' +
      '<p class="sound-lab-explainer">Choose recordings from the archive and let them play together. Each source keeps its own level.</p>' +
      '</header>' +
      '<section class="field-mix" aria-label="Current mix">' +
      '<div class="field-mix-head"><span>YOUR MIX</span><span data-install-count>NO SOURCES</span></div>' +
      '<div class="field-mix-layers" data-install-layers></div>' +
      '<p class="field-mix-empty" data-install-empty>Nothing in the mix yet. Add a recording from the list below.</p>' +
      '<div class="field-mix-actions">' +
      '<button type="button" data-install-action="start" disabled>PLAY MIX</button>' +
      '<button type="button" data-install-action="stop" disabled>STOP</button>' +
      '<button type="button" data-install-action="clear" disabled>CLEAR</button>' +
      '</div>' +
      '<p class="field-mix-status" data-install-status role="status" aria-live="polite">Choose a recording to begin.</p>' +
      '</section>' +
      '<section class="field-source-collection" aria-label="Available sound recordings">' +
      '<div class="field-source-heading"><span>RECORDINGS</span><small>' + list.length + ' SOURCES</small></div>' +
      '<div class="field-source-groups">' + groups.map(renderGroup).join("") + '</div>' +
      '</section>' +
      '</section>' +
      archive +
      '</div>';
  }

  function rows(root) {
    return [...(installationRoot(root)?.querySelectorAll(".field-mix-layer") || [])];
  }

  function selectedRows(root) {
    return rows(root);
  }

  function setStatus(root, message) {
    const target = installationRoot(root)?.querySelector("[data-install-status]");
    if (target) target.textContent = message;
  }

  function updateSourceButtons(root) {
    const state = runtime(root);
    const selected = new Set(state.selectedIds);
    root.querySelectorAll("[data-install-add]").forEach(button => {
      const added = selected.has(button.dataset.installAdd);
      button.setAttribute("aria-pressed", String(added));
      button.textContent = added ? "IN MIX" : "ADD";
      button.disabled = added;
    });
  }

  function updateControls(root) {
    const state = runtime(root);
    const count = state.selectedIds.length;
    const countNode = root.querySelector("[data-install-count]");
    const empty = root.querySelector("[data-install-empty]");
    const startButton = root.querySelector('[data-install-action="start"]');
    const stopButton = root.querySelector('[data-install-action="stop"]');
    const clearButton = root.querySelector('[data-install-action="clear"]');
    if (countNode) countNode.textContent = count ? count + (count === 1 ? " SOURCE" : " SOURCES") : "NO SOURCES";
    if (empty) empty.hidden = count > 0;
    if (startButton) startButton.disabled = !count || state.running;
    if (stopButton) stopButton.disabled = !state.running;
    if (clearButton) clearButton.disabled = !count;
  }

  function renderLayers(root) {
    const scope = installationRoot(root);
    if (!scope) return;
    const state = runtime(scope);
    const container = scope.querySelector("[data-install-layers]");
    if (!container) return;
    const byId = new Map(tracks().map(item => [item.id, item]));
    container.innerHTML = state.selectedIds.map((id, index) => {
      const item = byId.get(id);
      if (!item) return "";
      return '<article class="field-mix-layer" data-install-track="' + esc(item.id) + '" data-install-playing="false">' +
        '<div class="field-layer-main"><span class="field-layer-number">' + String(index + 1).padStart(2, "0") + '</span>' +
        '<div class="field-layer-copy"><strong>' + esc(item.title || "UNTITLED RECORDING") + '</strong>' +
        '<small>' + esc(item.group || "SOUND ARCHIVE") + '</small></div>' +
        '<button type="button" data-install-remove="' + esc(item.id) + '">REMOVE</button></div>' +
        '<label class="field-layer-level"><span>LEVEL</span><input type="range" min="0" max="100" value="45" data-install-volume aria-label="Level for ' + esc(item.title) + '">' +
        '<output data-install-level-output>45%</output></label>' +
        '<audio preload="none" src="' + esc(item.file) + '" hidden></audio></article>';
    }).join("");
    window.JIHANKI_AUDIO?.bindMedia(scope);
    updateSourceButtons(scope);
    updateControls(scope);
  }

  function stopTrack(root, row, rewind) {
    const audio = row?.querySelector("audio");
    if (!audio) return;
    const meta = trackState(audio);
    meta.generation += 1;
    const state = runtime(root);
    state.active.delete(row.dataset.installTrack);
    state.failed.delete(row.dataset.installTrack);
    try { audio.pause(); } catch (_) { }
    if (rewind !== false) {
      try { audio.currentTime = 0; } catch (_) { }
    }
    row.dataset.installPlaying = "false";
  }

  function updateStatus(root) {
    const scope = installationRoot(root);
    if (!scope) return;
    const state = runtime(scope);
    if (!state.running) return;
    const selected = state.selectedIds.length;
    if (state.failed.size) {
      setStatus(scope, state.active.size
        ? "Playing " + state.active.size + " sources. " + state.failed.size + " could not be loaded."
        : "None of the selected recordings could be played.");
    } else if (state.active.size) {
      setStatus(scope, "Playing " + state.active.size + " of " + selected + " selected recordings.");
    } else {
      setStatus(scope, "Starting playback.");
    }
  }

  async function playTrack(root, row, generation) {
    const state = runtime(root);
    const audio = row?.querySelector("audio");
    if (!audio || !state.running || state.generation !== generation ||
      !state.selectedIds.includes(row.dataset.installTrack)) return false;

    const meta = trackState(audio);
    const token = ++meta.generation;
    const level = row.querySelector("[data-install-volume]");
    audio.loop = true;
    audio.volume = Math.max(0, Math.min(100, Number(level?.value ?? 45))) / 100;
    try { audio.currentTime = 0; } catch (_) { }

    row.dataset.installPlaying = "pending";
    try {
      const result = audio.play();
      if (result && typeof result.then === "function") await result;
      if (meta.generation !== token) return false;
      if (!state.running || state.generation !== generation) {
        try { audio.pause(); } catch (_) { }
        return false;
      }
      state.failed.delete(row.dataset.installTrack);
      state.active.add(row.dataset.installTrack);
      row.dataset.installPlaying = "true";
      updateStatus(root);
      return true;
    } catch (_) {
      if (meta.generation !== token || state.generation !== generation) return false;
      state.active.delete(row.dataset.installTrack);
      state.failed.add(row.dataset.installTrack);
      row.dataset.installPlaying = "false";
      updateStatus(root);
      return false;
    }
  }

  async function start(root) {
    const scope = installationRoot(root);
    if (!scope) return 0;
    const state = runtime(scope);
    if (!state.selectedIds.length) {
      setStatus(scope, "Add at least one recording before starting a mix.");
      return 0;
    }

    window.JIHANKI_LISTENING_ROOM?.stop?.(document, true);
    state.running = true;
    state.generation += 1;
    const generation = state.generation;
    state.active.clear();
    state.failed.clear();
    const allRows = selectedRows(scope);
    allRows.forEach(row => stopTrack(scope, row, true));
    setStatus(scope, "Starting " + allRows.length + (allRows.length === 1 ? " recording." : " recordings."));
    updateControls(scope);
    await Promise.all(allRows.map(row => playTrack(scope, row, generation)));
    if (state.generation === generation) updateStatus(scope);
    return state.active.size;
  }

  function stop(root, quiet) {
    const scope = installationRoot(root);
    if (!scope) return;
    const state = runtime(scope);
    state.running = false;
    state.generation += 1;
    state.active.clear();
    state.failed.clear();
    rows(scope).forEach(row => stopTrack(scope, row, true));
    updateControls(scope);
    if (!quiet) setStatus(scope, "Mix stopped.");
  }

  function changeSelection(root, id, shouldAdd) {
    const scope = installationRoot(root);
    if (!scope) return;
    const item = tracks().find(entry => entry.id === id);
    if (!item) return;
    const state = runtime(scope);
    const wasRunning = state.running;
    if (wasRunning) stop(scope, true);

    if (shouldAdd && !state.selectedIds.includes(id)) {
      state.selectedIds.push(id);
    } else if (!shouldAdd) {
      state.selectedIds = state.selectedIds.filter(entry => entry !== id);
    }

    renderLayers(scope);
    if (wasRunning && state.selectedIds.length) {
      start(scope);
    } else if (!state.selectedIds.length) {
      setStatus(scope, "Nothing in the mix. Choose a recording below.");
    } else {
      setStatus(scope, state.selectedIds.length + (state.selectedIds.length === 1
        ? " source selected." : " sources selected."));
    }
  }

  function clear(root) {
    const scope = installationRoot(root);
    if (!scope) return;
    stop(scope, true);
    runtime(scope).selectedIds = [];
    renderLayers(scope);
    setStatus(scope, "Mix cleared.");
  }

  function setVolume(input) {
    const row = input?.closest(".field-mix-layer");
    const audio = row?.querySelector("audio");
    if (!audio) return;
    audio.volume = Math.max(0, Math.min(100, Number(input.value))) / 100;
    const output = row.querySelector("[data-install-level-output]");
    if (output) output.textContent = String(Math.round(Number(input.value))) + "%";
  }

  function bind(root) {
    const scope = installationRoot(root);
    if (!scope || bound.has(scope)) return false;
    bound.add(scope);
    scope.addEventListener("click", event => {
      const add = event.target.closest?.("[data-install-add]");
      if (add && scope.contains(add)) {
        changeSelection(scope, add.dataset.installAdd, true);
        return;
      }
      const remove = event.target.closest?.("[data-install-remove]");
      if (remove && scope.contains(remove)) {
        changeSelection(scope, remove.dataset.installRemove, false);
        return;
      }
      const action = event.target.closest?.("[data-install-action]");
      if (!action || !scope.contains(action)) return;
      if (action.dataset.installAction === "start") start(scope);
      else if (action.dataset.installAction === "stop") stop(scope, false);
      else if (action.dataset.installAction === "clear") clear(scope);
    });
    scope.addEventListener("input", event => {
      const level = event.target.closest?.("[data-install-volume]");
      if (level && scope.contains(level)) setVolume(level);
    });
    return true;
  }

  function dispose(root) {
    stop(root, true);
  }

  function getState(root) {
    const scope = installationRoot(root);
    if (!scope) return { running: false, selectedIds: [], activeIds: [], failedIds: [] };
    const state = runtime(scope);
    return {
      running: state.running,
      selectedIds: state.selectedIds.slice(),
      activeIds: [...state.active],
      failedIds: [...state.failed]
    };
  }

  window.JIHANKI_SOUNDSCAPE = { tracks, groupedTracks, render, bind, start, stop, dispose, getState };
})();