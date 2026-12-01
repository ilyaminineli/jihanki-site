/* Machine-hosted Cabinet Forecourt adapter.
   The original index.html cabinet owns the application. This module only changes
   the CRT content and temporarily routes existing physical controls to the game engine. */

const screen = document.getElementById("screen-content");
const machineAnnouncer = document.getElementById("machine-announcer");
const selectors = Array.from(document.querySelectorAll("#products .product"));
const coinButton = document.getElementById("coin-button");
const homeButton = document.getElementById("home-button");
const pickupButton = document.getElementById("memory-button");
const archiveHomeObserver = new MutationObserver(() => ensureGameEntry());

let world;
let engine;
let active = false;
let currentView = "scene";
let currentRecordId = null;
let notice = "";
let lastSnapshot = null;
let originalSelectorState = [];

const FORECOURT_SELECTORS = [
  { label: "FACE", actionId: "cabinet-face" },
  { label: "PHOTO", actionId: "photo-two" },
  { label: "LISTEN", actionId: "forecourt-hum" },
  { label: "SEAM", actionId: "service-seam" },
  { label: "WAIT", actionId: "forecourt-wait" },
  { label: "STATUS", panel: "status" }
];

const CHANNEL_SELECTORS = [
  { label: "RELAY", actionId: "relay-plate" },
  { label: "PIPE", actionId: "return-pipe" },
  { label: "USE SLIP", actionId: "slip-slot" },
  { label: "COOLING", actionId: "cooling-switch" },
  { label: "COMPARE", actionId: "three-cut-marks" },
  { label: "WAIT", actionId: "channel-wait" }
];

const PANEL_SELECTORS = [
  { label: "BACK", panel: "back" },
  { label: "—", disabled: true },
  { label: "—", disabled: true },
  { label: "—", disabled: true },
  { label: "—", disabled: true },
  { label: "—", disabled: true }
];

