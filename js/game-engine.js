!(function (e) {
  "use strict";
  const t = e.JIHANKI_GAME_STATE,
    n = e.JIHANKI_GAME_CONDITIONS,
    s = e.JIHANKI_GAME_SAVE;
  if (!t || !n || !s)
    throw new Error(
      "Load game-conditions.js, game-state.js and game-save.js before game-engine.js.",
    );
  const o = Object.freeze([
      "inspect",
      "enter",
      "listen",
      "operate",
      "collect",
      "use",
      "compare",
      "archive-record",
      "connect",
      "action",
    ]),
    r = Object.freeze(["inspect", "follow", "listen", "compare", "return"]),
    i = t.TRUTH_LAYERS,
    d = (e) => ("string" == typeof e ? e.trim() : ""),
    c = (e) =>
      Array.isArray(e.hotspots)
        ? e.hotspots
        : Array.isArray(e.spots)
          ? e.spots
          : [],
    a = (e) =>
      "string" == typeof e ? e : e?.sceneId || e?.targetSceneId || e?.to || "",
    u = (e) => (null == e ? [] : Array.isArray(e) ? e : [e]);
  function l(e) {
    return Array.isArray(e.stages)
      ? e.stages
      : Array.isArray(e.orderedStages)
        ? e.orderedStages
        : Array.isArray(e.completionConditions)
          ? [
              {
                id: "completion",
                title: e.title || "Completion",
                conditions: e.completionConditions,
                notebookText: "",
              },
            ]
          : [];
  }
  function p(e, t, s) {
    const p = [];
    if (!e || "object" != typeof e || Array.isArray(e))
      return ["world must be an object"];
    const h = e,
      f = Array.isArray(t) ? t : Array.isArray(h.objects) ? h.objects : [],
      I = Array.isArray(s) ? s : Array.isArray(h.quests) ? h.quests : [],
      m = Array.isArray(h.scenes) ? h.scenes : [],
      y = h.startingSceneId || h.startSceneId || "";
    (d(h.id) || p.push("world.id is required"),
      m.length || p.push("world.scenes must be a non-empty array"),
      d(y) || p.push("world.startingSceneId is required"),
      Array.isArray(f) || p.push("objects must be an array"),
      Array.isArray(I) || p.push("quests must be an array"),
      null == h.archiveRecordIds ||
        (Array.isArray(h.archiveRecordIds) &&
          !h.archiveRecordIds.some((e) => "string" != typeof e || !e.trim())) ||
        p.push("world.archiveRecordIds must contain stable archive IDs"));
    const b = Array.isArray(h.archiveConnections) ? h.archiveConnections : [],
      v = new Set(),
      g = new Set(h.archiveRecordIds || []);
    null == h.entryArchiveRecordId ||
      (d(h.entryArchiveRecordId) && g.has(h.entryArchiveRecordId)) ||
      p.push(
        "world.entryArchiveRecordId must reference world.archiveRecordIds",
      );
    for (const [e, t] of b.entries()) {
      const n = "world.archiveConnections[" + e + "]";
      t && "object" == typeof t && !Array.isArray(t)
        ? (d(t.id)
            ? v.has(t.id)
              ? p.push(n + ".id is duplicated")
              : v.add(t.id)
            : p.push(n + ".id is required"),
          !Array.isArray(t.endpointRecordIds) || t.endpointRecordIds.length < 2
            ? p.push(
                n + ".endpointRecordIds must contain at least two record IDs",
              )
            : (new Set(t.endpointRecordIds).size !==
                t.endpointRecordIds.length &&
                p.push(n + ".endpointRecordIds must be unique"),
              t.endpointRecordIds.some((e) => !g.has(e)) &&
                p.push(
                  n +
                    ".endpointRecordIds must reference world.archiveRecordIds",
                )),
          i.includes(t.truthLayer) || p.push(n + ".truthLayer is invalid"),
          d(t.discoveryText) || p.push(n + ".discoveryText is required"))
        : p.push(n + " must be an object");
    }
    const A = null == h.mechanisms ? [] : h.mechanisms;
    Array.isArray(A) ||
      p.push("world.mechanisms must be an array when supplied");
    const w = new Set(),
      j = new Map(),
      S = new Map(),
      q = new Map();
    for (const [e, t] of (Array.isArray(A) ? A : []).entries()) {
      const n = "world.mechanisms[" + e + "]";
      if (!t || "object" != typeof t || Array.isArray(t)) {
        p.push(n + " must be an object");
        continue;
      }
      (d(t.id)
        ? w.has(t.id)
          ? p.push(n + ".id is duplicated")
          : (w.add(t.id), j.set(t.id, t))
        : p.push(n + ".id is required"),
        d(t.title) || p.push(n + ".title is required"),
        i.includes(t.truthLayer) || p.push(n + ".truthLayer is invalid"));
      const s = Array.isArray(t.dimensions) ? t.dimensions : [];
      (s.length < 1 || s.length > 6) &&
        p.push(n + ".dimensions must contain between 1 and 6 entries");
      const o = new Set(),
        r = new Set();
      for (const [e, i] of s.entries()) {
        const s = n + ".dimensions[" + e + "]";
        if (!i || "object" != typeof i || Array.isArray(i)) {
          p.push(s + " must be an object");
          continue;
        }
        if (
          (d(i.id)
            ? o.has(i.id)
              ? p.push(s + ".id is duplicated")
              : o.add(i.id)
            : p.push(s + ".id is required"),
          d(i.flagId))
        )
          if (r.has(i.flagId)) p.push(s + ".flagId is duplicated");
          else {
            r.add(i.flagId);
            const e = S.get(i.flagId);
            e
              ? p.push(s + ".flagId is already owned by mechanism " + e)
              : S.set(i.flagId, t.id);
          }
        else p.push(s + ".flagId is required");
        "boolean" != typeof i.initialValue &&
          p.push(s + ".initialValue must be boolean");
        const c = [i.contextLabel, i.onLabel, i.offLabel];
        c.some((e) => null != e) &&
          (c.every((e) => d(e)) ||
            p.push(
              s +
                ".contextLabel, onLabel and offLabel must be supplied together",
            ),
          i.contextLabel &&
            i.contextLabel.length > 24 &&
            p.push(s + ".contextLabel must be 24 characters or fewer"),
          i.onLabel &&
            i.onLabel.length > 32 &&
            p.push(s + ".onLabel must be 32 characters or fewer"),
          i.offLabel &&
            i.offLabel.length > 32 &&
            p.push(s + ".offLabel must be 32 characters or fewer"));
      }
      const c = Array.isArray(t.states) ? t.states : [],
        a = new Set(),
        u = new Set();
      for (const [e, t] of c.entries()) {
        const s = n + ".states[" + e + "]";
        if (!t || "object" != typeof t || Array.isArray(t)) {
          p.push(s + " must be an object");
          continue;
        }
        (d(t.id)
          ? a.has(t.id)
            ? p.push(s + ".id is duplicated")
            : a.add(t.id)
          : p.push(s + ".id is required"),
          d(t.label) || p.push(s + ".label is required"));
        const r = t.when;
        if (!r || "object" != typeof r || Array.isArray(r)) {
          p.push(s + ".when must be an object of dimension booleans");
          continue;
        }
        const i = Object.keys(r);
        ((i.length !== o.size || i.some((e) => !o.has(e))) &&
          p.push(
            s + ".when must define every mechanism dimension exactly once",
          ),
          i.some((e) => "boolean" != typeof r[e]) &&
            p.push(s + ".when values must be boolean"));
        const c = [...o]
          .sort()
          .map((e) => e + ":" + String(r[e]))
          .join("|");
        u.has(c) ? p.push(s + ".when duplicates another state") : u.add(c);
      }
      (s.length > 0 &&
        s.every((e) => d(e.id) && "boolean" == typeof e.initialValue) &&
        !c.some((e) => s.every((t) => e?.when?.[t.id] === t.initialValue)) &&
        p.push(
          n + ".states must include the declared initial dimension values",
        ),
        c.length !== Math.pow(2, s.length) &&
          p.push(
            n + ".states must exhaust every boolean dimension combination",
          ));
      const l = Array.isArray(t.inputs) ? t.inputs : [];
      l.length < 1 && p.push(n + ".inputs must contain at least one input");
      const h = new Set();
      for (const [e, s] of l.entries()) {
        const r = n + ".inputs[" + e + "]";
        s && "object" == typeof s && !Array.isArray(s)
          ? (d(s.id)
              ? h.has(s.id)
                ? p.push(r + ".id is duplicated")
                : h.add(s.id)
              : p.push(r + ".id is required"),
            d(s.hotspotId)
              ? q.has(s.hotspotId)
                ? p.push(
                    r +
                      ".hotspotId is assigned to more than one mechanism input",
                  )
                : q.set(s.hotspotId, { mechanism: t, input: s })
              : p.push(r + ".hotspotId is required"),
            o.has(s.dimensionId) ||
              p.push(r + ".dimensionId references an unknown dimension"),
            "toggle" !== s.operation &&
              p.push(r + ".operation must be the supported toggle operation"))
          : p.push(r + " must be an object");
      }
    }
    const R = new Set(),
      C = new Set(),
      x = new Set(),
      k = new Set(),
      L = new Set(),
      O = new Map();
    for (const [e, t] of m.entries()) {
      const n = "world.scenes[" + e + "]",
        s = new Set(),
        a = new Set();
      if (t && "object" == typeof t && !Array.isArray(t)) {
        (d(t.id)
          ? R.has(t.id)
            ? p.push(n + ".id is duplicated")
            : R.add(t.id)
          : p.push(n + ".id is required"),
          d(t.title) || p.push(n + ".title is required"),
          null != t.actionModel &&
            "ordered-archive-connections" !== t.actionModel &&
            p.push(n + ".actionModel is unsupported"),
          null == t.archiveConnectionIds ||
            (Array.isArray(t.archiveConnectionIds) &&
              !t.archiveConnectionIds.some(
                (e) => "string" != typeof e || !e.trim(),
              ) &&
              new Set(t.archiveConnectionIds).size ===
                t.archiveConnectionIds.length) ||
            p.push(
              n + ".archiveConnectionIds must contain unique connection IDs",
            ),
          "ordered-archive-connections" !== t.actionModel ||
            (Array.isArray(t.archiveConnectionIds) &&
              0 !== t.archiveConnectionIds.length) ||
            p.push(
              n + ".actionModel requires a non-empty archiveConnectionIds list",
            ),
          i.includes(t.truthLayer) || p.push(n + ".truthLayer is invalid"),
          null == t.exits ||
            Array.isArray(t.exits) ||
            p.push(n + ".exits must be an array"),
          null == t.archiveRecordIds ||
            (Array.isArray(t.archiveRecordIds) &&
              !t.archiveRecordIds.some(
                (e) => "string" != typeof e || !e.trim(),
              )) ||
            p.push(n + ".archiveRecordIds must contain stable archive IDs"));
        for (const [e, i] of c(t).entries()) {
          const c = n + ".hotspots[" + e + "]";
          if (!i || "object" != typeof i || Array.isArray(i)) {
            p.push(c + " must be an object");
            continue;
          }
          d(i.id)
            ? k.has(i.id)
              ? p.push(c + ".id must be globally unique")
              : (k.add(i.id), O.set(i.id, { hotspot: i, scene: t }))
            : p.push(c + ".id is required");
          const u = d(i.actionId) || d(i.id);
          (u
            ? L.has(u)
              ? p.push(c + ".actionId must be globally unique")
              : L.add(u)
            : p.push(c + ".actionId is required"),
            null != i.cabinetAction &&
              (r.includes(i.cabinetAction)
                ? s.has(i.cabinetAction)
                  ? p.push(c + ".cabinetAction is duplicated in the scene")
                  : s.add(i.cabinetAction)
                : p.push(c + ".cabinetAction is unsupported")),
            null != i.traceOrder &&
              (!Number.isInteger(i.traceOrder) ||
              i.traceOrder < 0 ||
              i.traceOrder > 99
                ? p.push(c + ".traceOrder must be an integer from 0 to 99")
                : a.has(i.traceOrder)
                  ? p.push(c + ".traceOrder is duplicated in the scene")
                  : a.add(i.traceOrder)));
          const l = i.action || i.type || "inspect";
          (o.includes(l) || p.push(c + ".action is unsupported"),
            "enter" !== l ||
              d(i.targetSceneId) ||
              p.push(c + ".targetSceneId is required"),
            "collect" !== l ||
              d(i.objectId) ||
              p.push(c + ".objectId is required"),
            "connect" !== l ||
              d(i.connectionId) ||
              p.push(c + ".connectionId is required"),
            "connect" !== l ||
              (h.archiveConnections || []).some(
                (e) => e.id === i.connectionId,
              ) ||
              p.push(
                c + ".connectionId references an unknown archive connection",
              ),
            "archive-record" !== l ||
              d(i.archiveRecordId || i.recordId) ||
              p.push(c + ".archiveRecordId is required"),
            "use" !== l ||
              d(i.requiredObjectId || i.objectId) ||
              p.push(c + ".requiredObjectId is required"));
        }
      } else p.push(n + " must be an object");
    }
    for (const [e, t] of q) {
      const n = O.get(e),
        s =
          "world.mechanisms[" + t.mechanism.id + "].inputs[" + t.input.id + "]";
      if (!n) {
        p.push(s + ".hotspotId references an unknown hotspot");
        continue;
      }
      const o = n.hotspot;
      ("operate" !== (o.action || o.type || "inspect") &&
        p.push(s + ".hotspotId must reference an operate hotspot"),
        (o.mechanismId === t.mechanism.id &&
          o.mechanismInputId === t.input.id) ||
          p.push(
            s +
              " and hotspot mechanism references must match in both directions",
          ));
      const r = t.mechanism.dimensions?.find(
        (e) => e.id === t.input.dimensionId,
      );
      r &&
        o.flagId !== r.flagId &&
        p.push(
          s +
            " flagId must match its dimension flagId for legacy host presentation",
        );
    }
    for (const { hotspot: e } of O.values())
      if (e.mechanismId || e.mechanismInputId) {
        const t = q.get(e.id);
        (t &&
          t.mechanism.id === e.mechanismId &&
          t.input.id === e.mechanismInputId) ||
          p.push(
            "hotspot " + e.id + " has an unknown or mismatched mechanism input",
          );
      }
    for (const e of m) {
      if ("ordered-archive-connections" !== e.actionModel) continue;
      const t = "world.scenes[" + e.id + "]",
        n = new Set(e.archiveConnectionIds || []),
        s = [];
      for (const e of n) {
        const n = b.find((t) => t.id === e);
        n
          ? s.push(n)
          : p.push(
              t + ".archiveConnectionIds references unknown connection " + e,
            );
      }
      const o = c(e);
      for (const e of s) {
        for (const n of e.endpointRecordIds || [])
          o.some(
            (e) =>
              "archive-record" === (e.action || e.type) &&
              String(e.archiveRecordId || e.recordId || "") === String(n),
          ) || p.push(t + " is missing an archive-record hotspot for " + n);
        o.some(
          (t) => "connect" === (t.action || t.type) && t.connectionId === e.id,
        ) || p.push(t + " is missing a connect hotspot for " + e.id);
      }
    }
    R.has(y) || p.push("world.startingSceneId must reference a defined scene");
    for (const [e, t] of f.entries()) {
      const n = "objects[" + e + "]";
      t && "object" == typeof t && !Array.isArray(t)
        ? (d(t.id)
            ? C.has(t.id)
              ? p.push(n + ".id is duplicated")
              : C.add(t.id)
            : p.push(n + ".id is required"),
          d(t.name) || p.push(n + ".name is required"),
          d(t.description) || p.push(n + ".description is required"),
          i.includes(t.truthLayer) || p.push(n + ".truthLayer is invalid"),
          Array.isArray(t.sourceRecordIds) ||
            p.push(n + ".sourceRecordIds must be an array"),
          d(t.inspectionText || t.inspectText) ||
            p.push(n + ".inspectionText or .inspectText is required"),
          "boolean" != typeof t.persistent &&
            p.push(n + ".persistent must be boolean"),
          null == t.useTargets ||
            Array.isArray(t.useTargets) ||
            p.push(n + ".useTargets must be an array"),
          null == t.availableSceneIds ||
            (Array.isArray(t.availableSceneIds) &&
              !t.availableSceneIds.some((e) => !R.has(e))) ||
            p.push(n + ".availableSceneIds contains an unknown scene"))
        : p.push(n + " must be an object");
    }
    for (const [e, t] of I.entries()) {
      const n = "quests[" + e + "]";
      t && "object" == typeof t && !Array.isArray(t)
        ? (d(t.id)
            ? x.has(t.id)
              ? p.push(n + ".id is duplicated")
              : x.add(t.id)
            : p.push(n + ".id is required"),
          d(t.title) || p.push(n + ".title is required"),
          i.includes(t.truthLayer) || p.push(n + ".truthLayer is invalid"),
          null == t.status ||
            ["optional", "required", "approved", "draft", "retired"].includes(
              t.status,
            ) ||
            p.push(n + ".status is unsupported"),
          !t.completionActionId ||
            L.has(t.completionActionId) ||
            k.has(t.completionActionId) ||
            p.push(n + ".completionActionId references an unknown action"))
        : p.push(n + " must be an object");
    }
    const T = {
      sceneIds: R,
      objectIds: C,
      questIds: x,
      hotspotIds: k,
      actionIds: L,
    };
    for (const [e, t] of m.entries()) {
      const s = "world.scenes[" + e + "]";
      for (const e of Array.isArray(t.exits) ? t.exits : []) {
        R.has(a(e)) || p.push(s + ".exits contains an unknown scene");
        for (const [t, o] of u(e?.conditions).entries())
          p.push(
            ...n.validateCondition(o, T, s + ".exits.conditions[" + t + "]"),
          );
      }
      for (const [e, n] of c(t).entries()) {
        const t = s + ".hotspots[" + e + "]",
          o = n.action || n.type || "inspect";
        ("enter" !== o ||
          R.has(n.targetSceneId) ||
          p.push(t + ".targetSceneId references an unknown scene"),
          "collect" !== o ||
            C.has(n.objectId) ||
            p.push(t + ".objectId references an unknown object"),
          "compare" !== o ||
            x.has(n.questId) ||
            p.push(t + ".questId references an unknown quest"),
          "use" !== o ||
            C.has(n.requiredObjectId || n.objectId) ||
            p.push(t + ".requiredObjectId references an unknown object"));
      }
    }
    for (const [e, t] of f.entries())
      for (const n of Array.isArray(t.useTargets) ? t.useTargets : [])
        k.has(n) ||
          p.push(
            "objects[" + e + "].useTargets references an unknown hotspot: " + n,
          );
    for (const [e, t] of I.entries()) {
      const s = "quests[" + e + "]",
        o = l(t);
      o.length || p.push(s + ".stages must contain at least one ordered stage");
      const r = new Set();
      for (const [e, t] of o.entries()) {
        const o = s + ".stages[" + e + "]";
        if (!t || "object" != typeof t || Array.isArray(t)) {
          p.push(o + " must be an object");
          continue;
        }
        d(t.id)
          ? r.has(t.id)
            ? p.push(o + ".id is duplicated")
            : r.add(t.id)
          : p.push(o + ".id is required");
        const i = u(t.conditions);
        i.length || p.push(o + ".conditions must be a non-empty array");
        for (const [e, t] of i.entries())
          p.push(...n.validateCondition(t, T, o + ".conditions[" + e + "]"));
      }
      for (const [e, o] of u(t.startConditions).entries())
        p.push(...n.validateCondition(o, T, s + ".startConditions[" + e + "]"));
      if (null != t.solutionConditions)
        if (
          Array.isArray(t.solutionConditions) &&
          0 !== t.solutionConditions.length
        )
          for (const [e, o] of t.solutionConditions.entries())
            p.push(
              ...n.validateCondition(
                o,
                T,
                s + ".solutionConditions[" + e + "]",
              ),
            );
        else p.push(s + ".solutionConditions must be a non-empty array");
      null != t.solutionFailureText &&
        "string" != typeof t.solutionFailureText &&
        p.push(s + ".solutionFailureText must be a string");
      for (const [e, n] of (Array.isArray(t.rewards)
        ? t.rewards
        : []
      ).entries()) {
        const t = s + ".rewards[" + e + "]";
        "add-object" === n?.type || "grant-object" === n?.type
          ? C.has(n.objectId) || p.push(t + " references an unknown object")
          : "set-flag" === n?.type
            ? (d(n.flag || n.flagId) || p.push(t + ".flag is required"),
              null != n.value &&
                "boolean" != typeof n.value &&
                p.push(t + ".value must be boolean"))
            : "notebook-entry" === n?.type
              ? d(n.text) || p.push(t + ".text is required")
              : p.push(t + ".type is unsupported");
      }
    }
    return p.length
      ? p
      : {
          world: Object.assign({}, h, {
            id: String(h.id),
            startingSceneId: y,
            scenes: m.map((e) =>
              Object.assign({}, e, {
                hotspots: c(e),
                exits: Array.isArray(e.exits) ? e.exits : [],
              }),
            ),
          }),
          objects: f,
          quests: I,
          refs: T,
          allHotspots: O,
        };
  }
  e.JIHANKI_GAME_ENGINE = Object.freeze({
    API_VERSION: 1,
    create: function (o) {
      const r = o || {},
        i = p(r.world, r.objects, r.quests);
      if (Array.isArray(i)) {
        const e = new Error("Invalid JIHANKI game definition: " + i.join("; "));
        throw ((e.name = "GameEngineConfigurationError"), (e.errors = i), e);
      }
      const h = i,
        f = h.world.id,
        I = "function" == typeof r.now ? r.now : () => new Date().toISOString();
      let m = r.storage || null,
        y = !0;
      if (!m)
        try {
          m = e.localStorage;
        } catch (e) {
          m = null;
        }
      (m &&
        "function" == typeof m.getItem &&
        "function" == typeof m.setItem &&
        "function" == typeof m.removeItem) ||
        ((m = s.createMemoryStorage()), (y = !1));
      let b = s.load(m, h, I()),
        v = b.source || "new",
        g = Boolean(b.recovered),
        A = b.warning || null;
      "storage-unavailable" === b.warning &&
        ((m = s.createMemoryStorage()),
        (y = !1),
        (b = s.load(m, h, I())),
        (v = b.source || "new"),
        (g = Boolean(b.recovered)),
        (A = "storage-unavailable"));
      let w = b.state;
      Array.isArray(w.confirmedArchiveConnectionIds) ||
        (w.confirmedArchiveConnectionIds = []);
      let j = Boolean(b.readOnly),
        S = null;
      if (j)
        try {
          S = m.getItem(s.RECOVERY_KEY);
        } catch (e) {}
      else if (b.migrated) {
        const e = s.save(m, w, h, I());
        e.ok || ((y = !1), (A = e.reason || "storage-unavailable"));
      }
      const q = new Set();
      function R(e, t) {
        const n = {};
        for (const s of e.dimensions || [])
          n[s.id] = Object.prototype.hasOwnProperty.call(
            t.flags || {},
            s.flagId,
          )
            ? Boolean(t.flags[s.flagId])
            : s.initialValue;
        const s = (e.states || []).find((e) =>
          Object.entries(e.when || {}).every(([e, t]) => n[e] === t),
        );
        return {
          id: e.id,
          title: e.title,
          truthLayer: e.truthLayer,
          values: n,
          stateId: s?.id || null,
          label: s?.label || "UNRESOLVED MECHANISM STATE",
        };
      }
      function C() {
        const e = t.clone(w);
        var n;
        e.mechanisms =
          ((n = w), (h.world.mechanisms || []).map((e) => R(e, n)));
        const s = h.world.scenes.find((e) => e.id === w.currentSceneId) || null;
        return (
          (e.currentScene = s ? t.clone(s) : null),
          (e.machineDisplay = {
            hostApplication: "jihanki",
            surface: "crt",
            mode: "game",
            sceneId: s?.id || null,
            title: s?.title || "",
            subtitle: s?.subtitle || s?.layer || "",
            description: s?.description || "",
            layer: s?.layer || null,
            truthLayer: s?.truthLayer || null,
            hotspots: s ? t.clone(c(s)) : [],
            returnToStartAvailable: Boolean(
              s && s.id !== h.world.startingSceneId,
            ),
          }),
          (e.inventory = w.inventoryObjectIds
            .map((e) => {
              const n = h.objects.find((t) => t.id === e);
              return n ? t.clone(n) : null;
            })
            .filter(Boolean)),
          (e.quests = h.quests.map((e) => {
            const n = w.questProgress[e.id];
            return {
              id: e.id,
              title: e.title,
              status:
                !0 === e.optional || "discoverable" === e.visibility
                  ? "optional"
                  : e.status || "optional",
              progress: t.clone(n),
              totalStages: l(e).length,
              completedStages: n?.completedStageIds?.length || 0,
            };
          })),
          (e.persistence = {
            available: y,
            readOnly: j,
            loadedFrom: v,
            recovered: g,
            loadWarning: A,
          }),
          e
        );
      }
      function x(e) {
        const n = C();
        for (const s of [...q])
          try {
            s(t.clone(n), t.clone(e));
          } catch (e) {}
      }
      function k(e, n, s, o) {
        (t.appendEvent(e, n, s, I()),
          o.push({ type: n, detail: t.clone(s || {}) }));
      }
      function L(e, n, s) {
        const o = t.appendNotebook(e, n, I());
        return (
          o &&
            s.push({
              type: "notebook-entry",
              detail: { entryId: o.id, kind: o.kind },
            }),
          o
        );
      }
      function O(e) {
        if (d(e.completionActionId)) return e.completionActionId;
        if ("string" == typeof e.completionAction && d(e.completionAction))
          return e.completionAction;
        for (const t of h.world.scenes) {
          const n = c(t).find(
            (t) => "compare" === (t.action || t.type) && t.questId === e.id,
          );
          if (n) return n.actionId || n.id;
        }
        return null;
      }
      function T(e, t, n, s) {
        ((t.status = "complete"),
          (t.completedAt = I()),
          t.rewardGranted ||
            ((function (e, t, n) {
              for (const s of Array.isArray(e.rewards) ? e.rewards : [])
                if ("add-object" === s.type || "grant-object" === s.type)
                  t.inventoryObjectIds.includes(s.objectId) ||
                    (t.inventoryObjectIds.push(s.objectId),
                    k(
                      t,
                      "object-collected",
                      { objectId: s.objectId, source: "quest-reward" },
                      n,
                    ));
                else if ("set-flag" === s.type) {
                  const e = s.flag || s.flagId;
                  ((t.flags[e] = !1 !== s.value),
                    k(t, "flag-set", { flag: e, value: t.flags[e] }, n));
                } else
                  "notebook-entry" === s.type &&
                    L(
                      t,
                      {
                        text: s.text,
                        truthLayer: s.truthLayer || e.truthLayer,
                        kind: s.kind || "discovery",
                        sourceRecordIds:
                          s.sourceRecordIds || e.sourceRecordIds || [],
                      },
                      n,
                    );
            })(e, n, s),
            (t.rewardGranted = !0)),
          e.completionText &&
            L(
              n,
              {
                text: e.completionText,
                truthLayer: e.truthLayer,
                kind: "discovery",
                sourceRecordIds: e.sourceRecordIds || [],
              },
              s,
            ),
          k(n, "quest-completed", { questId: e.id }, s));
      }
      function E(e) {
        if (j || !y)
          return {
            ok: !1,
            reason: j ? "save-from-newer-version" : "storage-unavailable",
          };
        const t = s.save(m, e, h, I());
        return (t.ok ? (e.savedAt = t.envelope.exportedAt) : (y = !1), t);
      }
      function M(e) {
        return { accepted: !1, reason: e, snapshot: C() };
      }
      function N(e, s, o) {
        if (j) return M("save-from-newer-version-read-only");
        const r = t.clone(w),
          i = [],
          d = o(r, i);
        if (!d || !1 === d.accepted) return M(d?.reason || "action-rejected");
        (k(r, e, s || {}, i),
          (function (e, t) {
            for (const s of h.quests) {
              const o = e.questProgress[s.id] || {
                status: "locked",
                completedStageIds: [],
                rewardGranted: !1,
                completedAt: null,
              };
              if (((e.questProgress[s.id] = o), "complete" === o.status))
                continue;
              if (!n.evaluateConditions(u(s.startConditions), e)) {
                o.status = "locked";
                continue;
              }
              o.status = "active";
              const r = l(s);
              for (; o.completedStageIds.length < r.length;) {
                const i = r[o.completedStageIds.length];
                if (!n.evaluateConditions(u(i.conditions), e)) break;
                (o.completedStageIds.push(i.id),
                  k(
                    e,
                    "quest-stage-completed",
                    { questId: s.id, stageId: i.id },
                    t,
                  ));
                const d =
                  i.notebookText ||
                  i.discoveryText ||
                  ("string" == typeof i.feedback
                    ? i.feedback
                    : i.feedback?.text);
                d &&
                  L(
                    e,
                    {
                      text: d,
                      truthLayer: i.truthLayer || s.truthLayer,
                      kind: "discovery",
                      sourceRecordIds:
                        i.sourceRecordIds || s.sourceRecordIds || [],
                    },
                    t,
                  );
              }
              o.completedStageIds.length === r.length &&
                (O(s) ? (o.status = "ready") : T(s, o, e, t));
            }
          })(r, i),
          (w = r));
        const c = E(w);
        return (
          x({ type: e, detail: s || {}, events: i }),
          {
            accepted: !0,
            reason: null,
            snapshot: C(),
            result: d.result || null,
            persistence: c.ok ? "saved" : c.reason,
          }
        );
      }
      function V() {
        return h.world.scenes.find((e) => e.id === w.currentSceneId) || null;
      }
      function _(e) {
        const t = V(),
          s = (t?.exits || []).find((t) => a(t) === e);
        if (!t || !s) return M("scene-is-not-a-current-exit");
        if (
          !n.evaluateConditions(
            u("object" == typeof s ? s.conditions : null),
            w,
          )
        )
          return M("exit-conditions-not-met");
        const o = h.world.scenes.find((t) => t.id === e);
        return o
          ? N(
              "scene-entered",
              { sceneId: e },
              (t, n) => (
                (t.currentSceneId = e),
                t.visitedSceneIds.includes(e) || t.visitedSceneIds.push(e),
                o.entryNotebookText &&
                  L(
                    t,
                    {
                      text: o.entryNotebookText,
                      truthLayer: o.truthLayer,
                      kind: "encounter",
                      sourceRecordIds: o.archiveRecordIds || [],
                    },
                    n,
                  ),
                { accepted: !0 }
              ),
            )
          : M("unknown-scene");
      }
      function H(e, t) {
        const n = V(),
          s = n && c(n).find((t) => t.id === e);
        return s
          ? N("hotspot-inspected", { hotspotId: e }, (o, r) => {
              (o.inspectedHotspotIds.includes(e) ||
                o.inspectedHotspotIds.push(e),
                t &&
                  !o.performedActionIds.includes(t) &&
                  o.performedActionIds.push(t));
              const i = s.archiveRecordId || s.recordId;
              i &&
                !o.viewedArchiveRecordIds.includes(i) &&
                (o.viewedArchiveRecordIds.push(i),
                k(o, "archive-record-viewed", { recordId: i }, r));
              const d = s.notebookText || s.discoveryText;
              return (
                d &&
                  L(
                    o,
                    {
                      text: d,
                      truthLayer: s.truthLayer || n.truthLayer,
                      kind: "observation",
                      sourceRecordIds: s.sourceRecordIds || [],
                    },
                    r,
                  ),
                {
                  accepted: !0,
                  result: { response: s.response || s.description || "" },
                }
              );
            })
          : M("hotspot-not-in-current-scene");
      }
      function B(e, t) {
        const n = h.objects.find((t) => t.id === e);
        return n
          ? (function (e, t) {
              return (
                !!t &&
                (Array.isArray(e.availableSceneIds)
                  ? e.availableSceneIds.includes(t.id)
                  : e.sceneId
                    ? e.sceneId === t.id
                    : c(t).some(
                        (t) =>
                          "collect" === (t.action || t.type) &&
                          t.objectId === e.id,
                      ))
              );
            })(n, V())
            ? w.inventoryObjectIds.includes(e)
              ? {
                  accepted: !0,
                  reason: null,
                  snapshot: C(),
                  result: { alreadyCollected: !0 },
                }
              : N(
                  "object-collected",
                  { objectId: e },
                  (n) => (
                    n.inventoryObjectIds.push(e),
                    t &&
                      !n.performedActionIds.includes(t) &&
                      n.performedActionIds.push(t),
                    { accepted: !0, result: { objectId: e } }
                  ),
                )
            : M("object-not-available-in-current-scene")
          : M("unknown-object");
      }
      function D(e, t, n) {
        const s = h.objects.find((t) => t.id === e);
        if (!s) return M("unknown-object");
        if (!w.inventoryObjectIds.includes(e))
          return M("object-not-in-inventory");
        const o = V(),
          r = o && c(o).find((e) => e.id === t);
        return r
          ? (Array.isArray(s.useTargets) && s.useTargets.includes(t)) ||
            r.requiredObjectId === e ||
            r.objectId === e
            ? w.usedObjectTargets.some(
                (n) => n.objectId === e && n.targetId === t,
              )
              ? {
                  accepted: !0,
                  reason: null,
                  snapshot: C(),
                  result: { alreadyUsed: !0 },
                }
              : N(
                  "object-used",
                  { objectId: e, targetId: t },
                  (s) => (
                    s.usedObjectTargets.push({ objectId: e, targetId: t }),
                    n &&
                      !s.performedActionIds.includes(n) &&
                      s.performedActionIds.push(n),
                    r.flagOnUse && (s.flags[r.flagOnUse] = !1 !== r.flagValue),
                    {
                      accepted: !0,
                      result: {
                        objectId: e,
                        targetId: t,
                        response: r.response || "",
                      },
                    }
                  ),
                )
            : M("object-cannot-be-used-on-target")
          : M("target-not-in-current-scene");
      }
      function G(e) {
        const t = d(e),
          n = (h.world.archiveConnections || []).find((e) => e.id === t);
        if (!n) return M("unknown-archive-connection");
        if (w.confirmedArchiveConnectionIds.includes(t))
          return {
            accepted: !0,
            reason: null,
            snapshot: C(),
            result: {
              connectionId: t,
              alreadyConnected: !0,
              response: n.response || n.title,
            },
          };
        const s = n.endpointRecordIds || [];
        return s.filter((e) => !w.viewedArchiveRecordIds.includes(e)).length
          ? M("connection-evidence-not-reviewed")
          : N(
              "archive-connection-confirmed",
              {
                connectionId: t,
                endpointRecordIds: s,
                relationKind: n.relationKind || "",
              },
              (e, o) => (
                Array.isArray(e.confirmedArchiveConnectionIds) ||
                  (e.confirmedArchiveConnectionIds = []),
                e.confirmedArchiveConnectionIds.includes(t) ||
                  e.confirmedArchiveConnectionIds.push(t),
                L(
                  e,
                  {
                    text: n.discoveryText,
                    truthLayer: n.truthLayer || "interpretive",
                    kind: "connection-discovery",
                    sourceRecordIds: s,
                  },
                  o,
                ),
                {
                  accepted: !0,
                  result: {
                    connectionId: t,
                    endpointRecordIds: s,
                    response: n.response || n.title,
                  },
                }
              ),
            );
      }
      return Object.freeze({
        getSnapshot: function () {
          return C();
        },
        subscribe: function (e) {
          if ("function" != typeof e)
            throw new TypeError("subscribe(listener) requires a function");
          return (q.add(e), () => q.delete(e));
        },
        enterScene: _,
        returnToStart: function () {
          const e = h.world.startingSceneId;
          return w.currentSceneId === e
            ? {
                accepted: !0,
                reason: null,
                snapshot: C(),
                result: { alreadyAtStart: !0, sceneId: e },
              }
            : N(
                "machine-home",
                { sceneId: e },
                (t) => (
                  (t.currentSceneId = e),
                  t.visitedSceneIds.includes(e) || t.visitedSceneIds.push(e),
                  { accepted: !0, result: { sceneId: e } }
                ),
              );
        },
        inspect: (e) => H(e, null),
        collect: (e) => B(e, null),
        useObject: (e, t) => D(e, t, null),
        performAction: function (e) {
          const t = V(),
            s = t && c(t).find((t) => t.id === e || (t.actionId || t.id) === e);
          if (!s) return M("action-not-in-current-scene");
          const o = s.action || s.type || "inspect",
            r = s.actionId || s.id;
          if ("enter" === o) return _(s.targetSceneId);
          if ("inspect" === o) return H(s.id, r);
          if ("collect" === o) return B(s.objectId, r);
          if ("use" === o) return D(s.requiredObjectId || s.objectId, s.id, r);
          if ("compare" === o) {
            const e = h.quests.find((e) => e.id === s.questId);
            if (!e) return M("unknown-quest");
            const t = w.questProgress[e.id];
            if ("complete" === t?.status)
              return {
                accepted: !0,
                reason: null,
                snapshot: C(),
                result: { alreadyCompleted: !0 },
              };
            const o = u(e.completionConditions);
            if ("ready" !== t?.status || !n.evaluateConditions(o, w))
              return M("quest-conditions-not-met");
            const i = u(e.solutionConditions);
            return i.length && !n.evaluateConditions(i, w)
              ? {
                  accepted: !0,
                  reason: null,
                  snapshot: C(),
                  result: {
                    questId: e.id,
                    comparison: "misaligned",
                    response:
                      d(e.solutionFailureText) ||
                      "The current configuration does not align. Change the mechanism and compare again.",
                  },
                }
              : N(
                  "quest-comparison-confirmed",
                  { questId: e.id, actionId: r },
                  (t, s) => {
                    const d = t.questProgress[e.id];
                    return !d ||
                      "ready" !== d.status ||
                      !n.evaluateConditions(o, t) ||
                      (i.length && !n.evaluateConditions(i, t))
                      ? { accepted: !1, reason: "quest-conditions-not-met" }
                      : ((d.completedStageIds = l(e).map((e) => e.id)),
                        t.performedActionIds.includes(r) ||
                          t.performedActionIds.push(r),
                        T(e, d, t, s),
                        { accepted: !0, result: { questId: e.id } });
                  },
                );
          }
          if ("connect" === o) return G(s.connectionId);
          if ("archive-record" === o) {
            const e = s.archiveRecordId || s.recordId;
            return N(
              "archive-record-viewed",
              { recordId: e, hotspotId: s.id },
              (t) => (
                t.viewedArchiveRecordIds.includes(e) ||
                  t.viewedArchiveRecordIds.push(e),
                t.performedActionIds.includes(r) ||
                  t.performedActionIds.push(r),
                { accepted: !0, result: { recordId: e } }
              ),
            );
          }
          if ("listen" === o)
            return N(
              "clue-acknowledged",
              { hotspotId: s.id },
              (e) => (
                e.heardHotspotIds.includes(s.id) ||
                  e.heardHotspotIds.push(s.id),
                e.performedActionIds.includes(r) ||
                  e.performedActionIds.push(r),
                {
                  accepted: !0,
                  result: { response: s.response || s.description || "" },
                }
              ),
            );
          if ("operate" === o && (s.mechanismId || s.mechanismInputId)) {
            const e = (h.world.mechanisms || []).find(
                (e) => e.id === s.mechanismId,
              ),
              t = e?.inputs?.find(
                (e) => e.id === s.mechanismInputId && e.hotspotId === s.id,
              ),
              n = e?.dimensions?.find((e) => e.id === t?.dimensionId);
            if (!e || !t || !n) return M("mechanism-input-unavailable");
            const o = R(e, w),
              i = !o.values[n.id],
              d = { ...o.values, [n.id]: i },
              c = e.states.find((e) =>
                Object.entries(e.when || {}).every(([e, t]) => d[e] === t),
              );
            return o.stateId && c
              ? N(
                  "machine-operated",
                  {
                    hotspotId: s.id,
                    mechanismId: e.id,
                    inputId: t.id,
                    dimensionId: n.id,
                    fromStateId: o.stateId,
                    toStateId: c.id,
                    value: i,
                  },
                  (d, a) => (
                    (d.flags[n.flagId] = i),
                    d.performedActionIds.includes(r) ||
                      d.performedActionIds.push(r),
                    k(
                      d,
                      "machine-mechanism-transition",
                      {
                        mechanismId: e.id,
                        inputId: t.id,
                        dimensionId: n.id,
                        fromStateId: o.stateId,
                        toStateId: c.id,
                        value: i,
                      },
                      a,
                    ),
                    {
                      accepted: !0,
                      result: {
                        mechanismId: e.id,
                        inputId: t.id,
                        dimensionId: n.id,
                        fromStateId: o.stateId,
                        stateId: c.id,
                        stateLabel: c.label,
                        value: i,
                        response: i
                          ? s.onText || s.response || ""
                          : s.offText || s.response || "",
                        flagId: n.flagId,
                      },
                    }
                  ),
                )
              : M("mechanism-state-unresolved");
          }
          return "operate" === o
            ? N("machine-operated", { hotspotId: s.id }, (e) => {
                if (s.flagId) {
                  const t = Object.prototype.hasOwnProperty.call(s, "flagValue")
                    ? Boolean(s.flagValue)
                    : !Boolean(e.flags[s.flagId]);
                  e.flags[s.flagId] = t;
                }
                return (
                  e.performedActionIds.includes(r) ||
                    e.performedActionIds.push(r),
                  {
                    accepted: !0,
                    result: {
                      response: s.response || "",
                      flagId: s.flagId || null,
                    },
                  }
                );
              })
            : N(
                "action-performed",
                { actionId: r, hotspotId: s.id },
                (e) => (
                  e.performedActionIds.includes(r) ||
                    e.performedActionIds.push(r),
                  {
                    accepted: !0,
                    result: { response: s.response || s.description || "" },
                  }
                ),
              );
        },
        viewArchiveRecord: function (e) {
          const t = d(e);
          return t && (h.world.archiveRecordIds || []).includes(t)
            ? w.viewedArchiveRecordIds.includes(t)
              ? {
                  accepted: !0,
                  reason: null,
                  snapshot: C(),
                  result: { recordId: t, alreadyViewed: !0 },
                }
              : N(
                  "archive-record-viewed",
                  { recordId: t, source: "archive-viewer" },
                  (e) => (
                    e.viewedArchiveRecordIds.includes(t) ||
                      e.viewedArchiveRecordIds.push(t),
                    { accepted: !0, result: { recordId: t } }
                  ),
                )
            : M("unknown-archive-record");
        },
        connectArchiveRecords: G,
        recordImpression: function (e) {
          const n = d(e);
          return n
            ? n.length > t.NOTE_TEXT_LIMIT
              ? M("impression-too-long")
              : N("impression-recorded", {}, (e, t) => {
                  const s = L(
                    e,
                    {
                      text: n,
                      kind: "visitor-impression",
                      truthLayer: "interpretive",
                      sourceRecordIds: [],
                    },
                    t,
                  );
                  return s
                    ? {
                        accepted: !0,
                        result: {
                          entryId: s.id,
                          message: "Field impression recorded in this browser.",
                        },
                      }
                    : { accepted: !1, reason: "impression-not-recorded" };
                })
            : M("empty-impression");
        },
        save: function () {
          if (j) return M("save-from-newer-version-read-only");
          const e = E(w);
          return e.ok
            ? (x({
                type: "save-written",
                detail: {},
                events: [
                  { type: "save-written", detail: { savedAt: w.savedAt } },
                ],
              }),
              { accepted: !0, reason: null, snapshot: C() })
            : M(e.reason || "storage-unavailable");
        },
        exportSave: function () {
          if (S) {
            const e = JSON.parse(S);
            return "string" == typeof e.raw ? e.raw : S;
          }
          return s.exportSave(w, f, I(), h);
        },
        importSave: function (e) {
          if (j) return M("save-from-newer-version-read-only");
          const t = s.importSave(e, m, h, I());
          return t.ok
            ? ((w = t.state),
              Array.isArray(w.confirmedArchiveConnectionIds) ||
                (w.confirmedArchiveConnectionIds = []),
              x({
                type: "save-imported",
                detail: {},
                events: [{ type: "save-imported", detail: {} }],
              }),
              {
                accepted: !0,
                reason: null,
                snapshot: C(),
                result: { migrated: Boolean(t.migrated) },
              })
            : M(t.reason || "save-import-rejected");
        },
        reset: function () {
          const e = s.reset(m);
          return e.ok
            ? ((w = t.createInitialState(h, I())),
              (j = !1),
              (S = null),
              x({
                type: "game-reset",
                detail: {},
                events: [{ type: "game-reset", detail: {} }],
              }),
              { accepted: !0, reason: null, snapshot: C() })
            : M(e.reason);
        },
      });
    },
    validateDefinition: p,
  });
})("undefined" != typeof window ? window : globalThis);
