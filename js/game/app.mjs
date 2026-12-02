import {
  validateWorld,
  createInitialState,
  applySpotAction,
  returnToCabinet,
  inspectInventoryObject,
  recordImpression,
  setGameSetting,
  getQuestProgress,
} from "./core.mjs";
import {
  loadSave,
  saveState,
  exportSave,
  importSave,
  resetSave,
  RECOVERY_KEY,
} from "./save.mjs";

const $ = (selector) => document.querySelector(selector);
const worldUrl = new URL("../../data/game/world.json", import.meta.url);
const ui = {
  start: $("#start-screen"),
  begin: $("#begin-game"),
  game: $("#game-interface"),
  stage: $("#scene-stage"),
  art: $("#scene-art"),
  hotspots: $("#hotspot-layer"),
  title: $("#scene-title"),
  subtitle: $("#scene-subtitle"),
  description: $("#scene-description"),
  layer: $("#scene-layer-label"),
  message: $("#interaction-message"),
  quest: $("#quest-status"),
  return: $("#return-cabinet"),
  wait: $("#wait-action"),
  mute: $("#mute-toggle"),
  motion: $("#motion-toggle"),
  inventoryToggle: $("#inventory-toggle"),
  notebookToggle: $("#notebook-toggle"),
  inventoryPanel: $("#inventory-panel"),
  notebookPanel: $("#notebook-panel"),
  inventoryList: $("#inventory-list"),
  notebookList: $("#notebook-list"),
  inventoryCount: $("#inventory-count"),
  notebookCount: $("#notebook-count"),
  noteForm: $("#field-note-form"),
  note: $("#field-note"),
  export: $("#export-save"),
  import: $("#import-save"),
  importFile: $("#import-file"),
  reset: $("#reset-save"),
  recordOverlay: $("#record-overlay"),
  recordBody: $("#record-panel-body"),
  recordClose: $("#record-close"),
};

let world;
let archive = [];
let state;
let storage;
let started = false;
let currentPanel = null;
let lastHotspotIndex = -1;
let saveReadOnly = false;
let persistentStorage = true;

function memoryStorage() {
  const values = new Map();
  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    },
    removeItem(key) {
      values.delete(key);
    },
  };
}

function tell(message) {
  ui.message.textContent = String(message || "");
}

function persist() {
  if (saveReadOnly) {
    tell(
      "A save from a newer version is preserved. This session is read-only; export it or explicitly reset this game before saving new progress.",
    );
    return;
  }
  try {
    state = saveState(storage, state);
  } catch (_) {
    tell(
      "This browser could not save the game. You can still explore, but progress may not survive a reload.",
    );
  }
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = String(text);
  return node;
}

function buildEnvironment(scene) {
  ui.art.replaceChildren();
  ui.art.dataset.environment = scene.environment;
  if (scene.environment === "cabinet-forecourt") {
    const image = element("img", "cabinet-world-art");
    image.src = "./assets/jihanki_main.png";
    image.alt =
      "The JIHANKI vending machine cabinet, forming the centre of the forecourt.";
    image.draggable = false;
    ui.art.append(image);
    return;
  }
  const architecture = element("div", "channel-architecture");
  architecture.append(
    element("div", "channel-relay"),
    element("div", "channel-pipe"),
    element("div", "channel-slot"),
  );
  ui.art.append(architecture);
}

function renderHotspots(scene) {
  ui.hotspots.replaceChildren();
  scene.spots.forEach((spot, index) => {
    const button = element("button", "game-hotspot");
    button.type = "button";
    button.style.left = spot.position.x + "%";
    button.style.top = spot.position.y + "%";
    button.setAttribute("aria-label", spot.label);
    button.dataset.spotId = spot.id;
    button.append(
      element("span", "hotspot-dot", "·"),
      element("span", "hotspot-label", spot.label),
    );
    button.addEventListener("click", () => interact(spot));
    ui.hotspots.append(button);
    if (index === lastHotspotIndex) button.dataset.lastFocus = "true";
  });
  if (started && lastHotspotIndex >= 0) {
    ui.hotspots
      .querySelectorAll("button.game-hotspot")
      [lastHotspotIndex]?.focus();
  }
}

