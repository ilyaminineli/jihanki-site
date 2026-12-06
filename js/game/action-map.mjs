const actions = [
  {
    id: "inspect",
    label: "INSPECT",
    glyph: "aperture",
    accessibleName: "INSPECT — Inspect the focused object or record",
  },
  {
    id: "follow",
    label: "FOLLOW",
    glyph: "threshold",
    accessibleName: "FOLLOW — Follow the next connected trace or record",
  },
  {
    id: "listen",
    label: "LISTEN",
    glyph: "soundWaves",
    accessibleName: "LISTEN — Listen to the current scene or sound record",
  },
  {
    id: "compare",
    label: "COMPARE",
    glyph: "compare",
    accessibleName: "COMPARE — Compare the relevant objects or archive records",
  },
  {
    id: "locate",
    label: "LOCATE",
    glyph: "map",
    accessibleName: "LOCATE — Open the geographic Memory Map",
  },
  {
    id: "preserve",
    label: "PRESERVE",
    glyph: "bookmark",
    accessibleName:
      "PRESERVE — Keep the focused record in your personal Museum",
  },
  {
    id: "context",
    label: "CONTEXT",
    glyph: "notebook",
    accessibleName: "CONTEXT — Open the Pocket, Field Notebook and scene tools",
  },
  {
    id: "return",
    label: "RETURN",
    glyph: "threshold",
    accessibleName: "RETURN — Go back one level in the current machine context",
  },
];

export const CABINET_GAME_ACTIONS = Object.freeze(
  actions.map((action) => Object.freeze({ ...action })),
);

const SOURCE_HOTSPOTS = Object.freeze({
  "photo-251": "thread-photo-portal",
  "photo-206": "thread-photo-interior",
  "daily-2026-07-25": "thread-diary",
  "sound-12": "thread-bell",
  tunnel: "thread-work",
});

const RETURN_HOTSPOTS = Object.freeze({
  "machine-interior": "channel-return",
  "memory-weave": "return-from-memory-weave",
});

function unavailable(id, reason) {
  return { id, kind: "unavailable", reason };
}

function activeConnections(snapshot = {}, world = {}) {
  const confirmed = new Set(snapshot.confirmedArchiveConnectionIds || []);
  return (world.archiveConnections || []).filter(
    (connection) => !confirmed.has(connection.id),
  );
}

function viewedRecordIds(snapshot = {}) {
  return new Set(snapshot.viewedArchiveRecordIds || []);
}

function nextUnreadEndpoint(connection, viewed) {
  return (
    (connection?.endpointRecordIds || []).find((id) => !viewed.has(id)) || null
  );
}

function connectionForFocusedRecord(recordId, connections) {
  if (!recordId) return null;
  return (
    connections.find((connection) =>
      (connection.endpointRecordIds || []).includes(recordId),
    ) || null
  );
}

function connectionHotspot(connectionId) {
  if (connectionId === "uno-misaki-two-views") return "connect-tunnel-views";
  if (connectionId === "uno-misaki-field-to-work") return "connect-field-work";
  return null;
}

function sourceHotspot(recordId) {
  return SOURCE_HOTSPOTS[recordId] || null;
}