function escapeHTML(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function say(message) {
  notice = String(message || "");
  if (machineAnnouncer) machineAnnouncer.textContent = notice;
  if (active) render();
}

function getScene() {
  return lastSnapshot && lastSnapshot.currentScene;
}

function getSceneSpots(scene) {
  return scene && Array.isArray(scene.spots) ? scene.spots :
    (scene && Array.isArray(scene.hotspots) ? scene.hotspots : []);
}

function getSpot(id) {
  return getSceneSpots(getScene()).find(spot => spot.id === id) || null;
}

function actionSelectors() {
  if (currentView !== "scene") return PANEL_SELECTORS;
  const scene = getScene();
  return scene && scene.id === "machine-interior" ? CHANNEL_SELECTORS : FORECOURT_SELECTORS;
}

function updatePhysicalLabels() {
  const actions = actionSelectors();
  selectors.forEach((button, index) => {
    const label = button.querySelector(".product-label");
    if (!label) return;
    const panelLabel = index === 6 ? "POCKET" : index === 7 ? "NOTEBOOK" : null;
    const item = actions[index];
    const nextLabel = panelLabel || item?.label || "—";
    label.textContent = nextLabel;
    button.setAttribute("aria-label", "Selector " + (index + 1) + ": " + nextLabel);
    button.title = nextLabel;
    button.disabled = Boolean(item && item.disabled);
    button.setAttribute("aria-disabled", String(button.disabled));
  });
  if (pickupButton) {
    pickupButton.setAttribute("aria-label",
      getScene()?.id === "cabinet-forecourt" ? "Collect the paper from the physical pickup slot" : "Open the machine's Pocket");
    pickupButton.dataset.gameLabel = getScene()?.id === "cabinet-forecourt" ? "COLLECT / CARBON SLIP" : "POCKET / RETRIEVED MATERIAL";
  }
  if (coinButton) {
    coinButton.setAttribute("aria-label", "Machine credits are reserved for archive purchases; game exploration does not require a coin");
  }
  if (homeButton) homeButton.setAttribute("aria-label", currentView === "scene" ? "Return to the previous machine state or cabinet home" : "Close this CRT view");
}

function setAudioForScene() {
  if (!window.JIHANKI_AUDIO) return;
  const scene = getScene();
  window.JIHANKI_AUDIO.setState(currentView === "record" ? "reading" :
    currentView === "pocket" || currentView === "notebook" || currentView === "status" ? "collection" :
    scene?.id === "machine-interior" ? "service" : "idle");
}

function statusLine() {
  const persistence = lastSnapshot?.persistence;
  if (!persistence?.available) return "SESSION STORAGE UNAVAILABLE / PROGRESS MAY NOT SURVIVE RELOAD";
  if (persistence.readOnly) return "SAVE FROM A NEWER VERSION / THIS SESSION IS READ-ONLY";
  return "LOCAL GAME SAVE / ARCHIVE AND PURCHASE DATA UNCHANGED";
}

function renderScene() {
  const scene = getScene();
  if (!scene) return '<section class="crt-game-empty">MACHINE DISPLAY / NO SCENE DATA</section>';
  const isInterior = scene.id === "machine-interior";
  const title = escapeHTML(scene.title || "MACHINE");
  const subtitle = escapeHTML(scene.subtitle || "MACHINE DISPLAY");
  const description = escapeHTML(scene.description || "");
  const layer = escapeHTML(String(scene.truthLayer || "fictional").toUpperCase());
  const controls = actionSelectors().map((item, index) =>
    '<li><span class="crt-game-key">' + String(index + 1).padStart(2, "0") + '</span><span>' +
    escapeHTML(item.label || "—") + '</span></li>'
  ).join("");
  const sceneArt = isInterior
    ? '<div class="crt-game-art crt-game-art-channel" aria-hidden="true"><span class="crt-pipe crt-pipe-one"></span><span class="crt-pipe crt-pipe-two"></span><span class="crt-relay-marks">···</span><span class="crt-channel-index">RETURN / 03</span></div>'
    : '<div class="crt-game-art crt-game-art-forecourt" aria-hidden="true"><span class="crt-lamp"></span><span class="crt-road-line"></span><span class="crt-forecourt-index">SURFACE / 01</span></div>';
  const inventoryCount = lastSnapshot?.inventory?.length || 0;
  const notebookCount = lastSnapshot?.notebookEntries?.length || 0;
  const quest = (lastSnapshot?.quests || []).find(item => item.id === "quest-three-marks");
  const questLine = quest
    ? (quest.progress?.status === "complete" ? "THREE MARKS / RECORDED" :
      quest.progress?.status === "ready" ? "THREE MARKS / READY TO COMPARE" :
      quest.status === "locked" ? "OPTIONAL DISCOVERY / NOT YET OPEN" : "OPTIONAL DISCOVERY / IN PROGRESS")
    : "NO ACTIVE DISCOVERY";
  return '<section class="crt-game-scene">' +
    '<div class="crt-game-meta"><span>JIHANKI / MACHINE-WORLD</span><span>' + layer + '</span></div>' +
    '<h1>' + title + '</h1><p class="crt-game-subtitle">' + subtitle + '</p>' +
    sceneArt +
    '<p class="crt-game-description">' + description + '</p>' +
    '<div class="crt-game-progress"><span>' + questLine + '</span><span>POCKET ' + inventoryCount + ' / NOTES ' + notebookCount + '</span></div>' +
    '<div class="crt-game-selector-heading">USE THE CABINET SELECTORS</div><ol class="crt-game-selector-legend">' + controls + '</ol>' +
    '<p class="crt-game-hardware-note">PICKUP SLOT: ' + escapeHTML(pickupButton?.dataset.gameLabel || "PHYSICAL CONTROL") +
      ' &nbsp; / &nbsp; COIN: ARCHIVE PURCHASES ONLY &nbsp; / &nbsp; HOME: RETURN</p>' +
    '<div class="crt-game-notice" role="status" aria-live="polite">' + escapeHTML(notice || "THE MACHINE IS THE PLACE. SELECT A PHYSICAL CONTROL TO CONTINUE.") + '</div>' +
    '<p class="crt-game-save-line">' + escapeHTML(statusLine()) + '</p>' +
    '</section>';
}

function renderRecord() {
  const record = (window.JIHANKI_ARCHIVE || []).find(item => String(item.id) === String(currentRecordId));
  if (!record) return renderPanel("record-missing");
  const title = escapeHTML(record.title || "ARCHIVE RECORD");
  const date = escapeHTML(record.date || "DATE NOT RECORDED");
  const description = escapeHTML(record.description || "");
  const file = record.file ? new URL(record.file, document.baseURI).href : "";
  const media = file
    ? '<figure class="crt-game-record-figure"><img src="' + escapeHTML(file) + '" alt="' + title + '" loading="lazy"><figcaption>DOCUMENTARY SOURCE / ' + escapeHTML(record.id) + '</figcaption></figure>'
    : '<p class="crt-game-no-media">NO LOCAL IMAGE FILE IS REGISTERED FOR THIS RECORD.</p>';
  return '<section class="crt-game-panel">' +
    '<div class="crt-game-meta"><span>ARCHIVE / CANONICAL RECORD</span><span>DOCUMENTARY</span></div>' +
    '<h2>' + title + '</h2><p class="crt-game-subtitle">' + date + ' / ' + escapeHTML(record.id) + '</p>' +
    media + '<p class="crt-game-description">' + description + '</p>' +
    '<p class="crt-game-notice">' + escapeHTML(notice || "SOURCE RECORD / THE ARCHIVE REMAINS CANONICAL.") + '</p>' +
    '<button type="button" class="crt-game-back" data-game-back>RETURN TO MACHINE DISPLAY</button>' +
    '</section>';
}

function renderPanel(panel) {
  if (panel === "record-missing") {
    return '<section class="crt-game-panel"><h2>RECORD UNAVAILABLE</h2><p>The canonical archive record could not be resolved.</p><button type="button" data-game-back>RETURN</button></section>';
  }
  if (panel === "pocket") {
    const items = lastSnapshot?.inventory || [];
    const list = items.length
      ? items.map(item => '<li><strong>' + escapeHTML(item.name) + '</strong><span>' +
          escapeHTML(String(item.truthLayer || "fictional").toUpperCase()) + '</span><p>' +
          escapeHTML(item.description || item.inspectText || "") + '</p></li>').join("")
      : '<li class="crt-game-empty-item">NOTHING HAS BEEN RETRIEVED YET.</li>';
    return '<section class="crt-game-panel"><div class="crt-game-meta"><span>MACHINE / POCKET</span><span>' + items.length + ' OBJECTS</span></div>' +
      '<h2>POCKET</h2><p class="crt-game-description">Material traces collected during this machine encounter. Game objects remain outside the archive collection.</p>' +
      '<ul class="crt-game-object-list">' + list + '</ul>' +
      '<button type="button" class="crt-game-back" data-game-back>RETURN TO MACHINE DISPLAY</button></section>';
  }
  if (panel === "notebook") {
    const entries = lastSnapshot?.notebookEntries || [];
    const list = entries.length
      ? entries.slice().reverse().map(entry => '<li><span>' + escapeHTML(String(entry.truthLayer || "interpretive").toUpperCase()) +
          ' / ' + escapeHTML(entry.kind || "NOTE") + '</span><p>' + escapeHTML(entry.text) + '</p></li>').join("")
      : '<li class="crt-game-empty-item">THE NOTEBOOK IS EMPTY. DISCOVERIES WILL APPEAR HERE.</li>';
    return '<section class="crt-game-panel"><div class="crt-game-meta"><span>MACHINE / FIELD NOTEBOOK</span><span>' + entries.length + ' ENTRIES</span></div>' +
      '<h2>FIELD NOTEBOOK</h2><p class="crt-game-description">Authored discoveries are labelled fictional. Visitor impressions are interpretive and remain separate from documentary archive records.</p>' +
      '<ul class="crt-game-notebook-list">' + list + '</ul>' +
      '<p class="crt-game-muted">VISITOR-WRITTEN IMPRESSIONS REQUIRE THE ENGINE NOTE API / SEE WEB DEVELOPER HANDOFF.</p>' +
      '<button type="button" class="crt-game-back" data-game-back>RETURN TO MACHINE DISPLAY</button></section>';
  }
  if (panel === "status") {
    return '<section class="crt-game-panel"><div class="crt-game-meta"><span>MACHINE / INTERNAL STATUS</span><span>GAME SAVE v1</span></div>' +
      '<h2>MACHINE STATUS</h2><p class="crt-game-description">' + escapeHTML(statusLine()) + '</p>' +
      '<p class="crt-game-description">Game progress is stored separately from archive collections, coin credits and purchase receipts.</p>' +
      '<div class="crt-game-data-actions"><button type="button" data-game-export>EXPORT GAME SAVE</button>' +
      '<label class="crt-game-file-label">IMPORT GAME SAVE<input type="file" data-game-import accept="application/json,.json"></label>' +
      '<button type="button" data-game-reset>RESET GAME SAVE</button></div>' +
      '<button type="button" class="crt-game-back" data-game-back>RETURN TO MACHINE DISPLAY</button></section>';
  }
  return '<section class="crt-game-panel"><h2>MACHINE DISPLAY</h2><button type="button" data-game-back>RETURN</button></section>';
}

function render() {
  if (!active || !screen) return;
  lastSnapshot = engine.getSnapshot();
  updatePhysicalLabels();
  const content = currentView === "scene" ? renderScene() :
    currentView === "record" ? renderRecord() : renderPanel(currentView);
  screen.innerHTML = '<main class="crt-game" aria-label="JIHANKI machine-world display">' + content + '</main>';
  setAudioForScene();
}

function restoreSelectors() {
  selectors.forEach((button, index) => {
    const original = originalSelectorState[index];
    if (!original) return;
    const label = button.querySelector(".product-label");
    if (label) label.textContent = original.label;
    button.disabled = original.disabled;
    if (original.ariaLabel == null) button.removeAttribute("aria-label");
    else button.setAttribute("aria-label", original.ariaLabel);
    if (original.title == null) button.removeAttribute("title");
    else button.setAttribute("title", original.title);
    button.removeAttribute("aria-disabled");
  });
  if (pickupButton) {
    pickupButton.removeAttribute("data-game-label");
    pickupButton.setAttribute("aria-label", "Memory / pick up");
  }
  if (coinButton) coinButton.setAttribute("aria-label", "Insert coin");
  if (homeButton) homeButton.setAttribute("aria-label", "Home");
}

function enterGame() {
  if (!engine || active) return;
  active = true;
  originalSelectorState = selectors.map(button => ({
    label: button.querySelector(".product-label")?.textContent || "",
    disabled: button.disabled,
    ariaLabel: button.getAttribute("aria-label"),
    title: button.getAttribute("title")
  }));
  currentView = "scene";
  currentRecordId = null;
  notice = "THE CABINET REMAINS AROUND THIS DISPLAY. ITS SELECTORS ARE NOW MACHINE-WORLD CONTROLS.";
  if (window.JIHANKI_AUDIO) {
    window.JIHANKI_AUDIO.start();
    window.JIHANKI_AUDIO.setState(getScene()?.id === "machine-interior" ? "service" : "idle");
  }
  render();
}

function leaveGameAndReturnHome() {
  active = false;
  currentView = "scene";
  currentRecordId = null;
  restoreSelectors();
  if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.setState("idle");
  // Re-dispatch HOME only after the adapter has released the control. The original
  // machine handler remains the sole owner of the archive HOME transition.
  homeButton.click();
}

function closePanel() {
  if (currentView === "scene") return false;
  currentView = "scene";
  currentRecordId = null;
  notice = "RETURNED TO THE MACHINE DISPLAY.";
  render();
  return true;
}

function runAction(actionId) {
  const spot = getSpot(actionId);
  if (!spot) {
    say("THAT SELECTOR HAS NO ACTION IN THIS MACHINE STATE.");
    return;
  }
  const wasCollected = spot.action === "collect" &&
    lastSnapshot.inventoryObjectIds.includes(spot.objectId);
  const result = engine.performAction(actionId);
  if (!result.accepted) {
    if (result.reason === "quest-conditions-not-met") notice = spot.incompleteText ||
      "THE COMPARISON IS NOT READY. INSPECT THE RELAY, COLLECT THE SLIP AND READ THE PIPE RESPONSE.";
    else notice = "ACTION NOT ACCEPTED / " + String(result.reason || "UNKNOWN REASON").toUpperCase();
  } else if (spot.action === "archive-record") {
    currentRecordId = result.result?.recordId || spot.archiveRecordId || null;
    currentView = "record";
    notice = "OPENED FROM THE CANONICAL ARCHIVE / DOCUMENTARY SOURCE.";
  } else if (spot.action === "enter") {
    currentView = "scene";
    notice = spot.response || "THE MACHINE DISPLAY CHANGES.";
  } else if (spot.action === "collect" && !wasCollected && !result.result?.alreadyCollected) {
    notice = spot.response || "OBJECT COLLECTED.";
    if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.eventSequence(["takeOff", "pickupClose"]);
  } else {
    notice = result.result?.response || spot.response ||
      (result.result?.alreadyCompleted ? "THIS DISCOVERY IS ALREADY RECORDED." : "MACHINE RESPONSE RECORDED.");
  }
  lastSnapshot = engine.getSnapshot();
  render();
}

function activateSelector(index) {
  if (!active) return;
  if (window.JIHANKI_AUDIO) {
    window.JIHANKI_AUDIO.start();
    window.JIHANKI_AUDIO.sfx("button");
  }
  if (currentView !== "scene") {
    if (index === 0) { closePanel(); return; }
    if (index === 6) { currentView = "pocket"; render(); return; }
    if (index === 7) { currentView = "notebook"; render(); return; }
    return;
  }
  if (index === 6) { currentView = "pocket"; render(); return; }
  if (index === 7) { currentView = "notebook"; render(); return; }
  const item = actionSelectors()[index];
  if (!item) return;
  if (item.panel) { currentView = item.panel; render(); return; }
  runAction(item.actionId);
}

function handleHome() {
  if (!active) return;
  if (currentView !== "scene") {
    if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.sfx("home");
    closePanel();
    return;
  }
  const scene = getScene();
  if (scene?.id === "machine-interior") {
    if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.sfx("home");
    runAction("channel-return");
    return;
  }
  leaveGameAndReturnHome();
}

function intercept(target, handler, type) {
  if (!target) return;
  target.addEventListener(type || "click", event => {
    if (!active) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    handler(event);
  }, true);
}

selectors.forEach((button, index) => intercept(button, () => activateSelector(index)));
intercept(coinButton, () => {
  say("NO COIN IS REQUIRED. THE CREDIT CONTROL REMAINS RESERVED FOR ARCHIVE PURCHASES; GAME PROGRESS DOES NOT SPEND MACHINE CREDITS.");
});
intercept(homeButton, handleHome);
intercept(pickupButton, () => {
  if (currentView !== "scene") { currentView = "pocket"; render(); return; }
  if (getScene()?.id === "cabinet-forecourt") runAction("pickup-tray");
  else { currentView = "pocket"; render(); }
}, "click");
intercept(pickupButton, () => {}, "pointerdown");

document.addEventListener("keydown", event => {
  if (!active || event.ctrlKey || event.metaKey || event.altKey) return;
  const target = event.target;
  if (target && target.matches?.("input, textarea, select, [contenteditable='true']")) {
    if (event.key !== "Escape") return;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopImmediatePropagation();
    handleHome();
    return;
  }
  const key = event.key;
  const next = key === "ArrowRight" || key === "ArrowDown" || ["d", "s"].includes(key.toLowerCase());
  const previous = key === "ArrowLeft" || key === "ArrowUp" || ["a", "w"].includes(key.toLowerCase());
  if (!next && !previous) return;
  const enabled = selectors.filter(button => !button.disabled);
  if (!enabled.length) return;
  const currentIndex = enabled.indexOf(document.activeElement);
  const delta = next ? 1 : -1;
  const targetIndex = currentIndex < 0 ? (next ? 0 : enabled.length - 1) :
    (currentIndex + delta + enabled.length) % enabled.length;
  event.preventDefault();
  event.stopImmediatePropagation();
  enabled[targetIndex].focus();
}, true);

screen.addEventListener("click", event => {
  if (!active) return;
  const back = event.target.closest("[data-game-back]");
  if (back) { currentView = "scene"; currentRecordId = null; notice = "RETURNED TO THE MACHINE DISPLAY."; render(); return; }
  const exportButton = event.target.closest("[data-game-export]");
  if (exportButton) {
    const data = engine.exportSave();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "jihanki-game-save.json";
    link.click();
    URL.revokeObjectURL(url);
    say("GAME SAVE EXPORTED. ARCHIVE COLLECTIONS AND PURCHASE RECEIPTS WERE NOT INCLUDED.");
    return;
  }
  const resetButton = event.target.closest("[data-game-reset]");
  if (resetButton) {
    if (!window.confirm("Reset only the Cabinet Forecourt game save? Archive collections, receipts and credits remain unchanged.")) return;
    const result = engine.reset();
    if (result.accepted) {
      currentView = "scene";
      currentRecordId = null;
      notice = "GAME SAVE RESET. THE ORIGINAL ARCHIVE AND MACHINE PURCHASE DATA ARE UNCHANGED.";
      render();
    } else say("RESET NOT AVAILABLE / " + String(result.reason || "UNKNOWN REASON"));
  }
});

screen.addEventListener("change", event => {
  if (!active) return;
  const importInput = event.target.closest("[data-game-import]");
  if (!importInput || !importInput.files?.[0]) return;
  importInput.files[0].text().then(raw => {
    const result = engine.importSave(raw);
    if (result.accepted) {
      currentView = "scene";
      currentRecordId = null;
      notice = "GAME SAVE IMPORTED.";
      render();
    } else say("IMPORT REJECTED / " + String(result.reason || "INVALID SAVE").toUpperCase());
  }).catch(() => say("IMPORT FAILED / FILE COULD NOT BE READ."));
  importInput.value = "";
});

function ensureGameEntry() {
  if (active || !screen) return;
  const homePrimary = screen.querySelector(".home-primary");
  if (!homePrimary || homePrimary.querySelector("[data-jhk-game-entry]")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "jhk-game-entry";
  button.dataset.jhkGameEntry = "true";
  button.innerHTML = '<span>OPEN MACHINE TRACE</span><small>CABINET FORECOURT / CRT STUDY</small>';
  button.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    enterGame();
  });
  homePrimary.append(button);
}

async function boot() {
  if (!screen || !window.JIHANKI_GAME_ENGINE) {
    if (machineAnnouncer) machineAnnouncer.textContent = "MACHINE-WORLD DISPLAY UNAVAILABLE / GAME ENGINE NOT LOADED.";
    return;
  }
  try {
    const response = await fetch(new URL("../../data/game/world.json", import.meta.url), { cache: "no-cache" });
    if (!response.ok) throw new Error("world-definition-fetch-failed");
    world = await response.json();
    engine = window.JIHANKI_GAME_ENGINE.create({
      world,
      objects: world.objects,
      quests: world.quests
    });
    lastSnapshot = engine.getSnapshot();
    engine.subscribe(snapshot => {
      lastSnapshot = snapshot;
      if (active) render();
    });
    archiveHomeObserver.observe(screen, { childList: true, subtree: true });
    ensureGameEntry();
  } catch (error) {
    if (machineAnnouncer) machineAnnouncer.textContent =
      "MACHINE-WORLD DISPLAY UNAVAILABLE / " + String(error.message || error).toUpperCase();
  }
}

boot();
