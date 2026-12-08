/* Versioned browser-local game save. Never touches archive or cabinet storage keys. */
(function (root) {
  "use strict";
  const stateApi = root.JIHANKI_GAME_STATE;
  const conditionApi = root.JIHANKI_GAME_CONDITIONS;
  if (!stateApi || !conditionApi)
    throw new Error(
      "Load game-conditions.js and game-state.js before game-save.js.",
    );

  const VERSION = 1;
  const FORMAT = "jihanki-game-engine-save";
  const SAVE_KEY = "jihanki.game-engine.save.v1";
  const BACKUP_KEY = "jihanki.game-engine.backup.v1";
  const RECOVERY_KEY = "jihanki.game-engine.recovery.v1";
  const LEGACY_SAVE_KEY = "jihanki.game.save.v1";
  const LEGACY_BACKUP_KEY = "jihanki.game.save.backup.v1";
  const LEGACY_RECOVERY_KEY = "jihanki.game.save.recovery.v1";
  const LEGACY_IMPORT_KEY = "jihanki.game-engine.legacy-esm-import.v1";
  const LEGACY_KEYS = Object.freeze([
    LEGACY_SAVE_KEY,
    LEGACY_BACKUP_KEY,
    LEGACY_RECOVERY_KEY,
  ]);
  const TERMINAL_RECEIPTS = new Set([
    "migrated",
    "preserved-after-user-reset",
    "skipped-existing-production-save",
    "skipped-existing-production-backup",
    "skipped-existing-production-recovery",
    "production-save-present-after-pending",
  ]);

  function createMemoryStorage() {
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

  function parse(raw) {
    try {
      const value = JSON.parse(raw);
      return value && typeof value === "object" && !Array.isArray(value)
        ? { ok: true, value }
        : { ok: false, reason: "invalid-save-shape" };
    } catch (_) {
      return { ok: false, reason: "corrupt-json" };
    }
  }

  function safeGet(storage, key) {
    try {
      return storage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeReceipt(storage) {
    const raw = safeGet(storage, LEGACY_IMPORT_KEY);
    if (!raw) return null;
    const parsed = parse(raw);
    return parsed.ok && parsed.value.schemaVersion === 1 ? parsed.value : null;
  }

  function writeReceipt(storage, receipt) {
    try {
      storage.setItem(
        LEGACY_IMPORT_KEY,
        JSON.stringify({ schemaVersion: 1, ...receipt }),
      );
      return true;
    } catch (_) {
      return false;
    }
  }

  function createEnvelope(state, worldId, now, definition) {
    return {
      format: FORMAT,
      schemaVersion: VERSION,
      worldId: String(worldId),
      exportedAt: now,
      state: definition
        ? persistentState(state, definition)
        : stateApi.clone(state),
    };
  }

  function persistentState(state, definition) {
    const copy = stateApi.clone(state);
    const persistentIds = new Set(
      definition.objects
        .filter((object) => object.persistent !== false)
        .map((object) => object.id),
    );
    copy.inventoryObjectIds = copy.inventoryObjectIds.filter((id) =>
      persistentIds.has(id),
    );
    copy.usedObjectTargets = copy.usedObjectTargets.filter((entry) =>
      persistentIds.has(entry.objectId),
    );
    return copy;
  }

  function migrate(snapshot, definition) {
    if (!snapshot || typeof snapshot !== "object" || Array.isArray(snapshot)) {
      return { ok: false, reason: "invalid-save-shape" };
    }
    const sourceVersion = Number(snapshot.schemaVersion);
    if (!Number.isInteger(sourceVersion) || sourceVersion < 0) {
      return { ok: false, reason: "missing-save-version" };
    }
    if (sourceVersion > VERSION) return { ok: false, reason: "future-version" };
    if (snapshot.format && snapshot.format !== FORMAT)
      return { ok: false, reason: "unknown-save-format" };

    let state = stateApi.clone(
      snapshot.state && typeof snapshot.state === "object"
        ? snapshot.state
        : snapshot,
    );
    const worldId = String(definition.world.id || "jihanki-game");
    const snapshotWorldId = String(
      snapshot.worldId || state.worldId || worldId,
    );
    if (snapshotWorldId !== worldId)
      return { ok: false, reason: "world-mismatch" };

    if (sourceVersion === 0) {
      const fresh = stateApi.createInitialState(
        definition,
        state.createdAt || new Date().toISOString(),
      );
      state = {
        ...fresh,
        ...state,
        schemaVersion: VERSION,
        worldId,
        visitedSceneIds: Array.isArray(state.visitedSceneIds)
          ? state.visitedSceneIds
          : [state.currentSceneId || fresh.currentSceneId],
        inventoryObjectIds: Array.isArray(state.inventoryObjectIds)
          ? state.inventoryObjectIds
          : [],
        inspectedHotspotIds: Array.isArray(state.inspectedHotspotIds)
          ? state.inspectedHotspotIds
          : state.inspectedSpotIds || [],
        heardHotspotIds: Array.isArray(state.heardHotspotIds)
          ? state.heardHotspotIds
          : [],
        usedObjectTargets: Array.isArray(state.usedObjectTargets)
          ? state.usedObjectTargets
          : [],
        performedActionIds: Array.isArray(state.performedActionIds)
          ? state.performedActionIds
          : [],
        viewedArchiveRecordIds: Array.isArray(state.viewedArchiveRecordIds)
          ? state.viewedArchiveRecordIds
          : [],
        flags:
          state.flags &&
          typeof state.flags === "object" &&
          !Array.isArray(state.flags)
            ? state.flags
            : {},
        questProgress:
          state.questProgress &&
          typeof state.questProgress === "object" &&
          !Array.isArray(state.questProgress)
            ? state.questProgress
            : fresh.questProgress,
        notebookEntries: Array.isArray(state.notebookEntries)
          ? state.notebookEntries
          : [],
        eventLog: Array.isArray(state.eventLog) ? state.eventLog : [],
        settings: { reducedMotion: Boolean(state.settings?.reducedMotion) },
      };
    }
    if (state.schemaVersion !== VERSION)
      return { ok: false, reason: "unsupported-state-version" };
    state.worldId = worldId;
    const errors = stateApi.validateGameState(state, definition);
    if (errors.length) return { ok: false, reason: "invalid-save", errors };
    return { ok: true, state, migrated: sourceVersion !== VERSION };
  }

  function questStages(quest) {
    if (Array.isArray(quest.stages)) return quest.stages;
    if (Array.isArray(quest.orderedStages)) return quest.orderedStages;
    if (Array.isArray(quest.completionConditions)) {
      return [
        {
          id: "completion",
          conditions: quest.completionConditions,
        },
      ];
    }
    return [];
  }

  function legacyEnvelopeToState(rawSnapshot, definition, now) {
    if (
      !rawSnapshot ||
      typeof rawSnapshot !== "object" ||
      Array.isArray(rawSnapshot)
    )
      return { ok: false, reason: "invalid-save-shape" };

    const envelope = rawSnapshot;
    const rawState =
      envelope.state &&
      typeof envelope.state === "object" &&
      !Array.isArray(envelope.state)
        ? envelope.state
        : envelope;
    const sourceVersion = Number(
      envelope.schemaVersion ?? rawState.schemaVersion,
    );
    if (!Number.isInteger(sourceVersion) || sourceVersion < 0)
      return { ok: false, reason: "missing-save-version" };
    if (sourceVersion > VERSION) return { ok: false, reason: "future-version" };
    if (sourceVersion !== 0 && sourceVersion !== 1)
      return { ok: false, reason: "unsupported-state-version" };

    const expectedWorldId = String(definition.world.id || "jihanki-game");
    const suppliedWorldId = envelope.worldId || rawState.worldId;
    if (suppliedWorldId && String(suppliedWorldId) !== expectedWorldId)
      return { ok: false, reason: "world-mismatch" };

    const arrayFields = [
      "visitedSceneIds",
      "inventoryObjectIds",
      "inspectedObjectIds",
      "inspectedSpotIds",
      "heardSpotIds",
      "usedSpotIds",
      "waitedSpotIds",
      "viewedArchiveRecordIds",
      "notebookEntries",
      "eventLog",
    ];
    for (const field of arrayFields) {
      if (rawState[field] != null && !Array.isArray(rawState[field]))
        return { ok: false, reason: "invalid-legacy-" + field };
    }
    if (
      rawState.flags != null &&
      (!rawState.flags ||
        typeof rawState.flags !== "object" ||
        Array.isArray(rawState.flags))
    )
      return { ok: false, reason: "invalid-legacy-flags" };

    const fresh = stateApi.createInitialState(
      definition,
      rawState.createdAt || now,
    );
    const state = {
      ...fresh,
      schemaVersion: VERSION,
      worldId: expectedWorldId,
      currentSceneId: rawState.currentSceneId || fresh.currentSceneId,
      visitedSceneIds: Array.isArray(rawState.visitedSceneIds)
        ? [...rawState.visitedSceneIds]
        : [rawState.currentSceneId || fresh.currentSceneId],
      inventoryObjectIds: Array.isArray(rawState.inventoryObjectIds)
        ? [...rawState.inventoryObjectIds]
        : [],
      inspectedHotspotIds: Array.isArray(rawState.inspectedSpotIds)
        ? [...rawState.inspectedSpotIds]
        : Array.isArray(rawState.inspectedHotspotIds)
          ? [...rawState.inspectedHotspotIds]
          : [],
      heardHotspotIds: Array.isArray(rawState.heardSpotIds)
        ? [...rawState.heardSpotIds]
        : Array.isArray(rawState.heardHotspotIds)
          ? [...rawState.heardHotspotIds]
          : [],
      usedObjectTargets: Array.isArray(rawState.usedObjectTargets)
        ? stateApi.clone(rawState.usedObjectTargets)
        : [],
      performedActionIds: Array.isArray(rawState.performedActionIds)
        ? [...rawState.performedActionIds]
        : [],
      viewedArchiveRecordIds: Array.isArray(rawState.viewedArchiveRecordIds)
        ? [...rawState.viewedArchiveRecordIds]
        : [],
      confirmedArchiveConnectionIds: Array.isArray(
        rawState.confirmedArchiveConnectionIds,
      )
        ? [...rawState.confirmedArchiveConnectionIds]
        : [],
      flags: rawState.flags ? stateApi.clone(rawState.flags) : {},
      questProgress: stateApi.clone(fresh.questProgress),
      notebookEntries: [],
      eventLog: [],
      settings: {
        reducedMotion: Boolean(rawState.settings?.reducedMotion),
      },
      savedAt: rawState.savedAt || envelope.savedAt || null,
      createdAt: rawState.createdAt || now,
    };

    // The older engine represented use actions by hotspot ID only. Recover the
    // object/target pair only when the current authored definition makes it
    // unambiguous; never invent a used-object relationship.
    if (!Array.isArray(rawState.usedObjectTargets)) {
      for (const spotId of rawState.usedSpotIds || []) {
        const hotspot = definition.world.scenes
          .flatMap((scene) => scene.hotspots || scene.spots || [])
          .find((item) => item.id === spotId);
        const objectId = hotspot?.requiredObjectId || hotspot?.objectId;
        if (
          !hotspot ||
          (hotspot.action || hotspot.type) !== "use" ||
          !objectId ||
          !state.inventoryObjectIds.includes(objectId)
        ) {
          return { ok: false, reason: "unresolvable-legacy-used-spot" };
        }
        state.usedObjectTargets.push({ objectId, targetId: spotId });
      }
    }

    for (const entry of rawState.notebookEntries || []) {
      if (!entry || typeof entry !== "object" || typeof entry.text !== "string")
        return { ok: false, reason: "invalid-legacy-notebook-entry" };
      state.notebookEntries.push({
        id: String(
          entry.id || "legacy-note-" + (state.notebookEntries.length + 1),
        ),
        kind: String(entry.kind || entry.type || "observation"),
        truthLayer: stateApi.TRUTH_LAYERS.includes(entry.truthLayer)
          ? entry.truthLayer
          : "interpretive",
        text: entry.text,
        sourceRecordIds: Array.isArray(entry.sourceRecordIds)
          ? [...entry.sourceRecordIds]
          : [],
        createdAt: String(entry.createdAt || entry.at || now),
      });
    }

    for (const entry of rawState.eventLog || []) {
      if (!entry || typeof entry !== "object" || typeof entry.type !== "string")
        return { ok: false, reason: "invalid-legacy-event-log" };
      state.eventLog.push({
        type: entry.type,
        detail:
          entry.detail &&
          typeof entry.detail === "object" &&
          !Array.isArray(entry.detail)
            ? stateApi.clone(entry.detail)
            : {},
        at: String(entry.at || entry.createdAt || now),
      });
    }

    const legacyQuestStates =
      rawState.questStates &&
      typeof rawState.questStates === "object" &&
      !Array.isArray(rawState.questStates)
        ? rawState.questStates
        : {};
    const knownQuestIds = new Set(definition.quests.map((quest) => quest.id));
    if (Object.keys(legacyQuestStates).some((id) => !knownQuestIds.has(id)))
      return { ok: false, reason: "unknown-legacy-quest" };

    for (const quest of definition.quests) {
      const legacy = legacyQuestStates[quest.id] || {};
      const progress = state.questProgress[quest.id];
      const startConditions = Array.isArray(quest.startConditions)
        ? quest.startConditions
        : [];
      if (
        startConditions.length &&
        !conditionApi.evaluateConditions(startConditions, state)
      ) {
        progress.status = "locked";
        continue;
      }
      progress.status = "active";
      const stages = questStages(quest);
      for (const stage of stages) {
        if (
          !conditionApi.evaluateConditions(
            Array.isArray(stage.conditions) ? stage.conditions : [],
            state,
          )
        )
          break;
        progress.completedStageIds.push(stage.id);
      }
      const allStagesReady =
        stages.length > 0 &&
        progress.completedStageIds.length === stages.length;
      const hasCompareAction = definition.world.scenes.some((scene) =>
        (scene.hotspots || scene.spots || []).some(
          (spot) =>
            (spot.action || spot.type) === "compare" &&
            spot.questId === quest.id,
        ),
      );
      const solutionConditions = Array.isArray(quest.solutionConditions)
        ? quest.solutionConditions
        : [];
      const solutionProven =
        solutionConditions.length === 0 ||
        conditionApi.evaluateConditions(solutionConditions, state);
      const legacyClaimedComplete =
        legacy.status === "complete" || legacy.rewardGranted === true;
      if (allStagesReady && legacyClaimedComplete && solutionProven) {
        progress.status = "complete";
        progress.rewardGranted = Boolean(legacy.rewardGranted);
        progress.completedAt =
          typeof legacy.completedAt === "string" ? legacy.completedAt : now;
      } else if (allStagesReady && hasCompareAction) {
        // An old "complete" status only proved the old prerequisites. If the
        // current world introduced a separate solution condition, retain the
        // evidence and reward object but require the visitor to prove the new
        // mechanism state before the active quest can be completed.
        progress.status = "ready";
        progress.rewardGranted = false;
        progress.completedAt = null;
      } else if (legacyClaimedComplete && !allStagesReady) {
        progress.status = "active";
        progress.rewardGranted = false;
        progress.completedAt = null;
      } else {
        progress.status =
          allStagesReady && !hasCompareAction ? "complete" : "active";
        progress.rewardGranted = Boolean(
          legacy.rewardGranted && allStagesReady,
        );
        progress.completedAt =
          progress.status === "complete" &&
          typeof legacy.completedAt === "string"
            ? legacy.completedAt
            : null;
      }
    }

    const errors = stateApi.validateGameState(state, definition);
    if (errors.length) return { ok: false, reason: "invalid-save", errors };
    return {
      ok: true,
      state,
      dropped: {
        inspectedObjectIds: Array.isArray(rawState.inspectedObjectIds)
          ? rawState.inspectedObjectIds.length
          : 0,
        waitedSpotIds: Array.isArray(rawState.waitedSpotIds)
          ? rawState.waitedSpotIds.length
          : 0,
      },
    };
  }

  function preserveRecovery(storage, raw, reason, now) {
    try {
      storage.setItem(
        RECOVERY_KEY,
        JSON.stringify({
          capturedAt: now,
          reason,
          raw: String(raw).slice(0, 500000),
        }),
      );
      return true;
    } catch (_) {
      return false;
    }
  }

  function legacyReceipt(storage) {
    const raw = safeGet(storage, LEGACY_IMPORT_KEY);
    if (!raw) return null;
    const parsed = parse(raw);
    return parsed.ok && parsed.value.schemaVersion === 1 ? parsed.value : null;
  }

  function hasLegacyData(storage) {
    return LEGACY_KEYS.some((key) => Boolean(safeGet(storage, key)));
  }

  function writeLegacyReceipt(storage, receipt) {
    try {
      storage.setItem(
        LEGACY_IMPORT_KEY,
        JSON.stringify({
          schemaVersion: 1,
          attemptedAt: receipt.attemptedAt,
          ...receipt,
        }),
      );
      return true;
    } catch (_) {
      return false;
    }
  }

  function legacyOutcome(storage, definition, now) {
    const freshState = () => stateApi.createInitialState(definition, now);
    const receipt = legacyReceipt(storage);
    if (receipt?.status === "preserved-unmigrated") {
      return {
        state: freshState(),
        source: "new",
        recovered: true,
        warning: "legacy-save-preserved",
        readOnly: false,
      };
    }
    if (receipt && TERMINAL_RECEIPTS.has(receipt.status)) {
      return {
        state: freshState(),
        source: "new",
        recovered: false,
        warning: null,
        readOnly: false,
      };
    }
    if (!hasLegacyData(storage)) {
      return {
        state: freshState(),
        source: "new",
        recovered: false,
        warning: null,
        readOnly: false,
      };
    }

    const attemptedAt = now;
    if (
      !writeLegacyReceipt(storage, {
        status: "pending",
        source: null,
        reason: null,
        dropped: null,
        attemptedAt,
      })
    ) {
      return {
        state: freshState(),
        source: "new",
        recovered: false,
        warning: "legacy-save-preserved",
        readOnly: false,
      };
    }

    const primaryRaw = safeGet(storage, LEGACY_SAVE_KEY);
    const backupRaw = safeGet(storage, LEGACY_BACKUP_KEY);
    if (!primaryRaw && !backupRaw) {
      writeLegacyReceipt(storage, {
        status: "preserved-unmigrated",
        source: "recovery-only",
        reason: "legacy-recovery-only",
        dropped: null,
        attemptedAt,
      });
      return {
        state: freshState(),
        source: "new",
        recovered: true,
        warning: "legacy-save-preserved",
        readOnly: false,
      };
    }

    const candidates = [
      { raw: primaryRaw, source: "primary" },
      { raw: backupRaw, source: "backup" },
    ].filter((candidate) => Boolean(candidate.raw));
    let lastReason = "invalid-save";
    for (const candidate of candidates) {
      const parsed = parse(candidate.raw);
      const migrated = parsed.ok
        ? legacyEnvelopeToState(parsed.value, definition, now)
        : parsed;
      if (!migrated.ok) {
        lastReason = migrated.reason || "invalid-save";
        continue;
      }
      const written = save(storage, migrated.state, definition, now);
      if (!written.ok) {
        lastReason = written.reason || "storage-write-failed";
        break;
      }
      writeLegacyReceipt(storage, {
        status: "migrated",
        source: candidate.source,
        reason: null,
        dropped: migrated.dropped,
        attemptedAt,
        completedAt: now,
      });
      return {
        state: migrated.state,
        source: "legacy-" + candidate.source,
        recovered: candidate.source === "backup",
        warning: null,
        readOnly: false,
      };
    }

    writeLegacyReceipt(storage, {
      status: "preserved-unmigrated",
      source:
        candidates.length === 1 ? candidates[0].source : "primary-and-backup",
      reason: lastReason,
      dropped: null,
      attemptedAt,
    });
    return {
      state: freshState(),
      source: "new",
      recovered: true,
      warning: "legacy-save-preserved",
      readOnly: false,
    };
  }

  function markLegacySkipped(storage, status, now) {
    if (!hasLegacyData(storage)) return;
    const existing = legacyReceipt(storage);
    if (existing && TERMINAL_RECEIPTS.has(existing.status)) return;
    writeLegacyReceipt(storage, {
      status,
      source: null,
      reason: null,
      dropped: null,
      attemptedAt: now,
    });
  }

  function load(storage, definition, now) {
    const freshState = () => stateApi.createInitialState(definition, now);
    let primaryRaw;
    try {
      primaryRaw = storage.getItem(SAVE_KEY);
    } catch (_) {
      return {
        state: freshState(),
        source: "new",
        recovered: false,
        warning: "storage-unavailable",
        readOnly: false,
      };
    }

    if (!primaryRaw) {
      let backupRaw = null;
      let recoveryRaw = null;
      try {
        backupRaw = storage.getItem(BACKUP_KEY);
        recoveryRaw = storage.getItem(RECOVERY_KEY);
      } catch (_) {}
      if (backupRaw) {
        markLegacySkipped(storage, "skipped-existing-production-backup", now);
        const parsedBackup = parse(backupRaw);
        const backup = parsedBackup.ok
          ? migrate(parsedBackup.value, definition)
          : parsedBackup;
        if (backup.ok) {
          return {
            state: backup.state,
            source: "backup",
            recovered: true,
            warning: "primary-missing",
            readOnly: false,
          };
        }
        if (backup.reason === "future-version") {
          preserveRecovery(storage, backupRaw, "future-backup-version", now);
          return {
            state: freshState(),
            source: "new",
            recovered: true,
            warning: "future-version",
            readOnly: true,
          };
        }

        const warning = "invalid-backup-" + (backup.reason || "invalid-save");
        preserveRecovery(storage, backupRaw, warning, now);
        return {
          state: freshState(),
          source: "new",
          recovered: true,
          warning,
          readOnly: false,
        };
      }
      if (recoveryRaw) {
        markLegacySkipped(storage, "skipped-existing-production-recovery", now);
        return {
          state: freshState(),
          source: "new",
          recovered: true,
          warning: "recovery-available",
          readOnly: false,
        };
      }
      return legacyOutcome(storage, definition, now);
    }

    markLegacySkipped(storage, "skipped-existing-production-save", now);
    const parsedPrimary = parse(primaryRaw);
    const primary = parsedPrimary.ok
      ? migrate(parsedPrimary.value, definition)
      : parsedPrimary;
    if (primary.ok) {
      return {
        state: primary.state,
        source: "primary",
        recovered: false,
        warning: null,
        readOnly: false,
        migrated: primary.migrated,
      };
    }

    preserveRecovery(storage, primaryRaw, primary.reason, now);
    if (primary.reason === "future-version") {
      return {
        state: freshState(),
        source: "new",
        recovered: true,
        warning: "future-version",
        readOnly: true,
      };
    }

    let backupRaw = null;
    try {
      backupRaw = storage.getItem(BACKUP_KEY);
    } catch (_) {}
    if (backupRaw) {
      const parsedBackup = parse(backupRaw);
      const backup = parsedBackup.ok
        ? migrate(parsedBackup.value, definition)
        : parsedBackup;
      if (backup.ok) {
        try {
          storage.setItem(
            SAVE_KEY,
            JSON.stringify(
              createEnvelope(
                backup.state,
                definition.world.id,
                now,
                definition,
              ),
            ),
          );
        } catch (_) {}
        return {
          state: backup.state,
          source: "backup",
          recovered: true,
          warning: primary.reason,
          readOnly: false,
        };
      }
      if (backup.reason === "future-version") {
        preserveRecovery(storage, backupRaw, "future-backup-version", now);
        return {
          state: freshState(),
          source: "new",
          recovered: true,
          warning: "future-version",
          readOnly: true,
        };
      }
    }
    return {
      state: freshState(),
      source: "new",
      recovered: true,
      warning: primary.reason,
      readOnly: false,
    };
  }

  function save(storage, state, definition, now) {
    const validation = stateApi.validateGameState(state, definition);
    if (validation.length)
      return { ok: false, reason: "invalid-state", errors: validation };
    const envelope = createEnvelope(
      state,
      definition.world.id,
      now,
      definition,
    );
    const serialized = JSON.stringify(envelope);
    try {
      const current = storage.getItem(SAVE_KEY);
      if (current) {
        const parsed = parse(current);
        const valid = parsed.ok ? migrate(parsed.value, definition) : parsed;
        if (valid.ok) storage.setItem(BACKUP_KEY, current);
        else
          preserveRecovery(storage, current, "replaced-invalid-primary", now);
      }
      storage.setItem(SAVE_KEY, serialized);
      return { ok: true, envelope };
    } catch (_) {
      return { ok: false, reason: "storage-unavailable" };
    }
  }

  function exportSave(state, worldId, now, definition) {
    return JSON.stringify(
      createEnvelope(state, worldId, now, definition),
      null,
      2,
    );
  }

  function importSave(input, storage, definition, now) {
    // Treat imports as a complete replacement transaction. Validate the full
    // envelope and persistent projection before touching the current save.
    const parsed =
      typeof input === "string" ? parse(input) : { ok: true, value: input };
    if (!parsed.ok) return parsed;
    const imported = migrate(parsed.value, definition);
    if (!imported.ok) return imported;
    const nextState = persistentState(imported.state, definition);
    const validation = stateApi.validateGameState(nextState, definition);
    if (validation.length) {
      return { ok: false, reason: "invalid-save", errors: validation };
    }
    const written = save(storage, nextState, definition, now);
    if (!written.ok) return written;
    return { ok: true, state: nextState, migrated: imported.migrated };
  }

  function reset(storage) {
    try {
      storage.removeItem(SAVE_KEY);
      storage.removeItem(BACKUP_KEY);
      storage.removeItem(RECOVERY_KEY);
      const receipt = legacyReceipt(storage);
      if (
        receipt?.status === "preserved-unmigrated" ||
        receipt?.status === "pending"
      ) {
        writeLegacyReceipt(storage, {
          status: "preserved-after-user-reset",
          source: receipt.source || null,
          reason: receipt.reason || "user-reset-new-game",
          dropped: receipt.dropped || null,
          attemptedAt: receipt.attemptedAt || new Date().toISOString(),
          resetAt: new Date().toISOString(),
        });
      }
      return { ok: true };
    } catch (_) {
      return { ok: false, reason: "storage-unavailable" };
    }
  }

  root.JIHANKI_GAME_SAVE = Object.freeze({
    VERSION,
    FORMAT,
    SAVE_KEY,
    BACKUP_KEY,
    RECOVERY_KEY,
    LEGACY_SAVE_KEY,
    LEGACY_BACKUP_KEY,
    LEGACY_RECOVERY_KEY,
    LEGACY_IMPORT_KEY,
    createMemoryStorage,
    load,
    save,
    exportSave,
    importSave,
    reset,
    migrate,
    persistentState,
  });
})(typeof window !== "undefined" ? window : globalThis);
