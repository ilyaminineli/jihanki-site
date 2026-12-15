export const TRUTH_LAYERS = Object.freeze([
  "documentary",
  "interpretive",
  "fictional",
]);
export const SPOT_ACTIONS = Object.freeze([
  "inspect",
  "listen",
  "collect",
  "use",
  "compare",
  "operate",
  "archive-record",
  "connect",
  "enter",
]);
export const CONDITION_TYPES = Object.freeze([
  "scene-visited",
  "object-collected",
  "spot-inspected",
  "sound-heard",
  "archive-record-viewed",
  "flag-set",
]);
export const STATE_VERSION = 1;
const e = (e) =>
    Array.isArray(e) &&
    e.every((e) => "string" == typeof e) &&
    new Set(e).size === e.length,
  t = (e) => String(e ?? "").trim();
function s(e, s, n) {
  if (!e || "object" != typeof e || Array.isArray(e))
    return void n.push(s + " must be an object");
  CONDITION_TYPES.includes(e.type) || n.push(s + ".type is not supported");
  const r = {
    "scene-visited": "sceneId",
    "object-collected": "objectId",
    "spot-inspected": "spotId",
    "sound-heard": "spotId",
    "archive-record-viewed": "recordId",
    "flag-set": "flag",
  }[e.type];
  r && !t(e[r]) && n.push(s + "." + r + " is required");
}
export function validateWorld(n, r = []) {
  const o = [];
  if (!n || "object" != typeof n || Array.isArray(n))
    return ["world must be an object"];
  (1 !== n.schemaVersion && o.push("world.schemaVersion must equal 1"),
    t(n.id) || o.push("world.id is required"),
    t(n.startingSceneId) || o.push("world.startingSceneId is required"),
    (!Array.isArray(n.scenes) || n.scenes.length < 2) &&
      o.push("world.scenes must contain at least two scenes"),
    Array.isArray(n.objects) || o.push("world.objects must be an array"),
    Array.isArray(n.quests) || o.push("world.quests must be an array"));
  const i = Array.isArray(n.scenes) ? n.scenes : [],
    d = Array.isArray(n.objects) ? n.objects : [],
    c = Array.isArray(n.quests) ? n.quests : [],
    a = new Set(),
    u = new Set(),
    p = new Set(),
    l = new Set(),
    h = new Set((Array.isArray(r) ? r : []).map((e) => String(e?.id || "")));
  (Array.isArray(n.archiveRecordIds) &&
    new Set(n.archiveRecordIds).size === n.archiveRecordIds.length) ||
    o.push("world.archiveRecordIds must be a unique array");
  const y = new Set(),
    I = Array.isArray(n.archiveConnections) ? n.archiveConnections : [];
  for (const [s, r] of I.entries()) {
    const i = "world.archiveConnections[" + s + "]";
    r && "object" == typeof r && !Array.isArray(r)
      ? (t(r.id)
          ? y.has(r.id)
            ? o.push(i + ".id is duplicated")
            : y.add(r.id)
          : o.push(i + ".id is required"),
        !Array.isArray(r.endpointRecordIds) || r.endpointRecordIds.length < 2
          ? o.push(i + ".endpointRecordIds must contain at least two records")
          : (e(r.endpointRecordIds) ||
              o.push(i + ".endpointRecordIds must contain unique record IDs"),
            r.endpointRecordIds.some(
              (e) => !(n.archiveRecordIds || []).includes(e),
            ) &&
              o.push(
                i + ".endpointRecordIds must reference world.archiveRecordIds",
              ),
            h.size &&
              r.endpointRecordIds.some((e) => !h.has(e)) &&
              o.push(
                i +
                  ".endpointRecordIds contains an unknown canonical archive ID",
              )),
        TRUTH_LAYERS.includes(r.truthLayer) ||
          o.push(i + ".truthLayer is invalid"),
        t(r.discoveryText) || o.push(i + ".discoveryText is required"))
      : o.push(i + " must be an object");
  }
  h.size &&
    (n.archiveRecordIds || []).some((e) => !h.has(e)) &&
    o.push("world.archiveRecordIds contains an unknown canonical archive ID");
  for (const [e, s] of i.entries()) {
    const n = "world.scenes[" + e + "]";
    if (s && "object" == typeof s && !Array.isArray(s)) {
      (t(s.id)
        ? a.has(s.id)
          ? o.push(n + ".id is duplicated: " + s.id)
          : a.add(s.id)
        : o.push(n + ".id is required"),
        t(s.title) || o.push(n + ".title is required"),
        ["surface", "operation", "internal", "threshold"].includes(s.layer) ||
          o.push(n + ".layer is invalid"),
        TRUTH_LAYERS.includes(s.truthLayer) ||
          o.push(n + ".truthLayer is invalid"),
        (Array.isArray(s.spots) && 0 !== s.spots.length) ||
          o.push(n + ".spots must be a non-empty array"),
        Array.isArray(s.exits) || o.push(n + ".exits must be an array"));
      for (const [e, r] of (Array.isArray(s.spots) ? s.spots : []).entries()) {
        const s = n + ".spots[" + e + "]";
        if (!r || "object" != typeof r || Array.isArray(r)) {
          o.push(s + " must be an object");
          continue;
        }
        (t(r.id)
          ? l.has(r.id)
            ? o.push(s + ".id is duplicated: " + r.id)
            : l.add(r.id)
          : o.push(s + ".id is required"),
          t(r.label) || o.push(s + ".label is required"),
          SPOT_ACTIONS.includes(r.action) ||
            o.push(s + ".action is not supported"));
        const i = Number(r.position?.x),
          d = Number(r.position?.y);
        ((!Number.isFinite(i) ||
          i < 0 ||
          i > 100 ||
          !Number.isFinite(d) ||
          d < 0 ||
          d > 100) &&
          o.push(s + ".position must use x/y percentages from 0 to 100"),
          "enter" !== r.action ||
            t(r.targetSceneId) ||
            o.push(s + ".targetSceneId is required"),
          "collect" !== r.action ||
            t(r.objectId) ||
            o.push(s + ".objectId is required"),
          "compare" !== r.action ||
            t(r.questId) ||
            o.push(s + ".questId is required"),
          "archive-record" !== r.action ||
            t(r.archiveRecordId) ||
            o.push(s + ".archiveRecordId is required"),
          "use" !== r.action ||
            t(r.requiredObjectId) ||
            o.push(s + ".requiredObjectId is required"),
          "operate" !== r.action ||
            t(r.flagId) ||
            o.push(s + ".flagId is required"),
          "connect" !== r.action ||
            t(r.connectionId) ||
            o.push(s + ".connectionId is required"),
          "connect" !== r.action ||
            y.has(r.connectionId) ||
            o.push(s + ".connectionId is not a known archive connection"));
      }
    } else o.push(n + " must be an object");
  }
  a.has(n.startingSceneId) ||
    o.push("world.startingSceneId does not identify a scene");
  for (const [e, t] of i.entries()) {
    for (const s of Array.isArray(t?.exits) ? t.exits : [])
      a.has(s) ||
        o.push("world.scenes[" + e + "].exits contains an unknown scene: " + s);
    for (const [s, n] of (Array.isArray(t?.spots) ? t.spots : []).entries()) {
      const t = "world.scenes[" + e + "].spots[" + s + "]";
      ("enter" !== n?.action ||
        a.has(n.targetSceneId) ||
        o.push(t + ".targetSceneId is not a known scene"),
        "collect" !== n?.action ||
          d.some((e) => e?.id === n.objectId) ||
          o.push(t + ".objectId is not a known object"),
        "compare" !== n?.action ||
          c.some((e) => e?.id === n.questId) ||
          o.push(t + ".questId is not a known quest"),
        "archive-record" === n?.action &&
          h.size &&
          !h.has(n.archiveRecordId) &&
          o.push(t + ".archiveRecordId is absent from the canonical archive"),
        "use" !== n?.action ||
          d.some((e) => e?.id === n.requiredObjectId) ||
          o.push(t + ".requiredObjectId is not a known object"));
    }
  }
  for (const [e, s] of d.entries()) {
    const n = "world.objects[" + e + "]";
    s && "object" == typeof s && !Array.isArray(s)
      ? (t(s.id)
          ? u.has(s.id)
            ? o.push(n + ".id is duplicated: " + s.id)
            : u.add(s.id)
          : o.push(n + ".id is required"),
        t(s.name) || o.push(n + ".name is required"),
        TRUTH_LAYERS.includes(s.truthLayer) ||
          o.push(n + ".truthLayer is invalid"),
        t(s.description) || o.push(n + ".description is required"),
        Array.isArray(s.sourceRecordIds)
          ? h.size &&
            s.sourceRecordIds.some((e) => !h.has(e)) &&
            o.push(n + ".sourceRecordIds contains an unknown archive ID")
          : o.push(n + ".sourceRecordIds must be an array"))
      : o.push(n + " must be an object");
  }
  for (const [e, n] of c.entries()) {
    const r = "world.quests[" + e + "]";
    if (n && "object" == typeof n && !Array.isArray(n)) {
      (t(n.id)
        ? p.has(n.id)
          ? o.push(r + ".id is duplicated: " + n.id)
          : p.add(n.id)
        : o.push(r + ".id is required"),
        t(n.title) || o.push(r + ".title is required"),
        TRUTH_LAYERS.includes(n.truthLayer) ||
          o.push(r + ".truthLayer is invalid"),
        (Array.isArray(n.startConditions) && n.startConditions.length) ||
          o.push(r + ".startConditions must be a non-empty array"),
        (!Array.isArray(n.completionConditions) ||
          n.completionConditions.length < 2 ||
          n.completionConditions.length > 8) &&
          o.push(
            r +
              ".completionConditions must contain between two and eight conditions",
          ));
      for (const [e, t] of (Array.isArray(n.startConditions)
        ? n.startConditions
        : []
      ).entries())
        s(t, r + ".startConditions[" + e + "]", o);
      for (const [e, t] of (Array.isArray(n.completionConditions)
        ? n.completionConditions
        : []
      ).entries())
        s(t, r + ".completionConditions[" + e + "]", o);
      Array.isArray(n.rewards) || o.push(r + ".rewards must be an array");
    } else o.push(r + " must be an object");
  }
  for (const [e, s] of c.entries()) {
    for (const [t, n] of (Array.isArray(s?.startConditions)
      ? s.startConditions
      : []
    ).entries()) {
      const s = "world.quests[" + e + "].startConditions[" + t + "]";
      ("scene-visited" !== n?.type ||
        a.has(n.sceneId) ||
        o.push(s + ".sceneId is not a known scene"),
        "object-collected" !== n?.type ||
          u.has(n.objectId) ||
          o.push(s + ".objectId is not a known object"));
    }
    for (const [t, n] of (Array.isArray(s?.completionConditions)
      ? s.completionConditions
      : []
    ).entries()) {
      const s = "world.quests[" + e + "].completionConditions[" + t + "]";
      ("object-collected" !== n?.type ||
        u.has(n.objectId) ||
        o.push(s + ".objectId is not a known object"),
        "scene-visited" !== n?.type ||
          a.has(n.sceneId) ||
          o.push(s + ".sceneId is not a known scene"),
        ["spot-inspected", "sound-heard"].includes(n?.type) &&
          !l.has(n.spotId) &&
          o.push(s + ".spotId is not a known spot"));
    }
    for (const [n, r] of (Array.isArray(s?.rewards) ? s.rewards : []).entries())
      (["add-object", "set-flag"].includes(r?.type) ||
        o.push(
          "world.quests[" +
            e +
            "].rewards[" +
            n +
            "] has an unsupported reward type",
        ),
        "add-object" !== r?.type ||
          u.has(r.objectId) ||
          o.push(
            "world.quests[" +
              e +
              "].rewards[" +
              n +
              "] references an unknown object",
          ),
        "set-flag" !== r?.type ||
          t(r.flag) ||
          o.push(
            "world.quests[" + e + "].rewards[" + n + "].flag is required",
          ));
  }
  return o;
}
export function createInitialState(e) {
  const t = e.startingSceneId,
    s = {
      schemaVersion: 1,
      savedAt: null,
      currentSceneId: t,
      visitedSceneIds: [t],
      inventoryObjectIds: [],
      inspectedObjectIds: [],
      inspectedSpotIds: [],
      heardSpotIds: [],
      usedSpotIds: [],
      waitedSpotIds: [],
      viewedArchiveRecordIds: [],
      flags: {},
      questStates: {},
      notebookEntries: [],
      settings: { reducedMotion: !1 },
      eventLog: [],
    };
  return (r(s, e), s);
}
function n(e, t) {
  if (!t || "object" != typeof t) return !1;
  switch (t.type) {
    case "scene-visited":
      return e.visitedSceneIds.includes(t.sceneId);
    case "object-collected":
      return e.inventoryObjectIds.includes(t.objectId);
    case "spot-inspected":
      return e.inspectedSpotIds.includes(t.spotId);
    case "sound-heard":
      return e.heardSpotIds.includes(t.spotId);
    case "archive-record-viewed":
      return e.viewedArchiveRecordIds.includes(t.recordId);
    case "flag-set":
      return Object.prototype.hasOwnProperty.call(t, "value")
        ? e.flags[t.flag] === t.value
        : !0 === e.flags[t.flag];
    default:
      return !1;
  }
}
export function conditionsMet(e, t) {
  return Array.isArray(t) && t.length > 0 && t.every((t) => n(e, t));
}
export function getQuestProgress(e, t, s) {
  const r = e.quests.find((e) => e.id === s);
  if (!r) return null;
  const o = r.completionConditions.filter((e) => n(t, e)).length,
    i = t.questStates[s]?.status || "locked",
    d = "complete" !== i && conditionsMet(t, r.startConditions) ? "active" : i;
  return {
    id: s,
    title: r.title,
    status: d,
    completed: o,
    total: r.completionConditions.length,
    ready: o === r.completionConditions.length,
  };
}
function r(e, t) {
  for (const s of t.quests) {
    const t = e.questStates[s.id] || {
      status: "locked",
      completedAt: null,
      rewardGranted: !1,
    };
    ("complete" !== t.status &&
      conditionsMet(e, s.startConditions) &&
      (t.status = "active"),
      (e.questStates[s.id] = t));
  }
}
function o(e, t, s, n) {
  (e.eventLog.push({ type: t, detail: s || {}, at: n }),
    e.eventLog.length > 100 && e.eventLog.splice(0, e.eventLog.length - 100));
}
function i(e, s, n, r, o = "observation") {
  const i = t(s).slice(0, 500);
  i &&
    (e.notebookEntries.push({
      id: "field-" + String(e.notebookEntries.length + 1).padStart(3, "0"),
      type: o,
      truthLayer: n,
      text: i,
      createdAt: r,
    }),
    e.notebookEntries.length > 100 &&
      e.notebookEntries.splice(0, e.notebookEntries.length - 100));
}
export function enterScene(e, t, s, n = new Date().toISOString()) {
  const d = structuredClone(e);
  return s.scenes.some((e) => e.id === t)
    ? ((function (e, t, s, n) {
        ((e.currentSceneId = t),
          e.visitedSceneIds.includes(t) || e.visitedSceneIds.push(t),
          o(e, "scene-entered", { sceneId: t }, n));
        const d = s.scenes.find((e) => e.id === t);
        (i(e, "Entered " + (d?.title || t) + ".", "fictional", n, "encounter"),
          r(e, s));
      })(d, t, s, n),
      {
        state: d,
        accepted: !0,
        message: "Entered " + s.scenes.find((e) => e.id === t).title + ".",
      })
    : {
        state: d,
        accepted: !1,
        message: "That passage has no mapped destination.",
      };
}
export function returnToCabinet(e, t, s = new Date().toISOString()) {
  return enterScene(e, t.startingSceneId, t, s);
}
export function applySpotAction(e, t, s, d = [], c = new Date().toISOString()) {
  const a = structuredClone(e),
    u = s.scenes.find((e) => e.id === a.currentSceneId),
    p = u?.spots.find((e) => e.id === t);
  if (!p)
    return {
      state: a,
      accepted: !1,
      message: "That detail is not available here.",
    };
  if ("enter" === p.action) return enterScene(a, p.targetSceneId, s, c);
  if ("inspect" === p.action)
    return (
      a.inspectedSpotIds.includes(p.id) || a.inspectedSpotIds.push(p.id),
      o(a, "spot-inspected", { sceneId: u.id, spotId: p.id }, c),
      r(a, s),
      {
        state: a,
        accepted: !0,
        message: p.response || "You take a closer look.",
      }
    );
  if ("listen" === p.action)
    return (
      a.heardSpotIds.includes(p.id) || a.heardSpotIds.push(p.id),
      o(a, "sound-heard", { sceneId: u.id, spotId: p.id }, c),
      r(a, s),
      {
        state: a,
        accepted: !0,
        message: p.response || "You listen for a moment.",
      }
    );
  if ("collect" === p.action) {
    const e = s.objects.find((e) => e.id === p.objectId);
    if (!e)
      return { state: a, accepted: !1, message: "That object is unavailable." };
    const t = a.inventoryObjectIds.includes(e.id);
    return (
      t || a.inventoryObjectIds.push(e.id),
      o(a, t ? "object-rechecked" : "object-collected", { objectId: e.id }, c),
      r(a, s),
      {
        state: a,
        accepted: !0,
        message: t
          ? "You still have " + e.name + "."
          : "Collected: " + e.name + ". " + (p.response || ""),
      }
    );
  }
  if ("archive-record" === p.action) {
    const e = d.find((e) => String(e.id) === p.archiveRecordId);
    return e
      ? (a.viewedArchiveRecordIds.includes(e.id) ||
          a.viewedArchiveRecordIds.push(e.id),
        o(a, "archive-record-viewed", { recordId: e.id }, c),
        {
          state: a,
          accepted: !0,
          message: "Opening " + (e.title || "archive record") + ".",
          effect: { archiveRecordId: e.id },
        })
      : {
          state: a,
          accepted: !1,
          message: "That archive record is unavailable.",
        };
  }
  if ("use" === p.action)
    return a.inventoryObjectIds.includes(p.requiredObjectId)
      ? (a.usedSpotIds.includes(p.id) || a.usedSpotIds.push(p.id),
        p.flagOnUse && (a.flags[p.flagOnUse] = !0),
        o(a, "object-used", { objectId: p.requiredObjectId, spotId: p.id }, c),
        {
          state: a,
          accepted: !0,
          message: p.response || "The object settles into place.",
        })
      : {
          state: a,
          accepted: !1,
          message:
            p.missingObjectText || "You do not have the required object.",
        };
  if ("operate" === p.action) {
    const e = !0 === a.flags[p.flagId];
    return (
      (a.flags[p.flagId] = !e),
      o(a, "machine-operated", { spotId: p.id, flag: p.flagId, value: !e }, c),
      {
        state: a,
        accepted: !0,
        message: e
          ? p.offText || "The mechanism returns to rest."
          : p.onText || "The mechanism changes state.",
      }
    );
  }
  if ("compare" === p.action) {
    const e = s.quests.find((e) => e.id === p.questId);
    if (!e)
      return {
        state: a,
        accepted: !1,
        message: "The Three Marks comparison is unavailable.",
      };
    const t = a.questStates[e.id] || {
      status: "locked",
      completedAt: null,
      rewardGranted: !1,
    };
    if ("complete" === t.status)
      return {
        state: a,
        accepted: !0,
        message:
          "The pattern is already recorded. You can return whenever you like.",
      };
    if (e.completionConditions.filter((e) => !n(a, e)).length) {
      const t = getQuestProgress(s, a, e.id);
      return {
        state: a,
        accepted: !1,
        message:
          "The marks are not ready to compare yet (" +
          t.completed +
          " of " +
          t.total +
          "). " +
          (p.incompleteText || "There is no need to hurry."),
      };
    }
    ((t.status = "complete"),
      (t.completedAt = c),
      (t.rewardGranted = !0),
      (a.questStates[e.id] = t));
    for (const t of e.rewards)
      ("add-object" !== t.type ||
        a.inventoryObjectIds.includes(t.objectId) ||
        a.inventoryObjectIds.push(t.objectId),
        "set-flag" === t.type && (a.flags[t.flag] = !0));
    return (
      o(a, "quest-completed", { questId: e.id }, c),
      i(a, e.completionText, e.truthLayer, c, "discovery"),
      r(a, s),
      {
        state: a,
        accepted: !0,
        message: e.completionText || "A pattern has been recorded.",
      }
    );
  }
  return {
    state: a,
    accepted: !1,
    message: "That action is unavailable here.",
  };
}
export function inspectInventoryObject(e, t, s, n = new Date().toISOString()) {
  const r = structuredClone(e),
    i = s.objects.find((e) => e.id === t);
  return i && r.inventoryObjectIds.includes(t)
    ? (r.inspectedObjectIds.includes(t) || r.inspectedObjectIds.push(t),
      o(r, "object-inspected", { objectId: t }, n),
      { state: r, accepted: !0, message: i.description, object: i })
    : {
        state: r,
        accepted: !1,
        message: "That object is not in your inventory.",
      };
}
export function recordImpression(e, s, n = new Date().toISOString()) {
  const r = structuredClone(e),
    d = t(s);
  return d
    ? d.length > 500
      ? {
          state: r,
          accepted: !1,
          message: "Keep the field note under 500 characters.",
        }
      : (i(r, d, "interpretive", n, "visitor-impression"),
        o(r, "impression-recorded", {}, n),
        {
          state: r,
          accepted: !0,
          message: "Field impression recorded in this browser.",
        })
    : { state: r, accepted: !1, message: "Write a short observation first." };
}
export function setGameSetting(e, t, s) {
  const n = structuredClone(e);
  return "reducedMotion" !== t || "boolean" != typeof s
    ? { state: n, accepted: !1 }
    : ((n.settings[t] = s), { state: n, accepted: !0 });
}
export function validateState(t, s) {
  const n = [];
  if (!t || "object" != typeof t || Array.isArray(t))
    return ["save must be an object"];
  (1 !== t.schemaVersion && n.push("save.schemaVersion is unsupported"),
    s.scenes.some((e) => e.id === t.currentSceneId) ||
      n.push("save.currentSceneId is not a known scene"));
  const r = [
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
  for (const e of r)
    Array.isArray(t[e]) || n.push("save." + e + " must be an array");
  for (const s of [
    "visitedSceneIds",
    "inventoryObjectIds",
    "inspectedObjectIds",
    "inspectedSpotIds",
    "heardSpotIds",
    "usedSpotIds",
    "waitedSpotIds",
    "viewedArchiveRecordIds",
  ])
    Array.isArray(t[s]) &&
      !e(t[s]) &&
      n.push("save." + s + " must contain unique strings");
  const o = new Set(s.scenes.map((e) => e.id)),
    i = new Set(s.archiveRecordIds || []),
    d = new Set(s.objects.map((e) => e.id)),
    c = new Set(s.scenes.flatMap((e) => e.spots.map((e) => e.id)));
  (Array.isArray(t.visitedSceneIds) &&
    t.visitedSceneIds.some((e) => !o.has(e)) &&
    n.push("save.visitedSceneIds contains an unknown scene"),
    Array.isArray(t.visitedSceneIds) &&
      !t.visitedSceneIds.includes(t.currentSceneId) &&
      n.push("save.currentSceneId must also appear in visitedSceneIds"),
    Array.isArray(t.inventoryObjectIds) &&
      t.inventoryObjectIds.some((e) => !d.has(e)) &&
      n.push("save.inventoryObjectIds contains an unknown object"),
    Array.isArray(t.viewedArchiveRecordIds) &&
      t.viewedArchiveRecordIds.some((e) => !i.has(e)) &&
      n.push("save.viewedArchiveRecordIds contains an unknown archive record"),
    Array.isArray(t.inspectedObjectIds) &&
      t.inspectedObjectIds.some((e) => !d.has(e)) &&
      n.push("save.inspectedObjectIds contains an unknown object"));
  for (const e of [
    "inspectedSpotIds",
    "heardSpotIds",
    "usedSpotIds",
    "waitedSpotIds",
  ])
    Array.isArray(t[e]) &&
      t[e].some((e) => !c.has(e)) &&
      n.push("save." + e + " contains an unknown spot");
  if (
    ((!t.flags ||
      "object" != typeof t.flags ||
      Array.isArray(t.flags) ||
      Object.values(t.flags).some((e) => "boolean" != typeof e)) &&
      n.push("save.flags must contain boolean values"),
    !t.questStates ||
      "object" != typeof t.questStates ||
      Array.isArray(t.questStates))
  )
    n.push("save.questStates must be an object");
  else
    for (const [e, r] of Object.entries(t.questStates))
      (s.quests.some((t) => t.id === e) &&
        r &&
        ["locked", "active", "complete"].includes(r.status) &&
        "boolean" == typeof r.rewardGranted &&
        (null === r.completedAt || "string" == typeof r.completedAt)) ||
        n.push("save.questStates contains an invalid quest entry: " + e);
  return (
    Array.isArray(t.notebookEntries) &&
      (t.notebookEntries.length > 100 ||
        t.notebookEntries.some(
          (e) =>
            !e ||
            "object" != typeof e ||
            "string" != typeof e.id ||
            "string" != typeof e.type ||
            !TRUTH_LAYERS.includes(e.truthLayer) ||
            "string" != typeof e.text ||
            e.text.length > 500 ||
            "string" != typeof e.createdAt,
        )) &&
      n.push("save.notebookEntries contains an invalid field note"),
    Array.isArray(t.eventLog) &&
      (t.eventLog.length > 100 ||
        t.eventLog.some(
          (e) =>
            !e ||
            "string" != typeof e.type ||
            !e.detail ||
            "object" != typeof e.detail ||
            "string" != typeof e.at,
        )) &&
      n.push("save.eventLog contains an invalid entry"),
    (t.settings &&
      "boolean" == typeof t.settings.reducedMotion &&
      !Object.prototype.hasOwnProperty.call(t.settings, "muted")) ||
      n.push(
        "save.settings must contain only game-owned reducedMotion; mute is shared",
      ),
    n
  );
}
