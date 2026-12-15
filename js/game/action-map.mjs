export const CABINET_GAME_ACTIONS = Object.freeze(
  [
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
      accessibleName:
        "COMPARE — Compare the relevant objects or archive records",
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
      accessibleName:
        "CONTEXT — Open the Pocket, Field Notebook and scene tools",
    },
    {
      id: "return",
      label: "RETURN",
      glyph: "threshold",
      accessibleName:
        "RETURN — Go back one level in the current machine context",
    },
  ].map((e) => Object.freeze({ ...e })),
);
function e(e, n) {
  return (e?.scenes || []).find((e) => e?.id === n) || null;
}
function n(e) {
  return Array.isArray(e?.spots)
    ? e.spots
    : Array.isArray(e?.hotspots)
      ? e.hotspots
      : [];
}
function t(e, t) {
  return n(e).find((e) => e?.cabinetAction === t) || null;
}
function r(e, t) {
  return (
    (t &&
      n(e).find(
        (e) =>
          "archive-record" === (e.action || e.type) &&
          String(e.archiveRecordId || e.recordId || "") === String(t),
      )) ||
    null
  );
}
function o(e, n) {
  return { id: e, kind: "unavailable", reason: n };
}
function i(e = {}) {
  return new Set(e.viewedArchiveRecordIds || []);
}
function s(e, n) {
  return (e && n.find((n) => (n.endpointRecordIds || []).includes(e))) || null;
}
function c(e, c, a) {
  const d = c.snapshot || {},
    l = c.world || {},
    u = i(d),
    h = (function (e = {}, n = {}, t = null) {
      const r = new Set(e.confirmedArchiveConnectionIds || []),
        o = Array.isArray(t?.archiveConnectionIds)
          ? new Set(t.archiveConnectionIds)
          : null;
      return (n.archiveConnections || []).filter(
        (e) => (!o || o.has(e.id)) && !r.has(e.id),
      );
    })(d, l, a),
    p = h[0] || null,
    f = c.focusedRecordId || null;
  if ("inspect" === e) {
    const n = s(f, h)
        ? f
        : (function (e, n) {
            return (e?.endpointRecordIds || []).find((e) => !n.has(e)) || null;
          })(p, u),
      t = r(a, n);
    return t
      ? { id: e, kind: "hotspot", target: t.id }
      : o(e, "There are no unread source records in this investigation.");
  }
  if ("follow" === e) {
    const n = s(f, h);
    if (!n)
      return o(
        e,
        "Open a source record first. FOLLOW continues to the next record in its active connection.",
      );
    const t = n.endpointRecordIds || [],
      i = t.indexOf(f),
      c = r(a, i >= 0 ? t[i + 1] : null);
    return c
      ? { id: e, kind: "hotspot", target: c.id }
      : o(e, "The current source has no further record in this connection.");
  }
  if ("compare" === e) {
    const t =
      s(f, h) ||
      h.find((e) => {
        const n = e.endpointRecordIds || [];
        return n.length > 0 && n.every((e) => u.has(e));
      }) ||
      null;
    if (!t)
      return o(
        e,
        h.length
          ? "Open the sources for either relationship first. COMPARE preserves the relationship connected to your current source."
          : "All available archive relationships in this investigation have been recorded.",
      );
    if ((t.endpointRecordIds || []).filter((e) => !u.has(e)).length)
      return o(
        e,
        "This relationship is not ready to preserve. Its own source evidence is still incomplete.",
      );
    const r = (function (e, t) {
      return (
        (t &&
          n(e).find(
            (e) =>
              "connect" === (e.action || e.type) &&
              String(e.connectionId || "") === String(t),
          )) ||
        null
      );
    })(a, t.id);
    return r
      ? { id: e, kind: "hotspot", target: r.id }
      : o(e, "This archive relationship has no authored connection action.");
  }
  if ("listen" === e) {
    const n = t(a, "listen");
    return n
      ? { id: e, kind: "hotspot", target: n.id }
      : o(e, "This investigation has no listening action.");
  }
  return null;
}
function a(e, n) {
  return (
    Array.isArray(e?.inventory)
      ? e.inventory
      : Array.isArray(e?.inventoryObjectIds)
        ? e.inventoryObjectIds
        : []
  ).some((e) => String("object" == typeof e && e ? e.id : e) === String(n));
}
function d(t) {
  const r = e(t.world, t.sceneId || "cabinet-forecourt");
  if (!r) return [];
  const o = t.snapshot || {},
    i = o.flags || {},
    s = new Set(o.usedSpotIds || []),
    c = n(r),
    d = [];
  for (const e of c) {
    if ("use" !== (e.action || e.type)) continue;
    const n = e.requiredObjectId || e.objectId;
    if (!n) continue;
    const t = a(o, n),
      r = s.has(e.id);
    d.push({
      target: e.id,
      kind: "object",
      label: String(e.shortLabel || e.label || e.id).toUpperCase(),
      accessibleName: e.accessibleName || e.label || e.id,
      disabled: !t || r,
      reason: t
        ? r
          ? e.usedText || "This object has already been used here."
          : ""
        : e.missingObjectText || "Retrieve the required object first.",
    });
  }
  for (const e of t.world?.mechanisms || [])
    for (const n of e.inputs || []) {
      const t = c.find((e) => e.id === n.hotspotId),
        r = (e.dimensions || []).find((e) => e.id === n.dimensionId);
      if (!t || !r || "operate" !== (t.action || t.type)) continue;
      const o = Object.fromEntries(
          (e.dimensions || []).map((e) => [
            e.id,
            "boolean" == typeof i[e.flagId]
              ? i[e.flagId]
              : Boolean(e.initialValue),
          ]),
        ),
        s = o[r.id],
        a = (e.states || []).find((e) =>
          Object.entries(e.when || {}).every(([e, n]) => o[e] === n),
        );
      d.push({
        target: t.id,
        kind: "mechanism",
        mechanismId: e.id,
        inputId: n.id,
        label: String(t.shortLabel || t.label || t.id).toUpperCase(),
        accessibleName: t.accessibleName || t.label || t.id,
        disabled: "toggle" !== n.operation,
        reason:
          [
            r.contextLabel && (s ? r.onLabel : r.offLabel)
              ? "CURRENT " +
                r.contextLabel.toUpperCase() +
                " / " +
                (s ? r.onLabel : r.offLabel)
              : "",
            (s ? t.onText : t.offText) || a?.label || "",
            "toggle" !== n.operation
              ? "This mechanism input is not supported by the current cabinet controls."
              : "",
          ]
            .filter(Boolean)
            .join(" — ") || "Current mechanism state is available.",
      });
    }
  return d;
}
export function resolveCabinetGameAction(n, r = {}) {
  if (!CABINET_GAME_ACTIONS.find((e) => e.id === n))
    return o(String(n || ""), "Unknown cabinet action.");
  const s = r.sceneId || "cabinet-forecourt",
    a = e(r.world, s),
    l = r.currentPanel || null,
    u = r.panelReturnPanel || null;
  if ("context" === n)
    return "context" === l
      ? { id: n, kind: "noop" }
      : {
          id: n,
          kind: "panel",
          panel: "context",
          tools: d({ ...r, sceneId: s }),
        };
  if ("return" === n) {
    if (l)
      return u
        ? { id: n, kind: "return-panel", panel: u }
        : { id: n, kind: "return-scene" };
    const e = t(a, "return");
    return e
      ? { id: n, kind: "hotspot", target: e.id }
      : o(
          n,
          "There is no in-world return action here. Use physical HOME to leave JIHANKI.",
        );
  }
  if ("locate" === n)
    return {
      id: n,
      kind: "locate",
      mode: "geography",
      focusRecordId: r.focusedRecordId || null,
    };
  if ("preserve" === n) {
    const e = (function (e) {
      const n = e.snapshot || {},
        t = e.world || {},
        r = e.focusedRecordId || null,
        o = new Set(t.archiveRecordIds || []);
      if (r && o.has(r)) return r;
      const s = i(n);
      return (
        (t.archiveConnections || [])
          .flatMap((e) => e.endpointRecordIds || [])
          .find((e) => s.has(e)) ||
        t.entryArchiveRecordId ||
        null
      );
    })(r);
    return e
      ? { id: n, kind: "preserve", recordId: e, storage: "visitor-museum" }
      : o(n, "There is no related archive record to preserve yet.");
  }
  if (l) return o(n, "Open a scene before using this action.");
  if ("ordered-archive-connections" === a?.actionModel) {
    const e = c(n, r, a);
    if (e) return e;
  }
  const h = t(a, n);
  return h
    ? { id: n, kind: "hotspot", target: h.id }
    : "follow" === n && r.world?.entryArchiveRecordId
      ? {
          id: n,
          kind: "archive-record",
          recordId: r.world.entryArchiveRecordId,
        }
      : o(n, "This action is not available in the current machine scene.");
}
const l = Object.freeze({
  "text-index": "notes",
  image: "photo",
  voicebank: "utau",
});
export function normalizeCabinetSlotCategory(e) {
  const n = String(e || "")
    .trim()
    .toLowerCase();
  return l[n] || n;
}
export function resolveCabinetSlotEvidence(e, n = {}) {
  const t = normalizeCabinetSlotCategory(e),
    r = Array.isArray(n.archiveRecords) ? n.archiveRecords : [],
    o = Array.isArray(n.world?.archiveRecordIds)
      ? n.world.archiveRecordIds.map(String)
      : [],
    i = new Map(r.map((e) => [String(e?.id || ""), e])),
    s = r.filter(
      (e) =>
        normalizeCabinetSlotCategory(
          e?.machineCategory || e?.category || e?.type,
        ) === t,
    ),
    c = new Set((n.snapshot?.viewedArchiveRecordIds || []).map(String)),
    a = o
      .map((e) => i.get(e))
      .filter(
        (e) =>
          !!e &&
          normalizeCabinetSlotCategory(
            e.machineCategory || e.category || e.type,
          ) === t,
      )
      .map((e) => ({
        id: String(e.id),
        title: String(e.title || e.id),
        read: c.has(String(e.id)),
      })),
    d = a.filter((e) => e.read).length;
  return {
    category: t,
    label: String(n.label || t.toUpperCase()),
    recordCount: s.length,
    sourceRecords: a,
    sourceCount: a.length,
    readCount: d,
    allRead: a.length > 0 && d === a.length,
  };
}
export function resolveCabinetTraceActions(e = {}) {
  return (
    Array.isArray(e?.hotspots)
      ? e.hotspots
      : Array.isArray(e?.spots)
        ? e.spots
        : []
  )
    .map((e, n) => {
      const t = e?.position || {};
      return {
        spot: e,
        index: n,
        x: Number.isFinite(Number(t.x))
          ? Math.min(96, Math.max(4, Number(t.x)))
          : 50,
        y: Number.isFinite(Number(t.y))
          ? Math.min(91, Math.max(8, Number(t.y)))
          : 50,
        order:
          Number.isInteger(e?.traceOrder) && e.traceOrder >= 0
            ? e.traceOrder
            : Number.POSITIVE_INFINITY,
      };
    })
    .sort(
      (e, n) =>
        e.order - n.order || e.x - n.x || e.y - n.y || e.index - n.index,
    )
    .slice(0, 8)
    .map(({ spot: e }) => e);
}
export function resolveCabinetTraceLabel(e = {}) {
  const n = e.shortLabel || e.label || e.id || "TRACE";
  return String(n).trim().replace(/\\s+/g, " ").toUpperCase();
}
export function resolveCabinetTraceSymbol(e = {}) {
  return "string" == typeof e.symbol ? e.symbol : "";
}
