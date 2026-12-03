/* Pure state creation, validation and bounded event/notebook helpers. */
(function (root) {
  "use strict";
  const VERSION = 1;
  const TRUTH_LAYERS = Object.freeze([
    "documentary",
    "interpretive",
    "fictional",
  ]);
  const EVENT_LIMIT = 100,
    NOTE_LIMIT = 100,
    NOTE_TEXT_LIMIT = 500;

  function clone(value) {
    return value == null ? value : JSON.parse(JSON.stringify(value));
  }
  function uniqueStrings(value) {
    return (
      Array.isArray(value) &&
      value.every((item) => typeof item === "string" && item.length > 0) &&
      new Set(value).size === value.length
    );
  }
  function appendEvent(state, type, detail, now) {
    state.eventLog.push({
      type: String(type),
      detail: detail && typeof detail === "object" ? clone(detail) : {},
      at: now,
    });
    if (state.eventLog.length > EVENT_LIMIT)
      state.eventLog.splice(0, state.eventLog.length - EVENT_LIMIT);
  }
  function appendNotebook(state, entry, now) {
    if (!entry || typeof entry.text !== "string" || !entry.text.trim())
      return null;
    const lastSequence = state.notebookEntries.reduce((maximum, existing) => {
      const match = /^game-note-(\d+)$/.exec(String(existing?.id || ""));
      return match ? Math.max(maximum, Number(match[1])) : maximum;
    }, 0);
    const record = {
      id: "game-note-" + String(lastSequence + 1).padStart(3, "0"),
      kind: String(entry.kind || "discovery"),
      truthLayer: TRUTH_LAYERS.includes(entry.truthLayer)
        ? entry.truthLayer
        : "interpretive",
      text: entry.text.trim().slice(0, NOTE_TEXT_LIMIT),
      sourceRecordIds: Array.isArray(entry.sourceRecordIds)
        ? [...entry.sourceRecordIds]
        : [],
      createdAt: now,
    };
    state.notebookEntries.push(record);
    if (state.notebookEntries.length > NOTE_LIMIT)
      state.notebookEntries.splice(
        0,
        state.notebookEntries.length - NOTE_LIMIT,
      );
    return record;
  }
  function createInitialState(definition, now) {
    const world = definition.world;
    const startSceneId = world.startingSceneId || world.startSceneId;
    const questProgress = {};
    for (const quest of definition.quests) {
      questProgress[quest.id] = {
        status:
          Array.isArray(quest.startConditions) && quest.startConditions.length
            ? "locked"
            : "active",
        completedStageIds: [],
        rewardGranted: false,
        completedAt: null,
      };
    }
    return {
      schemaVersion: VERSION,
      worldId: String(world.id || "jihanki-game"),
      currentSceneId: startSceneId,
      visitedSceneIds: [startSceneId],
      inventoryObjectIds: [],
      inspectedHotspotIds: [],
      heardHotspotIds: [],
      usedObjectTargets: [],
      performedActionIds: [],
      viewedArchiveRecordIds: [],
      confirmedArchiveConnectionIds: [],
      flags: {},
      questProgress,
      notebookEntries: [],
      eventLog: [],
      settings: { reducedMotion: false },
      savedAt: null,
      createdAt: now,
    };
  }

  function validateGameState(state, definition) {
    const errors = [];
    if (!state || typeof state !== "object" || Array.isArray(state))
      return ["save state must be an object"];
    if (state.schemaVersion !== VERSION)
      errors.push("state.schemaVersion is unsupported");

    const world = definition.world;
    const canonicalArchiveIds = Array.isArray(world.archiveRecordIds)
      ? new Set(world.archiveRecordIds)
      : null;
    const archiveConnections = Array.isArray(world.archiveConnections)
      ? world.archiveConnections
      : [];
    const archiveConnectionsById = new Map(
      archiveConnections.map((connection) => [connection.id, connection]),
    );
    const sceneIds = new Set(world.scenes.map((scene) => scene.id));
    const objectIds = new Set(definition.objects.map((object) => object.id));
    const questMap = new Map(
      definition.quests.map((quest) => [quest.id, quest]),
    );
    const hotspotIds = new Set();
    for (const scene of world.scenes) {
      const spots = scene.hotspots || scene.spots || [];
      for (const hotspot of spots) hotspotIds.add(hotspot.id);
    }

    if (state.worldId !== String(world.id || "jihanki-game"))
      errors.push("state.worldId does not match this game");
    if (!sceneIds.has(state.currentSceneId))
      errors.push("state.currentSceneId is unknown");

    const arrayFields = [
      "visitedSceneIds",
      "inventoryObjectIds",
      "inspectedHotspotIds",
      "heardHotspotIds",
      "usedObjectTargets",
      "performedActionIds",
      "viewedArchiveRecordIds",
      "notebookEntries",
      "eventLog",
    ];
    for (const field of arrayFields)
      if (!Array.isArray(state[field]))
        errors.push("state." + field + " must be an array");
    for (const field of [
      "visitedSceneIds",
      "inventoryObjectIds",
      "inspectedHotspotIds",
      "heardHotspotIds",
      "performedActionIds",
      "viewedArchiveRecordIds",
    ]) {
      if (Array.isArray(state[field]) && !uniqueStrings(state[field])) {
        errors.push(
          "state." + field + " must contain unique non-empty strings",
        );
      }
    }

    if (
      canonicalArchiveIds &&
      Array.isArray(state.viewedArchiveRecordIds) &&
      state.viewedArchiveRecordIds.some((id) => !canonicalArchiveIds.has(id))
    ) {
      errors.push("viewedArchiveRecordIds contains an unknown archive record");
    }

    if (Array.isArray(state.visitedSceneIds)) {
      if (!state.visitedSceneIds.includes(state.currentSceneId))
        errors.push("currentSceneId must also be in visitedSceneIds");
      if (state.visitedSceneIds.some((id) => !sceneIds.has(id)))
        errors.push("visitedSceneIds contains an unknown scene");
    }
    if (
      Array.isArray(state.inventoryObjectIds) &&
      state.inventoryObjectIds.some((id) => !objectIds.has(id))
    ) {
      errors.push("inventoryObjectIds contains an unknown object");
    }
    for (const field of ["inspectedHotspotIds", "heardHotspotIds"]) {
      if (
        Array.isArray(state[field]) &&
        state[field].some((id) => !hotspotIds.has(id))
      )
        errors.push(field + " contains an unknown hotspot");
    }

    if (Array.isArray(state.usedObjectTargets)) {
      const seen = new Set();
      for (const entry of state.usedObjectTargets) {
        if (
          !entry ||
          !objectIds.has(entry.objectId) ||
          !hotspotIds.has(entry.targetId)
        ) {
          errors.push(
            "usedObjectTargets contains an invalid object/target pair",
          );
          break;
        }
        const key = entry.objectId + "::" + entry.targetId;
        if (seen.has(key))
          errors.push("usedObjectTargets contains a duplicate pair");
        seen.add(key);
      }
    }

    if (
      !state.flags ||
      typeof state.flags !== "object" ||
      Array.isArray(state.flags) ||
      Object.values(state.flags).some((value) => typeof value !== "boolean")
    ) {
      errors.push("flags must be an object containing boolean values");
    }

    if (
      !state.questProgress ||
      typeof state.questProgress !== "object" ||
      Array.isArray(state.questProgress)
    ) {
      errors.push("questProgress must be an object");
    } else {
      for (const [questId, progress] of Object.entries(state.questProgress)) {
        const quest = questMap.get(questId);
        if (!quest || !progress || typeof progress !== "object") {
          errors.push("questProgress contains an unknown quest");
          continue;
        }
        const stages = Array.isArray(quest.stages)
          ? quest.stages
          : Array.isArray(quest.orderedStages)
            ? quest.orderedStages
            : Array.isArray(quest.completionConditions)
              ? [{ id: "completion" }]
              : [];
        if (
          !["locked", "active", "ready", "complete"].includes(progress.status)
        )
          errors.push("questProgress has an invalid status");
        if (
          !Array.isArray(progress.completedStageIds) ||
          progress.completedStageIds.some(
            (id) => !stages.some((stage) => stage.id === id),
          )
        ) {
          errors.push("questProgress has an invalid completedStageIds list");
        }
        if (typeof progress.rewardGranted !== "boolean")
          errors.push("questProgress.rewardGranted must be boolean");
        if (!(
          progress.completedAt === null ||
          typeof progress.completedAt === "string"
        )) {
          errors.push("questProgress.completedAt must be a string or null");
        }
      }
      for (const quest of definition.quests) {
        if (
          !Object.prototype.hasOwnProperty.call(state.questProgress, quest.id)
        )
          errors.push("questProgress is missing quest " + quest.id);
      }
    }

    if (Array.isArray(state.notebookEntries)) {
      if (state.notebookEntries.length > NOTE_LIMIT)
        errors.push("notebookEntries exceeds the configured limit");
      for (const entry of state.notebookEntries) {
        if (
          !entry ||
          typeof entry.id !== "string" ||
          typeof entry.kind !== "string" ||
          !TRUTH_LAYERS.includes(entry.truthLayer) ||
          typeof entry.text !== "string" ||
          !entry.text.trim() ||
          entry.text.length > NOTE_TEXT_LIMIT ||
          !Array.isArray(entry.sourceRecordIds) ||
          typeof entry.createdAt !== "string"
        ) {
          errors.push("notebookEntries contains an invalid entry");
          break;
        }
        if (!uniqueStrings(entry.sourceRecordIds)) {
          errors.push(
            "notebookEntries sourceRecordIds must contain unique non-empty strings",
          );
          break;
        }
        if (
          canonicalArchiveIds &&
          entry.sourceRecordIds.some((id) => !canonicalArchiveIds.has(id))
        ) {
          errors.push(
            "notebookEntries contains an unknown source archive record",
          );
          break;
        }
      }
    }
    // Added in the archive-thread update. Older version-1 saves may omit it.
    if (state.confirmedArchiveConnectionIds != null) {
      if (!uniqueStrings(state.confirmedArchiveConnectionIds)) {
        errors.push(
          "confirmedArchiveConnectionIds must contain unique non-empty strings",
        );
      } else {
        const unknownConnection = state.confirmedArchiveConnectionIds.some(
          (id) => !archiveConnectionsById.has(id),
        );
        if (unknownConnection) {
          errors.push(
            "confirmedArchiveConnectionIds contains an unknown archive connection",
          );
        } else {
          const viewedRecordIds = Array.isArray(state.viewedArchiveRecordIds)
            ? state.viewedArchiveRecordIds
            : [];
          const unviewedEndpoint = state.confirmedArchiveConnectionIds.some(
            (id) =>
              (archiveConnectionsById.get(id).endpointRecordIds || []).some(
                (recordId) => !viewedRecordIds.includes(recordId),
              ),
          );
          if (unviewedEndpoint) {
            errors.push(
              "confirmedArchiveConnectionIds contains a connection with unviewed endpoints",
            );
          }
        }
      }
    }
    if (Array.isArray(state.eventLog) && state.eventLog.length > EVENT_LIMIT)
      errors.push("eventLog exceeds the configured limit");
    if (
      !state.settings ||
      typeof state.settings.reducedMotion !== "boolean" ||
      Object.prototype.hasOwnProperty.call(state.settings, "muted")
    ) {
      errors.push(
        "settings must contain reducedMotion only; audio mute is shared with the cabinet",
      );
    }
    return errors;
  }

  root.JIHANKI_GAME_STATE = Object.freeze({
    VERSION,
    TRUTH_LAYERS,
    EVENT_LIMIT,
    NOTE_LIMIT,
    NOTE_TEXT_LIMIT,
    clone,
    appendEvent,
    appendNotebook,
    createInitialState,
    validateGameState,
  });
})(typeof window !== "undefined" ? window : globalThis);
