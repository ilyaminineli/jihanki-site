!(function () {
  "use strict";
  const e = window.JIHANKI_RELATIONSHIP_DATA || {},
    r = e.recordLinks,
    d = e.placeLinks,
    t = e.trails;
  if (!r || !Array.isArray(d) || !Array.isArray(t))
    throw new Error(
      "JIHANKI relationship definitions must load before js/relationships.js",
    );
  function a() {
    return (
      window.JIHANKI_ARCHIVE_CATALOGUE?.all?.() || window.JIHANKI_ARCHIVE || []
    );
  }
  function s(e) {
    return (
      window.JIHANKI_ARCHIVE_CATALOGUE?.get?.(e) ||
      a().find((r) => r.id === e) ||
      null
    );
  }
  function i(e) {
    return Array.isArray(e?.metadata?.related) ? e.metadata.related : [];
  }
  function n(e) {
    if (!e) return [];
    const d = new Map();
    return (
      (function (e) {
        const d = r[e?.id] || [],
          t = i(e).map((e) => ({
            id: e,
            kind: "related-record",
            label: "RELATED RECORD",
            origin: "metadata",
          })),
          a = new Set();
        return [...d, ...t]
          .filter(
            (r) =>
              !(
                !r.id ||
                r.id === e?.id ||
                a.has(r.id) ||
                !s(r.id) ||
                (a.add(r.id), 0)
              ),
          )
          .map((r) => {
            const d = "metadata" === r.origin ? "metadata" : "curated",
              t = { ...r, item: s(r.id), origin: d };
            return (
              "metadata" === d
                ? ((t.direction = "unspecified"), (t.recordIds = [e.id, r.id]))
                : ((t.direction = "outgoing"),
                  (t.fromRecordId = e.id),
                  (t.toRecordId = r.id)),
              t
            );
          });
      })(e).forEach((e) => d.set(e.id, e)),
      Object.entries(r).forEach(([r, t]) => {
        const a = t.find((r) => r.id === e.id),
          i = a && s(r);
        i &&
          !d.has(i.id) &&
          d.set(i.id, {
            id: i.id,
            item: i,
            kind: a.kind,
            label: a.label,
            origin: "curated",
            direction: "incoming",
            fromRecordId: r,
            toRecordId: e.id,
          });
      }),
      a().forEach((r) => {
        i(r).includes(e.id) &&
          !d.has(r.id) &&
          d.set(r.id, {
            id: r.id,
            item: r,
            kind: "related-record",
            label: "RELATED RECORD",
            origin: "metadata",
            direction: "unspecified",
            recordIds: [r.id, e.id],
          });
      }),
      [...d.values()]
    );
  }
  function o(e) {
    return n(e)
      .map((e) => e.item)
      .filter(Boolean);
  }
  function c(e) {
    return Array.isArray(e)
      ? e.map((e) => ({
          ...e,
          recordIds: Array.isArray(e.recordIds) ? e.recordIds.slice() : [],
          sourceIds: Array.isArray(e.sourceIds) ? e.sourceIds.slice() : [],
          documentIds: Array.isArray(e.documentIds)
            ? e.documentIds.slice()
            : [],
          placeIds: Array.isArray(e.placeIds) ? e.placeIds.slice() : [],
          supports: Array.isArray(e.supports) ? e.supports.slice() : [],
          limitations: Array.isArray(e.limitations)
            ? e.limitations.slice()
            : [],
        }))
      : [];
  }
  function l(e) {
    return e && "object" == typeof e
      ? { ...e, gaps: Array.isArray(e.gaps) ? e.gaps.slice() : [] }
      : e || null;
  }
  function u() {
    return t.map((e) => ({
      ...e,
      stops: Array.isArray(e.stops) ? e.stops.slice() : [],
      photoIds: Array.isArray(e.photoIds) ? e.photoIds.slice() : [],
      stages: Array.isArray(e.stages) ? e.stages.map((e) => ({ ...e })) : [],
      evidence: c(e.evidence),
      uncertainty: l(e.uncertainty),
    }));
  }
  function I() {
    return (
      Array.isArray(window.JIHANKI_EVENT_DATA?.events)
        ? window.JIHANKI_EVENT_DATA.events
        : []
    ).map((e) => ({
      ...e,
      sourceIds: Array.isArray(e.sourceIds) ? e.sourceIds.slice() : [],
      placeIds: Array.isArray(e.placeIds) ? e.placeIds.slice() : [],
      dailyChapterIds: Array.isArray(e.dailyChapterIds)
        ? e.dailyChapterIds.slice()
        : Array.isArray(e.dayIds)
          ? e.dayIds.slice()
          : [],
      dayIds: Array.isArray(e.dayIds) ? e.dayIds.slice() : [],
      documentIds: Array.isArray(e.documentIds) ? e.documentIds.slice() : [],
      excludedRecordIds: Array.isArray(e.excludedRecordIds)
        ? e.excludedRecordIds.slice()
        : [],
      sourceDateConflict: e.sourceDateConflict
        ? { ...e.sourceDateConflict }
        : null,
      sourceDocuments: Array.isArray(e.sourceDocuments)
        ? e.sourceDocuments.map((e) => ({
            ...e,
            supports: Array.isArray(e.supports) ? e.supports.slice() : [],
            limitations: Array.isArray(e.limitations)
              ? e.limitations.slice()
              : [],
          }))
        : [],
      date: e.date && "object" == typeof e.date ? { ...e.date } : e.date,
      uncertainty: l(e.uncertainty),
      notes: Array.isArray(e.notes) ? e.notes.slice() : [],
    }));
  }
  function p() {
    return d.map((e) => ({ ...e, evidence: c(e.evidence) }));
  }
  window.JIHANKI_RELATIONSHIPS = {
    links: n,
    related: o,
    placeEdges: function () {
      return d.slice();
    },
    placeLinksFor: function (e) {
      const r = window.JIHANKI_GEOGRAPHY?.locations(e) || [];
      return d.filter((e) => r.includes(e.from) || r.includes(e.to));
    },
    placeEvidence: p,
    eventEvidence: I,
    trails: u,
    validateEvidenceReferences: function () {
      const e = I(),
        r = u(),
        d = p(),
        t = new Set(a().map((e) => e.id)),
        s = new Set(
          window.JIHANKI_GEOGRAPHY?.places?.().map((e) => e.name) || [],
        ),
        i = window.JIHANKI_DOCUMENTS?.entries?.() || [],
        n = new Set(window.JIHANKI_DOCUMENTS?.ids?.() || i.map((e) => e.id)),
        o = new Set(
          i
            .filter(
              (e) =>
                "travel-diary" === e.documentType ||
                String(e.id || "").startsWith("daily-"),
            )
            .map((e) => e.id),
        ),
        c = e.flatMap((e) => [
          ...(e.documentIds || []),
          ...(e.sourceDocuments || []).map((e) => e.documentId).filter(Boolean),
        ]),
        l = r.flatMap((e) =>
          (e.evidence || []).map((r) => ({ trailId: e.id, entry: r })),
        ),
        m = d.flatMap((e) =>
          (e.evidence || []).map((r) => ({
            edge: e.from + " → " + e.to,
            entry: r,
          })),
        );
      return {
        unresolvedEventRecords: e
          .filter((e) => e.archiveRecordId && !t.has(e.archiveRecordId))
          .map((e) => ({ eventId: e.id, recordId: e.archiveRecordId })),
        unresolvedEventSources: e.flatMap((e) =>
          e.sourceIds
            .filter((e) => !t.has(e))
            .map((r) => ({ eventId: e.id, sourceId: r })),
        ),
        unresolvedEventExclusions: e.flatMap((e) =>
          e.excludedRecordIds
            .filter((e) => !t.has(e))
            .map((r) => ({ eventId: e.id, recordId: r })),
        ),
        unresolvedEventPlaces: e.flatMap((e) =>
          e.placeIds
            .filter((e) => !s.has(e))
            .map((r) => ({ eventId: e.id, placeId: r })),
        ),
        unresolvedEventDocuments: e.flatMap((e) =>
          [
            ...new Set(
              c.filter(
                (r) =>
                  e.documentIds.includes(r) ||
                  (e.sourceDocuments || []).some((e) => e.documentId === r),
              ),
            ),
          ]
            .filter((e) => !n.has(e))
            .map((r) => ({ eventId: e.id, documentId: r })),
        ),
        unresolvedEventDailyChapters: e.flatMap((e) =>
          e.dailyChapterIds
            .filter((e) => !o.has(e))
            .map((r) => ({ eventId: e.id, dailyChapterId: r })),
        ),
        unresolvedRouteSources: l.flatMap(({ trailId: e, entry: r }) =>
          [...(r.recordIds || []), ...(r.sourceIds || [])]
            .filter((e) => !t.has(e))
            .map((r) => ({ trailId: e, sourceId: r })),
        ),
        unresolvedRouteDocuments: l.flatMap(({ trailId: e, entry: r }) =>
          (r.documentIds || [])
            .filter((e) => !n.has(e))
            .map((r) => ({ trailId: e, documentId: r })),
        ),
        unresolvedRoutePlaces: [
          ...r.flatMap((e) =>
            e.stops
              .filter((e) => !s.has(e))
              .map((r) => ({ trailId: e.id, placeId: r, reference: "stop" })),
          ),
          ...l.flatMap(({ trailId: e, entry: r }) =>
            (r.placeIds || [])
              .filter((e) => !s.has(e))
              .map((r) => ({ trailId: e, placeId: r, reference: "evidence" })),
          ),
        ],
        unresolvedPlaceEvidenceDocuments: m.flatMap(({ edge: e, entry: r }) =>
          (r.documentIds || [])
            .filter((e) => !n.has(e))
            .map((r) => ({ edge: e, documentId: r })),
        ),
        unresolvedPlaceEvidenceRecords: m.flatMap(({ edge: e, entry: r }) =>
          (r.recordIds || [])
            .filter((e) => !t.has(e))
            .map((r) => ({ edge: e, recordId: r })),
        ),
      };
    },
    validate: function () {
      const e = new Set(a().map((e) => e.id)),
        t = Object.keys(r).filter((r) => !e.has(r)),
        s = [],
        n = [],
        o = [];
      Object.entries(r).forEach(([r, d]) => {
        const t = new Set();
        d.forEach((d) => {
          (e.has(d.id) || s.push({ from: r, to: d.id, source: "curated" }),
            d.id === r && o.push({ from: r, to: d.id, source: "curated" }),
            t.has(d.id) && n.push({ from: r, to: d.id, source: "curated" }),
            t.add(d.id));
        });
      });
      const c = [],
        l = [];
      a().forEach((r) => {
        const d = new Set();
        i(r).forEach((t) => {
          (e.has(t) || s.push({ from: r.id, to: t, source: "metadata" }),
            t === r.id && l.push({ from: r.id, to: t, source: "metadata" }),
            d.has(t) && c.push({ from: r.id, to: t, source: "metadata" }),
            d.add(t));
        });
      });
      const u = new Set(
          window.JIHANKI_GEOGRAPHY?.places().map((e) => e.name) || [],
        ),
        I = d.filter((e) => !u.has(e.from) || !u.has(e.to)),
        p = new Set(),
        m = [];
      return (
        d.forEach((e) => {
          const r = [e.from, e.to, e.kind].join("|");
          (p.has(r) && m.push({ from: e.from, to: e.to, kind: e.kind }),
            p.add(r));
        }),
        {
          unresolvedSources: t,
          unresolvedTargets: s,
          unresolvedPlaces: I,
          duplicateEdges: n,
          selfLinks: o,
          duplicateMetadataEdges: c,
          selfMetadataLinks: l,
          duplicatePlaceEdges: m,
        }
      );
    },
    forId(e) {
      const r = s(e);
      return r ? o(r) : [];
    },
    linkDefinitions: r,
  };
})();