function renderQuest() {
  const quest = world.quests[0];
  const progress = getQuestProgress(world, state, quest.id);
  if (!progress || progress.status === "locked") {
    ui.quest.textContent =
      "No task is required here. The internal channel can be explored at your own pace.";
    return;
  }
  if (progress.status === "complete") {
    ui.quest.textContent =
      "The Three Marks — recorded. A small rubbing is now in your pocket.";
    return;
  }
  ui.quest.textContent =
    "The Three Marks — " +
    progress.completed +
    " of " +
    progress.total +
    " traces noticed. Compare them when they make sense.";
}

function renderInventory() {
  ui.inventoryList.replaceChildren();
  ui.inventoryCount.textContent = String(state.inventoryObjectIds.length);
  if (!state.inventoryObjectIds.length) {
    ui.inventoryList.append(
      element("p", "empty-note", "Nothing is being carried."),
    );
    return;
  }
  for (const id of state.inventoryObjectIds) {
    const object = world.objects.find((item) => item.id === id);
    if (!object) continue;
    const row = element("article", "object-row");
    row.append(element("strong", "", object.name));
    row.append(element("p", "", object.description));
    const inspect = element(
      "button",
      "",
      state.inspectedObjectIds.includes(id)
        ? "INSPECT AGAIN"
        : "INSPECT OBJECT",
    );
    inspect.type = "button";
    inspect.addEventListener("click", () => {
      const result = inspectInventoryObject(state, id, world);
      state = result.state;
      persist();
      tell(result.message);
      renderInventory();
    });
    row.append(inspect);
    ui.inventoryList.append(row);
  }
}

function renderNotebook() {
  ui.notebookList.replaceChildren();
  ui.notebookCount.textContent = String(state.notebookEntries.length);
  if (!state.notebookEntries.length) {
    ui.notebookList.append(
      element(
        "p",
        "empty-note",
        "No field notes yet. Discoveries and short impressions will appear here.",
      ),
    );
    return;
  }
  for (const entry of [...state.notebookEntries].reverse()) {
    const row = element("article", "notebook-entry");
    row.append(
      element(
        "span",
        "entry-meta",
        entry.type.toUpperCase() + " / " + entry.truthLayer.toUpperCase(),
      ),
    );
    row.append(element("p", "", entry.text));
    ui.notebookList.append(row);
  }
}

function renderSettings() {
  const muted = Boolean(window.JIHANKI_AUDIO?.isMuted?.());
  ui.mute.setAttribute("aria-pressed", String(muted));
  ui.mute.textContent = muted ? "SOUND / OFF" : "SOUND / ON";
  ui.motion.setAttribute("aria-pressed", String(state.settings.reducedMotion));
  ui.motion.textContent = state.settings.reducedMotion
    ? "MOTION / REDUCED"
    : "MOTION / ON";
  document.body.classList.toggle("reduce-motion", state.settings.reducedMotion);
}

function renderScene() {
  const scene =
    world.scenes.find((item) => item.id === state.currentSceneId) ||
    world.scenes[0];
  ui.stage.dataset.scene = scene.id;
  ui.title.textContent = scene.title;
  ui.subtitle.textContent = scene.subtitle || scene.layer.toUpperCase();
  ui.description.textContent = scene.description;
  ui.layer.textContent =
    scene.layer.toUpperCase() + " / " + scene.truthLayer.toUpperCase();
  buildEnvironment(scene);
  renderHotspots(scene);
  renderQuest();
  renderInventory();
  renderNotebook();
  renderSettings();
}

function showPanel(name) {
  currentPanel = currentPanel === name ? null : name;
  ui.inventoryPanel.hidden = currentPanel !== "inventory";
  ui.notebookPanel.hidden = currentPanel !== "notebook";
  if (currentPanel === "inventory") renderInventory();
  if (currentPanel === "notebook") renderNotebook();
}

