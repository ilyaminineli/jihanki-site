!(function (e) {
  "use strict";
  const t = Object.freeze(["documentary", "interpretive", "fictional"]),
    s = 100,
    n = 100;
  function o(e) {
    return null == e ? e : JSON.parse(JSON.stringify(e));
  }
  function r(e) {
    return (
      Array.isArray(e) &&
      e.every((e) => "string" == typeof e && e.length > 0) &&
      new Set(e).size === e.length
    );
  }
  e.JIHANKI_GAME_STATE = Object.freeze({
    VERSION: 1,
    TRUTH_LAYERS: t,
    EVENT_LIMIT: s,
    NOTE_LIMIT: n,
    NOTE_TEXT_LIMIT: 500,
    clone: o,
    appendEvent: function (e, t, n, r) {
      (e.eventLog.push({
        type: String(t),
        detail: n && "object" == typeof n ? o(n) : {},
        at: r,
      }),
        e.eventLog.length > s && e.eventLog.splice(0, e.eventLog.length - s));
    },
    appendNotebook: function (e, s, o) {
      if (!s || "string" != typeof s.text || !s.text.trim()) return null;
      const r = e.notebookEntries.reduce((e, t) => {
          const s = /^game-note-(\d+)$/.exec(String(t?.id || ""));
          return s ? Math.max(e, Number(s[1])) : e;
        }, 0),
        i = {
          id: "game-note-" + String(r + 1).padStart(3, "0"),
          kind: String(s.kind || "discovery"),
          truthLayer: t.includes(s.truthLayer) ? s.truthLayer : "interpretive",
          text: s.text.trim().slice(0, 500),
          sourceRecordIds: Array.isArray(s.sourceRecordIds)
            ? [...s.sourceRecordIds]
            : [],
          createdAt: o,
        };
      return (
        e.notebookEntries.push(i),
        e.notebookEntries.length > n &&
          e.notebookEntries.splice(0, e.notebookEntries.length - n),
        i
      );
    },
    createInitialState: function (e, t) {
      const s = e.world,
        n = s.startingSceneId || s.startSceneId,
        o = {};
      for (const t of e.quests)
        o[t.id] = {
          status:
            Array.isArray(t.startConditions) && t.startConditions.length
              ? "locked"
              : "active",
          completedStageIds: [],
          rewardGranted: !1,
          completedAt: null,
        };
      return {
        schemaVersion: 1,
        worldId: String(s.id || "jihanki-game"),
        currentSceneId: n,
        visitedSceneIds: [n],
        inventoryObjectIds: [],
        inspectedHotspotIds: [],
        heardHotspotIds: [],
        usedObjectTargets: [],
        performedActionIds: [],
        viewedArchiveRecordIds: [],
        confirmedArchiveConnectionIds: [],
        flags: {},
        questProgress: o,
        notebookEntries: [],
        eventLog: [],
        settings: { reducedMotion: !1 },
        savedAt: null,
        createdAt: t,
      };
    },
    validateGameState: function (e, o) {
      const i = [];
      if (!e || "object" != typeof e || Array.isArray(e))
        return ["save state must be an object"];
      1 !== e.schemaVersion && i.push("state.schemaVersion is unsupported");
      const c = o.world,
        d = Array.isArray(c.archiveRecordIds)
          ? new Set(c.archiveRecordIds)
          : null,
        a = Array.isArray(c.archiveConnections) ? c.archiveConnections : [],
        u = new Map(a.map((e) => [e.id, e])),
        p = new Set(c.scenes.map((e) => e.id)),
        h = new Set(o.objects.map((e) => e.id)),
        g = new Map(o.quests.map((e) => [e.id, e])),
        l = new Set();
      for (const e of c.scenes) {
        const t = e.hotspots || e.spots || [];
        for (const e of t) l.add(e.id);
      }
      (e.worldId !== String(c.id || "jihanki-game") &&
        i.push("state.worldId does not match this game"),
        p.has(e.currentSceneId) || i.push("state.currentSceneId is unknown"));
      const y = [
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
      for (const t of y)
        Array.isArray(e[t]) || i.push("state." + t + " must be an array");
      for (const t of [
        "visitedSceneIds",
        "inventoryObjectIds",
        "inspectedHotspotIds",
        "heardHotspotIds",
        "performedActionIds",
        "viewedArchiveRecordIds",
      ])
        Array.isArray(e[t]) &&
          !r(e[t]) &&
          i.push("state." + t + " must contain unique non-empty strings");
      (d &&
        Array.isArray(e.viewedArchiveRecordIds) &&
        e.viewedArchiveRecordIds.some((e) => !d.has(e)) &&
        i.push("viewedArchiveRecordIds contains an unknown archive record"),
        Array.isArray(e.visitedSceneIds) &&
          (e.visitedSceneIds.includes(e.currentSceneId) ||
            i.push("currentSceneId must also be in visitedSceneIds"),
          e.visitedSceneIds.some((e) => !p.has(e)) &&
            i.push("visitedSceneIds contains an unknown scene")),
        Array.isArray(e.inventoryObjectIds) &&
          e.inventoryObjectIds.some((e) => !h.has(e)) &&
          i.push("inventoryObjectIds contains an unknown object"));
      for (const t of ["inspectedHotspotIds", "heardHotspotIds"])
        Array.isArray(e[t]) &&
          e[t].some((e) => !l.has(e)) &&
          i.push(t + " contains an unknown hotspot");
      if (Array.isArray(e.usedObjectTargets)) {
        const t = new Set();
        for (const s of e.usedObjectTargets) {
          if (!s || !h.has(s.objectId) || !l.has(s.targetId)) {
            i.push("usedObjectTargets contains an invalid object/target pair");
            break;
          }
          const e = s.objectId + "::" + s.targetId;
          (t.has(e) && i.push("usedObjectTargets contains a duplicate pair"),
            t.add(e));
        }
      }
      if (
        ((!e.flags ||
          "object" != typeof e.flags ||
          Array.isArray(e.flags) ||
          Object.values(e.flags).some((e) => "boolean" != typeof e)) &&
          i.push("flags must be an object containing boolean values"),
        !e.questProgress ||
          "object" != typeof e.questProgress ||
          Array.isArray(e.questProgress))
      )
        i.push("questProgress must be an object");
      else {
        for (const [t, s] of Object.entries(e.questProgress)) {
          const e = g.get(t);
          if (!e || !s || "object" != typeof s) {
            i.push("questProgress contains an unknown quest");
            continue;
          }
          const n = Array.isArray(e.stages)
            ? e.stages
            : Array.isArray(e.orderedStages)
              ? e.orderedStages
              : Array.isArray(e.completionConditions)
                ? [{ id: "completion" }]
                : [];
          (["locked", "active", "ready", "complete"].includes(s.status) ||
            i.push("questProgress has an invalid status"),
            (Array.isArray(s.completedStageIds) &&
              !s.completedStageIds.some((e) => !n.some((t) => t.id === e))) ||
              i.push("questProgress has an invalid completedStageIds list"),
            "boolean" != typeof s.rewardGranted &&
              i.push("questProgress.rewardGranted must be boolean"),
            null !== s.completedAt &&
              "string" != typeof s.completedAt &&
              i.push("questProgress.completedAt must be a string or null"));
        }
        for (const t of o.quests)
          Object.prototype.hasOwnProperty.call(e.questProgress, t.id) ||
            i.push("questProgress is missing quest " + t.id);
      }
      if (Array.isArray(e.notebookEntries)) {
        e.notebookEntries.length > n &&
          i.push("notebookEntries exceeds the configured limit");
        for (const s of e.notebookEntries) {
          if (
            !s ||
            "string" != typeof s.id ||
            "string" != typeof s.kind ||
            !t.includes(s.truthLayer) ||
            "string" != typeof s.text ||
            !s.text.trim() ||
            s.text.length > 500 ||
            !Array.isArray(s.sourceRecordIds) ||
            "string" != typeof s.createdAt
          ) {
            i.push("notebookEntries contains an invalid entry");
            break;
          }
          if (!r(s.sourceRecordIds)) {
            i.push(
              "notebookEntries sourceRecordIds must contain unique non-empty strings",
            );
            break;
          }
          if (d && s.sourceRecordIds.some((e) => !d.has(e))) {
            i.push("notebookEntries contains an unknown source archive record");
            break;
          }
        }
      }
      if (null != e.confirmedArchiveConnectionIds)
        if (r(e.confirmedArchiveConnectionIds))
          if (e.confirmedArchiveConnectionIds.some((e) => !u.has(e)))
            i.push(
              "confirmedArchiveConnectionIds contains an unknown archive connection",
            );
          else {
            const t = Array.isArray(e.viewedArchiveRecordIds)
              ? e.viewedArchiveRecordIds
              : [];
            e.confirmedArchiveConnectionIds.some((e) =>
              (u.get(e).endpointRecordIds || []).some((e) => !t.includes(e)),
            ) &&
              i.push(
                "confirmedArchiveConnectionIds contains a connection with unviewed endpoints",
              );
          }
        else
          i.push(
            "confirmedArchiveConnectionIds must contain unique non-empty strings",
          );
      return (
        Array.isArray(e.eventLog) &&
          e.eventLog.length > s &&
          i.push("eventLog exceeds the configured limit"),
        (e.settings &&
          "boolean" == typeof e.settings.reducedMotion &&
          !Object.prototype.hasOwnProperty.call(e.settings, "muted")) ||
          i.push(
            "settings must contain reducedMotion only; audio mute is shared with the cabinet",
          ),
        i
      );
    },
  });
})("undefined" != typeof window ? window : globalThis);