function resolveMemoryWeave(actionId, context) {
  const snapshot = context.snapshot || {};
  const world = context.world || {};
  const viewed = viewedRecordIds(snapshot);
  const connections = activeConnections(snapshot, world);
  const active = connections[0] || null;
  const focusedRecordId = context.focusedRecordId || null;

  if (actionId === "inspect") {
    const focusedConnection = connectionForFocusedRecord(
      focusedRecordId,
      connections,
    );
    const recordId = focusedConnection?.endpointRecordIds?.includes(
      focusedRecordId,
    )
      ? focusedRecordId
      : nextUnreadEndpoint(active, viewed);
    const target = sourceHotspot(recordId);
    return target
      ? { id: actionId, kind: "hotspot", target }
      : unavailable(actionId, "There are no unread source records to inspect.");
  }

  if (actionId === "follow") {
    const connection = connectionForFocusedRecord(focusedRecordId, connections);
    if (!connection) {
      return unavailable(
        actionId,
        "Open a source record first. FOLLOW continues from that source to the next connected record.",
      );
    }
    const endpoints = connection.endpointRecordIds || [];
    const index = endpoints.indexOf(focusedRecordId);
    const nextRecordId = index >= 0 ? endpoints[index + 1] : null;
    const target = sourceHotspot(nextRecordId);
    return target
      ? { id: actionId, kind: "hotspot", target }
      : unavailable(
          actionId,
          "The current source has no further unread record in this connection.",
        );
  }

  if (actionId === "compare") {
    if (!active) {
      return unavailable(
        actionId,
        "All available archive relationships have been recorded.",
      );
    }
    const missing = (active.endpointRecordIds || []).filter(
      (id) => !viewed.has(id),
    );
    if (missing.length) {
      return unavailable(
        actionId,
        "Read all " +
          missing.length +
          " remaining source record" +
          (missing.length === 1 ? "" : "s") +
          " before connecting this relationship.",
      );
    }
    const target = connectionHotspot(active.id);
    return target
      ? { id: actionId, kind: "hotspot", target }
      : unavailable(
          actionId,
          "This archive relationship has no connection action.",
        );
  }

  if (actionId === "listen") {
    return { id: actionId, kind: "hotspot", target: "thread-bell" };
  }

  return null;
}

function preserveRecordId(context) {
  const sceneId = context.sceneId;
  const snapshot = context.snapshot || {};
  const world = context.world || {};
  const focusedRecordId = context.focusedRecordId;
  if (sceneId !== "memory-weave") return "photo-02";

  const allEndpoints = new Set(
    (world.archiveConnections || []).flatMap(
      (connection) => connection.endpointRecordIds || [],
    ),
  );
  if (focusedRecordId && allEndpoints.has(focusedRecordId))
    return focusedRecordId;

  const viewed = viewedRecordIds(snapshot);
  const active = activeConnections(snapshot, world)[0];
  const visited = (active?.endpointRecordIds || []).find((id) =>
    viewed.has(id),
  );
  return visited || active?.endpointRecordIds?.[0] || null;
}

function contextTools(context) {
  if (context.sceneId !== "machine-interior") return [];
  const inventory = context.snapshot?.inventory || [];
  const hasSlip = inventory.some((item) => item.id === "obj-carbon-slip");
  const seated = Boolean(context.snapshot?.flags?.["carbon-slip-seated"]);
  const relayOn = Boolean(context.snapshot?.flags?.["cooling-relay-on"]);
  const threePulse = Boolean(
    context.snapshot?.flags?.["three-pulse-cycle-selected"],
  );
  return [
    {
      target: "slip-slot",
      label: "SEAT THE CARBON SLIP",
      accessibleName: "Use the Carbon Slip at the slot",
      disabled: !hasSlip || seated,
      reason: !hasSlip
        ? "Retrieve the Carbon Slip with MEMORY / PICK UP first."
        : seated
          ? "The Carbon Slip is already seated."
          : "",
    },
    {
      target: "cooling-switch",
      label: "OPERATE THE COOLING RELAY",
      accessibleName: "Toggle the cooling relay",
      disabled: false,
      reason: relayOn ? "CURRENT STATE / VIBRATING" : "CURRENT STATE / IDLE",
    },
    {
      target: "pulse-cycle-selector",
      label: "SELECT THE PIPE CYCLE",
      accessibleName: "Toggle the return-pipe cycle",
      disabled: false,
      reason: threePulse
        ? "CURRENT CYCLE / THREE / REST"
        : "CURRENT CYCLE / STEADY",
    },
  ];
}

