import {
  createInitialState as e,
  validateState as r,
  STATE_VERSION as t,
} from "./core.mjs";
export const SAVE_KEY = "jihanki.game.save.v1";
export const BACKUP_KEY = "jihanki.game.save.backup.v1";
export const RECOVERY_KEY = "jihanki.game.save.recovery.v1";
function a(e) {
  try {
    return { ok: !0, value: JSON.parse(e) };
  } catch (e) {
    return { ok: !1, error: e };
  }
}
export function migrateSnapshot(a, n) {
  if (!a || "object" != typeof a || Array.isArray(a))
    return { ok: !1, reason: "invalid-save-shape" };
  if (a.schemaVersion > t) return { ok: !1, reason: "future-version" };
  let s = structuredClone(a);
  0 === s.schemaVersion &&
    (s = {
      ...e(n),
      ...s,
      schemaVersion: t,
      visitedSceneIds: Array.isArray(s.visitedSceneIds)
        ? s.visitedSceneIds
        : [n.startingSceneId],
      inventoryObjectIds: Array.isArray(s.inventoryObjectIds)
        ? s.inventoryObjectIds
        : [],
      inspectedObjectIds: Array.isArray(s.inspectedObjectIds)
        ? s.inspectedObjectIds
        : [],
      inspectedSpotIds: Array.isArray(s.inspectedSpotIds)
        ? s.inspectedSpotIds
        : [],
      heardSpotIds: Array.isArray(s.heardSpotIds) ? s.heardSpotIds : [],
      usedSpotIds: Array.isArray(s.usedSpotIds) ? s.usedSpotIds : [],
      waitedSpotIds: Array.isArray(s.waitedSpotIds) ? s.waitedSpotIds : [],
      viewedArchiveRecordIds: Array.isArray(s.viewedArchiveRecordIds)
        ? s.viewedArchiveRecordIds
        : [],
      flags:
        s.flags && "object" == typeof s.flags && !Array.isArray(s.flags)
          ? s.flags
          : {},
      questStates:
        s.questStates &&
        "object" == typeof s.questStates &&
        !Array.isArray(s.questStates)
          ? s.questStates
          : {},
      notebookEntries: Array.isArray(s.notebookEntries)
        ? s.notebookEntries
        : [],
      eventLog: Array.isArray(s.eventLog) ? s.eventLog : [],
      settings: { reducedMotion: Boolean(s.settings?.reducedMotion) },
    });
  const o = r(s, n);
  return o.length
    ? { ok: !1, reason: "invalid-save", errors: o }
    : { ok: !0, value: s, migrated: a.schemaVersion !== s.schemaVersion };
}
export function loadSave(r, t, n = new Date().toISOString()) {
  const s = () => ({
    state: e(t),
    source: "new",
    recovered: !1,
    warning: null,
    readOnly: !1,
  });
  let o = null;
  try {
    o = r.getItem(SAVE_KEY);
  } catch (e) {
    return { ...s(), warning: "storage-unavailable", readOnly: !0 };
  }
  if (!o) {
    let e = null;
    try {
      e = r.getItem(BACKUP_KEY);
    } catch (e) {}
    if (e) {
      const o = a(e),
        i = o.ok
          ? migrateSnapshot(o.value, t)
          : { ok: !1, reason: "corrupt-backup" };
      if (i.ok)
        return {
          state: i.value,
          source: "backup",
          recovered: !0,
          warning: "primary-save-missing",
          readOnly: !1,
        };
      if ("future-version" === i.reason) {
        try {
          r.setItem(
            RECOVERY_KEY,
            JSON.stringify({
              capturedAt: n,
              reason: "future-backup-version",
              raw: e,
            }),
          );
        } catch (e) {}
        return {
          ...s(),
          recovered: !0,
          warning: "future-version",
          readOnly: !0,
        };
      }
    }
    return s();
  }
  const i = a(o),
    c = i.ok ? migrateSnapshot(i.value, t) : { ok: !1, reason: "corrupt-json" };
  if (c.ok) {
    const e = c.value;
    if (c.migrated)
      try {
        saveState(r, e, n);
      } catch (e) {}
    return {
      state: e,
      source: "primary",
      recovered: !1,
      warning: null,
      readOnly: !1,
    };
  }
  try {
    r.setItem(
      RECOVERY_KEY,
      JSON.stringify({ capturedAt: n, reason: c.reason, raw: o }),
    );
  } catch (e) {}
  let u = null;
  try {
    u = r.getItem(BACKUP_KEY);
  } catch (e) {}
  if (u) {
    const e = a(u),
      o = e.ok
        ? migrateSnapshot(e.value, t)
        : { ok: !1, reason: "corrupt-backup" };
    if (o.ok) {
      if ("future-version" === c.reason)
        return {
          state: o.value,
          source: "backup",
          recovered: !0,
          warning: c.reason,
          readOnly: !0,
        };
      try {
        r.setItem(SAVE_KEY, JSON.stringify(o.value));
      } catch (e) {}
      return {
        state: o.value,
        source: "backup",
        recovered: !0,
        warning: c.reason,
        readOnly: !1,
      };
    }
    if ("future-version" === o.reason) {
      try {
        r.setItem(
          RECOVERY_KEY,
          JSON.stringify({
            capturedAt: n,
            reason: "future-backup-version",
            raw: u,
          }),
        );
      } catch (e) {}
      return { ...s(), recovered: !0, warning: "future-version", readOnly: !0 };
    }
  }
  return "future-version" === c.reason
    ? { ...s(), recovered: !0, warning: "future-version", readOnly: !0 }
    : { ...s(), recovered: !0, warning: c.reason };
}
export function saveState(e, r, a = new Date().toISOString()) {
  const n = { ...structuredClone(r), schemaVersion: t, savedAt: a },
    s = e.getItem(SAVE_KEY);
  return (
    s && e.setItem(BACKUP_KEY, s),
    e.setItem(SAVE_KEY, JSON.stringify(n)),
    n
  );
}
export function exportSave(e, r = new Date().toISOString()) {
  return JSON.stringify(
    { ...structuredClone(e), schemaVersion: t, savedAt: r },
    null,
    2,
  );
}
export function importSave(e, r, t, n = new Date().toISOString()) {
  const s = a(e);
  if (!s.ok) return { ok: !1, reason: "corrupt-json" };
  const o = migrateSnapshot(s.value, t);
  if (!o.ok) return o;
  try {
    return { ok: !0, state: saveState(r, o.value, n), migrated: o.migrated };
  } catch (e) {
    return { ok: !1, reason: "storage-write-failed", error: e };
  }
}
export function resetSave(r, t) {
  for (const e of [SAVE_KEY, BACKUP_KEY, RECOVERY_KEY])
    try {
      r.removeItem(e);
    } catch (e) {}
  return { state: e(t), clearedKeys: [SAVE_KEY, BACKUP_KEY, RECOVERY_KEY] };
}
