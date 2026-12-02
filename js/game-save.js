/* Versioned browser-local game save. Never touches archive or cabinet storage keys. */
(function (root) {
  "use strict";
  const stateApi = root.JIHANKI_GAME_STATE;
  if (!stateApi)
    throw new Error("Load js/game-state.js before js/game-save.js.");

  const VERSION = 1;
  const FORMAT = "jihanki-game-engine-save";
  const SAVE_KEY = "jihanki.game-engine.save.v1";
  const BACKUP_KEY = "jihanki.game-engine.backup.v1";
  const RECOVERY_KEY = "jihanki.game-engine.recovery.v1";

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
      try {
        backupRaw = storage.getItem(BACKUP_KEY);
      } catch (_) {}
      if (backupRaw) {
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

        // A backup is still the only remaining save when the primary key is
        // absent. Do not silently discard an unusable backup: preserve its
        // raw contents and report why the engine had to start a new session.
        const warning =
          "invalid-backup-" + (backup.reason || "invalid-save");
        preserveRecovery(storage, backupRaw, warning, now);
        return {
          state: freshState(),
          source: "new",
          recovered: true,
          warning,
          readOnly: false,
        };
      }
      return {
        state: freshState(),
        source: "new",
        recovered: false,
        warning: null,
        readOnly: false,
      };
    }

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
    const parsed =
      typeof input === "string" ? parse(input) : { ok: true, value: input };
    if (!parsed.ok) return parsed;
    const imported = migrate(parsed.value, definition);
    if (!imported.ok) return imported;
    imported.state = persistentState(imported.state, definition);
    const written = save(storage, imported.state, definition, now);
    if (!written.ok) return written;
    return { ok: true, state: imported.state, migrated: imported.migrated };
  }

  function reset(storage) {
    try {
      storage.removeItem(SAVE_KEY);
      storage.removeItem(BACKUP_KEY);
      storage.removeItem(RECOVERY_KEY);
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
