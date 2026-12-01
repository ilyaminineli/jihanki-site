/* Host adapter: JIHANKI remains the application and the cabinet remains the world.
   This module mounts only the game-world display in the original CRT. */
const screen = document.getElementById("screen-content");
const artifact = document.getElementById("artifact");
const artifactContent = document.getElementById("artifact-content");
const artifactClose = document.getElementById("artifact-close");
const machineAnnouncer = document.getElementById("machine-announcer");
const homeButton = document.getElementById("home-button");
const pickupButton = document.getElementById("memory-button");
const gameActionBank = document.getElementById("game-action-buttons");
const gameActionButtons = Array.from(gameActionBank?.querySelectorAll("[data-game-control]") || []);

let engine = null;
let world = null;
let gameMode = false;
let gameViewDisplayed = false;
let currentRecordId = null;
let notice = "";
let notebookReturnMarkup = null;
let notebookReturnPanel = null;
let currentPanel = null;
let lastSnapshot = null;

const GAME_ACTIONS_BY_SCENE = Object.freeze({
  "cabinet-forecourt": [
    { label: "FACE", hotspot: "cabinet-face" },
    { label: "PHOTO", hotspot: "photo-two" },
    { label: "LISTEN", hotspot: "forecourt-hum" },
    { label: "SEAM", hotspot: "service-seam" },
    { label: "WAIT", hotspot: "forecourt-wait" },
    { label: "STATUS", panel: "status" },
    { label: "POCKET", panel: "pocket" },
    { label: "NOTEBOOK", panel: "notebook" }
  ],
  "machine-interior": [
    { label: "RELAY", hotspot: "relay-plate" },
    { label: "PIPE", hotspot: "return-pipe" },
    { label: "USE SLIP", hotspot: "slip-slot" },
    { label: "COOLING", hotspot: "cooling-switch" },
    { label: "COMPARE", hotspot: "three-cut-marks" },
    { label: "WAIT", hotspot: "channel-wait" },
    { label: "POCKET", panel: "pocket" },
    { label: "NOTEBOOK", panel: "notebook" }
  ]
});

const screenObserver = new MutationObserver(() => {
  if (gameMode && screen) {
    gameViewDisplayed = Boolean(screen.querySelector(".crt-game"));
    if (!gameViewDisplayed) ensureArchiveReturnControls();
  }
  syncGameActionButtons();
});
const artifactObserver = new MutationObserver(() => {
  if (!artifact?.classList.contains("open")) currentRecordId = null;
  else ensureArtifactTraceAction();
  syncGameActionButtons();
});

