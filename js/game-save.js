!(function (e) {
  "use strict";
  const t = e.JIHANKI_GAME_STATE,
    r = e.JIHANKI_GAME_CONDITIONS;
  if (!t || !r)
    throw new Error(
      "Load game-conditions.js and game-state.js before game-save.js.",
    );
  const s = "jihanki-game-engine-save",
    n = "jihanki.game-engine.save.v1",
    o = "jihanki.game-engine.backup.v1",
    a = "jihanki.game-engine.recovery.v1",
    i = "jihanki.game.save.v1",
    d = "jihanki.game.save.backup.v1",
    c = "jihanki.game.save.recovery.v1",
    u = "jihanki.game-engine.legacy-esm-import.v1",
    l = Object.freeze([i, d, c]),
    p = new Set([
      "migrated",
      "preserved-after-user-reset",
      "skipped-existing-production-save",
      "skipped-existing-production-backup",
      "skipped-existing-production-recovery",
      "production-save-present-after-pending",
    ]);
  function y(e) {
    try {
      const t = JSON.parse(e);
      return t && "object" == typeof t && !Array.isArray(t)
        ? { ok: !0, value: t }
        : { ok: !1, reason: "invalid-save-shape" };
    } catch (e) {
      return { ok: !1, reason: "corrupt-json" };
    }
  }
  function g(e, t) {
    try {
      return e.getItem(t);
    } catch (e) {
      return null;
    }
  }
  function v(e, r, n, o) {
    return {
      format: s,
      schemaVersion: 1,
      worldId: String(r),
      exportedAt: n,
      state: o ? f(e, o) : t.clone(e),
    };
  }
  function f(e, r) {
    const s = t.clone(e),
      n = new Set(
        r.objects.filter((e) => !1 !== e.persistent).map((e) => e.id),
      );
    return (
      (s.inventoryObjectIds = s.inventoryObjectIds.filter((e) => n.has(e))),
      (s.usedObjectTargets = s.usedObjectTargets.filter((e) =>
        n.has(e.objectId),
      )),
      s
    );
  }
  function A(e, r) {
    if (!e || "object" != typeof e || Array.isArray(e))
      return { ok: !1, reason: "invalid-save-shape" };
    const n = Number(e.schemaVersion);
    if (!Number.isInteger(n) || n < 0)
      return { ok: !1, reason: "missing-save-version" };
    if (n > 1) return { ok: !1, reason: "future-version" };
    if (e.format && e.format !== s)
      return { ok: !1, reason: "unknown-save-format" };
    let o = t.clone(e.state && "object" == typeof e.state ? e.state : e);
    const a = String(r.world.id || "jihanki-game");
    if (String(e.worldId || o.worldId || a) !== a)
      return { ok: !1, reason: "world-mismatch" };
    if (0 === n) {
      const e = t.createInitialState(
        r,
        o.createdAt || new Date().toISOString(),
      );
      o = {
        ...e,
        ...o,
        schemaVersion: 1,
        worldId: a,
        visitedSceneIds: Array.isArray(o.visitedSceneIds)
          ? o.visitedSceneIds
          : [o.currentSceneId || e.currentSceneId],
        inventoryObjectIds: Array.isArray(o.inventoryObjectIds)
          ? o.inventoryObjectIds
          : [],
        inspectedHotspotIds: Array.isArray(o.inspectedHotspotIds)
          ? o.inspectedHotspotIds
          : o.inspectedSpotIds || [],
        heardHotspotIds: Array.isArray(o.heardHotspotIds)
          ? o.heardHotspotIds
          : [],
        usedObjectTargets: Array.isArray(o.usedObjectTargets)
          ? o.usedObjectTargets
          : [],
        performedActionIds: Array.isArray(o.performedActionIds)
          ? o.performedActionIds
          : [],
        viewedArchiveRecordIds: Array.isArray(o.viewedArchiveRecordIds)
          ? o.viewedArchiveRecordIds
          : [],
        flags:
          o.flags && "object" == typeof o.flags && !Array.isArray(o.flags)
            ? o.flags
            : {},
        questProgress:
          o.questProgress &&
          "object" == typeof o.questProgress &&
          !Array.isArray(o.questProgress)
            ? o.questProgress
            : e.questProgress,
        notebookEntries: Array.isArray(o.notebookEntries)
          ? o.notebookEntries
          : [],
        eventLog: Array.isArray(o.eventLog) ? o.eventLog : [],
        settings: { reducedMotion: Boolean(o.settings?.reducedMotion) },
      };
    }
    if (1 !== o.schemaVersion)
      return { ok: !1, reason: "unsupported-state-version" };
    o.worldId = a;
    const i = t.validateGameState(o, r);
    return i.length
      ? { ok: !1, reason: "invalid-save", errors: i }
      : { ok: !0, state: o, migrated: 1 !== n };
  }
  function m(e) {
    return Array.isArray(e.stages)
      ? e.stages
      : Array.isArray(e.orderedStages)
        ? e.orderedStages
        : Array.isArray(e.completionConditions)
          ? [{ id: "completion", conditions: e.completionConditions }]
          : [];
  }
  function I(e, s, n) {
    if (!e || "object" != typeof e || Array.isArray(e))
      return { ok: !1, reason: "invalid-save-shape" };
    const o = e,
      a =
        o.state && "object" == typeof o.state && !Array.isArray(o.state)
          ? o.state
          : o,
      i = Number(o.schemaVersion ?? a.schemaVersion);
    if (!Number.isInteger(i) || i < 0)
      return { ok: !1, reason: "missing-save-version" };
    if (i > 1) return { ok: !1, reason: "future-version" };
    if (0 !== i && 1 !== i)
      return { ok: !1, reason: "unsupported-state-version" };
    const d = String(s.world.id || "jihanki-game"),
      c = o.worldId || a.worldId;
    if (c && String(c) !== d) return { ok: !1, reason: "world-mismatch" };
    const u = [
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
    for (const e of u)
      if (null != a[e] && !Array.isArray(a[e]))
        return { ok: !1, reason: "invalid-legacy-" + e };
    if (
      null != a.flags &&
      (!a.flags || "object" != typeof a.flags || Array.isArray(a.flags))
    )
      return { ok: !1, reason: "invalid-legacy-flags" };
    const l = t.createInitialState(s, a.createdAt || n),
      p = {
        ...l,
        schemaVersion: 1,
        worldId: d,
        currentSceneId: a.currentSceneId || l.currentSceneId,
        visitedSceneIds: Array.isArray(a.visitedSceneIds)
          ? [...a.visitedSceneIds]
          : [a.currentSceneId || l.currentSceneId],
        inventoryObjectIds: Array.isArray(a.inventoryObjectIds)
          ? [...a.inventoryObjectIds]
          : [],
        inspectedHotspotIds: Array.isArray(a.inspectedSpotIds)
          ? [...a.inspectedSpotIds]
          : Array.isArray(a.inspectedHotspotIds)
            ? [...a.inspectedHotspotIds]
            : [],
        heardHotspotIds: Array.isArray(a.heardSpotIds)
          ? [...a.heardSpotIds]
          : Array.isArray(a.heardHotspotIds)
            ? [...a.heardHotspotIds]
            : [],
        usedObjectTargets: Array.isArray(a.usedObjectTargets)
          ? t.clone(a.usedObjectTargets)
          : [],
        performedActionIds: Array.isArray(a.performedActionIds)
          ? [...a.performedActionIds]
          : [],
        viewedArchiveRecordIds: Array.isArray(a.viewedArchiveRecordIds)
          ? [...a.viewedArchiveRecordIds]
          : [],
        confirmedArchiveConnectionIds: Array.isArray(
          a.confirmedArchiveConnectionIds,
        )
          ? [...a.confirmedArchiveConnectionIds]
          : [],
        flags: a.flags ? t.clone(a.flags) : {},
        questProgress: t.clone(l.questProgress),
        notebookEntries: [],
        eventLog: [],
        settings: { reducedMotion: Boolean(a.settings?.reducedMotion) },
        savedAt: a.savedAt || o.savedAt || null,
        createdAt: a.createdAt || n,
      };
    if (!Array.isArray(a.usedObjectTargets))
      for (const e of a.usedSpotIds || []) {
        const t = s.world.scenes
            .flatMap((e) => e.hotspots || e.spots || [])
            .find((t) => t.id === e),
          r = t?.requiredObjectId || t?.objectId;
        if (
          !t ||
          "use" !== (t.action || t.type) ||
          !r ||
          !p.inventoryObjectIds.includes(r)
        )
          return { ok: !1, reason: "unresolvable-legacy-used-spot" };
        p.usedObjectTargets.push({ objectId: r, targetId: e });
      }
    for (const e of a.notebookEntries || []) {
      if (!e || "object" != typeof e || "string" != typeof e.text)
        return { ok: !1, reason: "invalid-legacy-notebook-entry" };
      p.notebookEntries.push({
        id: String(e.id || "legacy-note-" + (p.notebookEntries.length + 1)),
        kind: String(e.kind || e.type || "observation"),
        truthLayer: t.TRUTH_LAYERS.includes(e.truthLayer)
          ? e.truthLayer
          : "interpretive",
        text: e.text,
        sourceRecordIds: Array.isArray(e.sourceRecordIds)
          ? [...e.sourceRecordIds]
          : [],
        createdAt: String(e.createdAt || e.at || n),
      });
    }
    for (const e of a.eventLog || []) {
      if (!e || "object" != typeof e || "string" != typeof e.type)
        return { ok: !1, reason: "invalid-legacy-event-log" };
      p.eventLog.push({
        type: e.type,
        detail:
          e.detail && "object" == typeof e.detail && !Array.isArray(e.detail)
            ? t.clone(e.detail)
            : {},
        at: String(e.at || e.createdAt || n),
      });
    }
    const y =
        a.questStates &&
        "object" == typeof a.questStates &&
        !Array.isArray(a.questStates)
          ? a.questStates
          : {},
      g = new Set(s.quests.map((e) => e.id));
    if (Object.keys(y).some((e) => !g.has(e)))
      return { ok: !1, reason: "unknown-legacy-quest" };
    for (const e of s.quests) {
      const t = y[e.id] || {},
        o = p.questProgress[e.id],
        a = Array.isArray(e.startConditions) ? e.startConditions : [];
      if (a.length && !r.evaluateConditions(a, p)) {
        o.status = "locked";
        continue;
      }
      o.status = "active";
      const i = m(e);
      for (const e of i) {
        if (
          !r.evaluateConditions(
            Array.isArray(e.conditions) ? e.conditions : [],
            p,
          )
        )
          break;
        o.completedStageIds.push(e.id);
      }
      const d = i.length > 0 && o.completedStageIds.length === i.length,
        c = s.world.scenes.some((t) =>
          (t.hotspots || t.spots || []).some(
            (t) => "compare" === (t.action || t.type) && t.questId === e.id,
          ),
        ),
        u = Array.isArray(e.solutionConditions) ? e.solutionConditions : [],
        l = 0 === u.length || r.evaluateConditions(u, p),
        g = "complete" === t.status || !0 === t.rewardGranted;
      d && g && l
        ? ((o.status = "complete"),
          (o.rewardGranted = Boolean(t.rewardGranted)),
          (o.completedAt =
            "string" == typeof t.completedAt ? t.completedAt : n))
        : d && c
          ? ((o.status = "ready"),
            (o.rewardGranted = !1),
            (o.completedAt = null))
          : g && !d
            ? ((o.status = "active"),
              (o.rewardGranted = !1),
              (o.completedAt = null))
            : ((o.status = d && !c ? "complete" : "active"),
              (o.rewardGranted = Boolean(t.rewardGranted && d)),
              (o.completedAt =
                "complete" === o.status && "string" == typeof t.completedAt
                  ? t.completedAt
                  : null));
    }
    const v = t.validateGameState(p, s);
    return v.length
      ? { ok: !1, reason: "invalid-save", errors: v }
      : {
          ok: !0,
          state: p,
          dropped: {
            inspectedObjectIds: Array.isArray(a.inspectedObjectIds)
              ? a.inspectedObjectIds.length
              : 0,
            waitedSpotIds: Array.isArray(a.waitedSpotIds)
              ? a.waitedSpotIds.length
              : 0,
          },
        };
  }
  function k(e, t, r, s) {
    try {
      return (
        e.setItem(
          a,
          JSON.stringify({
            capturedAt: s,
            reason: r,
            raw: String(t).slice(0, 5e5),
          }),
        ),
        !0
      );
    } catch (e) {
      return !1;
    }
  }
  function w(e) {
    const t = g(e, u);
    if (!t) return null;
    const r = y(t);
    return r.ok && 1 === r.value.schemaVersion ? r.value : null;
  }
  function h(e) {
    return l.some((t) => Boolean(g(e, t)));
  }
  function S(e, t) {
    try {
      return (
        e.setItem(
          u,
          JSON.stringify({
            schemaVersion: 1,
            attemptedAt: t.attemptedAt,
            ...t,
          }),
        ),
        !0
      );
    } catch (e) {
      return !1;
    }
  }
  function b(e, t, r) {
    if (!h(e)) return;
    const s = w(e);
    (s && p.has(s.status)) ||
      S(e, {
        status: t,
        source: null,
        reason: null,
        dropped: null,
        attemptedAt: r,
      });
  }
  function O(e, r, s, a) {
    const i = t.validateGameState(r, s);
    if (i.length) return { ok: !1, reason: "invalid-state", errors: i };
    const d = v(r, s.world.id, a, s),
      c = JSON.stringify(d);
    try {
      const t = e.getItem(n);
      if (t) {
        const r = y(t);
        (r.ok ? A(r.value, s) : r).ok
          ? e.setItem(o, t)
          : k(e, t, "replaced-invalid-primary", a);
      }
      return (e.setItem(n, c), { ok: !0, envelope: d });
    } catch (e) {
      return { ok: !1, reason: "storage-unavailable" };
    }
  }
  e.JIHANKI_GAME_SAVE = Object.freeze({
    VERSION: 1,
    FORMAT: s,
    SAVE_KEY: n,
    BACKUP_KEY: o,
    RECOVERY_KEY: a,
    LEGACY_SAVE_KEY: i,
    LEGACY_BACKUP_KEY: d,
    LEGACY_RECOVERY_KEY: c,
    LEGACY_IMPORT_KEY: u,
    createMemoryStorage: function () {
      const e = new Map();
      return {
        getItem: (t) => (e.has(t) ? e.get(t) : null),
        setItem(t, r) {
          e.set(t, String(r));
        },
        removeItem(t) {
          e.delete(t);
        },
      };
    },
    load: function (e, r, s) {
      const c = () => t.createInitialState(r, s);
      let u;
      try {
        u = e.getItem(n);
      } catch (e) {
        return {
          state: c(),
          source: "new",
          recovered: !1,
          warning: "storage-unavailable",
          readOnly: !1,
        };
      }
      if (!u) {
        let n = null,
          u = null;
        try {
          ((n = e.getItem(o)), (u = e.getItem(a)));
        } catch (e) {}
        if (n) {
          b(e, "skipped-existing-production-backup", s);
          const t = y(n),
            o = t.ok ? A(t.value, r) : t;
          if (o.ok)
            return {
              state: o.state,
              source: "backup",
              recovered: !0,
              warning: "primary-missing",
              readOnly: !1,
            };
          if ("future-version" === o.reason)
            return (
              k(e, n, "future-backup-version", s),
              {
                state: c(),
                source: "new",
                recovered: !0,
                warning: "future-version",
                readOnly: !0,
              }
            );
          const a = "invalid-backup-" + (o.reason || "invalid-save");
          return (
            k(e, n, a, s),
            {
              state: c(),
              source: "new",
              recovered: !0,
              warning: a,
              readOnly: !1,
            }
          );
        }
        return u
          ? (b(e, "skipped-existing-production-recovery", s),
            {
              state: c(),
              source: "new",
              recovered: !0,
              warning: "recovery-available",
              readOnly: !1,
            })
          : (function (e, r, s) {
              const n = () => t.createInitialState(r, s),
                o = w(e);
              if ("preserved-unmigrated" === o?.status)
                return {
                  state: n(),
                  source: "new",
                  recovered: !0,
                  warning: "legacy-save-preserved",
                  readOnly: !1,
                };
              if (o && p.has(o.status))
                return {
                  state: n(),
                  source: "new",
                  recovered: !1,
                  warning: null,
                  readOnly: !1,
                };
              if (!h(e))
                return {
                  state: n(),
                  source: "new",
                  recovered: !1,
                  warning: null,
                  readOnly: !1,
                };
              const a = s;
              if (
                !S(e, {
                  status: "pending",
                  source: null,
                  reason: null,
                  dropped: null,
                  attemptedAt: a,
                })
              )
                return {
                  state: n(),
                  source: "new",
                  recovered: !1,
                  warning: "legacy-save-preserved",
                  readOnly: !1,
                };
              const c = g(e, i),
                u = g(e, d);
              if (!c && !u)
                return (
                  S(e, {
                    status: "preserved-unmigrated",
                    source: "recovery-only",
                    reason: "legacy-recovery-only",
                    dropped: null,
                    attemptedAt: a,
                  }),
                  {
                    state: n(),
                    source: "new",
                    recovered: !0,
                    warning: "legacy-save-preserved",
                    readOnly: !1,
                  }
                );
              const l = [
                { raw: c, source: "primary" },
                { raw: u, source: "backup" },
              ].filter((e) => Boolean(e.raw));
              let v = "invalid-save";
              for (const t of l) {
                const n = y(t.raw),
                  o = n.ok ? I(n.value, r, s) : n;
                if (!o.ok) {
                  v = o.reason || "invalid-save";
                  continue;
                }
                const i = O(e, o.state, r, s);
                if (!i.ok) {
                  v = i.reason || "storage-write-failed";
                  break;
                }
                return (
                  S(e, {
                    status: "migrated",
                    source: t.source,
                    reason: null,
                    dropped: o.dropped,
                    attemptedAt: a,
                    completedAt: s,
                  }),
                  {
                    state: o.state,
                    source: "legacy-" + t.source,
                    recovered: "backup" === t.source,
                    warning: null,
                    readOnly: !1,
                  }
                );
              }
              return (
                S(e, {
                  status: "preserved-unmigrated",
                  source: 1 === l.length ? l[0].source : "primary-and-backup",
                  reason: v,
                  dropped: null,
                  attemptedAt: a,
                }),
                {
                  state: n(),
                  source: "new",
                  recovered: !0,
                  warning: "legacy-save-preserved",
                  readOnly: !1,
                }
              );
            })(e, r, s);
      }
      b(e, "skipped-existing-production-save", s);
      const l = y(u),
        f = l.ok ? A(l.value, r) : l;
      if (f.ok)
        return {
          state: f.state,
          source: "primary",
          recovered: !1,
          warning: null,
          readOnly: !1,
          migrated: f.migrated,
        };
      if ((k(e, u, f.reason, s), "future-version" === f.reason))
        return {
          state: c(),
          source: "new",
          recovered: !0,
          warning: "future-version",
          readOnly: !0,
        };
      let m = null;
      try {
        m = e.getItem(o);
      } catch (e) {}
      if (m) {
        const t = y(m),
          o = t.ok ? A(t.value, r) : t;
        if (o.ok) {
          try {
            e.setItem(n, JSON.stringify(v(o.state, r.world.id, s, r)));
          } catch (e) {}
          return {
            state: o.state,
            source: "backup",
            recovered: !0,
            warning: f.reason,
            readOnly: !1,
          };
        }
        if ("future-version" === o.reason)
          return (
            k(e, m, "future-backup-version", s),
            {
              state: c(),
              source: "new",
              recovered: !0,
              warning: "future-version",
              readOnly: !0,
            }
          );
      }
      return {
        state: c(),
        source: "new",
        recovered: !0,
        warning: f.reason,
        readOnly: !1,
      };
    },
    save: O,
    exportSave: function (e, t, r, s) {
      return JSON.stringify(v(e, t, r, s), null, 2);
    },
    importSave: function (e, r, s, n) {
      const o = "string" == typeof e ? y(e) : { ok: !0, value: e };
      if (!o.ok) return o;
      const a = A(o.value, s);
      if (!a.ok) return a;
      const i = f(a.state, s),
        d = t.validateGameState(i, s);
      if (d.length) return { ok: !1, reason: "invalid-save", errors: d };
      const c = O(r, i, s, n);
      return c.ok ? { ok: !0, state: i, migrated: a.migrated } : c;
    },
    reset: function (e) {
      try {
        (e.removeItem(n), e.removeItem(o), e.removeItem(a));
        const t = w(e);
        return (
          ("preserved-unmigrated" !== t?.status && "pending" !== t?.status) ||
            S(e, {
              status: "preserved-after-user-reset",
              source: t.source || null,
              reason: t.reason || "user-reset-new-game",
              dropped: t.dropped || null,
              attemptedAt: t.attemptedAt || new Date().toISOString(),
              resetAt: new Date().toISOString(),
            }),
          { ok: !0 }
        );
      } catch (e) {
        return { ok: !1, reason: "storage-unavailable" };
      }
    },
    migrate: A,
    persistentState: f,
  });
})("undefined" != typeof window ? window : globalThis);
