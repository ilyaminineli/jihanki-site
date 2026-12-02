import { createInitialState, validateState, STATE_VERSION } from "./core.mjs";

export const SAVE_KEY = "jihanki.game.save.v1";
export const BACKUP_KEY = "jihanki.game.save.backup.v1";
export const RECOVERY_KEY = "jihanki.game.save.recovery.v1";

function parseSnapshot(raw) {
  try {
    return { ok: true, value: JSON.parse(raw) };
  } catch (error) {
    return { ok: false, error };
  }
}

export function migrateSnapshot(snapshot, world) {
  if (!snapshot || typeof snapshot !== "object" || Array.isArray(snapshot)) {
    return { ok: false, reason: "invalid-save-shape" };
  }
  if (snapshot.schemaVersion > STATE_VERSION)
    return { ok: false, reason: "future-version" };
  let state = structuredClone(snapshot);
  if (state.schemaVersion === 0) {
    state = {
      ...createInitialState(world),
      ...state,
      schemaVersion: STATE_VERSION,
      visitedSceneIds: Array.isArray(state.visitedSceneIds)
        ? state.visitedSceneIds
        : [world.startingSceneId],
      inventoryObjectIds: Array.isArray(state.inventoryObjectIds)
        ? state.inventoryObjectIds
        : [],
      inspectedObjectIds: Array.isArray(state.inspectedObjectIds)
        ? state.inspectedObjectIds
        : [],
      inspectedSpotIds: Array.isArray(state.inspectedSpotIds)
        ? state.inspectedSpotIds
        : [],
      heardSpotIds: Array.isArray(state.heardSpotIds) ? state.heardSpotIds : [],
      usedSpotIds: Array.isArray(state.usedSpotIds) ? state.usedSpotIds : [],
      waitedSpotIds: Array.isArray(state.waitedSpotIds)
        ? state.waitedSpotIds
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
      questStates:
        state.questStates &&
        typeof state.questStates === "object" &&
        !Array.isArray(state.questStates)
          ? state.questStates
          : {},
      notebookEntries: Array.isArray(state.notebookEntries)
        ? state.notebookEntries
        : [],
      eventLog: Array.isArray(state.eventLog) ? state.eventLog : [],
      settings: { reducedMotion: Boolean(state.settings?.reducedMotion) },
    };
  }
  const errors = validateState(state, world);
  if (errors.length) return { ok: false, reason: "invalid-save", errors };
  return {
    ok: true,
    value: state,
    migrated: snapshot.schemaVersion !== state.schemaVersion,
  };
}

export function loadSave(storage, world, now = new Date().toISOString()) {
  const fresh = () => ({
    state: createInitialState(world),
    source: "new",
    recovered: false,
    warning: null,
    readOnly: false,
  });
  let raw = null;
  try {
    raw = storage.getItem(SAVE_KEY);
  } catch (_) {
    return { ...fresh(), warning: "storage-unavailable", readOnly: true };
  }

  if (!raw) {
    let backup = null;
    try {
      backup = storage.getItem(BACKUP_KEY);
    } catch (_) {}
    if (backup) {
      const parsedBackup = parseSnapshot(backup);
      const migratedBackup = parsedBackup.ok
        ? migrateSnapshot(parsedBackup.value, world)
        : { ok: false, reason: "corrupt-backup" };
      if (migratedBackup.ok)
        return {
          state: migratedBackup.value,
          source: "backup",
          recovered: true,
          warning: "primary-save-missing",
          readOnly: false,
        };
      if (migratedBackup.reason === "future-version") {
        try {
          storage.setItem(
            RECOVERY_KEY,
            JSON.stringify({
              capturedAt: now,
              reason: "future-backup-version",
              raw: backup,
            }),
          );
        } catch (_) {}
        return {
          ...fresh(),
          recovered: true,
          warning: "future-version",
          readOnly: true,
        };
      }
    }
    return fresh();
  }

  const parsed = parseSnapshot(raw);
  const primary = parsed.ok
    ? migrateSnapshot(parsed.value, world)
    : { ok: false, reason: "corrupt-json" };
  if (primary.ok) {
    const state = primary.value;
    if (primary.migrated) {
      try {
        saveState(storage, state, now);
      } catch (_) {}
    }
    return {
      state,
      source: "primary",
      recovered: false,
      warning: null,
      readOnly: false,
    };
  }

  try {
    storage.setItem(
      RECOVERY_KEY,
      JSON.stringify({ capturedAt: now, reason: primary.reason, raw }),
    );
  } catch (_) {}
  let backupRaw = null;
  try {
    backupRaw = storage.getItem(BACKUP_KEY);
  } catch (_) {}
  if (backupRaw) {
    const backupParsed = parseSnapshot(backupRaw);
    const backup = backupParsed.ok
      ? migrateSnapshot(backupParsed.value, world)
      : { ok: false, reason: "corrupt-backup" };
    if (backup.ok) {
      if (primary.reason === "future-version") {
        return {
          state: backup.value,
          source: "backup",
          recovered: true,
          warning: primary.reason,
          readOnly: true,
        };
      }
      // Restore the known-good backup as the primary before the next save rotates it.
      try {
        storage.setItem(SAVE_KEY, JSON.stringify(backup.value));
      } catch (_) {}
      return {
        state: backup.value,
        source: "backup",
        recovered: true,
        warning: primary.reason,
        readOnly: false,
      };
    }
    if (backup.reason === "future-version") {
      try {
        storage.setItem(
          RECOVERY_KEY,
          JSON.stringify({
            capturedAt: now,
            reason: "future-backup-version",
            raw: backupRaw,
          }),
        );
      } catch (_) {}
      return {
        ...fresh(),
        recovered: true,
        warning: "future-version",
        readOnly: true,
      };
    }
  }
  if (primary.reason === "future-version") {
    return {
      ...fresh(),
      recovered: true,
      warning: "future-version",
      readOnly: true,
    };
  }
  return { ...fresh(), recovered: true, warning: primary.reason };
}

export function saveState(storage, stateInput, now = new Date().toISOString()) {
  const state = {
    ...structuredClone(stateInput),
    schemaVersion: STATE_VERSION,
    savedAt: now,
  };
  const current = storage.getItem(SAVE_KEY);
  if (current) storage.setItem(BACKUP_KEY, current);
  storage.setItem(SAVE_KEY, JSON.stringify(state));
  return state;
}

export function exportSave(state, now = new Date().toISOString()) {
  return JSON.stringify(
    { ...structuredClone(state), schemaVersion: STATE_VERSION, savedAt: now },
    null,
    2,
  );
}

export function importSave(
  raw,
  storage,
  world,
  now = new Date().toISOString(),
) {
  const parsed = parseSnapshot(raw);
  if (!parsed.ok) return { ok: false, reason: "corrupt-json" };
  const migrated = migrateSnapshot(parsed.value, world);
  if (!migrated.ok) return migrated;
  try {
    const state = saveState(storage, migrated.value, now);
    return { ok: true, state, migrated: migrated.migrated };
  } catch (error) {
    return { ok: false, reason: "storage-write-failed", error };
  }
}

export function resetSave(storage, world) {
  for (const key of [SAVE_KEY, BACKUP_KEY, RECOVERY_KEY]) {
    try {
      storage.removeItem(key);
    } catch (_) {}
  }
  const state = createInitialState(world);
  return { state, clearedKeys: [SAVE_KEY, BACKUP_KEY, RECOVERY_KEY] };
}