export function resolveCabinetGameAction(actionId, context = {}) {
  const definition = CABINET_GAME_ACTIONS.find(
    (action) => action.id === actionId,
  );
  if (!definition)
    return unavailable(String(actionId || ""), "Unknown cabinet action.");

  const sceneId = context.sceneId || "cabinet-forecourt";
  const currentPanel = context.currentPanel || null;
  const panelReturnPanel = context.panelReturnPanel || null;

  if (actionId === "context") {
    return currentPanel === "context"
      ? { id: actionId, kind: "noop" }
      : {
          id: actionId,
          kind: "panel",
          panel: "context",
          tools: contextTools(context),
        };
  }

  if (actionId === "return") {
    if (currentPanel) {
      return panelReturnPanel
        ? { id: actionId, kind: "return-panel", panel: panelReturnPanel }
        : { id: actionId, kind: "return-scene" };
    }
    if (sceneId === "cabinet-forecourt") {
      return unavailable(
        actionId,
        "This is the entry scene. Use physical HOME to leave JIHANKI.",
      );
    }
    const target = RETURN_HOTSPOTS[sceneId];
    return target
      ? { id: actionId, kind: "hotspot", target }
      : unavailable(actionId, "There is no previous machine scene.");
  }

  if (actionId === "locate") {
    return { id: actionId, kind: "locate", mode: "geography" };
  }

  if (actionId === "preserve") {
    const recordId = preserveRecordId(context);
    return recordId
      ? { id: actionId, kind: "preserve", recordId, storage: "visitor-museum" }
      : unavailable(
          actionId,
          "There is no related archive record to preserve yet.",
        );
  }

  if (currentPanel) {
    return unavailable(actionId, "Open a scene before using this action.");
  }

  if (sceneId === "cabinet-forecourt") {
    const targets = {
      inspect: "cabinet-face",
      follow: "service-seam",
      listen: "forecourt-hum",
      compare: "archive-thread-entry",
    };
    return targets[actionId]
      ? { id: actionId, kind: "hotspot", target: targets[actionId] }
      : unavailable(actionId, "This action is not available in the Forecourt.");
  }

  if (sceneId === "machine-interior") {
    const targets = {
      inspect: "relay-plate",
      listen: "return-pipe",
      compare: "three-cut-marks",
    };
    if (targets[actionId])
      return { id: actionId, kind: "hotspot", target: targets[actionId] };
    if (actionId === "follow") {
      return { id: actionId, kind: "archive-record", recordId: "photo-02" };
    }
    return unavailable(
      actionId,
      "This action is not available in the Return Channel.",
    );
  }

  if (sceneId === "memory-weave") {
    return (
      resolveMemoryWeave(actionId, context) ||
      unavailable(actionId, "This action is not available in Memory Weave.")
    );
  }

  return unavailable(actionId, "Unknown machine scene.");
}

const CABINET_SLOT_CATEGORY_ALIASES = Object.freeze({
  "text-index": "notes",
  image: "photo",
  voicebank: "utau",
});

export function normalizeCabinetSlotCategory(category) {
  const key = String(category || "")
    .trim()
    .toLowerCase();
  return CABINET_SLOT_CATEGORY_ALIASES[key] || key;
}

export function resolveCabinetSlotEvidence(category, context = {}) {
  const normalizedCategory = normalizeCabinetSlotCategory(category);
  const archiveRecords = Array.isArray(context.archiveRecords)
    ? context.archiveRecords
    : [];
  const worldRecordIds = Array.isArray(context.world?.archiveRecordIds)
    ? context.world.archiveRecordIds.map(String)
    : [];
  const archiveById = new Map(
    archiveRecords.map((record) => [String(record?.id || ""), record]),
  );
  const categoryRecords = archiveRecords.filter((record) => {
    const recordCategory = normalizeCabinetSlotCategory(
      record?.machineCategory || record?.category || record?.type,
    );
    return recordCategory === normalizedCategory;
  });
  const viewed = new Set(
    (context.snapshot?.viewedArchiveRecordIds || []).map(String),
  );
  const sourceRecords = worldRecordIds
    .map((id) => archiveById.get(id))
    .filter((record) => {
      if (!record) return false;
      const recordCategory = normalizeCabinetSlotCategory(
        record.machineCategory || record.category || record.type,
      );
      return recordCategory === normalizedCategory;
    })
    .map((record) => ({
      id: String(record.id),
      title: String(record.title || record.id),
      read: viewed.has(String(record.id)),
    }));
  const readCount = sourceRecords.filter((record) => record.read).length;
  return {
    category: normalizedCategory,
    label: String(context.label || normalizedCategory.toUpperCase()),
    recordCount: categoryRecords.length,
    sourceRecords,
    sourceCount: sourceRecords.length,
    readCount,
    allRead: sourceRecords.length > 0 && readCount === sourceRecords.length,
  };
}