function escapeHTML(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function announce(message) {
  notice = String(message || "");
  if (machineAnnouncer) machineAnnouncer.textContent = notice;
}

function snapshot() {
  lastSnapshot = engine.getSnapshot();
  return lastSnapshot;
}

function machineDisplay() {
  return snapshot().machineDisplay;
}

function currentScene() {
  return snapshot().currentScene;
}

function machineInMaintenance() {
  return Boolean(window.JIHANKI_MACHINE?.getState?.().maintenanceActive);
}

function syncGameActionButtons() {
  if (!gameActionBank) return;
  const display = lastSnapshot?.machineDisplay || (engine ? engine.getSnapshot().machineDisplay : null);
  const actions = display ? GAME_ACTIONS_BY_SCENE[display.sceneId] : null;
  const visible = Boolean(
    engine && gameMode && gameViewDisplayed && actions &&
    !machineInMaintenance() && !artifact?.classList.contains("open")
  );
  gameActionBank.hidden = !visible;
  gameActionBank.setAttribute("aria-hidden", String(!visible));
  gameActionButtons.forEach((button, index) => {
    const action = actions?.[index];
    const label = action?.label || "";
    const text = button.querySelector("[data-game-action-label]");
    if (text) text.textContent = label;
    button.disabled = !visible || !action;
    if (label) {
      button.setAttribute("aria-label", "Game action button " + (index + 1) + ": " + label);
      button.title = label;
    } else {
      button.removeAttribute("aria-label");
      button.removeAttribute("title");
    }
  });
}

function recordById(id) {
  return (window.JIHANKI_ARCHIVE || []).find(item => String(item.id) === String(id)) || null;
}

function audioProfileForScene() {
  const display = machineDisplay();
  if (display.sceneId === "machine-interior") return "service";
  return "idle";
}

function renderHotspots(display) {
  return (display.hotspots || []).map(spot => {
    const position = spot.position || {};
    const x = Number.isFinite(Number(position.x)) ? Math.min(96, Math.max(4, Number(position.x))) : 50;
    const y = Number.isFinite(Number(position.y)) ? Math.min(91, Math.max(8, Number(position.y))) : 50;
    const label = spot.shortLabel || spot.label || spot.id;
    const pickup = spot.id === "pickup-tray";
    return '<button type="button" class="crt-game-hotspot' + (pickup ? ' crt-game-hotspot-pickup' : '') +
      '" data-game-hotspot="' + escapeHTML(spot.id) + '" style="--hotspot-x:' + x + '%;--hotspot-y:' + y + '%"' +
      ' aria-label="' + escapeHTML(spot.label || spot.id) + '" title="' + escapeHTML(spot.label || spot.id) + '">' +
      '<span class="crt-game-hotspot-mark" aria-hidden="true"></span><span class="crt-game-hotspot-label">' +
      escapeHTML(label) + '</span></button>';
  }).join("");
}

function questSummary(snapshotValue) {
  const quest = (snapshotValue.quests || []).find(item => item.id === "quest-three-marks");
  if (!quest) return "NO ACTIVE DISCOVERY";
  const status = quest.progress?.status;
  if (status === "complete") return "THREE MARKS / RECORDED";
  if (status === "ready") return "THREE MARKS / READY TO COMPARE";
  if (status === "locked") return "OPTIONAL DISCOVERY / NOT YET OPEN";
  return "OPTIONAL DISCOVERY / IN PROGRESS";
}

function renderScene() {
  const data = snapshot();
  const display = data.machineDisplay;
  const interior = display.sceneId === "machine-interior";
  const inventoryCount = (data.inventory || []).length;
  const noteCount = (data.notebookEntries || []).length;
  const stage = interior ? "crt-return-channel" : "crt-forecourt";
  const truth = String(display.truthLayer || "fictional").toUpperCase();
  return '<main class="crt-game" aria-label="JIHANKI machine display / game-world state">' +
    '<header class="crt-game-header"><div><span class="crt-game-kicker">JIHANKI / MACHINE DISPLAY</span>' +
    '<h1>' + escapeHTML(display.title || "CABINET FORECOURT") + '</h1>' +
    '<p class="crt-game-subtitle">' + escapeHTML(display.subtitle || display.layer || "CRT TRACE") + '</p></div>' +
    '<span class="crt-game-truth">' + escapeHTML(truth) + '</span></header>' +
    '<p class="crt-game-description">' + escapeHTML(display.description || "") + '</p>' +
    '<section class="crt-game-stage ' + stage + '" aria-label="Interactive machine-world view">' +
    '<div class="crt-game-stage-grid" aria-hidden="true"></div>' +
    '<span class="crt-game-stage-label" aria-hidden="true">' + (interior ? 'RETURN / INTERNAL' : 'SURFACE / FORECOURT') + '</span>' +
    renderHotspots(display) + '</section>' +
    '<div class="crt-game-status"><span>' + escapeHTML(questSummary(data)) + '</span><span>POCKET ' + inventoryCount + ' / NOTES ' + noteCount + '</span></div>' +
    '<nav class="crt-game-tools" aria-label="Game display sections">' +
    '<button type="button" data-game-panel="pocket">POCKET / ' + inventoryCount + '</button>' +
    '<button type="button" data-game-panel="notebook">FIELD NOTEBOOK / ' + noteCount + '</button>' +
    '<button type="button" data-game-panel="status">SAVE / STATUS</button></nav>' +
    '<p class="crt-game-notice" role="status" aria-live="polite">' + escapeHTML(notice || "SELECT A MARK WITHIN THE CRT. THE CABINET CONTROLS REMAIN ACTIVE.") + '</p>' +
    '<p class="crt-game-footnote">' + escapeHTML(data.persistence?.available ? "GAME SAVE / LOCAL AND VERSIONED" : "SESSION ONLY / BROWSER STORAGE UNAVAILABLE") +
    ' &nbsp; · &nbsp; PHOTO AND ARCHIVE DATA REMAIN CANONICAL</p></main>';
}

function renderPocket() {
  const data = snapshot();
  const inventory = data.inventory || [];
  const list = inventory.length
    ? inventory.map(item => '<li><strong>' + escapeHTML(item.name) + '</strong><span>' +
        escapeHTML(String(item.truthLayer || "fictional").toUpperCase()) + '</span><p>' +
        escapeHTML(item.description || item.inspectText || "") + '</p></li>').join("")
    : '<li class="crt-game-empty-item">NOTHING HAS BEEN RETRIEVED YET.</li>';
  return '<main class="crt-game crt-game-panel"><div class="crt-game-kicker">MACHINE / POCKET</div>' +
    '<h2>POCKET</h2><p class="crt-game-description">Game objects retrieved from this machine encounter. They are separate from the archive collection and purchase receipts.</p>' +
    '<ul class="crt-game-list">' + list + '</ul>' +
    '<button type="button" class="crt-game-back" data-game-return>BACK TO MACHINE DISPLAY</button></main>';
}

function renderNotebook() {
  const data = snapshot();
  const entries = data.notebookEntries || [];
  const list = entries.length
    ? entries.slice().reverse().map(entry => '<li><span>' +
        escapeHTML(String(entry.truthLayer || "interpretive").toUpperCase()) + ' / ' + escapeHTML(entry.kind || "NOTE") +
        '</span><p>' + escapeHTML(entry.text) + '</p></li>').join("")
    : '<li class="crt-game-empty-item">THE FIELD NOTEBOOK IS EMPTY. DISCOVERIES AND YOUR OWN FIELD IMPRESSIONS WILL APPEAR HERE.</li>';
  const canWrite = !data.persistence?.readOnly;
  const storageLabel = data.persistence?.available ? "SAVED TO THIS BROWSER ONLY" : "SESSION ONLY / BROWSER STORAGE UNAVAILABLE";
  const composer = canWrite
    ? '<form class="crt-game-impression-form" data-game-impression-form>' +
      '<label for="crt-game-impression">LEAVE A FIELD IMPRESSION <span>INTERPRETIVE / ' + storageLabel + '</span></label>' +
      '<textarea id="crt-game-impression" name="impression" rows="3" maxlength="500" required ' +
      'aria-describedby="crt-game-impression-help" placeholder="What did you notice, remember or connect?"></textarea>' +
      '<p class="crt-game-impression-help" id="crt-game-impression-help">Up to 500 characters. This note stays in the game save; it is never uploaded or added to canonical Notes.</p>' +
      '<div class="crt-game-impression-actions"><button type="submit">RECORD IMPRESSION</button></div>' +
      '<p class="crt-game-impression-status" data-game-impression-status role="status" aria-live="polite"></p>' +
      '</form>'
    : '<p class="crt-game-muted">THIS GAME SAVE IS READ-ONLY BECAUSE IT WAS CREATED BY A NEWER VERSION. EXPORT IT BEFORE RESETTING TO RECORD NEW IMPRESSIONS.</p>';
  const returnLabel = notebookReturnMarkup ? "BACK TO NOTES ARCHIVE" : "BACK TO MACHINE DISPLAY";
  return '<main class="crt-game crt-game-panel"><div class="crt-game-kicker">MACHINE / FIELD NOTEBOOK</div>' +
    '<h2>FIELD NOTEBOOK</h2><p class="crt-game-description">A browser-local record of discoveries and visitor-written impressions. Your impressions are interpretive, not documentary archive records or purchase receipts.</p>' +
    '<ul class="crt-game-list">' + list + '</ul>' + composer +
    '<button type="button" class="crt-game-back" data-game-notebook-return>' + returnLabel + '</button></main>';
}

function renderStatus() {
  const data = snapshot();
  const storage = data.persistence?.readOnly ? "READ-ONLY / SAVE FROM A NEWER VERSION" :
    data.persistence?.available ? "LOCAL VERSIONED SAVE AVAILABLE" : "LOCAL STORAGE UNAVAILABLE / SESSION ONLY";
  return '<main class="crt-game crt-game-panel"><div class="crt-game-kicker">MACHINE / GAME STATE</div>' +
    '<h2>SAVE / STATUS</h2><p class="crt-game-description">' + escapeHTML(storage) + '</p>' +
    '<p class="crt-game-description">This save contains game scenes, inventory, quest progress and Field Notebook entries only. It does not contain machine credits, purchase receipts, archive collections or canonical archive records.</p>' +
    '<div class="crt-game-data-actions"><button type="button" data-game-export>EXPORT GAME SAVE</button>' +
    '<label class="crt-game-file-label">IMPORT GAME SAVE<input type="file" data-game-import accept="application/json,.json"></label>' +
    '<button type="button" data-game-reset>RESET GAME SAVE</button></div>' +
    '<button type="button" class="crt-game-back" data-game-return>BACK TO MACHINE DISPLAY</button></main>';
}

function renderGame(panel) {
  if (!engine || !screen) return;
  currentPanel = panel || null;
  const data = snapshot();
  gameViewDisplayed = true;
  let html;
  if (panel === "pocket") html = renderPocket();
  else if (panel === "notebook") html = renderNotebook();
  else if (panel === "status") html = renderStatus();
  else html = renderScene();
  screen.innerHTML = html;
  syncGameActionButtons();
  if (window.JIHANKI_AUDIO) {
    if (panel === "pocket" || panel === "notebook" || panel === "status") window.JIHANKI_AUDIO.setState("collection");
    else window.JIHANKI_AUDIO.setState(audioProfileForScene());
  }
}

function machineGameViewIsActive() {
  return window.JIHANKI_MACHINE?.getState?.().currentView === "game";
}

function ensureMachineGameView() {
  if (machineGameViewIsActive()) return true;
  const result = window.JIHANKI_MACHINE?.enterGameMode?.();
  if (!result?.accepted) {
    announce("THE MACHINE CANNOT ENTER GAME MODE / " + String(result?.reason || "MACHINE TRANSITION UNAVAILABLE").toUpperCase());
    return false;
  }
  return true;
}

function enterGameMode() {
  if (!engine) return false;
  const result = window.JIHANKI_MACHINE?.enterGameMode?.();
  if (!result?.accepted) {
    announce("FOLLOW RETURN TRACE UNAVAILABLE / " + String(result?.reason || "MACHINE TRANSITION UNAVAILABLE").toUpperCase());
    return false;
  }
  gameMode = true;
  notebookReturnMarkup = null;
  notebookReturnPanel = null;
  notice = "FOLLOW RETURN TRACE / THE DISPLAY CHANGES INSIDE THE ORIGINAL JIHANKI CABINET.";
  renderGame();
  return true;
}

function restoreGameDisplay(message) {
  notebookReturnMarkup = null;
  notebookReturnPanel = null;
  if (!ensureMachineGameView()) return;
  if (message) notice = message;
  renderGame();
}

function pendingGameDelivery(data = snapshot()) {
  return data.machineDisplay?.sceneId === "cabinet-forecourt" &&
    !(data.inventory || []).some(item => item.id === "obj-carbon-slip") &&
    (data.machineDisplay.hotspots || []).some(spot => spot.id === "pickup-tray");
}

function performHotspot(spotId) {
  const data = snapshot();
  const display = data.machineDisplay;
  const spot = (display.hotspots || []).find(item => item.id === spotId);
  if (!spot) return;
  if (spot.id === "pickup-tray") {
    announce("A CARBON SLIP IS WAITING AT THE PHYSICAL PICKUP SHUTTER. PRESS MEMORY / PICK UP ON THE CABINET TO RETRIEVE IT.");
    pickupButton?.focus();
    return;
  }
  const result = engine.performAction(spotId);
  if (!result.accepted) {
    notice = result.reason === "quest-conditions-not-met"
      ? (spot.incompleteText || "THE COMPARISON IS NOT READY. INSPECT THE RELAY, RETRIEVE THE SLIP AND SELECT LISTEN AT THE RETURN PIPE.")
      : (spot.missingObjectText || ("ACTION NOT ACCEPTED / " + String(result.reason || "UNKNOWN").toUpperCase()));
    renderGame();
    return;
  }
  if (spot.action === "archive-record") {
    const record = recordById(spot.archiveRecordId || result.result?.recordId);
    if (record && window.JIHANKI_MACHINE?.openItem) {
      notice = "OPENING CANONICAL ARCHIVE RECORD / " + String(record.id).toUpperCase();
      window.JIHANKI_MACHINE.openItem(record);
      return;
    }
  }
  if (spot.action === "operate" && spot.flagId) {
    // The shared audio contract gives an accepted machine operation one tactile
    // button cue. Rejected actions and other hotspot types remain silent.
    if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.sfx("button");
    const active = Boolean(snapshot().flags?.[spot.flagId]);
    notice = active ? (spot.onText || spot.response || "RELAY OPERATED.") :
      (spot.offText || spot.response || "RELAY RETURNED TO IDLE.");
  } else {
    notice = result.result?.response || spot.response || "MACHINE RESPONSE RECORDED.";
  }
  renderGame();
}

function addScreenReturnControl() {
  if (!gameMode || !screen || gameViewDisplayed || machineInMaintenance()) return;
  if (screen.querySelector("[data-back-to-trace]")) return;
  let group = screen.querySelector(".crt-game-context-actions");
  if (!group) {
    group = document.createElement("div");
    group.className = "crt-game-context-actions";
    screen.append(group);
  }
  const back = document.createElement("button");
  back.type = "button";
  back.dataset.backToTrace = "true";
  back.textContent = "BACK TO TRACE";
  group.append(back);
  const machineState = window.JIHANKI_MACHINE?.getState?.();
  if (machineState?.activeCategory === "text-index" || machineState?.activeCategory === "notes") {
    const notebook = document.createElement("button");
    notebook.type = "button";
    notebook.dataset.openGameNotebook = "true";
    notebook.textContent = "GAME FIELD NOTEBOOK";
    group.append(notebook);
  }
}

function ensureArchiveReturnControls() {
  if (screen.querySelector(".crt-game")) {
    gameViewDisplayed = true;
    return;
  }
  gameViewDisplayed = false;
  currentPanel = null;
  addScreenReturnControl();
}

function ensureArtifactTraceAction() {
  if (!artifact || !artifact.classList.contains("open") || !currentRecordId) return;
  const metadata = artifactContent?.querySelector(".artifact-meta");
  if (!metadata || artifactContent.querySelector("[data-game-trace-action]")) return;
  if (!gameMode && currentRecordId !== "photo-02") return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "crt-game-record-action";
  button.dataset.gameTraceAction = gameMode ? "back" : "follow";
  button.textContent = gameMode ? "BACK TO TRACE" : "FOLLOW RETURN TRACE";
  button.setAttribute("aria-label", gameMode
    ? "Return to the Cabinet Forecourt trace"
    : "Enter the Cabinet Forecourt trace from this canonical photograph");
  button.title = gameMode ? "Return to the saved machine-world trace" : "Enter the optional trace inside the original JIHANKI CRT";
  // Put the contextual route beside the record metadata, before a large image
  // or long body can push it below the first visible part of the record viewer.
  metadata.insertAdjacentElement("afterend", button);
}

function handleTraceAction(action) {
  if (artifact?.classList.contains("open")) artifactClose?.click();
  if (action === "follow") enterGameMode();
  else restoreGameDisplay("RETURNED TO THE SAVED MACHINE-WORLD TRACE.");
}

window.addEventListener("jihanki:event", event => {
  const entry = event.detail;
  if (entry?.type !== "memory-opened") return;
  currentRecordId = String(entry.detail?.itemId || "");
  queueMicrotask(ensureArtifactTraceAction);
});

if (artifactContent) {
  artifactObserver.observe(artifactContent, { childList: true, subtree: true });
}
if (artifact) {
  artifactObserver.observe(artifact, { attributes: true, attributeFilter: ["class"] });
  artifact.addEventListener("transitionend", () => {
    if (!artifact.classList.contains("open")) currentRecordId = null;
  });
}

if (gameActionBank) {
  gameActionBank.addEventListener("click", event => {
    const button = event.target.closest("[data-game-control]");
    if (!button || button.disabled || !gameMode || !gameViewDisplayed ||
        machineInMaintenance() || artifact?.classList.contains("open")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    // Keyboard activation is also an explicit user gesture; reuse the original
    // shared machine loop rather than creating a game-only audio activation path.
    if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.start();
    const index = Number(String(button.dataset.gameControl || "").replace("button_", "")) - 1;
    const action = GAME_ACTIONS_BY_SCENE[snapshot().machineDisplay.sceneId]?.[index];
    if (!action) return;
    if (action.panel) renderGame(action.panel);
    else if (action.hotspot) performHotspot(action.hotspot);
  }, true);
}

if (screen) {
  screenObserver.observe(screen, { childList: true, subtree: true });
  screen.addEventListener("click", event => {
    const traceAction = event.target.closest("[data-game-hotspot]");
    const back = event.target.closest("[data-back-to-trace]");
    const openNotebook = event.target.closest("[data-open-game-notebook]");
    const panel = event.target.closest("[data-game-panel]");
    const gameBack = event.target.closest("[data-game-return]");
    const notebookBack = event.target.closest("[data-game-notebook-return]");
    if (traceAction) {
      event.preventDefault(); event.stopImmediatePropagation();
      if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.start();
      performHotspot(traceAction.dataset.gameHotspot);
      return;
    }
    if (back) {
      event.preventDefault(); event.stopImmediatePropagation();
      restoreGameDisplay("RETURNED FROM THE ARCHIVE VIEW TO THE SAME MACHINE SCENE.");
      return;
    }
    if (openNotebook) {
      event.preventDefault(); event.stopImmediatePropagation();
      notebookReturnMarkup = screen.innerHTML;
      notebookReturnPanel = currentPanel;
      renderGame("notebook");
      return;
    }
    if (panel) {
      event.preventDefault(); event.stopImmediatePropagation();
      notebookReturnMarkup = null;
      notebookReturnPanel = null;
      renderGame(panel.dataset.gamePanel);
      return;
    }
    if (gameBack) {
      event.preventDefault(); event.stopImmediatePropagation();
      restoreGameDisplay("RETURNED TO THE MACHINE DISPLAY.");
      return;
    }
    if (notebookBack) {
      event.preventDefault(); event.stopImmediatePropagation();
      if (notebookReturnMarkup) {
        const markup = notebookReturnMarkup;
        const returnPanel = notebookReturnPanel;
        notebookReturnMarkup = null;
        notebookReturnPanel = null;
        screen.innerHTML = markup;
        ensureArchiveReturnControls();
        gameViewDisplayed = Boolean(screen.querySelector(".crt-game"));
        currentPanel = gameViewDisplayed ? returnPanel : null;
        if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.setState(gameViewDisplayed ? audioProfileForScene() : "browsing");
      } else restoreGameDisplay("RETURNED TO THE MACHINE DISPLAY.");
      return;
    }
    const exportButton = event.target.closest("[data-game-export]");
    if (exportButton) {
      event.preventDefault(); event.stopImmediatePropagation();
      const data = engine.exportSave();
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "jihanki-game-save.json";
      link.click();
      URL.revokeObjectURL(url);
      announce("GAME SAVE EXPORTED. ARCHIVE RECORDS AND MACHINE TRANSACTIONS WERE NOT INCLUDED.");
      return;
    }
    const resetButton = event.target.closest("[data-game-reset]");
    if (resetButton) {
      event.preventDefault(); event.stopImmediatePropagation();
      if (!window.confirm("Reset only the Cabinet Forecourt game save? Archive records, collections, receipts and credits will remain unchanged.")) return;
      const result = engine.reset();
      if (result.accepted) {
        notebookReturnMarkup = null;
        notebookReturnPanel = null;
        notice = "GAME SAVE RESET. THE CANONICAL ARCHIVE AND MACHINE TRANSACTIONS ARE UNCHANGED.";
        renderGame(currentPanel);
      } else announce("RESET NOT AVAILABLE / " + String(result.reason || "UNKNOWN REASON"));
    }
  }, true);

  screen.addEventListener("submit", event => {
    if (!gameMode || !gameViewDisplayed) return;
    const form = event.target.closest("[data-game-impression-form]");
    if (!form) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const input = form.querySelector('[name="impression"]');
    const result = engine.recordImpression(input?.value || "");
    if (!result.accepted) {
      const message = result.reason === "empty-impression"
        ? "WRITE A SHORT OBSERVATION FIRST."
        : result.reason === "impression-too-long"
          ? "KEEP THE FIELD IMPRESSION UNDER 500 CHARACTERS."
          : result.reason === "save-from-newer-version-read-only"
            ? "THIS SAVE IS READ-ONLY."
            : "THE FIELD IMPRESSION COULD NOT BE RECORDED.";
      const status = form.querySelector("[data-game-impression-status]");
      if (status) status.textContent = message;
      announce(message);
      input?.focus();
      return;
    }
    notice = result.result?.message || "FIELD IMPRESSION RECORDED.";
    renderGame("notebook");
  }, true);

  screen.addEventListener("change", event => {
    if (!gameMode) return;
    const input = event.target.closest("[data-game-import]");
    if (!input || !input.files?.[0]) return;
    input.files[0].text().then(raw => {
      const result = engine.importSave(raw);
      if (result.accepted) {
        notice = "GAME SAVE IMPORTED.";
        notebookReturnMarkup = null;
        notebookReturnPanel = null;
        renderGame(currentPanel);
      } else announce("IMPORT REJECTED / " + String(result.reason || "INVALID SAVE").toUpperCase());
    }).catch(() => announce("IMPORT FAILED / FILE COULD NOT BE READ."));
    input.value = "";
  }, true);
}

if (artifactContent) {
  artifactContent.addEventListener("click", event => {
    const action = event.target.closest("[data-game-trace-action]");
    if (!action) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    handleTraceAction(action.dataset.gameTraceAction);
  }, true);
}

if (homeButton) {
  homeButton.addEventListener("click", event => {
    if (!gameMode || machineInMaintenance()) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (artifact?.classList.contains("open")) artifactClose?.click();
    const result = engine.returnToStart();
    if (result.accepted && ensureMachineGameView()) {
      notice = "HOME / RETURNED TO THE STABLE CABINET FORECOURT. GAME PROGRESS IS PRESERVED.";
      if (window.JIHANKI_AUDIO) {
        window.JIHANKI_AUDIO.sfx("home");
        window.JIHANKI_AUDIO.setState("idle");
      }
      notebookReturnMarkup = null;
      renderGame();
    } else announce("HOME RETURN FAILED / " + String(result.reason || "UNKNOWN REASON"));
  }, true);
}

if (pickupButton) {
  pickupButton.addEventListener("click", event => {
    if (!gameMode || !gameViewDisplayed || machineInMaintenance()) return;
    const machineState = window.JIHANKI_MACHINE?.getState?.();
    if (machineState?.purchasePending || machineState?.transaction?.status === "pending") return;
    const data = snapshot();
    const sceneId = data.machineDisplay.sceneId;
    const held = (data.inventory || []).some(item => item.id === "obj-carbon-slip");

    if (sceneId === "machine-interior") {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.sfx("button");
      renderGame("pocket");
      return;
    }
    if (sceneId !== "cabinet-forecourt") return;
    if (held) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.sfx("button");
      announce("THE CARBON SLIP IS ALREADY RETRIEVED. IT IS IN THE GAME POCKET; NO SECOND ITEM IS WAITING AT THE SHUTTER.");
      return;
    }

    const spot = (data.machineDisplay.hotspots || []).find(item => item.id === "pickup-tray");
    if (!spot || !pendingGameDelivery(data)) return;

    // Only consume the physical pickup event after every archive, service and game
    // guard proves that the Carbon Slip is the item actually waiting at the shutter.
    event.preventDefault();
    event.stopImmediatePropagation();
    if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.sfx("button");
    const result = engine.performAction("pickup-tray");
    if (result.accepted && !result.result?.alreadyCollected) {
      notice = spot.response || "CARBON SLIP RETRIEVED.";
      if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.eventSequence(["takeOff", "pickupClose"]);
      renderGame();
    } else {
      notice = "THE PICKUP COULD NOT BE COMPLETED / " + String(result.reason || "ALREADY COLLECTED").toUpperCase();
      renderGame();
    }
  }, true);
}

document.addEventListener("keydown", event => {
  if (!gameMode || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === "Escape" && gameViewDisplayed && !machineInMaintenance()) {
    event.preventDefault();
    event.stopImmediatePropagation();
    const result = engine.returnToStart();
    if (result.accepted && ensureMachineGameView()) {
      notice = "RETURNED TO THE STABLE CABINET FORECOURT.";
      if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.setState("idle");
      renderGame();
    }
  }
}, true);

async function boot() {
  if (!screen || !window.JIHANKI_GAME_ENGINE) return;
  try {
    const response = await fetch(new URL("../../data/game/world.json", import.meta.url), { cache: "no-cache" });
    if (!response.ok) throw new Error("world-definition-fetch-failed");
    world = await response.json();
    engine = window.JIHANKI_GAME_ENGINE.create({ world, objects: world.objects, quests: world.quests });
    lastSnapshot = engine.getSnapshot();
    engine.subscribe(nextSnapshot => {
      lastSnapshot = nextSnapshot;
      if (gameViewDisplayed) renderGame(currentPanel);
    });
  } catch (error) {
    announce("MACHINE-WORLD ENGINE UNAVAILABLE / " + String(error.message || error).toUpperCase());
  }
}

boot();
