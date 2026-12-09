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

function sceneFor(world, sceneId) {
  return (world?.scenes || []).find((scene) => scene?.id === sceneId) || null;
}
function sceneSpots(scene) {
  return Array.isArray(scene?.spots)
    ? scene.spots
    : Array.isArray(scene?.hotspots)
      ? scene.hotspots
      : [];
}
function hotspotByCabinetAction(scene, actionId) {
  return (
    sceneSpots(scene).find((spot) => spot?.cabinetAction === actionId) || null
  );
}
function sourceHotspot(scene, recordId) {
  if (!recordId) return null;
  return (
    sceneSpots(scene).find(
      (spot) =>
        (spot.action || spot.type) === "archive-record" &&
        String(spot.archiveRecordId || spot.recordId || "") ===
          String(recordId),
    ) || null
  );
}
function connectionHotspot(scene, connectionId) {
  if (!connectionId) return null;
  return (
    sceneSpots(scene).find(
      (spot) =>
        (spot.action || spot.type) === "connect" &&
        String(spot.connectionId || "") === String(connectionId),
    ) || null
  );
}
function unavailable(id, reason) {
  return { id, kind: "unavailable", reason };
}
function activeConnections(snapshot = {}, world = {}, scene = null) {
  const confirmed = new Set(snapshot.confirmedArchiveConnectionIds || []);
  const allowed = Array.isArray(scene?.archiveConnectionIds)
    ? new Set(scene.archiveConnectionIds)
    : null;
  return (world.archiveConnections || []).filter(
    (connection) =>
      (!allowed || allowed.has(connection.id)) && !confirmed.has(connection.id),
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
function resolveArchiveConnectionAction(actionId, context, scene) {
  const snapshot = context.snapshot || {};
  const world = context.world || {};
  const viewed = viewedRecordIds(snapshot);
  const connections = activeConnections(snapshot, world, scene);
  const active = connections[0] || null;
  const focusedRecordId = context.focusedRecordId || null;

  if (actionId === "inspect") {
    const focusedConnection = connectionForFocusedRecord(
      focusedRecordId,
      connections,
    );
    const recordId = focusedConnection
      ? focusedRecordId
      : nextUnreadEndpoint(active, viewed);
    const target = sourceHotspot(scene, recordId);
    return target
      ? { id: actionId, kind: "hotspot", target: target.id }
      : unavailable(
          actionId,
          "There are no unread source records in this investigation.",
        );
  }
  if (actionId === "follow") {
    const connection = connectionForFocusedRecord(focusedRecordId, connections);
    if (!connection) {
      return unavailable(
        actionId,
        "Open a source record first. FOLLOW continues to the next record in its active connection.",
      );
    }
    const endpoints = connection.endpointRecordIds || [];
    const index = endpoints.indexOf(focusedRecordId);
    const target = sourceHotspot(
      scene,
      index >= 0 ? endpoints[index + 1] : null,
    );
    return target
      ? { id: actionId, kind: "hotspot", target: target.id }
      : unavailable(
          actionId,
          "The current source has no further record in this connection.",
        );
  }
  if (actionId === "compare") {
    const focusedConnection = connectionForFocusedRecord(
      focusedRecordId,
      connections,
    );
    const readyConnection =
      focusedConnection ||
      connections.find((connection) => {
        const endpoints = connection.endpointRecordIds || [];
        return (
          endpoints.length > 0 &&
          endpoints.every((recordId) => viewed.has(recordId))
        );
      }) ||
      null;
    if (!readyConnection) {
      return unavailable(
        actionId,
        connections.length
          ? "Open the sources for either relationship first. COMPARE preserves the relationship connected to your current source."
          : "All available archive relationships in this investigation have been recorded.",
      );
    }
    const missing = (readyConnection.endpointRecordIds || []).filter(
      (id) => !viewed.has(id),
    );
    if (missing.length) {
      return unavailable(
        actionId,
        "This relationship is not ready to preserve. Its own source evidence is still incomplete.",
      );
    }
    const target = connectionHotspot(scene, readyConnection.id);
    return target
      ? { id: actionId, kind: "hotspot", target: target.id }
      : unavailable(
          actionId,
          "This archive relationship has no authored connection action.",
        );
  }
  if (actionId === "listen") {
    const target = hotspotByCabinetAction(scene, "listen");
    return target
      ? { id: actionId, kind: "hotspot", target: target.id }
      : unavailable(actionId, "This investigation has no listening action.");
  }
  return null;
}
function preserveRecordId(context) {
  const snapshot = context.snapshot || {};
  const world = context.world || {};
  const focusedRecordId = context.focusedRecordId || null;
  const canonicalIds = new Set(world.archiveRecordIds || []);
  if (focusedRecordId && canonicalIds.has(focusedRecordId))
    return focusedRecordId;
  const viewed = viewedRecordIds(snapshot);
  const endpoints = (world.archiveConnections || []).flatMap(
    (connection) => connection.endpointRecordIds || [],
  );
  return (
    endpoints.find((id) => viewed.has(id)) || world.entryArchiveRecordId || null
  );
}
function inventoryHas(snapshot, objectId) {
  const inventory = Array.isArray(snapshot?.inventory)
    ? snapshot.inventory
    : Array.isArray(snapshot?.inventoryObjectIds)
      ? snapshot.inventoryObjectIds
      : [];
  return inventory.some(
    (item) =>
      String(typeof item === "object" && item ? item.id : item) ===
      String(objectId),
  );
}
function contextTools(context) {
  const scene = sceneFor(context.world, context.sceneId || "cabinet-forecourt");
  if (!scene) return [];
  const snapshot = context.snapshot || {};
  const flags = snapshot.flags || {};
  const used = new Set(snapshot.usedSpotIds || []);
  const spots = sceneSpots(scene);
  const tools = [];

  for (const spot of spots) {
    if ((spot.action || spot.type) !== "use") continue;
    const objectId = spot.requiredObjectId || spot.objectId;
    if (!objectId) continue;
    const hasObject = inventoryHas(snapshot, objectId);
    const alreadyUsed = used.has(spot.id);
    tools.push({
      target: spot.id,
      kind: "object",
      label: String(spot.shortLabel || spot.label || spot.id).toUpperCase(),
      accessibleName: spot.accessibleName || spot.label || spot.id,
      disabled: !hasObject || alreadyUsed,
      reason: !hasObject
        ? spot.missingObjectText || "Retrieve the required object first."
        : alreadyUsed
          ? spot.usedText || "This object has already been used here."
          : "",
    });
  }

  for (const mechanism of context.world?.mechanisms || []) {
    for (const input of mechanism.inputs || []) {
      const spot = spots.find((entry) => entry.id === input.hotspotId);
      const dimension = (mechanism.dimensions || []).find(
        (entry) => entry.id === input.dimensionId,
      );
      if (!spot || !dimension || (spot.action || spot.type) !== "operate")
        continue;
      const stateValues = Object.fromEntries(
        (mechanism.dimensions || []).map((entry) => [
          entry.id,
          typeof flags[entry.flagId] === "boolean"
            ? flags[entry.flagId]
            : Boolean(entry.initialValue),
        ]),
      );
      const currentValue = stateValues[dimension.id];
      const activeState = (mechanism.states || []).find((candidate) =>
        Object.entries(candidate.when || {}).every(
          ([dimensionId, expected]) => stateValues[dimensionId] === expected,
        ),
      );
      tools.push({
        target: spot.id,
        kind: "mechanism",
        mechanismId: mechanism.id,
        inputId: input.id,
        label: String(spot.shortLabel || spot.label || spot.id).toUpperCase(),
        accessibleName: spot.accessibleName || spot.label || spot.id,
        disabled: input.operation !== "toggle",
        reason:
          [
            dimension.contextLabel &&
            (currentValue ? dimension.onLabel : dimension.offLabel)
              ? "CURRENT " +
                dimension.contextLabel.toUpperCase() +
                " / " +
                (currentValue ? dimension.onLabel : dimension.offLabel)
              : "",
            (currentValue ? spot.onText : spot.offText) ||
              activeState?.label ||
              "",
            input.operation !== "toggle"
              ? "This mechanism input is not supported by the current cabinet controls."
              : "",
          ]
            .filter(Boolean)
            .join(" — ") || "Current mechanism state is available.",
      });
    }
  }
  return tools;
}
export function resolveCabinetGameAction(actionId, context = {}) {
  const definition = CABINET_GAME_ACTIONS.find(
    (action) => action.id === actionId,
  );
  if (!definition)
    return unavailable(String(actionId || ""), "Unknown cabinet action.");

  const sceneId = context.sceneId || "cabinet-forecourt";
  const scene = sceneFor(context.world, sceneId);
  const currentPanel = context.currentPanel || null;
  const panelReturnPanel = context.panelReturnPanel || null;

  if (actionId === "context") {
    return currentPanel === "context"
      ? { id: actionId, kind: "noop" }
      : {
          id: actionId,
          kind: "panel",
          panel: "context",
          tools: contextTools({ ...context, sceneId }),
        };
  }
  if (actionId === "return") {
    if (currentPanel) {
      return panelReturnPanel
        ? { id: actionId, kind: "return-panel", panel: panelReturnPanel }
        : { id: actionId, kind: "return-scene" };
    }
    const target = hotspotByCabinetAction(scene, "return");
    return target
      ? { id: actionId, kind: "hotspot", target: target.id }
      : unavailable(
          actionId,
          "There is no in-world return action here. Use physical HOME to leave JIHANKI.",
        );
  }
  if (actionId === "locate") {
    return {
      id: actionId,
      kind: "locate",
      mode: "geography",
      focusRecordId: context.focusedRecordId || null,
    };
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
  if (currentPanel)
    return unavailable(actionId, "Open a scene before using this action.");
  if (scene?.actionModel === "ordered-archive-connections") {
    const result = resolveArchiveConnectionAction(actionId, context, scene);
    if (result) return result;
  }
  const target = hotspotByCabinetAction(scene, actionId);
  if (target) return { id: actionId, kind: "hotspot", target: target.id };
  if (actionId === "follow" && context.world?.entryArchiveRecordId) {
    return {
      id: actionId,
      kind: "archive-record",
      recordId: context.world.entryArchiveRecordId,
    };
  }
  return unavailable(
    actionId,
    "This action is not available in the current machine scene.",
  );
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

/**
 * Physical trace-bank order is authored with each hotspot, not maintained
 * through a JavaScript list of scene and hotspot IDs.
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
    const order =
      Number.isInteger(spot?.traceOrder) && spot.traceOrder >= 0
        ? spot.traceOrder
        : Number.POSITIVE_INFINITY;
    return { spot, index, x, y, order };
  });
  return positioned
    .sort(
      (left, right) =>
        left.order - right.order ||
        left.x - right.x ||
        left.y - right.y ||
        left.index - right.index,
    )
    .slice(0, 8)
    .map(({ spot }) => spot);
}
export function resolveCabinetTraceLabel(spot = {}) {
  const label = spot.shortLabel || spot.label || spot.id || "TRACE";
  return String(label).trim().replace(/\\s+/g, " ").toUpperCase();
}
export function resolveCabinetTraceSymbol(spot = {}) {
  return typeof spot.symbol === "string" ? spot.symbol : "";
}
