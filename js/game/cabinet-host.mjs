/* Host adapter: JIHANKI remains the application and the cabinet remains the world.
   This module mounts only the game-world display in the original CRT. */
import {
  CABINET_GAME_ACTIONS,
  normalizeCabinetSlotCategory,
  resolveCabinetGameAction,
  resolveCabinetSlotEvidence,
  resolveCabinetTraceActions,
  resolveCabinetTraceLabel,
  resolveCabinetTraceSymbol,
} from "./action-map.mjs";
const screen = document.getElementById("screen-content");
const products = document.getElementById("products");
const artifact = document.getElementById("artifact");
const artifactContent = document.getElementById("artifact-content");
const artifactClose = document.getElementById("artifact-close");
const machineAnnouncer = document.getElementById("machine-announcer");
const homeButton = document.getElementById("home-button");
const pickupButton = document.getElementById("memory-button");
const gameActionBank = document.getElementById("game-action-buttons");
const gameActionButtons = Array.from(
  gameActionBank?.querySelectorAll("[data-game-control]") || [],
);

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
let panelHistory = [];
let panelFocusHistory = [];
let focusedHotspotId = null;
let focusedRecordId = null;
let currentArchiveSlotCategory = null;
const GAME_SCROLL_REGION_SELECTORS = Object.freeze([
  ".crt-game",
  ".crt-game-main",
]);
const gameScrollPositions = new Map();
let activeGameScrollKey = null;

const GAME_ACTION_GLYPHS = Object.freeze({
  aperture:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 5.5h15v13h-15zM8 8.5h8v7H8zM11 5.5v-2M13 18.5v2"/></svg>',
  photograph:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="4.5" width="17" height="15" rx="1"/><circle cx="9" cy="9.5" r="1.6"/><path d="m5 17 5.1-5 3.3 3 2.4-2 3.2 4"/></svg>',
  soundWaves:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 10h3l4-3v10l-4-3H4zM14 9c2 2 2 4 0 6M17 6c4 3 4 9 0 12"/></svg>',
  threshold:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 3.5v17M17 3.5v17M7 12h4M17 12h-4M11 8v8M13 8v8"/></svg>',
  status:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="4.5" width="17" height="15" rx=".6"/><path d="M7 15v-3M11 15V9M15 15v-5M19 15v-2M6 17h12"/></svg>',
  pocket:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 9.5h18l-2 10H5zM5 9.5l1.3-5h11.4L19 9.5M9 9.5v3h6v-3"/></svg>',
  notebook:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 4.5h11.5L19 7v13H5zM16.5 4.5V7H19M8 10h8M8 13h8M8 16h6M12 4.5v15.5"/></svg>',
  relay:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 7h14M7 12h10M9 17h6"/></svg>',
  pipe: '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 19V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2h2M14 14c1.3-1.3 2.7-1.3 4 0M13 17c2.1-2.2 4.9-2.2 7 0"/></svg>',
  pulseCycle:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6h3v5H3zM9 6h3v5H9zM15 6h3v5h-3zM20 7v3M3 16h15M15 13l3 3-3 3"/></svg>',
  slip: '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 3.5h8l4 4v8H7zM15 3.5v4h4M10 11h6M10 14h4M3.5 19h17"/></svg>',
  coolingFan:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="1.7"/><path d="M11 10c-2.7-1.2-3.4-4-1.4-5.7 1.7-1.5 4.7.2 3.9 3.2L12 11M14 12c1.2-2.7 4-3.4 5.7-1.4 1.5 1.7-.2 4.7-3.2 3.9L13 13M12 14c2.7 1.2 3.4 4 1.4 5.7-1.7 1.5-4.7-.2-3.9-3.2L11 13M10 12c-1.2 2.7-4 3.4-5.7 1.4-1.5-1.7.2-4.7 3.2-3.9L11 11"/></svg>',
  compare:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16M7 5v4M12 10v4M17 15v4"/></svg>',
  map: '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m4 6 5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14"/></svg>',
  bookmark:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 4.5h12v15l-6-4-6 4z"/></svg>',
});

const screenObserver = new MutationObserver(() => {
  if (gameMode && screen) {
    gameViewDisplayed = Boolean(screen.querySelector(".crt-game"));
    if (!gameViewDisplayed) ensureArchiveReturnControls();
  }
  syncCabinetSlotIndicators();
  syncGameActionButtons();
});
const artifactObserver = new MutationObserver(() => {
  if (!artifact?.classList.contains("open")) currentRecordId = null;
  else ensureArtifactTraceAction();
  syncCabinetSlotIndicators();
  syncGameActionButtons();
});