function openArchiveRecord(recordId) {
  const record = archive.find((item) => String(item.id) === String(recordId));
  if (!record) {
    tell(
      "The source record is not available in the current archive catalogue.",
    );
    return;
  }
  ui.recordBody.replaceChildren();
  ui.recordBody.append(
    element("p", "record-meta", "DOCUMENTARY SOURCE / " + record.id),
  );
  const recordTitle = element(
    "h2",
    "",
    record.title || "Untitled archive record",
  );
  recordTitle.id = "record-title";
  ui.recordBody.append(recordTitle);
  if (record.file || record.image) {
    const image = element("img");
    image.src =
      "./" + String(record.file || record.image).replace(/^\.?\//, "");
    image.alt = record.title || "Archive source image";
    image.loading = "lazy";
    ui.recordBody.append(image);
  }
  ui.recordBody.append(
    element(
      "p",
      "",
      record.description ||
        "No additional description is supplied in the catalogue.",
    ),
  );
  ui.recordBody.append(
    element(
      "p",
      "record-meta",
      "SOURCE ID RETAINED / ARCHIVE DATA IS NOT COPIED INTO GAME STATE",
    ),
  );
  ui.recordOverlay.hidden = false;
  ui.recordClose.focus();
}

function closeRecord() {
  ui.recordOverlay.hidden = true;
  const buttons = [...ui.hotspots.querySelectorAll("button.game-hotspot")];
  if (lastHotspotIndex >= 0 && buttons[lastHotspotIndex])
    buttons[lastHotspotIndex].focus();
  else ui.return.focus();
}

function interact(spot) {
  const previousSceneId = state.currentSceneId;
  const alreadyHeld =
    spot.action === "collect" &&
    state.inventoryObjectIds.includes(spot.objectId);
  const result = applySpotAction(state, spot.id, world, archive);
  state = result.state;
  const sceneChanged = previousSceneId !== state.currentSceneId;
  lastHotspotIndex = sceneChanged
    ? 0
    : (world.scenes
        .find((scene) => scene.id === state.currentSceneId)
        ?.spots.findIndex((item) => item.id === spot.id) ?? -1);
  const machineAudio = window.JIHANKI_AUDIO;
  if (result.accepted && spot.action === "operate")
    machineAudio?.sfx?.("button");
  if (
    result.accepted &&
    spot.id === "pickup-tray" &&
    spot.action === "collect" &&
    !alreadyHeld
  ) {
    machineAudio?.eventSequence?.(["takeOff", "pickupClose"]);
  }
  if (sceneChanged)
    machineAudio?.setState?.(
      state.currentSceneId === "machine-interior" ? "service" : "idle",
    );
  persist();
  tell(result.message);
  renderScene();
  if (result.effect?.archiveRecordId)
    openArchiveRecord(result.effect.archiveRecordId);
  if (result.accepted && spot.action === "enter") {
    tell(
      result.message +
        " " +
        (world.scenes.find((scene) => scene.id === state.currentSceneId)
          ?.orientation || ""),
    );
    renderScene();
  }
}

function startAmbient() {
  const machineAudio = window.JIHANKI_AUDIO;
  if (!machineAudio) {
    tell(
      "Ambient sound is unavailable. The exploration remains complete without it.",
    );
    return;
  }
  machineAudio.setState?.(
    state.currentSceneId === "machine-interior" ? "service" : "idle",
  );
  machineAudio.start?.();
}

function toggleMute() {
  const machineAudio = window.JIHANKI_AUDIO;
  if (!machineAudio?.toggleMute) {
    tell("The shared machine audio control is unavailable.");
    return;
  }
  const muted = machineAudio.toggleMute();
  renderSettings();
  tell(muted ? "Shared machine sound muted." : "Shared machine sound enabled.");
}

function toggleMotion() {
  const result = setGameSetting(
    state,
    "reducedMotion",
    !state.settings.reducedMotion,
  );
  state = result.state;
  persist();
  renderSettings();
  tell(
    state.settings.reducedMotion
      ? "Reduced motion enabled."
      : "Standard motion enabled.",
  );
}

function returnToStart() {
  const result = returnToCabinet(state, world);
  state = result.state;
  lastHotspotIndex = 0;
  window.JIHANKI_AUDIO?.setState?.("idle");
  persist();
  renderScene();
  tell("Returned to the cabinet. The internal channel remains available.");
}

function exportCurrentSave() {
  try {
    let payload = exportSave(state);
    if (saveReadOnly) {
      try {
        const recovery = JSON.parse(storage.getItem(RECOVERY_KEY) || "null");
        if (typeof recovery?.raw === "string") payload = recovery.raw;
      } catch (_) {}
    }
    const blob = new Blob([payload], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = element("a");
    anchor.href = url;
    anchor.download = saveReadOnly
      ? "jihanki-cabinet-forecourt-recovery-save.json"
      : "jihanki-cabinet-forecourt-save.json";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    tell("A local save file was prepared for export.");
  } catch (_) {
    tell("The save file could not be exported in this browser.");
  }
}

async function importSelectedSave(file) {
  if (!file) return;
  if (saveReadOnly) {
    tell(
      "A newer-version save is preserved. Reset this game explicitly before importing another save.",
    );
    return;
  }
  const result = importSave(await file.text(), storage, world);
  if (!result.ok) {
    tell(
      "Save import was not accepted: " +
        result.reason +
        ". Your current game was left unchanged.",
    );
    return;
  }
  state = result.state;
  saveReadOnly = false;
  renderScene();
  tell(
    result.migrated
      ? "Save imported and migrated to the current version."
      : "Save imported.",
  );
}

function resetCurrentGame() {
  const accepted = window.confirm(
    "Reset only Cabinet Forecourt progress stored in this browser? Existing archive collection, receipts and archive preferences will not be changed.",
  );
  if (!accepted) return;
  const result = resetSave(storage, world);
  state = result.state;
  saveReadOnly = false;
  window.JIHANKI_AUDIO?.stop?.();
  window.JIHANKI_AUDIO?.setState?.("idle");
  started = false;
  ui.start.hidden = false;
  ui.game.hidden = true;
  closeRecord();
  currentPanel = null;
  ui.inventoryPanel.hidden = true;
  ui.notebookPanel.hidden = true;
  tell(
    "This game's local progress has been reset. Archive data was not changed.",
  );
  renderScene();
}

function cycleHotspots(direction) {
  const buttons = [...ui.hotspots.querySelectorAll("button.game-hotspot")];
  if (!buttons.length) return;
  const active = buttons.indexOf(document.activeElement);
  const next =
    active < 0
      ? direction > 0
        ? 0
        : buttons.length - 1
      : (active + direction + buttons.length) % buttons.length;
  buttons[next].focus();
  lastHotspotIndex = next;
}

function bindUI() {
  ui.begin.addEventListener("click", () => {
    started = true;
    ui.start.hidden = true;
    ui.game.hidden = false;
    renderScene();
    startAmbient();
    tell("The cabinet is quiet. Select a detail, or simply wait.");
    const first = ui.hotspots.querySelector("button.game-hotspot");
    if (first) first.focus();
  });
  ui.return.addEventListener("click", returnToStart);
  ui.wait.addEventListener("click", () => {
    const scene = world.scenes.find((item) => item.id === state.currentSceneId);
    const spot = scene.spots.find((item) => item.action === "wait");
    if (spot) interact(spot);
  });
  ui.mute.addEventListener("click", toggleMute);
  ui.motion.addEventListener("click", toggleMotion);
  ui.inventoryToggle.addEventListener("click", () => showPanel("inventory"));
  ui.notebookToggle.addEventListener("click", () => showPanel("notebook"));
  document.querySelectorAll("[data-close-panel]").forEach((button) =>
    button.addEventListener("click", () => {
      currentPanel = null;
      ui.inventoryPanel.hidden = true;
      ui.notebookPanel.hidden = true;
    }),
  );
  ui.noteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = recordImpression(state, ui.note.value);
    state = result.state;
    if (result.accepted) ui.note.value = "";
    persist();
    renderNotebook();
    tell(result.message);
  });
  ui.export.addEventListener("click", exportCurrentSave);
  ui.import.addEventListener("click", () => ui.importFile.click());
  ui.importFile.addEventListener("change", async () => {
    try {
      await importSelectedSave(ui.importFile.files?.[0]);
    } catch (_) {
      tell("The selected save file could not be read.");
    }
    ui.importFile.value = "";
  });
  ui.reset.addEventListener("click", resetCurrentGame);
  ui.recordClose.addEventListener("click", closeRecord);
  ui.recordOverlay.addEventListener("click", (event) => {
    if (event.target === ui.recordOverlay) closeRecord();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!ui.recordOverlay.hidden) {
        closeRecord();
        return;
      }
      if (currentPanel) {
        currentPanel = null;
        ui.inventoryPanel.hidden = true;
        ui.notebookPanel.hidden = true;
        return;
      }
      if (state.currentSceneId !== world.startingSceneId) {
        returnToStart();
        return;
      }
    }
    if (!ui.recordOverlay.hidden) {
      if (event.key === "Tab") {
        event.preventDefault();
        ui.recordClose.focus();
      }
      return;
    }
    if (
      !started ||
      currentPanel ||
      /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")
    )
      return;
    if (
      ["ArrowRight", "ArrowDown", "d", "s"].includes(event.key.toLowerCase())
    ) {
      event.preventDefault();
      cycleHotspots(1);
    } else if (
      ["ArrowLeft", "ArrowUp", "a", "w"].includes(event.key.toLowerCase())
    ) {
      event.preventDefault();
      cycleHotspots(-1);
    }
  });
}

