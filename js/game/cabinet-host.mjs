/* Host adapter: JIHANKI remains the application and the cabinet remains the world.
   This module mounts only the game-world display in the original CRT. */
import {
  CABINET_GAME_ACTIONS,
  normalizeCabinetSlotCategory,
  resolveCabinetGameAction,
  resolveCabinetSlotEvidence,
} from "./action-map.mjs";
const screen = document.getElementById("screen-content");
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
let focusedHotspotId = null;
let focusedRecordId = null;
let currentArchiveSlotCategory = null;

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
  map:
    '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m4 6 5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14"/></svg>',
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
    const resolved = action && context
      ? resolveCabinetGameAction(action.id, context)
      : null;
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
  const products = document.getElementById("products");
  const buttons = cabinetSlotButtons();
  const visible = Boolean(gameMode && engine && !machineInMaintenance());
  products?.setAttribute("data-game-active", String(visible));
  const machineState = window.JIHANKI_MACHINE?.getState?.();
  const activeCategory = normalizeCabinetSlotCategory(
    machineState?.activeCategory || currentArchiveSlotCategory,
  );
  const data = visible ? snapshot() : null;

  buttons.forEach((button) => {
    const originalLabel =
      button.dataset.originalAriaLabel ||
      button.getAttribute("aria-label") ||
      button.textContent.trim();
    if (!button.dataset.originalAriaLabel)
      button.dataset.originalAriaLabel = originalLabel;
    const visibleLabel =
      button.querySelector(".product-label")?.textContent.trim() ||
      button.textContent.trim();
    const labelParts = originalLabel.split("—");
    const accessibleDescription = labelParts.length > 1
      ? labelParts.slice(1).join("—").trim()
      : originalLabel.trim();
    const originalTitle = button.dataset.originalTitle || button.title || "";
    if (button.dataset.originalTitle === undefined)
      button.dataset.originalTitle = originalTitle;

    let evidenceNode = button.querySelector(".product-game-evidence");
    let progressNode = button.querySelector(".product-game-progress");
    if (visible && !evidenceNode) {
      evidenceNode = document.createElement("span");
      evidenceNode.className = "product-game-evidence";
      evidenceNode.setAttribute("aria-hidden", "true");
      button.append(evidenceNode);
    }
    if (visible && !progressNode) {
      progressNode = document.createElement("span");
      progressNode.className = "product-game-progress";
      progressNode.setAttribute("aria-hidden", "true");
      button.append(progressNode);
    }
    if (!visible) {
      button.classList.remove("is-game-source", "is-game-selected");
      button.setAttribute(
        "aria-label",
        [visibleLabel, accessibleDescription].filter(Boolean).join(". "),
      );
      button.title = originalTitle;
      return;
    }

    const category = normalizeCabinetSlotCategory(button.dataset.category);
    const label = visibleLabel || category.toUpperCase();
    const model = resolveCabinetSlotEvidence(category, {
      archiveRecords: window.JIHANKI_ARCHIVE || [],
      snapshot: data,
      world,
      label,
    });
    const hasSources = model.sourceCount > 0;
    const evidenceText = hasSources
      ? model.sourceCount + " TRACE " + (model.sourceCount === 1 ? "SOURCE" : "SOURCES")
      : "ARCHIVE SLOT";
    const progressText = hasSources
      ? model.readCount + " / " + model.sourceCount + " READ"
      : model.recordCount + " RECORDS";
    if (evidenceNode) evidenceNode.textContent = evidenceText;
    if (progressNode) progressNode.textContent = progressText;
    button.classList.toggle("is-game-source", hasSources);
    button.classList.toggle(
      "is-game-selected",
      Boolean(activeCategory && activeCategory === model.category),
    );
    // The accessible name repeats every visible bay label in the same order.
    button.setAttribute(
      "aria-label",
      [visibleLabel, evidenceText, progressText, accessibleDescription]
        .filter(Boolean)
        .join(". "),
    );
    button.title = hasSources
      ? model.label + " / " + model.readCount + " OF " + model.sourceCount + " TRACE SOURCES READ"
      : model.label + " / " + model.recordCount + " ARCHIVE RECORDS";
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
    '</span><strong>' +
    (model.sourceCount
      ? model.readCount + " / " + model.sourceCount + " SOURCES READ"
      : "NO CURRENT GAME SOURCES") +
    '</strong></div><p>' +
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
    const labelText = record.read ? "TRACE SOURCE / READ" : "TRACE SOURCE / UNREAD";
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

function renderHotspots(display) {
  const positioned = (display.hotspots || []).map((spot) => {
    const position = spot.position || {};
    const x = Number.isFinite(Number(position.x))
      ? Math.min(96, Math.max(4, Number(position.x)))
      : 50;
    const y = Number.isFinite(Number(position.y))
      ? Math.min(91, Math.max(8, Number(position.y)))
      : 50;
    return { spot, x, y, band: y < 50 ? "upper" : "lower" };
  });

  // Keep the original hotspot IDs and engine handlers, but present a focused
  // action list instead of a miniature field of equally weighted buttons.
  const actionPriority = {
    "machine-interior": [
      "slip-slot",
      "relay-plate",
      "return-pipe",
      "cooling-switch",
      "pulse-cycle-selector",
      "three-cut-marks",
      "channel-return",
    ],
    "memory-weave": [
      "thread-photo-portal",
      "thread-photo-interior",
      "thread-diary",
      "thread-bell",
      "thread-work",
      "connect-tunnel-views",
      "connect-field-work",
      "return-from-memory-weave",
    ],
    "cabinet-forecourt": [
      "photo-two",
      "forecourt-hum",
      "service-seam",
      "archive-thread-entry",
      "cabinet-face",
      "pickup-tray",
    ],
  }[display.sceneId] || [];
  const rank = new Map(actionPriority.map((id, index) => [id, index]));
  const sorted = positioned.sort(
    (left, right) =>
      (rank.get(left.spot.id) ?? 999) - (rank.get(right.spot.id) ?? 999) ||
      left.x - right.x ||
      left.y - right.y,
  );

  return sorted.map(({ spot, x, y, band }, index) => {
    const label = spot.shortLabel || spot.label || spot.id;
    const pickup = spot.id === "pickup-tray";
    const primary = index === 0;
    return (
      '<button type="button" class="crt-game-hotspot' +
      (primary ? " is-primary" : " is-secondary") +
      (pickup ? " crt-game-hotspot-pickup" : "") +
      '" data-game-hotspot="' +
      escapeHTML(spot.id) +
      '" data-hotspot-band="' +
      band +
      '" data-world-x="' +
      x +
      '" data-world-y="' +
      y +
      '" data-action-priority="' +
      (primary ? "primary" : "secondary") +
      '" title="' +
      escapeHTML(spot.label || label) +
      '">' +
      '<span class="crt-game-hotspot-index" aria-hidden="true">' +
      String(index + 1).padStart(2, "0") +
      '</span><span class="crt-game-hotspot-label">' +
      escapeHTML(label) +
      "</span>" +
      "</button>"
    );
  }).join("");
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
    ["SLIP", state.slip],
    ["PLATE", state.plate],
    ["PIPE", state.pipe],
    ["RELAY", state.relay],
    ["CYCLE", state.cycle],
  ];
  return (
    '<section class="crt-game-mechanism-state" aria-label="Return Channel mechanism state">' +
    rows
      .map(
        ([label, value]) =>
          '<div class="crt-game-mechanism-item"><span class="crt-game-mechanism-label">' +
          escapeHTML(label) +
          '</span><span class="crt-game-mechanism-value">' +
          escapeHTML(value) +
          "</span></div>",
      )
      .join("") +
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
      const missing = (connection.endpointRecordIds || []).filter(
        (id) => !viewed.has(id),
      );
      const done = connected.has(connection.id);
      const status = done
        ? "CONNECTED / NOTE PRESERVED"
        : missing.length
          ? "READ " +
            ((connection.endpointRecordIds || []).length - missing.length) +
            " / " +
            (connection.endpointRecordIds || []).length +
            " SOURCES"
          : "READY TO CONNECT";
      return (
        '<li class="crt-game-thread-row' +
        (done ? " is-connected" : "") +
        '"><strong>' +
        escapeHTML(connection.title || connection.id) +
        "</strong><span>" +
        escapeHTML(status) +
        "</span></li>"
      );
    })
    .join("");
  const viewedCount = (data.viewedArchiveRecordIds || []).filter((id) =>
    (world?.archiveRecordIds || []).includes(id),
  ).length;
  return (
    '<section class="crt-game-thread-state" aria-label="Archive connection status"><div class="crt-game-thread-summary"><strong>UNO-MISAKI / EVIDENCE TABLE</strong><span>' +
    viewedCount +
    " / " +
    (world?.archiveRecordIds || []).length +
    " SOURCES READ</span></div><ul>" +
    rows +
    "</ul><p>Open the source records before connecting them. The archive remains unchanged.</p></section>"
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
  const inventoryCount = (data.inventory || []).length;
  const noteCount = (data.notebookEntries || []).length;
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
  const persistence = data.persistence?.available
    ? "LOCAL SAVE / ARCHIVE UNCHANGED"
    : "SESSION ONLY / ARCHIVE UNCHANGED";
  const orientation = data.currentScene?.orientation || description;
  const mechanism = threeMarksMechanismState(data);
  const viewedArchive = new Set(data.viewedArchiveRecordIds || []);
  const nextConnection = (world?.archiveConnections || []).find(
    (connection) =>
      !(data.confirmedArchiveConnectionIds || []).includes(connection.id),
  );
  const openArchiveEndpoint = weave
    ? (nextConnection?.endpointRecordIds || []).find(
        (id) => !viewedArchive.has(id),
      )
    : null;
  const guidance = interior
    ? threeMarksGuidance(data)
    : weave
      ? openArchiveEndpoint
        ? "OPEN THE REMAINING SOURCE RECORD IN THE CANONICAL ARCHIVE VIEWER."
        : nextConnection
          ? "ALL REQUIRED SOURCES HAVE BEEN READ. THE RELATIONSHIP CAN NOW BE CONNECTED."
          : "ALL AVAILABLE RELATIONSHIPS HAVE BEEN RECORDED."
      : "THE CABINET TRACE STARTS WITH ITS DOCUMENTARY PHOTO. LISTEN OR INSPECT OTHER DETAILS.";
  const primaryAction = interior
    ? mechanism.slip === "NOT RETRIEVED"
      ? { id: "pickup-tray", label: "COLLECT THE CARBON SLIP", control: "MEMORY / PICK UP" }
      : mechanism.slip !== "SEATED"
        ? { id: "slip-slot", label: "SEAT THE CARBON SLIP", control: "USE SLIP" }
        : mechanism.plate !== "MARKS INSPECTED"
          ? { id: "relay-plate", label: "INSPECT THE RELAY MARKS", control: "RELAY" }
          : mechanism.pipe !== "3 PULSES / PAUSE"
            ? { id: "return-pipe", label: "LISTEN AT THE RETURN PIPE", control: "PIPE" }
            : mechanism.relay !== "VIBRATING"
              ? { id: "cooling-switch", label: "OPERATE THE COOLING RELAY", control: "COOLING" }
              : { id: "three-cut-marks", label: "COMPARE THE THREE MARKS", control: "COMPARE" }
    : weave
      ? openArchiveEndpoint
        ? {
            id: {
              "photo-251": "thread-photo-portal",
              "photo-206": "thread-photo-interior",
              "daily-2026-07-25": "thread-diary",
              "sound-12": "thread-bell",
              tunnel: "thread-work",
            }[openArchiveEndpoint],
            label: "OPEN NEXT SOURCE / " + openArchiveEndpoint.toUpperCase(),
            control: "INSPECT SOURCE",
          }
        : nextConnection
          ? {
              id:
                nextConnection.id === "uno-misaki-two-views"
                  ? "connect-tunnel-views"
                  : "connect-field-work",
              label: "CONNECT THE DOCUMENTARY THREAD",
              control: "COMPARE",
            }
          : {
              id: "return-from-memory-weave",
              label: "RETURN TO CABINET FORECOURT",
              control: "RETURN",
            }
      : { id: "photo-two", label: "OPEN THE PHOTO TRACE", control: "PHOTO / FOLLOW TRACE" };
  const headerStatus = weave
    ? "ARCHIVE / DOCUMENTARY"
    : interior
      ? "MACHINE / FICTION"
      : "MACHINE / FICTION";
  const connectionState = weave
    ? renderArchiveConnectionState(data)
    : "";
  return (
    '<main class="crt-game crt-game-scene crt-game-shell' +
    (weave ? " crt-game-memory-weave" : "") +
    '" aria-label="JIHANKI machine display / game-world state">' +
    '<header class="crt-game-header"><span>JIHANKI / ' +
    subtitle +
    '</span><span class="crt-game-system-status">' +
    headerStatus +
    " · POCKET " +
    inventoryCount +
    " / NOTES " +
    noteCount +
    "</span></header>" +
    '<section class="crt-game-main" aria-label="Machine display and interactions">' +
    '<div class="crt-game-heading"><span class="crt-game-kicker">' +
    escapeHTML(String(display.layer || "TRACE").toUpperCase()) +
    " / " +
    escapeHTML(truth) +
    "</span><h1>" +
    title +
    "</h1></div>" +
    '<p class="crt-game-description crt-game-orientation-visible">' +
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
    '<nav class="crt-game-trace-rail" aria-label="Horizontal scene trace actions">' +
    renderHotspots(display) +
    "</nav>" +
    '<p class="crt-game-trace-rail-hint" aria-hidden="true">SCROLL OR SWIPE HORIZONTALLY TO FOLLOW THE TRACE · USE TAB TO FOCUS AN ACTION</p>' +
    '<section class="crt-game-next-action" aria-label="Suggested next action">' +
    '<span class="crt-game-next-kicker">NEXT ACTION</span>' +
    '<button type="button" class="crt-game-next-trigger" data-game-hotspot="' +
    escapeHTML(primaryAction.id) +
    '">' +
    '<strong class="crt-game-next-title">' +
    escapeHTML(primaryAction.label) +
    "</strong>" +
    '<span class="crt-game-next-control">' +
    escapeHTML(primaryAction.control) +
    "</span></button>" +
    '<p class="crt-game-next-guidance">' +
    escapeHTML(guidance) +
    "</p></section>" +
    renderMechanismState(data) +
    connectionState +
    "</section>" +
    renderStableActionLegend() +
    '<footer class="crt-game-status" aria-label="Game status and navigation"><p class="crt-game-notice" role="status" aria-live="polite">' +
    escapeHTML(
      notice || "SELECT A ROUND BUTTON OR A TRACE ACTION.",
    ) +
    '</p><p class="crt-game-footnote">' +
    escapeHTML(persistence) +
    '</p><span class="crt-game-exit-hint">HOME / EXIT</span></footer></main>'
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
    const sceneStatus = screen?.querySelector(".crt-game-notice");
    if (sceneStatus) sceneStatus.textContent = message;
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
    escapeHTML(String(entry.truthLayer || "interpretive").toUpperCase()) +
    "</strong><span>" +
    escapeHTML(entry.kind || entry.type || "NOTE") +
    "</span></div><p>" +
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
            "</strong><span>" +
            escapeHTML(String(item.truthLayer || "fictional").toUpperCase()) +
            '</span></div><p class="crt-game-item-preview">' +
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
    '<header class="crt-game-panel-header"><div><div class="crt-game-kicker">MACHINE / GAME INVENTORY</div><h2>POCKET</h2></div>' +
    '<span class="crt-game-panel-count">' +
    inventory.length +
    " OBJECTS</span></header>" +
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
    ? '<button type="button" class="crt-game-dialog-open" data-game-dialog="notebook-history">OPEN FIELD NOTEBOOK HISTORY / ' +
      entries.length +
      "</button>"
    : "";
  const canWrite = !data.persistence?.readOnly;
  const storageLabel = data.persistence?.available
    ? "SAVED IN THIS BROWSER"
    : "SESSION ONLY / CHANGES WILL NOT BE SAVED";
  const composer = canWrite
    ? '<details class="crt-game-composer"><summary>ADD A FIELD IMPRESSION</summary>' +
      '<form class="crt-game-impression-form" data-game-impression-form>' +
      '<label for="crt-game-impression"><span>' +
      storageLabel +
      "</span></label>" +
      '<textarea id="crt-game-impression" name="impression" rows="3" maxlength="500" required ' +
      'aria-describedby="crt-game-impression-help" placeholder="What do you want to remember about this scene?"></textarea>' +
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
    '<header class="crt-game-panel-header"><div><div class="crt-game-kicker">MACHINE / GAME NOTES</div>' +
    '<h2>FIELD NOTEBOOK</h2></div><span class="crt-game-panel-count">' +
    entries.length +
    " ENTRIES</span></header>" +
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
  const migrationNotice = data.persistence?.loadWarning === "legacy-save-preserved"
    ? '<p class="crt-game-panel-summary" role="status">A previous game save was found, but it could not be safely imported. Its original browser data has been left unchanged; this session starts separately.</p>'
    : data.persistence?.loadWarning === "recovery-available"
      ? '<p class="crt-game-panel-summary" role="status">A previous game recovery copy is available. It has not been overwritten.</p>'
      : String(data.persistence?.loadedFrom || "").startsWith("legacy-")
        ? '<p class="crt-game-panel-summary" role="status">Previous game progress was imported. The original save has been retained as a local rollback copy.</p>'
        : "";
  return (
    '<main class="crt-game crt-game-panel">' +
    '<header class="crt-game-panel-header"><div><div class="crt-game-kicker">MACHINE / GAME STATE</div>' +
    '<h2>SAVE / STATUS</h2></div><span class="crt-game-panel-state">' +
    escapeHTML(storage) +
    "</span></header>" +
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
    ["pocket", "POCKET", "Objects currently carried by the machine"],
    ["notebook", "FIELD NOTEBOOK", "Game discoveries and visitor impressions"],
    ["status", "SAVE / STATUS", "Save scope, backup, import and reset"],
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
        '><strong>' +
        escapeHTML(tool.label) +
        "</strong><span>" +
        escapeHTML(tool.reason || tool.accessibleName || "Use this machine-world control") +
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
    '<p class="crt-game-panel-summary">The same action controls stay in the same positions. Open a utility or use a tool for this scene.</p>' +
    '<section class="crt-game-context-section"><h3>PERSONAL TOOLS</h3><div class="crt-game-context-utilities">' +
    utilityMarkup +
    "</div></section>" +
    machineTools +
    '<p class="crt-game-context-return">ROUND CONTROL 08 / RETURN TO THE CURRENT SCENE</p></main>'
  );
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
  else if (panel === "context") html = renderContext();
  else html = renderScene();
  if (panel && html.includes("</main>"))
    html = html.replace("</main>", renderStableActionLegend() + "</main>");
  screen.innerHTML = html;
  if (panel) window.JIHANKI_BOOT_STATUS?.signal("gamePanel", { panel });
  else
    window.JIHANKI_BOOT_STATUS?.signal("gameScene", {
      scene: data.machineDisplay.sceneId,
    });
  syncCabinetSlotIndicators();
  syncGameActionButtons();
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
  focusedHotspotId = null;
  focusedRecordId = "photo-02";
  notebookReturnMarkup = null;
  notebookReturnPanel = null;
  notice = "RETURN CHANNEL / OPEN.";
  renderGame();
  return true;
}

function restoreGameDisplay(message) {
  currentArchiveSlotCategory = null;
  notebookReturnMarkup = null;
  notebookReturnPanel = null;
  if (!ensureMachineGameView()) return;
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
  if (sceneChanged) panelHistory = [];
  renderGame(sceneChanged ? null : returnPanel);
  window.JIHANKI_BOOT_STATUS?.signal("gameAction", {
    action: spot.shortLabel || spot.label || spot.id,
  });
}

function openGamePanel(panel) {
  if (!panel || panel === currentPanel) return false;
  panelHistory.push(currentPanel);
  renderGame(panel);
  return true;
}

function returnGamePanel() {
  const parent = panelHistory.length ? panelHistory.pop() : null;
  renderGame(parent);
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
    openGamePanel(resolved.panel);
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
        "ALREADY PRESERVED / " + String(record.title || record.id).toUpperCase();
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
  currentArchiveSlotCategory = gameMode && machineState?.activeCategory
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
  const activeMachineCategory =
    window.JIHANKI_MACHINE?.getState?.().activeCategory || null;
  const slotReturn = gameMode
    ? currentArchiveSlotCategory ||
      (activeMachineCategory
        ? normalizeCabinetSlotCategory(activeMachineCategory)
        : null)
    : null;
  if (slotReturn) currentArchiveSlotCategory = slotReturn;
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
      : slotReturn
        ? createTraceNavigationPanel({
            kind: "archive-slot-return",
            kicker: "ARCHIVE / GAME SOURCE",
            title: "RETURN TO THE " + slotReturn.toUpperCase() + " SLOT",
            description:
              "This source belongs to the current investigation. Return to the same physical archive bay to continue browsing its records.",
            context: "SLOT / " + slotReturn.toUpperCase(),
            action: "slot",
            actionLabel: "BACK TO " + slotReturn.toUpperCase() + " SLOT",
            actionName: "Return to the " + slotReturn + " physical archive slot",
          })
        : createTraceNavigationPanel({
          kind: "archive-return",
          kicker: "GAME / TEMPORARY ARCHIVE VIEW",
          title: "YOUR TRACE IS STILL OPEN",
          description:
            "This archive record is open temporarily. Return to your saved scene without losing your place.",
          context: "SAVED POSITION / " + sceneLabel,
          action: "back",
          actionLabel: "BACK TO TRACE",
          actionName: "Back to the saved game scene, " + sceneLabel,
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
        openGamePanel("notebook");
        return;
      }
      if (panel) {
        event.preventDefault();
        event.stopImmediatePropagation();
        notebookReturnMarkup = null;
        notebookReturnPanel = null;
        openGamePanel(panel.dataset.gamePanel);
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
          if (panelHistory.length) panelHistory.pop();
          notebookReturnMarkup = null;
          notebookReturnPanel = null;
          screen.innerHTML = markup;
          ensureArchiveReturnControls();
          gameViewDisplayed = Boolean(screen.querySelector(".crt-game"));
          currentPanel = gameViewDisplayed ? returnPanel : null;
          if (window.JIHANKI_AUDIO)
            window.JIHANKI_AUDIO.setState(
              gameViewDisplayed ? audioProfileForScene() : "browsing",
            );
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
  const result = window.JIHANKI_MACHINE?.exitGameMode?.();
  if (!result?.accepted) {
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

  // The machine owns the normal-home renderer and the EXIT_GAME_MODE transition.
  // Only clear transient game-host presentation state; the engine save remains intact.
  gameMode = false;
  gameViewDisplayed = false;
  currentArchiveSlotCategory = null;
  currentRecordId = null;
  currentPanel = null;
  panelHistory = [];
  focusedHotspotId = null;
  notebookReturnMarkup = null;
  notebookReturnPanel = null;
  if (window.JIHANKI_AUDIO) {
    window.JIHANKI_AUDIO.sfx("home");
    window.JIHANKI_AUDIO.setState("idle");
  }
  syncCabinetSlotIndicators();
  syncGameActionButtons();
  announce("GAME CLOSED / BACK AT JIHANKI HOME. PROGRESS SAVED.");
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
        openGamePanel("pocket");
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
  const active = event.target?.closest?.(
    ".crt-game-trace-rail .crt-game-hotspot[data-game-hotspot]",
  );
  if (!active || !screen?.contains(active)) return false;

  // Follow the renderer's deterministic DOM order (upper/lower band, then
  // left-to-right). Only visible, enabled hotspots participate in the cycle.
  const hotspots = Array.from(
    screen.querySelectorAll(
      ".crt-game-trace-rail .crt-game-hotspot[data-game-hotspot]",
    ),
  ).filter(
    (button) =>
      !button.disabled &&
      button.getAttribute("aria-hidden") !== "true" &&
      button.getClientRects().length > 0 &&
      window.getComputedStyle(button).visibility !== "hidden",
  );
  const index = hotspots.indexOf(active);
  if (index < 0 || hotspots.length < 2) return false;

  const step = event.key === "ArrowRight" ? 1 : -1;
  const next = (index + step + hotspots.length) % hotspots.length;
  event.preventDefault();
  event.stopImmediatePropagation();
  hotspots[next].focus();
  return true;
}

document.addEventListener(
  "keydown",
  (event) => {
    if (!gameMode || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    if (
      (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
      gameViewDisplayed &&
      !artifact?.classList.contains("open") &&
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
