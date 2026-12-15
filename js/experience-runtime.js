!(function (e) {
  "use strict";
  const r = Object.freeze({
    "machine.open-record-connections": Object.freeze({
      persistence: "none",
      returnContext: "source-record",
      execute({ record: r }) {
        const n = e.JIHANKI_MACHINE;
        return "function" != typeof n?.openAtlasFromRecord
          ? { accepted: !1, reason: "machine-handler-unavailable" }
          : n.openAtlasFromRecord(
              "constellations",
              { recordId: r.id, focusRecordId: r.id },
              r.id,
            );
      },
    }),
    "machine.open-record-atlas-view": Object.freeze({
      persistence: "none",
      returnContext: "source-record",
      execute({ record: r, affordance: t }) {
        const a = t?.view;
        if ("territory" !== a && "chronicle" !== a)
          return { accepted: !1, reason: "unsupported-atlas-view" };
        const i = e.JIHANKI_MACHINE;
        if ("function" != typeof i?.openAtlasFromRecord)
          return { accepted: !1, reason: "machine-handler-unavailable" };
        const o = { recordId: r.id, focusRecordId: r.id };
        if ("territory" === a) {
          const e = n(r);
          if (!e)
            return { accepted: !1, reason: "no-reviewed-place-membership" };
          o.place = e;
        }
        return i.openAtlasFromRecord(a, o, r.id);
      },
    }),
  });
  function n(r) {
    const n = e.JIHANKI_GEOGRAPHY,
      t = n?.locations?.(r) || [],
      a = new Set(
        (n?.places?.() || [])
          .map((e) => String(e?.name || "").trim())
          .filter(Boolean),
      );
    return (
      t.map((e) => String(e || "").trim()).find((e) => e && a.has(e)) || null
    );
  }
  const t = Object.freeze({
      "record-has-relationships": ({ record: r }) =>
        (e.JIHANKI_RELATIONSHIPS?.links?.(r) || []).length
          ? { available: !0 }
          : { available: !1, reason: "no-source-relationships" },
      "record-has-place": ({ record: e }) =>
        n(e)
          ? { available: !0 }
          : { available: !1, reason: "no-reviewed-place-membership" },
      "record-has-date"({ record: r }) {
        const n = e.JIHANKI_TEMPORAL?.parseDate?.(r?.date);
        return n
          ? { available: !0 }
          : { available: !1, reason: "no-parseable-catalogue-date" };
      },
      "archive-view-available"({ record: r, affordance: n }) {
        const t = e.JIHANKI_MACHINE,
          a = n?.view || "constellations",
          i = t?.canOpenAtlasFromRecord?.(a, r?.id);
        return i?.available
          ? { available: !0 }
          : { available: !1, reason: i?.reason || "archive-view-unavailable" };
      },
    }),
    a = new Set(["id", "entity", "affordances"]),
    i = new Set(["kind", "id"]),
    o = new Set([
      "id",
      "label",
      "description",
      "handlerId",
      "preconditions",
      "unavailableText",
      "persistence",
      "returnContext",
      "view",
    ]),
    s = (e) =>
      String(e ?? "").replace(
        /[&<>"']/g,
        (e) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;",
          })[e],
      );
  function c(r = e.JIHANKI_EXPERIENCE_PROFILES) {
    return r && Array.isArray(r.profiles) ? r.profiles : [];
  }
  function d(r) {
    return (
      e.JIHANKI_ARCHIVE_CATALOGUE?.get?.(r) ||
      (e.JIHANKI_ARCHIVE || []).find((e) => String(e.id) === String(r)) ||
      null
    );
  }
  function l(e) {
    return c().filter(
      (r) => "record" === r?.entity?.kind && String(r.entity.id) === String(e),
    );
  }
  function p(e) {
    const r = d(e);
    return r
      ? l(e).flatMap((e) =>
          (e.affordances || []).map((n) => {
            const a = (n.preconditions || [])
              .map((e) =>
                t[e]
                  ? t[e]({ record: r, affordance: n })
                  : { available: !1, reason: "unknown-precondition" },
              )
              .find((e) => !e.available);
            return {
              profileId: e.id,
              entityId: r.id,
              id: n.id,
              label: n.label,
              description: n.description,
              handlerId: n.handlerId,
              view: n.view || null,
              unavailableText: n.unavailableText,
              available: !a,
              reason: a?.reason || null,
            };
          }),
        )
      : [];
  }
  e.JIHANKI_EXPERIENCE = Object.freeze({
    schemaVersion: 1,
    handlerIds: Object.freeze(Object.keys(r).sort()),
    preconditionIds: Object.freeze(Object.keys(t).sort()),
    validateProfiles: function (e, n) {
      const s = [];
      if (!e || "object" != typeof e || Array.isArray(e))
        return ["experience profiles must be an object"];
      if (
        (1 !== e.schemaVersion &&
          s.push("experience profiles schemaVersion must be 1"),
        !Array.isArray(e.profiles))
      )
        return (s.push("experience profiles must contain a profiles array"), s);
      const c = new Set(),
        d = new Set();
      return (
        e.profiles.forEach((e, l) => {
          const p = "profiles[" + l + "]";
          if (!e || "object" != typeof e || Array.isArray(e))
            return void s.push(p + " must be an object");
          for (const r of Object.keys(e))
            a.has(r) || s.push(p + " has unsupported field " + r);
          "string" == typeof e.id && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id)
            ? c.has(e.id)
              ? s.push(p + ".id is duplicated")
              : c.add(e.id)
            : s.push(p + ".id is invalid");
          const f = e.entity;
          if (!f || "object" != typeof f || Array.isArray(f))
            s.push(p + ".entity must be a typed reference");
          else {
            for (const e of Object.keys(f))
              i.has(e) || s.push(p + ".entity has unsupported field " + e);
            "record" === f.kind && "string" == typeof f.id && f.id.trim()
              ? (d.has(f.id) && s.push(p + ".entity has more than one profile"),
                d.add(f.id),
                n &&
                  !n.has(f.id) &&
                  s.push(p + " references missing archive record " + f.id))
              : s.push(p + ".entity must reference a canonical record ID");
          }
          if (
            !Array.isArray(e.affordances) ||
            e.affordances.length < 1 ||
            e.affordances.length > 8
          )
            return void s.push(
              p + ".affordances must contain between 1 and 8 entries",
            );
          const u = new Set();
          e.affordances.forEach((e, n) => {
            const a = p + ".affordances[" + n + "]";
            if (!e || "object" != typeof e || Array.isArray(e))
              return void s.push(a + " must be an object");
            for (const r of Object.keys(e))
              o.has(r) || s.push(a + " has unsupported field " + r);
            "string" == typeof e.id && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id)
              ? u.has(e.id)
                ? s.push(a + ".id is duplicated in its profile")
                : u.add(e.id)
              : s.push(a + ".id is invalid");
            for (const r of ["label", "description", "unavailableText"])
              ("string" == typeof e[r] && e[r].trim()) ||
                s.push(a + "." + r + " is required");
            const i = r[e.handlerId];
            if (
              (i
                ? (e.persistence !== i.persistence &&
                    s.push(a + ".persistence does not match its handler"),
                  e.returnContext !== i.returnContext &&
                    s.push(a + ".returnContext does not match its handler"))
                : s.push(a + ".handlerId is not registered"),
              "machine.open-record-atlas-view" === e.handlerId
                ? "territory" !== e.view &&
                  "chronicle" !== e.view &&
                  s.push(
                    a +
                      ".view must be territory or chronicle for the Atlas-view handler",
                  )
                : null != e.view &&
                  s.push(
                    a + ".view is only supported by the Atlas-view handler",
                  ),
              Array.isArray(e.preconditions))
            ) {
              const r = new Set();
              for (const n of e.preconditions)
                (t[n] || s.push(a + " has unknown precondition " + String(n)),
                  r.has(n) && s.push(a + " repeats precondition " + String(n)),
                  r.add(n));
            } else s.push(a + ".preconditions must be an array");
          });
        }),
        s
      );
    },
    profilesForRecord: l,
    resolveAffordances: p,
    renderForRecord: function (e) {
      const r = p(e);
      return r.length
        ? '<section class="archive-experience-actions" aria-label="Contextual archive actions"><span class="archive-experience-actions__eyebrow">CONTEXTUAL ACTION</span><div class="archive-experience-actions__list">' +
            r
              .map((e) => {
                const r =
                  "experience-description-" + s(e.profileId) + "-" + s(e.id);
                return (
                  '<button type="button" class="archive-experience-action" data-experience-action data-experience-profile="' +
                  s(e.profileId) +
                  '" data-experience-affordance="' +
                  s(e.id) +
                  '" data-experience-record="' +
                  s(e.entityId) +
                  '" data-experience-unavailable-reason="' +
                  s(e.reason || "") +
                  '" aria-describedby="' +
                  r +
                  '"' +
                  (e.available ? "" : " disabled") +
                  '><span class="archive-experience-action-label">' +
                  s(e.label) +
                  '</span><small id="' +
                  r +
                  '" class="archive-experience-action-description">' +
                  s(e.available ? e.description : e.unavailableText) +
                  "</small></button>"
                );
              })
              .join("") +
            "</div></section>"
        : "";
    },
    execute: function (n, t, a) {
      const i = c().find((e) => e.id === n);
      if (!i || "record" !== i.entity?.kind)
        return { accepted: !1, reason: "profile-not-found" };
      if (String(i.entity.id) !== String(a))
        return { accepted: !1, reason: "profile-entity-mismatch" };
      const o = (i.affordances || []).find((e) => e.id === t);
      if (!o) return { accepted: !1, reason: "affordance-not-found" };
      const s = d(a);
      if (!s) return { accepted: !1, reason: "record-not-found" };
      const l = p(a).find((e) => e.profileId === n && e.id === t);
      if (!l?.available)
        return {
          accepted: !1,
          reason: l?.reason || "precondition-not-met",
          message: o.unavailableText,
        };
      const f = r[o.handlerId];
      if (!f) return { accepted: !1, reason: "handler-not-registered" };
      const u = f.execute({ record: s, profile: i, affordance: o });
      return u?.accepted
        ? (e.JIHANKI_EVENTS?.record?.("experience-affordance-used", {
            profileId: n,
            affordanceId: t,
            entityKind: "record",
            entityId: s.id,
            handlerId: o.handlerId,
            persistence: o.persistence,
            view: o.view || null,
          }),
          { accepted: !0, reason: null })
        : u || { accepted: !1, reason: "handler-rejected" };
    },
  });
})(window);