const SCENE_TRACE_ACTION_PRIORITY = Object.freeze({
  "machine-interior": Object.freeze([
    "slip-slot",
    "relay-plate",
    "return-pipe",
    "cooling-switch",
    "pulse-cycle-selector",
    "three-cut-marks",
    "channel-return",
  ]),
  "memory-weave": Object.freeze([
    "thread-photo-portal",
    "thread-photo-interior",
    "thread-diary",
    "thread-bell",
    "thread-work",
    "connect-tunnel-views",
    "connect-field-work",
    "return-from-memory-weave",
  ]),
  "cabinet-forecourt": Object.freeze([
    "photo-two",
    "forecourt-hum",
    "service-seam",
    "archive-thread-entry",
    "cabinet-face",
    "pickup-tray",
  ]),
});

/**
 * Resolve the scene's authored trace actions into the same stable order used
 * by the former CRT snap rail. The cabinet provides eight physical bays, so
 * excess actions are intentionally bounded to the first eight entries.
 */
export function resolveCabinetTraceActions(display = {}) {
  const sourceSpots = Array.isArray(display?.hotspots)
    ? display.hotspots
    : Array.isArray(display?.spots)
      ? display.spots
      : [];
  const positioned = sourceSpots.map((spot, index) => {
    const position = spot?.position || {};
    const x = Number.isFinite(Number(position.x))
      ? Math.min(96, Math.max(4, Number(position.x)))
      : 50;
    const y = Number.isFinite(Number(position.y))
      ? Math.min(91, Math.max(8, Number(position.y)))
      : 50;
    return { spot, index, x, y };
  });
  const rank = new Map(
    (SCENE_TRACE_ACTION_PRIORITY[display?.sceneId] || []).map((id, index) => [
      id,
      index,
    ]),
  );
  return positioned
    .sort(
      (left, right) =>
        (rank.get(left.spot.id) ?? 999) - (rank.get(right.spot.id) ?? 999) ||
        left.x - right.x ||
        left.y - right.y ||
        left.index - right.index,
    )
    .slice(0, 8)
    .map(({ spot }) => spot);
}

const TRACE_SLOT_LABELS = Object.freeze({
  "photo-two": "PHOTO-02",
  "forecourt-hum": "IDLE SIGNAL",
  "service-seam": "RETURN SEAM",
  "archive-thread-entry": "ARCHIVE LINK",
  "cabinet-face": "CABINET FACE",
  "pickup-tray": "PICKUP TRAY",
  "slip-slot": "CARBON SLIP",
  "relay-plate": "RELAY PLATE",
  "return-pipe": "RETURN PIPE",
  "cooling-switch": "COOL RELAY",
  "pulse-cycle-selector": "PIPE CYCLE",
  "three-cut-marks": "THREE MARKS",
  "channel-return": "RETURN",
  "thread-photo-portal": "PORTAL PHOTO",
  "thread-photo-interior": "INNER PHOTO",
  "thread-diary": "FIELD DIARY",
  "thread-bell": "BELL AUDIO",
  "thread-work": "TUNNEL WORK",
  "connect-tunnel-views": "LINK VIEWS",
  "connect-field-work": "FIELD LINK",
  "return-from-memory-weave": "RETURN",
});

/** Resolve a compact uppercase physical-slot label without mutating world data. */
export function resolveCabinetTraceLabel(spot = {}) {
  const id = String(spot?.id || "");
  const label =
    TRACE_SLOT_LABELS[id] || spot?.shortLabel || spot?.label || id || "TRACE";
  return String(label).trim().replace(/\s+/g, " ").toUpperCase();
}

const TRACE_SLOT_SYMBOLS = Object.freeze({
  "service-seam": "↪",
  "archive-thread-entry": "⛓",
  "channel-return": "↩",
  "return-from-memory-weave": "↩",
});

/** Return a restrained pictogram for actions whose meaning is conventional. */
export function resolveCabinetTraceSymbol(spot = {}) {
  return TRACE_SLOT_SYMBOLS[String(spot?.id || "")] || "";
}