async function boot() {
  try {
    const response = await fetch(worldUrl);
    if (!response.ok)
      throw new Error("World data request failed: " + response.status);
    world = await response.json();
  } catch (error) {
    ui.start.replaceChildren(
      element("h1", "", "The forecourt could not be opened."),
    );
    ui.start.append(
      element(
        "p",
        "start-copy",
        "World data could not be loaded. Check that this project is being served over HTTP.",
      ),
    );
    return;
  }

  archive = Array.isArray(window.JIHANKI_ARCHIVE) ? window.JIHANKI_ARCHIVE : [];
  window.JIHANKI_AUDIO?.setState?.("idle");
  const errors = validateWorld(world, archive);
  if (errors.length) {
    ui.start.replaceChildren(
      element("h1", "", "The world definition needs attention."),
    );
    ui.start.append(element("p", "start-copy", errors.join("; ")));
    return;
  }

  try {
    storage = window.localStorage;
  } catch (_) {
    storage = memoryStorage();
    persistentStorage = false;
  }
  if (!storage) {
    storage = memoryStorage();
    persistentStorage = false;
  }
  let loaded = loadSave(storage, world);
  if (loaded.warning === "storage-unavailable") {
    storage = memoryStorage();
    persistentStorage = false;
    loaded = { ...loaded, readOnly: false };
  }
  state = loaded.state;
  saveReadOnly = Boolean(loaded.readOnly);
  bindUI();
  renderScene();
  if (loaded.warning === "future-version")
    tell(
      "A save from a newer version has been preserved. This session is read-only until you export it or explicitly reset this game.",
    );
  else if (loaded.warning)
    tell(
      loaded.recovered
        ? "A damaged save was preserved; a usable backup or fresh game has been loaded."
        : "Browser storage is unavailable; progress may not persist.",
    );
  else if (loaded.source === "backup") tell("Recovered a previous local save.");
  if (!persistentStorage)
    tell(
      "Browser storage is unavailable. Progress in this session is temporary.",
    );
}

window.addEventListener("pagehide", () => window.JIHANKI_AUDIO?.stop?.(), {
  once: true,
});

boot();