function escapeHTML(value) {
  return String(value == null ? "" : value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function syncSceneNoticeTicker() {
  const status = screen?.querySelector(".crt-game-notice");
  const copies = status?.querySelectorAll?.(".crt-game-notice-copy") || [];
  if (!status || copies.length < 2) return;
  const copyWidth = Number(
    copies[0].scrollWidth || copies[0].getBoundingClientRect?.().width || 0,
  );
  const availableWidth = Number(status.clientWidth || 0);
  const overflowing = copyWidth > availableWidth + 4;
  status.classList.toggle("is-scrolling", overflowing);
  if (overflowing) {
    const duration = Math.max(12, Math.min(42, copyWidth / 22));
    status.style?.setProperty?.("--notice-duration", duration + "s");
  } else {
    status.style?.removeProperty?.("--notice-duration");
  }
}

function updateSceneNotice() {
  const status = screen?.querySelector(".crt-game-notice");
  const copies = status?.querySelectorAll?.(".crt-game-notice-copy") || [];
  if (!status || !copies.length) return;
  copies.forEach((copy) => {
    copy.textContent = notice;
  });
  status.title = notice;
  syncSceneNoticeTicker();
}

function announce(message) {
  notice = String(message || "");
  if (machineAnnouncer) machineAnnouncer.textContent = notice;
  updateSceneNotice();
}

window.addEventListener("jihanki:machine-notice", (event) => {
  const message = String(event.detail?.message || "").trim();
  if (message) announce(message);
});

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

function cabinetActionContext() {
  const data = snapshot();
  return {
    sceneId: data.machineDisplay?.sceneId,
    currentPanel,
    panelReturnPanel: panelHistory.length
      ? panelHistory[panelHistory.length - 1]
      : null,
    focusedHotspotId,
    focusedRecordId,
    snapshot: data,
    world,
  };
}

function syncGameActionButtons() {
  if (!gameActionBank) return;
  const visible = Boolean(
    engine &&
    gameMode &&
    gameViewDisplayed &&
    !machineInMaintenance() &&
    !artifact?.classList.contains("open"),
  );
  gameActionBank.hidden = !visible;
  gameActionBank.setAttribute("aria-hidden", String(!visible));
  const context = visible ? cabinetActionContext() : null;
  gameActionButtons.forEach((button, index) => {
    const action = CABINET_GAME_ACTIONS[index];
    const resolved =
      action && context ? resolveCabinetGameAction(action.id, context) : null;
    const icon = button.querySelector("[data-game-action-icon]");
    const verb = button.querySelector("[data-game-action-label]");
    const caption = gameActionBank.querySelector(
      '[data-game-action-caption="' + button.dataset.gameControl + '"]',
    );
    const description = gameActionBank.querySelector(
      '[data-game-action-description="' + button.dataset.gameControl + '"]',
    );
    if (icon)
      icon.innerHTML = action ? GAME_ACTION_GLYPHS[action.glyph] || "" : "";
    if (verb) verb.textContent = action ? action.label : "";
    if (caption) caption.textContent = action ? action.label : "";
    if (description)
      description.textContent = action
        ? action.accessibleName.replace(action.label + " — ", "")
        : "";
    const disabled =
      !visible ||
      !action ||
      !resolved ||
      resolved.kind === "unavailable" ||
      resolved.kind === "noop";
    button.disabled = disabled;
    if (action && caption && description) {
      // The visible caption is the button's accessible name; the longer
      // instruction is exposed as its description, avoiding a label mismatch.
      button.setAttribute("aria-labelledby", caption.id);
      button.setAttribute("aria-describedby", description.id);
      button.title = resolved?.reason
        ? action.accessibleName + " / " + resolved.reason
        : action.accessibleName;
    } else {
      button.removeAttribute("aria-labelledby");
      button.removeAttribute("aria-describedby");
      button.removeAttribute("title");
    }
  });
}

function cabinetSlotButtons() {
  return Array.from(
    document.querySelectorAll?.("#products .product[data-category]") || [],
  );
}

function syncCabinetSlotIndicators() {
  const buttons = cabinetSlotButtons();
  const gameActive = Boolean(gameMode && engine && !machineInMaintenance());
  const traceSceneActive = Boolean(
    gameActive && gameViewDisplayed && !currentPanel,
  );
  products?.setAttribute("data-game-mode", String(gameActive));
  products?.setAttribute("data-game-active", String(traceSceneActive));

  const display = traceSceneActive ? snapshot().machineDisplay : null;
  const traceActions = display ? resolveCabinetTraceActions(display) : [];

  buttons.forEach((button, index) => {
    const label = button.querySelector(".product-label");
    const originalLabel =
      button.dataset.originalProductLabel ||
      label?.textContent.trim() ||
      button.textContent.trim();
    if (!button.dataset.originalProductLabel)
      button.dataset.originalProductLabel = originalLabel;

    const originalAriaLabel =
      button.dataset.originalAriaLabel ||
      button.getAttribute("aria-label") ||
      originalLabel;
    if (!button.dataset.originalAriaLabel)
      button.dataset.originalAriaLabel = originalAriaLabel;

    const originalTitle =
      button.dataset.originalTitle !== undefined
        ? button.dataset.originalTitle
        : button.title || "";
    if (button.dataset.originalTitle === undefined)
      button.dataset.originalTitle = originalTitle;

    button.classList.toggle("is-game-trace-slot", traceSceneActive);
    button.classList.toggle(
      "is-game-trace-return",
      gameActive && !traceSceneActive,
    );
    button.classList.remove("is-game-trace-empty");
    button.classList.remove("is-game-trace-symbol");
    button.removeAttribute("data-game-hotspot");
    delete button.dataset.gameHotspot;

    if (!gameActive) {
      if (label) label.textContent = originalLabel;
      button.disabled = false;
      button.setAttribute("aria-label", originalAriaLabel);
      button.title = originalTitle;
      return;
    }

    if (!traceSceneActive) {
      if (label) label.textContent = "RETURN TO YOUR TRACE";
      button.disabled = false;
      button.setAttribute(
        "aria-label",
        "B" +
          (index + 1) +
          " / RETURN TO YOUR TRACE. Restore the same scene and keep your progress.",
      );
      button.title = "RETURN TO YOUR TRACE";
      return;
    }

    const spot = traceActions[index] || null;
    if (!spot) {
      if (label) label.textContent = "NO TRACE ACTION";
      button.disabled = true;
      button.classList.add("is-game-trace-empty");
      button.setAttribute(
        "aria-label",
        "B" + (index + 1) + " / No trace action is assigned in this scene.",
      );
      button.title = "No trace action is available in this slot.";
      return;
    }

    const visibleLabel = resolveCabinetTraceLabel(spot);
    const symbol = resolveCabinetTraceSymbol(spot);
    if (label) label.textContent = symbol || visibleLabel;
    button.classList.toggle("is-game-trace-symbol", Boolean(symbol));
    button.dataset.gameHotspot = String(spot.id);
    button.disabled = false;
    // Keep the visible pictogram and its plain-language meaning in the accessible name.
    button.setAttribute(
      "aria-label",
      (symbol ? symbol + " " + visibleLabel : visibleLabel) +
        " — B" +
        (index + 1) +
        " / " +
        String(spot.label || visibleLabel),
    );
    button.title = String(spot.label || visibleLabel);
  });
}

function updateArchiveSlotEvidence() {
  if (!gameMode || !currentArchiveSlotCategory || gameViewDisplayed) return;
  const archive = screen?.querySelector(".archive");
  if (!archive) return;
  const data = snapshot();
  const button = cabinetSlotButtons().find(
    (item) =>
      normalizeCabinetSlotCategory(item.dataset.category) ===
      currentArchiveSlotCategory,
  );
  const label =
    button?.querySelector?.(".product-label")?.textContent ||
    currentArchiveSlotCategory.toUpperCase();
  const model = resolveCabinetSlotEvidence(currentArchiveSlotCategory, {
    archiveRecords: window.JIHANKI_ARCHIVE || [],
    snapshot: data,
    world,
    label,
  });

  let panel = archive.querySelector("[data-game-slot-evidence]");
  if (!panel) {
    panel = document.createElement("section");
    panel.className = "crt-game-slot-evidence";
    panel.setAttribute("data-game-slot-evidence", "");
    panel.setAttribute("aria-label", "Archive slot investigation status");
    const firstRecord = archive.querySelector(".archive-group, .archive-item");
    if (firstRecord) archive.insertBefore(panel, firstRecord);
    else archive.append(panel);
  }

  const sourceRows = model.sourceRecords
    .map(
      (record) =>
        '<li class="' +
        (record.read ? "is-read" : "is-unread") +
        '"><span>' +
        escapeHTML(record.title) +
        "</span><strong>" +
        (record.read ? "READ" : "UNREAD") +
        "</strong></li>",
    )
    .join("");
  const panelHTML =
    '<div class="crt-game-slot-evidence__header"><span>SLOT / ' +
    escapeHTML(model.label) +
    "</span><strong>" +
    (model.sourceCount ? "TRACE SOURCES" : "NO CURRENT GAME SOURCES") +
    "</strong></div><p>" +
    (model.sourceCount
      ? "Open a trace source below. Closing its record returns to this slot."
      : "This bay remains a normal archive selector; no current investigation uses its records.") +
    "</p>" +
    (sourceRows
      ? '<ul class="crt-game-slot-evidence__sources">' + sourceRows + "</ul>"
      : "");
  if (panel.innerHTML !== panelHTML) panel.innerHTML = panelHTML;

  const evidenceById = new Map(
    model.sourceRecords.map((record) => [record.id, record]),
  );
  archive.querySelectorAll(".archive-item[data-archive-id]").forEach((item) => {
    const record = evidenceById.get(String(item.dataset.archiveId));
    const existing = item.querySelector("[data-game-evidence-status]");
    if (!record) {
      existing?.remove();
      return;
    }
    const badge = existing || document.createElement("small");
    badge.className = "archive-game-evidence";
    badge.setAttribute("data-game-evidence-status", "");
    const labelText = record.read
      ? "TRACE SOURCE / READ"
      : "TRACE SOURCE / UNREAD";
    if (badge.textContent !== labelText) badge.textContent = labelText;
    if (!existing) item.append(badge);
    item.classList.toggle("has-game-evidence", true);
    item.classList.toggle("is-game-evidence-read", record.read);
  });
  syncCabinetSlotIndicators();
}

function recordById(id) {
  return (
    (window.JIHANKI_ARCHIVE || []).find(
      (item) => String(item.id) === String(id),
    ) || null
  );
}

function audioProfileForScene() {
  const display = machineDisplay();
  if (display.sceneId === "machine-interior") return "service";
  return "idle";
}

function threeMarksMechanismState(data) {
  const inventory = data.inventory || [];
  const hasSlip = inventory.some((item) => item.id === "obj-carbon-slip");
  return {
    slip: !hasSlip
      ? "NOT RETRIEVED"
      : data.flags?.["carbon-slip-seated"]
        ? "SEATED"
        : "IN POCKET / UNSEATED",
    plate: (data.inspectedHotspotIds || []).includes("relay-plate")
      ? "MARKS INSPECTED"
      : "NOT INSPECTED",
    pipe: (data.heardHotspotIds || []).includes("return-pipe")
      ? "3 PULSES / PAUSE"
      : "NOT READ",
    relay: data.flags?.["cooling-relay-on"] ? "VIBRATING" : "IDLE",
    cycle: data.flags?.["three-pulse-cycle-selected"]
      ? "THREE / REST"
      : "STEADY",
  };
}

function renderMechanismState(data) {
  if (data.machineDisplay?.sceneId !== "machine-interior") return "";
  const state = threeMarksMechanismState(data);
  const rows = [
    ["SLIP", state.slip, state.slip === "SEATED" ? "complete" : "pending"],
    [
      "PLATE",
      state.plate,
      state.plate === "MARKS INSPECTED" ? "complete" : "pending",
    ],
    [
      "PIPE",
      state.pipe,
      state.pipe === "3 PULSES / PAUSE" ? "complete" : "pending",
    ],
    ["RELAY", state.relay, state.relay === "VIBRATING" ? "active" : "pending"],
  ];
  const completeCount = rows.filter(
    ([, , status]) => status === "complete" || status === "active",
  ).length;
  const cycleSelected = state.cycle === "THREE / REST";
  return (
    '<section class="crt-game-mechanism-state" aria-label="Return Channel mechanism state">' +
    '<div class="crt-game-mechanism-heading">' +
    '<span class="crt-game-mechanism-title">RETURN CHANNEL / STATUS</span>' +
    '<span class="crt-game-mechanism-progress">' +
    completeCount +
    " OF 4 READY</span>" +
    "</div>" +
    '<div class="crt-game-mechanism-list">' +
    rows
      .map(
        ([label, value, status], index) =>
          '<div class="crt-game-mechanism-row is-' +
          status +
          '">' +
          '<span class="crt-game-mechanism-index">0' +
          (index + 1) +
          "</span>" +
          '<span class="crt-game-mechanism-label">' +
          escapeHTML(label) +
          "</span>" +
          '<span class="crt-game-mechanism-value">' +
          escapeHTML(value) +
          "</span>" +
          '<span class="crt-game-mechanism-mark" aria-hidden="true">' +
          (status === "complete" ? "OK" : status === "active" ? "ON" : "--") +
          "</span>" +
          "</div>",
      )
      .join("") +
    "</div>" +
    '<div class="crt-game-cycle-row">' +
    '<span class="crt-game-cycle-label">CYCLE</span>' +
    '<span class="crt-game-cycle-option' +
    (!cycleSelected ? " is-selected" : "") +
    '">STEADY</span>' +
    '<span class="crt-game-cycle-divider">/</span>' +
    '<span class="crt-game-cycle-option' +
    (cycleSelected ? " is-selected" : "") +
    '">THREE / REST</span>' +
    "</div>" +
    "</section>"
  );
}

function threeMarksGuidance(data) {
  const state = threeMarksMechanismState(data);
  const missing = [];
  if (state.slip === "NOT RETRIEVED")
    missing.push("retrieve the Carbon Slip with MEMORY / PICK UP");
  else if (state.slip !== "SEATED")
    missing.push("seat the Carbon Slip in the slot");
  if (state.plate !== "MARKS INSPECTED")
    missing.push("inspect the relay plate");
  if (state.pipe !== "3 PULSES / PAUSE")
    missing.push("read the pipe's three-pulse / pause clue with LISTEN");
  if (state.relay !== "VIBRATING")
    missing.push("operate the cooling relay until it is vibrating");
  return missing.length
    ? "NOT READY TO COMPARE / " + missing.join(" · ") + "."
    : "READY TO COMPARE / SELECT THE CYCLE: STEADY OR THREE / REST.";
}

function renderArchiveConnectionState(data) {
  if (data.machineDisplay?.sceneId !== "memory-weave") return "";
  const viewed = new Set(data.viewedArchiveRecordIds || []);
  const connected = new Set(data.confirmedArchiveConnectionIds || []);
  const connections = world?.archiveConnections || [];
  const rows = connections
    .map((connection) => {
      const endpoints = (connection.endpointRecordIds || []).map((id) => {
        const record = recordById(id);
        return {
          id,
          title: String(record?.title || id),
        };
      });
      const ready =
        endpoints.length > 0 &&
        endpoints.every((endpoint) => viewed.has(endpoint.id));
      const done = connected.has(connection.id);
      const status = done
        ? "PRESERVED IN NOTEBOOK"
        : ready
          ? "READY TO PRESERVE"
          : "AVAILABLE TO EXPLORE";
      const sourceMarkup = endpoints
        .map(
          (endpoint) =>
            '<span class="crt-game-thread-source" data-archive-source-id="' +
            escapeHTML(endpoint.id) +
            '">' +
            escapeHTML(endpoint.title) +
            "</span>",
        )
        .join(
          '<span class="crt-game-thread-source-separator" aria-hidden="true"> · </span>',
        );
      return (
        '<li class="crt-game-thread-row' +
        (done ? " is-connected" : "") +
        '" data-connection-id="' +
        escapeHTML(connection.id) +
        '">' +
        '<div class="crt-game-thread-row-heading"><strong>' +
        escapeHTML(connection.title || connection.id) +
        '</strong><span class="crt-game-thread-status">' +
        escapeHTML(status) +
        "</span></div>" +
        '<p class="crt-game-thread-claim"><strong>CLAIM</strong><span>' +
        escapeHTML(connection.claimText || connection.title || connection.id) +
        "</span></p>" +
        '<p class="crt-game-thread-sources"><strong>SOURCES</strong><span>' +
        sourceMarkup +
        "</span></p>" +
        '<p class="crt-game-thread-limitation"><strong>LIMIT</strong><span>' +
        escapeHTML(connection.limitationText || "") +
        "</span></p></li>"
      );
    })
    .join("");
  return (
    '<section class="crt-game-thread-state" aria-label="Archive relationships"><div class="crt-game-thread-summary"><strong>UNO-MISAKI / RELATIONSHIPS</strong></div><ul>' +
    rows +
    "</ul><p>Choose either relationship first. Open its source records, then use COMPARE to preserve an evidence-linked Notebook note. The archive itself remains unchanged.</p></section>"
  );
}

function questSummary(snapshotValue) {
  const quest = (snapshotValue.quests || []).find(
    (item) => item.id === "quest-three-marks",
  );
  if (!quest) return "NO ACTIVE DISCOVERY";
  const status = quest.progress?.status;
  if (status === "complete") return "THREE MARKS / RECORDED";
  if (status === "ready") {
    const mechanism = threeMarksMechanismState(snapshotValue);
    if (mechanism.slip !== "SEATED" || mechanism.relay !== "VIBRATING")
      return "THREE MARKS / MECHANISM CHANGED";
    if (mechanism.cycle !== "THREE / REST")
      return "THREE MARKS / TEST THE CYCLE";
    return "THREE MARKS / READY TO COMPARE";
  }
  if (status === "locked") return "THREE MARKS / NOT STARTED";
  return "THREE MARKS / IN PROGRESS";
}

function renderScene() {
  const data = snapshot();
  const display = data.machineDisplay;
  const interior = display.sceneId === "machine-interior";
  const weave = display.sceneId === "memory-weave";
  const stage = weave
    ? "crt-memory-weave"
    : interior
      ? "crt-return-channel"
      : "crt-forecourt";
  const truth = String(display.truthLayer || "fictional").toUpperCase();
  const description = String(display.description || "").trim();
  const title = escapeHTML(display.title || "CABINET FORECOURT");
  const subtitle = escapeHTML(display.subtitle || display.layer || "CRT TRACE");
  const orientation = data.currentScene?.orientation || description;
  const connectionState = weave ? renderArchiveConnectionState(data) : "";
  const headerStatus = weave ? "ARCHIVE / DOCUMENTARY" : "MACHINE / FICTION";
  return (
    '<main class="crt-game crt-game-scene crt-game-shell' +
    (weave ? " crt-game-memory-weave" : "") +
    '" aria-label="JIHANKI machine display / game-world state">' +
    '<header class="crt-game-header"><span>JIHANKI / ' +
    subtitle +
    '</span><span class="crt-game-system-status">' +
    headerStatus +
    "</span></header>" +
    '<section class="crt-game-reader" aria-label="CRT reader / A2–A4">' +
    '<section class="crt-game-main" aria-label="A2 and A3 / Expanded scene reader" tabindex="0">' +
    '<div class="crt-game-heading"><span class="crt-game-kicker">' +
    escapeHTML(String(display.layer || "TRACE").toUpperCase()) +
    " / " +
    escapeHTML(truth) +
    '</span><h1 title="' +
    title +
    '">' +
    title +
    "</h1></div>" +
    '<p class="crt-game-description crt-game-orientation-visible" title="' +
    escapeHTML(orientation || description) +
    '">' +
    escapeHTML(orientation || description) +
    "</p>" +
    '<section class="crt-game-stage ' +
    stage +
    '" aria-label="Current scene">' +
    '<div class="crt-game-stage-grid" aria-hidden="true"></div>' +
    '<span class="crt-game-stage-label" aria-hidden="true">' +
    (weave
      ? "ARCHIVE / RELATIONSHIPS"
      : interior
        ? "RETURN / INTERNAL"
        : "SURFACE / FORECOURT") +
    "</span></section>" +
    '<section class="crt-game-preview-state" aria-label="Additional scene and relationship status">' +
    '<p class="crt-game-preview-full-description">' +
    escapeHTML(description) +
    "</p>" +
    renderMechanismState(data) +
    connectionState +
    "</section>" +
    "</section>" +
    renderStableActionLegend() +
    '<footer class="crt-game-status" aria-label="Machine notice ticker"><p class="crt-game-notice" tabindex="0" role="status" aria-live="polite" title="' +
    escapeHTML(notice || "SELECT A TRACE ACTION IN B1–B8.") +
    '"><span class="crt-game-notice-track"><span class="crt-game-notice-copy">' +
    escapeHTML(notice || "SELECT A TRACE ACTION IN B1–B8.") +
    '</span><span class="crt-game-notice-copy" aria-hidden="true">' +
    escapeHTML(notice || "SELECT A TRACE ACTION IN B1–B8.") +
    "</span></span></p></footer></section></main>"
  );
}

function openMachineGameDialog(id, title, content, returnFocus) {
  const result = window.JIHANKI_MACHINE?.openGameDialog?.({
    id,
    title,
    content,
    returnFocus,
  });
  if (!result?.accepted) {
    const reason = String(result?.reason || "dialog-unavailable");
    const message =
      reason === "transaction-busy"
        ? "CAN'T OPEN THIS WINDOW WHILE AN ARCHIVE TRANSACTION IS PENDING. FINISH OR CANCEL IT FIRST."
        : reason === "machine-in-service"
          ? "CAN'T OPEN THIS WINDOW WHILE THE MACHINE IS IN SERVICE."
          : "MACHINE WINDOW UNAVAILABLE / " +
            reason.replace(/-/g, " ").toUpperCase();
    notice = message;
    announce(message);
    return false;
  }
  syncGameActionButtons();
  return true;
}

function setGameDialogStatus(message) {
  const status = artifactContent?.querySelector("[data-game-dialog-status]");
  if (status) status.textContent = String(message || "");
  announce(message);
}

function renderPocketDetailsDialog(objectId) {
  const inventory = snapshot().inventory || [];
  const item = inventory.find((candidate) => candidate.id === objectId);
  if (!item)
    return '<section class="game-dialog-panel game-pocket-detail"><p>THIS ITEM IS NO LONGER IN YOUR POCKET.</p></section>';
  const description = String(item.description || "No description available.");
  const inspection = String(item.inspectText || "");
  const targetIds = new Set(
    Array.isArray(item.useTargets) ? item.useTargets : [],
  );
  const targetDetails = (world?.scenes || []).flatMap((scene) =>
    (scene.spots || [])
      .filter((spot) => targetIds.has(spot.id))
      .map((spot) => ({ scene: scene.title, label: spot.label })),
  );
  const sourceRecords = (
    Array.isArray(item.sourceRecordIds) ? item.sourceRecordIds : []
  )
    .map(recordById)
    .filter(Boolean);
  const useMarkup = targetDetails.length
    ? '<section class="game-pocket-section"><h3>WHERE IT CAN BE USED</h3><ul>' +
      targetDetails
        .map(
          (target) =>
            "<li><strong>" +
            escapeHTML(target.scene) +
            "</strong><span>" +
            escapeHTML(target.label) +
            "</span></li>",
        )
        .join("") +
      "</ul></section>"
    : "";
  const sourceMarkup = sourceRecords.length
    ? '<section class="game-pocket-section"><h3>LINKED ARCHIVE RECORDS</h3><ul>' +
      sourceRecords
        .map(
          (record) => "<li>" + escapeHTML(record.title || record.id) + "</li>",
        )
        .join("") +
      "</ul></section>"
    : "";
  const inspectionMarkup =
    inspection && inspection !== description
      ? '<section class="game-pocket-section"><h3>INSPECTION DETAILS</h3><p>' +
        escapeHTML(inspection) +
        "</p></section>"
      : "";
  return (
    '<section class="game-dialog-panel game-pocket-detail" data-pocket-object="' +
    escapeHTML(item.id) +
    '">' +
    '<p class="game-pocket-kicker">GAME OBJECT / ' +
    escapeHTML(String(item.truthLayer || "fictional").toUpperCase()) +
    '</p><h2 class="game-pocket-title">' +
    escapeHTML(item.name) +
    "</h2>" +
    '<p class="game-pocket-description">' +
    escapeHTML(description) +
    "</p>" +
    '<dl class="game-pocket-facts"><div><dt>TYPE</dt><dd>' +
    escapeHTML(item.kind || "OBJECT") +
    "</dd></div><div><dt>STATUS</dt><dd>IN POCKET</dd></div></dl>" +
    inspectionMarkup +
    useMarkup +
    sourceMarkup +
    '<p class="game-pocket-boundary">This item belongs to your game save. It does not alter canonical archive records, archive Collection or transaction receipts.</p>' +
    "</section>"
  );
}

function renderNotebookEntry(entry, preview = false) {
  const text = String(entry.text || "");
  const shown =
    preview && text.length > 180 ? text.slice(0, 177).trimEnd() + "…" : text;
  const sourceRecords = Array.isArray(entry.sourceRecordIds)
    ? [...new Set(entry.sourceRecordIds.map(String))]
        .map(recordById)
        .filter(Boolean)
    : [];
  const sourceMarkup = sourceRecords.length
    ? '<div class="crt-game-notebook-sources"><span class="crt-game-notebook-sources-label">SOURCE RECORDS</span><div class="crt-game-notebook-source-list">' +
      sourceRecords
        .map((record) => {
          const title = String(record.title || record.id);
          return (
            '<button type="button" class="crt-game-notebook-source" data-game-notebook-source="' +
            escapeHTML(record.id) +
            '" title="' +
            escapeHTML(record.id) +
            '" aria-label="Open canonical archive source: ' +
            escapeHTML(title) +
            '">' +
            escapeHTML(title) +
            "</button>"
          );
        })
        .join("") +
      "</div></div>"
    : "";
  return (
    '<li><div class="crt-game-list-heading"><strong>' +
    escapeHTML(String(entry.truthLayer || "INTERPRETIVE").toUpperCase()) +
    "</strong></div><p>" +
    escapeHTML(shown) +
    "</p>" +
    sourceMarkup +
    "</li>"
  );
}

function renderNotebookHistoryDialog() {
  const entries = (snapshot().notebookEntries || []).slice().reverse();
  const list = entries.length
    ? entries.map((entry) => renderNotebookEntry(entry, false)).join("")
    : '<li class="crt-game-empty-item">NO ENTRIES YET.</li>';
  return (
    '<section class="game-dialog-panel"><p>This notebook stores discoveries from the game and notes you add here. It does not change archive records or receipts. These entries stay in your game save and are never uploaded or added to canonical Notes.</p>' +
    '<ul class="crt-game-list">' +
    list +
    "</ul></section>"
  );
}

function renderPocket() {
  const data = snapshot();
  const inventory = data.inventory || [];
  const list = inventory.length
    ? inventory
        .map((item) => {
          const description = String(
            item.description || item.inspectText || "No description available.",
          );
          const preview =
            description.length > 120
              ? description.slice(0, 117).trimEnd() + "…"
              : description;
          const name = escapeHTML(item.name);
          return (
            '<li class="crt-game-pocket-item"><div class="crt-game-list-heading"><strong>' +
            name +
            '</strong></div><p class="crt-game-item-preview">' +
            escapeHTML(preview) +
            '</p><button type="button" class="crt-game-dialog-open crt-game-pocket-examine" data-game-dialog="pocket-details" data-game-object="' +
            escapeHTML(item.id) +
            '" aria-label="EXAMINE OBJECT: ' +
            name +
            '">EXAMINE OBJECT</button></li>'
          );
        })
        .join("")
    : '<li class="crt-game-empty-item">YOUR POCKET IS EMPTY.</li>';
  return (
    '<main class="crt-game crt-game-panel">' +
    '<header class="crt-game-panel-header"><div><div class="crt-game-kicker">PERSONAL TOOLS</div><h2>POCKET</h2></div></header>' +
    '<p class="crt-game-panel-summary">Select an item to read its description and check where it can be used. Game items are separate from your archive collection and purchase receipts.</p>' +
    '<ul class="crt-game-list crt-game-pocket-list">' +
    list +
    "</ul>" +
    '<button type="button" class="crt-game-back" data-game-return>BACK TO MACHINE DISPLAY</button></main>'
  );
}

function renderNotebook() {
  const data = snapshot();
  const entries = (data.notebookEntries || []).slice().reverse();
  const visibleEntries = entries.slice(0, 2);
  const recentMarkup = visibleEntries.length
    ? visibleEntries.map((entry) => renderNotebookEntry(entry, true)).join("")
    : '<li class="crt-game-empty-item">NO ENTRIES YET. GAME DISCOVERIES AND YOUR FIELD NOTES WILL APPEAR HERE.</li>';
  const historyAction = entries.length
    ? '<button type="button" class="crt-game-dialog-open" data-game-dialog="notebook-history">OPEN ALL FIELD NOTES</button>'
    : "";
  const canWrite = !data.persistence?.readOnly;
  const storageLabel = data.persistence?.available
    ? "SAVED IN THIS BROWSER"
    : "SESSION ONLY / CHANGES WILL NOT BE SAVED";
  const composer = canWrite
    ? '<details class="crt-game-composer"><summary>ADD A FIELD IMPRESSION</summary>' +
      '<form class="crt-game-impression-form" data-game-impression-form>' +
      '<label for="crt-game-impression">FIELD IMPRESSION</label>' +
      '<p class="crt-game-impression-storage-status" id="crt-game-impression-storage">' +
      storageLabel +
      "</p>" +
      '<textarea id="crt-game-impression" name="impression" rows="3" maxlength="500" required ' +
      'aria-describedby="crt-game-impression-storage crt-game-impression-help" placeholder="What do you want to remember about this scene?"></textarea>' +
      '<p class="crt-game-impression-help" id="crt-game-impression-help">Up to 500 characters. This note stays in your game save; it is never uploaded or added to canonical Notes.</p>' +
      '<div class="crt-game-impression-actions"><button type="submit">SAVE FIELD IMPRESSION</button></div>' +
      '<p class="crt-game-impression-status" data-game-impression-status role="status" aria-live="polite"></p>' +
      "</form></details>"
    : '<p class="crt-game-muted">THIS SAVE IS READ-ONLY. EXPORT IT BEFORE RESETTING TO KEEP A COPY.</p>';
  const returnLabel = notebookReturnMarkup
    ? "BACK TO NOTES ARCHIVE"
    : "BACK TO MACHINE DISPLAY";
  return (
    '<main class="crt-game crt-game-panel">' +
    '<header class="crt-game-panel-header"><div><div class="crt-game-kicker">PERSONAL TOOLS</div>' +
    "<h2>FIELD NOTEBOOK</h2></div></header>" +
    '<p class="crt-game-panel-summary">Recent game discoveries and notes you add. These entries stay in your game save and are not added to the archive.</p>' +
    '<ul class="crt-game-list">' +
    recentMarkup +
    "</ul>" +
    historyAction +
    composer +
    '<button type="button" class="crt-game-back" data-game-notebook-return>' +
    returnLabel +
    "</button></main>"
  );
}

function renderGameSaveToolsDialog() {
  const saveScope =
    "A game save contains game scenes, inventory, quest progress and Field Notebook entries. It does not include machine credits, purchase receipts or your archive collection.";
  return (
    '<section class="game-dialog-panel"><p>' +
    escapeHTML(saveScope) +
    "</p>" +
    '<div class="crt-game-data-actions"><button type="button" data-game-export>EXPORT GAME SAVE</button>' +
    '<label class="crt-game-file-label">IMPORT GAME SAVE<input type="file" data-game-import accept="application/json,.json"></label>' +
    '<button type="button" data-game-reset>RESET GAME SAVE</button></div>' +
    '<p class="game-dialog-status" data-game-dialog-status role="status" aria-live="polite"></p></section>'
  );
}

function exportGameSave() {
  if (!engine) return;
  try {
    const data = engine.exportSave();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "jihanki-game-save.json";
    link.click();
    URL.revokeObjectURL(url);
    setGameDialogStatus(
      "GAME SAVE EXPORTED. MACHINE CREDITS, PURCHASE RECEIPTS AND YOUR ARCHIVE COLLECTION ARE NOT INCLUDED.",
    );
    window.JIHANKI_BOOT_STATUS?.signal("gameSave", { operation: "EXPORTED" });
  } catch (_) {
    setGameDialogStatus("EXPORT FAILED / THE GAME SAVE COULD NOT BE CREATED.");
  }
}

function refreshSaveToolsPanelAndFocus() {
  const panel = currentPanel || "status";
  renderGame(panel);
  // Systems has restored focus to the original opener on close; this render
  // replaces that node, so move focus to its equivalent fresh control.
  const nextOpener = screen?.querySelector('[data-game-dialog="save-tools"]');
  nextOpener?.focus?.();
}

function resetGameSave() {
  if (!engine) return;
  if (
    !window.confirm(
      "Reset your Cabinet Forecourt progress only? Your archive collection, receipts and credits will remain unchanged.",
    )
  )
    return;
  const result = engine.reset();
  if (!result.accepted) {
    setGameDialogStatus(
      "RESET NOT AVAILABLE / " +
        String(result.reason || "UNKNOWN REASON").toUpperCase(),
    );
    return;
  }
  notebookReturnMarkup = null;
  notebookReturnPanel = null;
  const closed = window.JIHANKI_MACHINE?.closeGameDialog?.("game-save-tools");
  if (!closed?.accepted) {
    setGameDialogStatus(
      "SAVE RESET, BUT THE WINDOW COULD NOT CLOSE. CLOSE IT TO RETURN TO THE GAME.",
    );
    return;
  }
  notice =
    "GAME SAVE RESET. YOUR COLLECTION, RECEIPTS AND CREDITS ARE UNCHANGED.";
  window.JIHANKI_BOOT_STATUS?.signal("gameSave", { operation: "RESET" });
  refreshSaveToolsPanelAndFocus();
  announce(notice);
}

async function importGameSaveFile(file) {
  if (!file || !engine) return;
  try {
    const raw = await file.text();
    const result = engine.importSave(raw);
    if (!result.accepted) {
      setGameDialogStatus(
        "IMPORT REJECTED / " +
          String(result.reason || "INVALID SAVE").toUpperCase(),
      );
      return;
    }
    notebookReturnMarkup = null;
    notebookReturnPanel = null;
    const closed = window.JIHANKI_MACHINE?.closeGameDialog?.("game-save-tools");
    if (!closed?.accepted) {
      setGameDialogStatus(
        "SAVE IMPORTED, BUT THE WINDOW COULD NOT CLOSE. CLOSE IT TO RETURN TO THE GAME.",
      );
      return;
    }
    notice = "GAME SAVE IMPORTED.";
    window.JIHANKI_BOOT_STATUS?.signal("gameSave", { operation: "IMPORTED" });
    refreshSaveToolsPanelAndFocus();
    announce(notice);
  } catch (_) {
    setGameDialogStatus("IMPORT FAILED / FILE COULD NOT BE READ.");
  }
}

function renderStatus() {
  const data = snapshot();
  const storage = data.persistence?.readOnly
    ? "READ-ONLY / SAVE FROM A NEWER VERSION"
    : data.persistence?.available
      ? "SAVED IN THIS BROWSER"
      : "SESSION ONLY / CHANGES WILL NOT BE SAVED";
  const migrationNotice =
    data.persistence?.loadWarning === "legacy-save-preserved"
      ? '<p class="crt-game-panel-summary" role="status">A previous game save was found, but it could not be safely imported. Its original browser data has been left unchanged; this session starts separately.</p>'
      : data.persistence?.loadWarning === "recovery-available"
        ? '<p class="crt-game-panel-summary" role="status">A previous game recovery copy is available. It has not been overwritten.</p>'
        : String(data.persistence?.loadedFrom || "").startsWith("legacy-")
          ? '<p class="crt-game-panel-summary" role="status">Previous game progress was imported. The original save has been retained as a local rollback copy.</p>'
          : "";
  return (
    '<main class="crt-game crt-game-panel">' +
    '<header class="crt-game-panel-header"><div><div class="crt-game-kicker">PERSONAL TOOLS</div>' +
    "<h2>SAVE / STATUS</h2></div></header>" +
    '<p class="crt-game-panel-state" role="status">' +
    escapeHTML(storage) +
    "</p>" +
    '<p class="crt-game-panel-summary">Your game progress is saved in this browser. It is separate from archive records, your collection and purchase receipts.</p>' +
    migrationNotice +
    '<button type="button" class="crt-game-dialog-open" data-game-dialog="save-tools">BACKUP / IMPORT / RESET</button>' +
    '<button type="button" class="crt-game-back" data-game-return>BACK TO MACHINE DISPLAY</button></main>'
  );
}

function renderStableActionLegend() {
  // Action labels live on the cabinet, beside the icon-only physical controls.
  return "";
}

function renderContext() {
  const data = snapshot();
  const sceneId = data.machineDisplay?.sceneId;
  const resolved = resolveCabinetGameAction("context", {
    sceneId,
    currentPanel: null,
    snapshot: data,
    world,
  });
  const utilities = [
    ["pocket", "POCKET", "Inspect carried objects"],
    ["notebook", "FIELD NOTEBOOK", "Record discoveries and impressions"],
    ["status", "SAVE / STATUS", "Manage and back up game progress"],
  ];
  const utilityMarkup = utilities
    .map(
      ([panel, label, description]) =>
        '<button type="button" class="crt-game-context-card" data-game-panel="' +
        panel +
        '"><strong>' +
        label +
        "</strong><span>" +
        description +
        "</span></button>",
    )
    .join("");
  const tools = (resolved.tools || [])
    .map(
      (tool) =>
        '<button type="button" class="crt-game-context-tool" data-game-hotspot="' +
        escapeHTML(tool.target) +
        '"' +
        (tool.disabled ? " disabled" : "") +
        "><strong>" +
        escapeHTML(tool.label) +
        "</strong><span>" +
        escapeHTML(
          tool.reason ||
            tool.accessibleName ||
            "Use this machine-world control",
        ) +
        "</span></button>",
    )
    .join("");
  const machineTools = tools
    ? '<section class="crt-game-context-section"><h3>RETURN CHANNEL / MACHINE TOOLS</h3><div class="crt-game-context-tools">' +
      tools +
      "</div></section>"
    : "";
  return (
    '<main class="crt-game crt-game-panel crt-game-context" aria-label="Cabinet context">' +
    '<header class="crt-game-panel-header"><div><div class="crt-game-kicker">MACHINE / CONTEXT</div><h2>CONTEXT</h2></div>' +
    '<span class="crt-game-panel-state">' +
    escapeHTML(data.machineDisplay?.title || "CURRENT SCENE") +
    "</span></header>" +
    '<p class="crt-game-panel-summary">Personal tools and machine operations for this scene.</p>' +
    '<section class="crt-game-context-section"><h3>PERSONAL TOOLS</h3><div class="crt-game-context-utilities">' +
    utilityMarkup +
    "</div></section>" +
    machineTools +
    "</main>"
  );
}

function gameViewScrollKey(panel, data) {
  const sceneId = String(data?.machineDisplay?.sceneId || "unknown");
  return (panel ? "panel:" + panel : "scene") + ":" + sceneId;
}

function rememberActiveGameScroll() {
  if (!screen || !activeGameScrollKey) return;
  const positions = {};
  for (const selector of GAME_SCROLL_REGION_SELECTORS) {
    const region = screen.querySelector(selector);
    if (!region) continue;
    positions[selector] = {
      top: Number(region.scrollTop) || 0,
      left: Number(region.scrollLeft) || 0,
    };
  }
  gameScrollPositions.set(activeGameScrollKey, positions);
}

function restoreGameScroll(viewKey) {
  activeGameScrollKey = viewKey;
  const positions = gameScrollPositions.get(viewKey);
  if (!screen || !positions) return;
  for (const selector of GAME_SCROLL_REGION_SELECTORS) {
    const region = screen.querySelector(selector);
    const position = positions[selector];
    if (!region || !position) continue;
    region.scrollTop = position.top;
    region.scrollLeft = position.left;
  }
}

function renderGame(panel) {
  if (!engine || !screen) return;
  rememberActiveGameScroll();
  const data = snapshot();
  currentPanel = panel || null;
  const viewKey = gameViewScrollKey(currentPanel, data);
  gameViewDisplayed = true;
  let html;
  if (panel === "pocket") html = renderPocket();
  else if (panel === "notebook") html = renderNotebook();
  else if (panel === "status") html = renderStatus();
  else if (panel === "context") html = renderContext();
  else html = renderScene();
  if (panel && html.includes("</main>"))
    html = html.replace("</main>", renderStableActionLegend() + "</main>");
  screen.innerHTML = html;
  syncSceneNoticeTicker();
  restoreGameScroll(viewKey);
  if (panel) window.JIHANKI_BOOT_STATUS?.signal("gamePanel", { panel });
  else
    window.JIHANKI_BOOT_STATUS?.signal("gameScene", {
      scene: data.machineDisplay.sceneId,
    });
  syncGameActionButtons();
  syncCabinetSlotIndicators();
  if (window.JIHANKI_AUDIO) {
    if (panel === "pocket" || panel === "notebook" || panel === "status")
      window.JIHANKI_AUDIO.setState("collection");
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
    announce("THE RETURN CHANNEL IS UNAVAILABLE RIGHT NOW.");
    return false;
  }
  return true;
}

function enterGameMode() {
  if (!engine) return false;
  const result = window.JIHANKI_MACHINE?.enterGameMode?.();
  if (!result?.accepted) {
    announce("OPEN PHOTO AND SELECT FOLLOW RETURN TRACE.");
    return false;
  }
  gameMode = true;
  currentArchiveSlotCategory = null;
  panelHistory = [];
  panelFocusHistory = [];
  focusedHotspotId = null;
  focusedRecordId = "photo-02";
  notebookReturnMarkup = null;
  notebookReturnPanel = null;
  notice = "SELECT A TRACE ACTION IN B1–B8.";
  renderGame();
  return true;
}

function restoreGameDisplay(message) {
  currentArchiveSlotCategory = null;
  notebookReturnMarkup = null;
  notebookReturnPanel = null;
  if (!ensureMachineGameView()) return;
  panelHistory = [];
  panelFocusHistory = [];
  if (message) notice = message;
  renderGame();
}

function currentTraceSceneLabel() {
  const sceneId = snapshot().machineDisplay?.sceneId;
  return (
    {
      "cabinet-forecourt": "CABINET FORECOURT",
      "machine-interior": "RETURN CHANNEL",
      "memory-weave": "MEMORY WEAVE",
    }[sceneId] || "SAVED SCENE"
  );
}

function createTraceNavigationPanel({
  kind,
  kicker,
  title,
  description,
  context,
  action,
  actionLabel,
  actionName,
}) {
  const panel = document.createElement("section");
  panel.className = "trace-navigation-panel";
  panel.dataset.traceNavigation = kind;
  panel.setAttribute("aria-labelledby", "trace-navigation-title");

  const header = document.createElement("div");
  header.className = "trace-navigation-panel__header";

  const kickerNode = document.createElement("span");
  kickerNode.className = "trace-navigation-panel__kicker";
  kickerNode.textContent = kicker;
  header.append(kickerNode);

  const marker = document.createElement("span");
  marker.className = "trace-navigation-panel__marker";
  marker.setAttribute("aria-hidden", "true");
  marker.textContent = "JH / TRACE";
  header.append(marker);

  const heading = document.createElement("h2");
  heading.className = "trace-navigation-panel__title";
  heading.id = "trace-navigation-title";
  heading.textContent = title;

  const copy = document.createElement("p");
  copy.className = "trace-navigation-panel__copy";
  copy.textContent = description;

  panel.append(header, heading, copy);

  if (context) {
    const contextLine = document.createElement("p");
    contextLine.className = "trace-navigation-panel__context";
    contextLine.textContent = context;
    panel.append(contextLine);
  }

  const actions = document.createElement("div");
  actions.className = "trace-navigation-panel__actions";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "trace-navigation-action";
  button.textContent = actionLabel;
  button.setAttribute("aria-label", actionName || actionLabel);
  if (
    action === "follow" ||
    action === "back" ||
    action === "notebook" ||
    action === "slot"
  ) {
    button.dataset.gameTraceAction = action;
  } else if (action === "back-to-trace") {
    button.dataset.backToTrace = "true";
  } else if (action === "open-notebook") {
    button.dataset.openGameNotebook = "true";
    button.classList.add("trace-navigation-action--secondary");
  }
  actions.append(button);
  panel.append(actions);
  return panel;
}

function pendingGameDelivery(data = snapshot()) {
  return (
    data.machineDisplay?.sceneId === "cabinet-forecourt" &&
    !(data.inventory || []).some((item) => item.id === "obj-carbon-slip") &&
    (data.machineDisplay.hotspots || []).some(
      (spot) => spot.id === "pickup-tray",
    )
  );
}

function describePanelReturnFocus(element) {
  if (!element) return null;
  const descriptor = { element };
  if (element.id) descriptor.id = String(element.id);
  const gamePanel =
    element.getAttribute?.("data-game-panel") ?? element.dataset?.gamePanel;
  if (gamePanel != null) {
    descriptor.attribute = "data-game-panel";
    descriptor.value = String(gamePanel);
  } else {
    const notebookOpener =
      element.getAttribute?.("data-open-game-notebook") ??
      element.dataset?.openGameNotebook;
    if (notebookOpener != null) {
      descriptor.attribute = "data-open-game-notebook";
      descriptor.value = String(notebookOpener);
    }
  }
  return descriptor;
}

function restorePanelReturnFocus(descriptor) {
  if (!descriptor) return false;
  let target = descriptor.id ? document.getElementById(descriptor.id) : null;
  if (!target && descriptor.attribute && screen?.querySelectorAll) {
    const candidates = screen.querySelectorAll(
      "[" + descriptor.attribute + "]",
    );
    target =
      Array.from(candidates).find((candidate) => {
        const value =
          candidate.getAttribute?.(descriptor.attribute) ??
          (descriptor.attribute === "data-game-panel"
            ? candidate.dataset?.gamePanel
            : candidate.dataset?.openGameNotebook);
        return String(value ?? "") === descriptor.value;
      }) || null;
  }
  if (!target && descriptor.element?.isConnected !== false)
    target = descriptor.element;
  if (!target || target.disabled || typeof target.focus !== "function")
    return false;
  target.focus({ preventScroll: true });
  return true;
}

function focusGamePanelHeading() {
  const heading = screen?.querySelector?.(".crt-game-panel-header h2");
  if (!heading) return false;
  heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
  return true;
}

function performHotspot(spotId) {
  const data = snapshot();
  const returnPanel = currentPanel;
  const display = data.machineDisplay;
  const spot = (display.hotspots || []).find((item) => item.id === spotId);
  if (!spot) return;
  focusedHotspotId = spotId;
  if (spot.id === "pickup-tray") {
    announce(
      "A PAPER SLIP IS WAITING AT PICKUP. PRESS MEMORY / PICK UP TO RETRIEVE IT.",
    );
    window.JIHANKI_BOOT_STATUS?.signal("gameHint");
    pickupButton?.focus();
    return;
  }
  if (spot.archiveRecordId) focusedRecordId = String(spot.archiveRecordId);
  const result = engine.performAction(spotId);
  if (!result.accepted) {
    notice =
      result.reason === "connection-evidence-not-reviewed"
        ? spot.incompleteText ||
          "OPEN THE REQUIRED SOURCE RECORDS BEFORE CONNECTING THIS THREAD."
        : result.reason === "quest-conditions-not-met" &&
            spot.id === "three-cut-marks"
          ? threeMarksGuidance(data)
          : result.reason === "quest-conditions-not-met"
            ? spot.incompleteText ||
              "THE THREE-MARK COMPARISON IS NOT READY YET."
            : spot.missingObjectText ||
              "ACTION NOT COMPLETED. CHECK THE OBJECT OR SCENE.";
    renderGame(returnPanel);
    window.JIHANKI_BOOT_STATUS?.signal("gameHint");
    return;
  }
  if (spot.action === "archive-record") {
    const record = recordById(spot.archiveRecordId || result.result?.recordId);
    if (record && window.JIHANKI_MACHINE?.openItem) {
      notice =
        "OPENING ARCHIVE RECORD / " +
        String(record.title || record.id).toUpperCase();
      window.JIHANKI_MACHINE.openItem(record);
      return;
    }
  }
  if (spot.action === "operate" && spot.flagId) {
    // The shared audio contract gives an accepted machine operation one tactile
    // button cue. Rejected actions and other hotspot types remain silent.
    if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.sfx("button");
    const active = Boolean(snapshot().flags?.[spot.flagId]);
    notice = active
      ? spot.onText || spot.response || "RELAY OPERATED."
      : spot.offText || spot.response || "RELAY RETURNED TO IDLE.";
  } else {
    notice =
      result.result?.response || spot.response || "MACHINE RESPONSE RECORDED.";
  }
  const nextSceneId = snapshot().machineDisplay?.sceneId;
  const sceneChanged = nextSceneId !== display.sceneId;
  if (sceneChanged) {
    panelHistory = [];
    panelFocusHistory = [];
  }
  renderGame(sceneChanged ? null : returnPanel);
  window.JIHANKI_BOOT_STATUS?.signal("gameAction", {
    action: spot.shortLabel || spot.label || spot.id,
  });
}

function openGamePanel(panel, returnFocus) {
  if (!panel || panel === currentPanel) return false;
  panelHistory.push(currentPanel);
  panelFocusHistory.push(describePanelReturnFocus(returnFocus));
  renderGame(panel);
  focusGamePanelHeading();
  return true;
}

function returnGamePanel() {
  const parent = panelHistory.length ? panelHistory.pop() : null;
  const returnFocus = panelFocusHistory.length ? panelFocusHistory.pop() : null;
  if (currentPanel === "notebook") {
    notebookReturnMarkup = null;
    notebookReturnPanel = null;
  }
  renderGame(parent);
  restorePanelReturnFocus(returnFocus);
  return true;
}

function performCabinetAction(actionId, sourceButton) {
  const resolved = resolveCabinetGameAction(actionId, cabinetActionContext());
  if (resolved.kind === "unavailable") {
    notice = resolved.reason;
    announce(notice);
    syncGameActionButtons();
    return false;
  }
  if (resolved.kind === "noop") return true;

  if (resolved.kind === "hotspot") {
    performHotspot(resolved.target);
    return true;
  }
  if (resolved.kind === "archive-record") {
    const record = recordById(resolved.recordId);
    if (!record || !window.JIHANKI_MACHINE?.openItem) {
      announce("THE LINKED ARCHIVE RECORD IS NOT AVAILABLE.");
      return false;
    }
    focusedRecordId = String(record.id);
    announce(
      "FOLLOWING ARCHIVE RECORD / " +
        String(record.title || record.id).toUpperCase() +
        ".",
    );
    window.JIHANKI_MACHINE.openItem(record);
    return true;
  }
  if (resolved.kind === "panel") {
    openGamePanel(resolved.panel, sourceButton);
    return true;
  }
  if (resolved.kind === "return-panel" || resolved.kind === "return-scene") {
    returnGamePanel();
    return true;
  }
  if (resolved.kind === "locate") {
    const mapApi = window.JIHANKI_MAP;
    if (!mapApi?.render || !mapApi?.bind) {
      announce("THE MEMORY MAP IS NOT AVAILABLE RIGHT NOW.");
      return false;
    }
    const opened = openMachineGameDialog(
      "cabinet-locate-map",
      "MEMORY MAP / PLACES",
      mapApi.render(resolved.mode || "geography"),
      sourceButton || gameActionButtons[4],
    );
    if (opened) mapApi.bind(artifactContent);
    return opened;
  }
  if (resolved.kind === "preserve") {
    const museum = window.JIHANKI_MUSEUM;
    const record = recordById(resolved.recordId);
    if (!record || !museum?.isKept || !museum?.toggleKeep) {
      announce("THE PERSONAL MUSEUM IS NOT AVAILABLE FOR THIS RECORD.");
      return false;
    }
    if (museum.isKept(record.id)) {
      notice =
        "ALREADY PRESERVED / " +
        String(record.title || record.id).toUpperCase();
    } else {
      const kept = museum.toggleKeep(record.id);
      notice = kept
        ? "PRESERVED IN YOUR MUSEUM / " +
          String(record.title || record.id).toUpperCase()
        : "THIS RECORD COULD NOT BE PRESERVED.";
    }
    announce(notice);
    renderGame(currentPanel);
    return true;
  }

  announce("THIS CABINET ACTION IS NOT AVAILABLE.");
  return false;
}

function addScreenReturnControl() {
  if (!gameMode || !screen || gameViewDisplayed || machineInMaintenance())
    return;
  if (screen.querySelector("[data-back-to-trace]")) return;

  const sceneLabel = currentTraceSceneLabel();
  const panel = createTraceNavigationPanel({
    kind: "archive-list-return",
    kicker: "MACHINE / ACTIVE TRACE",
    title: "RETURN TO YOUR TRACE",
    description:
      "Archive browsing is temporary. Your saved scene remains open in the machine.",
    context: "CURRENT SCENE / " + sceneLabel,
    action: "back-to-trace",
    actionLabel: "BACK TO TRACE",
    actionName: "Back to the active game trace at " + sceneLabel,
  });

  const machineState = window.JIHANKI_MACHINE?.getState?.();
  if (
    machineState?.activeCategory === "text-index" ||
    machineState?.activeCategory === "notes"
  ) {
    const notebook = document.createElement("button");
    notebook.type = "button";
    notebook.className =
      "trace-navigation-action trace-navigation-action--secondary";
    notebook.dataset.openGameNotebook = "true";
    notebook.textContent = "GAME FIELD NOTEBOOK";
    notebook.setAttribute("aria-label", "Open the game Field Notebook");
    panel.querySelector(".trace-navigation-panel__actions")?.append(notebook);
  }

  const archive = screen.querySelector(".archive");
  if (archive) {
    const firstRecord = archive.querySelector(".archive-group, .archive-item");
    if (firstRecord) archive.insertBefore(panel, firstRecord);
    else archive.append(panel);
  } else {
    screen.append(panel);
  }
}

function ensureArchiveReturnControls() {
  if (screen.querySelector(".crt-game")) {
    gameViewDisplayed = true;
    currentArchiveSlotCategory = null;
    syncCabinetSlotIndicators();
    return;
  }
  gameViewDisplayed = false;
  currentPanel = null;
  const machineState = window.JIHANKI_MACHINE?.getState?.();
  currentArchiveSlotCategory =
    gameMode && machineState?.activeCategory
      ? normalizeCabinetSlotCategory(machineState.activeCategory)
      : null;
  addScreenReturnControl();
  updateArchiveSlotEvidence();
}

function ensureArtifactTraceAction() {
  if (!artifact || !artifact.classList.contains("open") || !currentRecordId)
    return;
  const actions = artifactContent?.querySelector(".artifact-actions");
  if (!actions || artifactContent.querySelector("[data-trace-navigation]"))
    return;
  if (!gameMode && currentRecordId !== "photo-02") return;

  const notebookReturn = gameMode && currentPanel === "notebook";
  const sceneLabel = currentTraceSceneLabel();
  const panel = !gameMode
    ? createTraceNavigationPanel({
        kind: "entry",
        kicker: "ARCHIVE / FICTIONAL TRACE",
        title: "RETURN CHANNEL",
        description:
          "This documentary photograph remains part of the archive. Follow its associated fictional trace into the machine's interior.",
        context: "SOURCE RECORD / PHOTO-02",
        action: "follow",
        actionLabel: "FOLLOW RETURN TRACE",
        actionName:
          "Follow the fictional Return Channel trace from archive record photo-02",
      })
    : notebookReturn
      ? createTraceNavigationPanel({
          kind: "notebook-return",
          kicker: "FIELD NOTEBOOK / SOURCE RETURN",
          title: "RETURN TO THE FIELD NOTEBOOK",
          description:
            "You opened this source from a saved discovery. Return to the same Notebook entry and its source list.",
          context: "RETURN TARGET / FIELD NOTEBOOK",
          action: "notebook",
          actionLabel: "BACK TO FIELD NOTEBOOK",
          actionName:
            "Back to the Field Notebook and restore the saved entry context",
        })
      : createTraceNavigationPanel({
          kind: "archive-return",
          kicker: "GAME / TEMPORARY ARCHIVE VIEW",
          title: "RETURN TO YOUR TRACE",
          description:
            "This archive record is open temporarily. Your current scene remains saved; return without losing your place.",
          context: "SAVED POSITION / " + sceneLabel,
          action: "back",
          actionLabel: "BACK TO TRACE",
          actionName: "Return to your saved game scene, " + sceneLabel,
        });

  const metadata = artifactContent.querySelector(".artifact-meta");
  if (metadata?.parentNode) {
    metadata.insertAdjacentElement("afterend", panel);
  } else {
    actions.parentNode.insertBefore(panel, actions);
  }
}
function handleTraceAction(action) {
  const returnCategory = currentArchiveSlotCategory;
  if (artifact?.classList.contains("open")) artifactClose?.click();
  if (action === "follow") enterGameMode();
  else if (action === "notebook") announce("BACK IN THE FIELD NOTEBOOK.");
  else if (action === "slot" && returnCategory) {
    window.JIHANKI_MACHINE?.showCategory?.(returnCategory);
    announce("BACK IN THE " + returnCategory.toUpperCase() + " SLOT.");
  } else restoreGameDisplay("BACK TO THE SAME MACHINE SCENE.");
}
function openNotebookSourceRecord(button) {
  const record = recordById(button?.dataset.gameNotebookSource || "");
  if (!record) {
    announce("THIS NOTEBOOK SOURCE IS NO LONGER AVAILABLE IN THE ARCHIVE.");
    return false;
  }
  if (!gameMode || currentPanel !== "notebook" || machineInMaintenance()) {
    announce("THE FIELD NOTEBOOK SOURCE CANNOT BE OPENED RIGHT NOW.");
    return false;
  }
  announce(
    "OPENING NOTEBOOK SOURCE / " + String(record.title || record.id) + ".",
  );
  window.JIHANKI_MACHINE?.openItem?.(record);
  return true;
}

window.addEventListener("jihanki:event", (event) => {
  const entry = event.detail;
  if (entry?.type !== "memory-opened") return;
  currentRecordId = String(entry.detail?.itemId || "");
  if (currentRecordId) focusedRecordId = currentRecordId;
  if (gameMode && engine && currentRecordId) {
    const viewed = engine.viewArchiveRecord(currentRecordId);
    if (viewed.accepted && !viewed.result?.alreadyViewed) {
      const record = recordById(currentRecordId);
      notice =
        "EVIDENCE OPENED / " +
        String(record?.title || currentRecordId).toUpperCase();
    }
    syncGameActionButtons();
    syncCabinetSlotIndicators();
    updateArchiveSlotEvidence();
  }
  queueMicrotask(ensureArtifactTraceAction);
});

if (artifactContent) {
  artifactObserver.observe(artifactContent, { childList: true, subtree: true });
}
if (artifact) {
  artifactObserver.observe(artifact, {
    attributes: true,
    attributeFilter: ["class"],
  });
  artifact.addEventListener("transitionend", () => {
    if (!artifact.classList.contains("open")) currentRecordId = null;
  });
}

if (gameActionBank) {
  gameActionBank.addEventListener(
    "click",
    (event) => {
      const button = event.target.closest("[data-game-control]");
      if (
        !button ||
        button.disabled ||
        !gameMode ||
        !gameViewDisplayed ||
        machineInMaintenance() ||
        artifact?.classList.contains("open")
      )
        return;
      event.preventDefault();
      event.stopImmediatePropagation();
      // Every round button uses one stable verb in every scene.
      if (window.JIHANKI_AUDIO) {
        window.JIHANKI_AUDIO.start();
        window.JIHANKI_AUDIO.sfx("button");
      }
      const index =
        Number(
          String(button.dataset.gameControl || "").replace("button_", ""),
        ) - 1;
      const action = CABINET_GAME_ACTIONS[index];
      if (!action) return;
      performCabinetAction(action.id, button);
    },
    true,
  );
}

if (products) {
  products.addEventListener(
    "click",
    (event) => {
      const slot = event.target.closest(".product[data-category]");
      if (!slot || !gameMode || !engine || machineInMaintenance()) return;
      // The archive viewer is a machine-owned modal. Use its BACK TO TRACE
      // control rather than dispatching a bay click underneath the overlay.
      if (artifact?.classList.contains("open")) return;

      event.preventDefault();
      event.stopImmediatePropagation();

      if (!gameViewDisplayed || currentPanel) {
        restoreGameDisplay("RETURN TO YOUR TRACE.");
        return;
      }

      const spotId = String(slot.dataset.gameHotspot || "");
      if (!spotId) {
        announce("NO TRACE ACTION IS AVAILABLE IN THIS BAY.");
        return;
      }

      if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.start();
      performHotspot(spotId);
    },
    true,
  );
}

if (screen) {
  screenObserver.observe(screen, { childList: true, subtree: true });
  screen.addEventListener(
    "click",
    (event) => {
      const notebookSource = event.target.closest(
        "[data-game-notebook-source]",
      );
      const traceAction = event.target.closest("[data-game-hotspot]");
      const dialogButton = event.target.closest("[data-game-dialog]");
      const back = event.target.closest("[data-back-to-trace]");
      const openNotebook = event.target.closest("[data-open-game-notebook]");
      const panel = event.target.closest("[data-game-panel]");
      const gameBack = event.target.closest("[data-game-return]");
      const notebookBack = event.target.closest("[data-game-notebook-return]");
      if (notebookSource) {
        event.preventDefault();
        event.stopImmediatePropagation();
        openNotebookSourceRecord(notebookSource);
        return;
      }
      if (dialogButton) {
        event.preventDefault();
        event.stopImmediatePropagation();
        const id = dialogButton.dataset.gameDialog;
        const dialogs = {
          "notebook-history": [
            "field-notebook-history",
            "FIELD NOTEBOOK / FULL HISTORY",
            renderNotebookHistoryDialog(),
          ],
          "save-tools": [
            "game-save-tools",
            "GAME SAVE / BACKUP AND RECOVERY",
            renderGameSaveToolsDialog(),
          ],
        };
        let dialog = dialogs[id];
        if (id === "pocket-details") {
          const objectId = String(dialogButton.dataset.gameObject || "");
          const item = (snapshot().inventory || []).find(
            (candidate) => candidate.id === objectId,
          );
          if (!item) {
            announce("THAT ITEM IS NO LONGER IN YOUR POCKET.");
            return;
          }
          dialog = [
            "pocket-object-details",
            "POCKET / " + String(item.name || "OBJECT").toUpperCase(),
            renderPocketDetailsDialog(objectId),
          ];
        }
        if (dialog)
          openMachineGameDialog(dialog[0], dialog[1], dialog[2], dialogButton);
        return;
      }
      if (traceAction) {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.start();
        performHotspot(traceAction.dataset.gameHotspot);
        return;
      }
      if (back) {
        event.preventDefault();
        event.stopImmediatePropagation();
        restoreGameDisplay("BACK IN THE SAME MACHINE SCENE.");
        return;
      }
      if (openNotebook) {
        event.preventDefault();
        event.stopImmediatePropagation();
        notebookReturnMarkup = screen.innerHTML;
        notebookReturnPanel = currentPanel;
        openGamePanel("notebook", openNotebook);
        return;
      }
      if (panel) {
        event.preventDefault();
        event.stopImmediatePropagation();
        notebookReturnMarkup = null;
        notebookReturnPanel = null;
        openGamePanel(panel.dataset.gamePanel, panel);
        return;
      }
      if (gameBack) {
        event.preventDefault();
        event.stopImmediatePropagation();
        returnGamePanel();
        return;
      }
      if (notebookBack) {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (notebookReturnMarkup) {
          const markup = notebookReturnMarkup;
          const returnPanel = notebookReturnPanel;
          const returnFocus = panelFocusHistory.length
            ? panelFocusHistory.pop()
            : null;
          if (panelHistory.length) panelHistory.pop();
          notebookReturnMarkup = null;
          notebookReturnPanel = null;
          rememberActiveGameScroll();
          const returnViewKey = gameViewScrollKey(returnPanel, snapshot());
          screen.innerHTML = markup;
          ensureArchiveReturnControls();
          gameViewDisplayed = Boolean(screen.querySelector(".crt-game"));
          currentPanel = gameViewDisplayed ? returnPanel : null;
          restoreGameScroll(returnViewKey);
          if (window.JIHANKI_AUDIO)
            window.JIHANKI_AUDIO.setState(
              gameViewDisplayed ? audioProfileForScene() : "browsing",
            );
          restorePanelReturnFocus(returnFocus);
        } else returnGamePanel();
        return;
      }
      const exportButton = event.target.closest("[data-game-export]");
      if (exportButton) {
        event.preventDefault();
        event.stopImmediatePropagation();
        exportGameSave();
        return;
      }
      const resetButton = event.target.closest("[data-game-reset]");
      if (resetButton) {
        event.preventDefault();
        event.stopImmediatePropagation();
        resetGameSave();
        return;
      }
    },
    true,
  );

  screen.addEventListener(
    "submit",
    (event) => {
      if (!gameMode || !gameViewDisplayed) return;
      const form = event.target.closest("[data-game-impression-form]");
      if (!form) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const input = form.querySelector('[name="impression"]');
      const result = engine.recordImpression(input?.value || "");
      if (!result.accepted) {
        const message =
          result.reason === "empty-impression"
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
      window.JIHANKI_BOOT_STATUS?.signal("gameNote");
    },
    true,
  );

  screen.addEventListener(
    "change",
    (event) => {
      if (!gameMode) return;
      const input = event.target.closest("[data-game-import]");
      if (!input || !input.files?.[0]) return;
      importGameSaveFile(input.files[0]);
      input.value = "";
    },
    true,
  );
}

if (artifactContent) {
  artifactContent.addEventListener(
    "click",
    (event) => {
      const notebookSource = event.target.closest(
        "[data-game-notebook-source]",
      );
      const action = event.target.closest("[data-game-trace-action]");
      const exportButton = event.target.closest("[data-game-export]");
      const resetButton = event.target.closest("[data-game-reset]");
      if (notebookSource) {
        event.preventDefault();
        event.stopImmediatePropagation();
        openNotebookSourceRecord(notebookSource);
        return;
      }
      if (exportButton) {
        event.preventDefault();
        event.stopImmediatePropagation();
        exportGameSave();
        return;
      }
      if (resetButton) {
        event.preventDefault();
        event.stopImmediatePropagation();
        resetGameSave();
        return;
      }
      if (!action) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      handleTraceAction(action.dataset.gameTraceAction);
    },
    true,
  );
  artifactContent.addEventListener(
    "change",
    (event) => {
      const input = event.target.closest("[data-game-import]");
      if (!input || !input.files?.[0]) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      importGameSaveFile(input.files[0]);
      input.value = "";
    },
    true,
  );
}

function exitGameModeFromHost(source) {
  window.JIHANKI_BOOT_STATUS?.signal("gameExit");
  rememberActiveGameScroll();
  // Relinquish presentation ownership before the machine synchronously renders HOME.
  // This prevents stale game return controls from being reinserted into the new screen.
  const previousPresentation = {
    gameMode,
    gameViewDisplayed,
    currentArchiveSlotCategory,
    currentRecordId,
    currentPanel,
    panelHistory,
    panelFocusHistory,
    focusedHotspotId,
    notebookReturnMarkup,
    notebookReturnPanel,
    activeGameScrollKey,
  };
  gameMode = false;
  gameViewDisplayed = false;
  currentArchiveSlotCategory = null;
  currentRecordId = null;
  currentPanel = null;
  panelHistory = [];
  panelFocusHistory = [];
  focusedHotspotId = null;
  notebookReturnMarkup = null;
  notebookReturnPanel = null;
  activeGameScrollKey = null;
  const result = window.JIHANKI_MACHINE?.exitGameMode?.();
  if (!result?.accepted) {
    gameMode = previousPresentation.gameMode;
    gameViewDisplayed = previousPresentation.gameViewDisplayed;
    currentArchiveSlotCategory =
      previousPresentation.currentArchiveSlotCategory;
    currentRecordId = previousPresentation.currentRecordId;
    currentPanel = previousPresentation.currentPanel;
    panelHistory = previousPresentation.panelHistory;
    panelFocusHistory = previousPresentation.panelFocusHistory;
    focusedHotspotId = previousPresentation.focusedHotspotId;
    notebookReturnMarkup = previousPresentation.notebookReturnMarkup;
    notebookReturnPanel = previousPresentation.notebookReturnPanel;
    activeGameScrollKey = previousPresentation.activeGameScrollKey;
    const reason = String(result?.reason || "machine-transition-unavailable");
    window.JIHANKI_BOOT_STATUS?.signal("gameBlocked");
    const message =
      reason === "transaction-busy"
        ? source +
          " TEMPORARILY UNAVAILABLE / FINISH OR CANCEL THE PENDING ARCHIVE TRANSACTION FIRST."
        : source + " EXIT FAILED / " + reason.replace(/-/g, " ").toUpperCase();
    announce(message);
    return false;
  }

  // The machine owns the normal-home renderer and EXIT_GAME_MODE transition.
  // The engine save is intact; transient host state was cleared before rendering.
  if (window.JIHANKI_AUDIO) {
    window.JIHANKI_AUDIO.sfx("home");
    window.JIHANKI_AUDIO.setState("idle");
  }
  syncCabinetSlotIndicators();
  syncGameActionButtons();
  const persistence = snapshot().persistence || {};
  const exitNotice = persistence.readOnly
    ? "GAME CLOSED / BACK AT JIHANKI HOME. SAVE IS READ-ONLY — EXISTING DATA WAS PRESERVED."
    : persistence.available === true
      ? "GAME CLOSED / BACK AT JIHANKI HOME. PROGRESS SAVED."
      : "GAME CLOSED / BACK AT JIHANKI HOME. SAVE UNAVAILABLE — PROGRESS MAY NOT SURVIVE RELOAD.";
  announce(exitNotice);
  return true;
}

if (homeButton) {
  homeButton.addEventListener(
    "click",
    (event) => {
      if (!gameMode || machineInMaintenance()) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      exitGameModeFromHost("HOME");
    },
    true,
  );
}

if (pickupButton) {
  pickupButton.addEventListener(
    "click",
    (event) => {
      if (!gameMode || !gameViewDisplayed || machineInMaintenance()) return;
      const machineState = window.JIHANKI_MACHINE?.getState?.();
      if (
        machineState?.purchasePending ||
        machineState?.transaction?.status === "pending"
      )
        return;
      const data = snapshot();
      const sceneId = data.machineDisplay.sceneId;
      const held = (data.inventory || []).some(
        (item) => item.id === "obj-carbon-slip",
      );

      if (sceneId === "machine-interior") {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.sfx("button");
        openGamePanel("pocket", pickupButton);
        return;
      }
      if (sceneId !== "cabinet-forecourt") return;
      if (held) {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.sfx("button");
        announce("THE CARBON SLIP IS ALREADY IN YOUR POCKET.");
        return;
      }

      const spot = (data.machineDisplay.hotspots || []).find(
        (item) => item.id === "pickup-tray",
      );
      if (!spot || !pendingGameDelivery(data)) return;

      // Only consume the physical pickup event after every archive, service and game
      // guard proves that the Carbon Slip is the item actually waiting at the shutter.
      event.preventDefault();
      event.stopImmediatePropagation();
      if (window.JIHANKI_AUDIO) window.JIHANKI_AUDIO.sfx("button");
      const result = engine.performAction("pickup-tray");
      if (result.accepted && !result.result?.alreadyCollected) {
        notice = spot.response || "CARBON SLIP RETRIEVED.";
        if (window.JIHANKI_AUDIO)
          window.JIHANKI_AUDIO.eventSequence(["takeOff", "pickupClose"]);
        renderGame();
      } else {
        notice = "THE SLIP COULD NOT BE RETRIEVED. CHECK YOUR POCKET.";
        renderGame();
      }
    },
    true,
  );
}

function moveHotspotFocus(event) {
  const active = event.target?.closest?.("#products .product[data-category]");
  const slots = cabinetSlotButtons().filter((button) => !button.disabled);
  const index = slots.indexOf(active);
  if (index < 0 || slots.length < 2) return false;

  const step = event.key === "ArrowRight" ? 1 : -1;
  const next = (index + step + slots.length) % slots.length;
  event.preventDefault();
  event.stopImmediatePropagation();
  slots[next].focus();
  return true;
}

document.addEventListener(
  "keydown",
  (event) => {
    if (!gameMode || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    if (
      (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
      !machineInMaintenance() &&
      !target?.isContentEditable &&
      !target?.closest?.('input, textarea, select, [contenteditable="true"]') &&
      moveHotspotFocus(event)
    ) {
      return;
    }
    if (
      !artifact?.classList.contains("open") &&
      !machineInMaintenance() &&
      !target?.isContentEditable &&
      !target?.closest?.('input, textarea, select, [contenteditable="true"]') &&
      /^[1-8]$/.test(event.key)
    ) {
      const button = gameActionButtons[Number(event.key) - 1];
      if (button && !button.disabled) {
        event.preventDefault();
        event.stopImmediatePropagation();
        button.click();
        return;
      }
    }
    if (
      event.key === "Escape" &&
      gameViewDisplayed &&
      !artifact?.classList.contains("open") &&
      !machineInMaintenance()
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (currentPanel && panelHistory.length) {
        const parentPanel = panelHistory[panelHistory.length - 1];
        const panelLabels = {
          pocket: "THE POCKET",
          notebook: "THE FIELD NOTEBOOK",
          status: "SAVE / STATUS",
          context: "MACHINE / CONTEXT",
        };
        returnGamePanel();
        announce(
          currentPanel
            ? "RETURNED TO " +
                (panelLabels[parentPanel] || "THE PREVIOUS PANEL") +
                "."
            : "RETURNED TO THE GAME SCENE.",
        );
        return;
      }
      exitGameModeFromHost("ESCAPE");
    }
  },
  true,
);

async function boot() {
  if (!screen || !window.JIHANKI_GAME_ENGINE) return;
  try {
    const response = await fetch(
      new URL("../../data/game/world.json", import.meta.url),
      { cache: "no-cache" },
    );
    if (!response.ok) throw new Error("world-definition-fetch-failed");
    world = await response.json();
    engine = window.JIHANKI_GAME_ENGINE.create({
      world,
      objects: world.objects,
      quests: world.quests,
    });
    lastSnapshot = engine.getSnapshot();
    engine.subscribe((nextSnapshot) => {
      lastSnapshot = nextSnapshot;
      // Keep the underlying CRT DOM stable while a machine-owned game dialog is
      // open so its connected opener can receive focus when that dialog closes.
      const machineState = window.JIHANKI_MACHINE?.getState?.();
      if (gameViewDisplayed && !machineState?.activeGameDialogId)
        renderGame(currentPanel);
    });
  } catch (error) {
    announce(
      "THE RETURN CHANNEL COULD NOT BE OPENED. RETURN HOME AND TRY AGAIN.",
    );
  }
}

boot();
