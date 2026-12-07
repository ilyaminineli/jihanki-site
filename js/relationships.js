/* Typed relationship query/validation API. Authored data lives in data/relationships/. */
(function () {
  "use strict";
  const definitions = window.JIHANKI_RELATIONSHIP_DATA || {};
  const LINKS = definitions.recordLinks;
  const PLACE_LINKS = definitions.placeLinks;
  const TRAILS = definitions.trails;
  if (!LINKS || !Array.isArray(PLACE_LINKS) || !Array.isArray(TRAILS)) {
    throw new Error(
      "JIHANKI relationship definitions must load before js/relationships.js",
    );
  }

  function allRecords() {
    return (
      window.JIHANKI_ARCHIVE_CATALOGUE?.all?.() || window.JIHANKI_ARCHIVE || []
    );
  }
  function byId(id) {
    return (
      window.JIHANKI_ARCHIVE_CATALOGUE?.get?.(id) ||
      allRecords().find((record) => record.id === id) ||
      null
    );
  }
  function metadataIds(item) {
    return Array.isArray(item?.metadata?.related) ? item.metadata.related : [];
  }
  function explicitLinks(item) {
    const manual = LINKS[item?.id] || [];
    const automatic = metadataIds(item).map((id) => ({
      id,
      kind: "related-record",
      label: "RELATED RECORD",
      origin: "metadata",
    }));
    const seen = new Set();
    return [...manual, ...automatic]
      .filter((link) => {
        if (
          !link.id ||
          link.id === item?.id ||
          seen.has(link.id) ||
          !byId(link.id)
        )
          return false;
        seen.add(link.id);
        return true;
      })
      .map((link) => {
        const origin = link.origin === "metadata" ? "metadata" : "curated";
        const result = { ...link, item: byId(link.id), origin };
        if (origin === "metadata") {
          result.direction = "unspecified";
          result.recordIds = [item.id, link.id];
        } else {
          result.direction = "outgoing";
          result.fromRecordId = item.id;
          result.toRecordId = link.id;
        }
        return result;
      });
  }
  function links(item) {
    if (!item) return [];
    const merged = new Map();
    explicitLinks(item).forEach((link) => merged.set(link.id, link));
    Object.entries(LINKS).forEach(([sourceId, targets]) => {
      const match = targets.find((target) => target.id === item.id);
      const source = match && byId(sourceId);
      if (source && !merged.has(source.id))
        merged.set(source.id, {
          id: source.id,
          item: source,
          kind: match.kind,
          label: match.label,
          origin: "curated",
          direction: "incoming",
          fromRecordId: sourceId,
          toRecordId: item.id,
        });
    });
    allRecords().forEach((candidate) => {
      if (
        metadataIds(candidate).includes(item.id) &&
        !merged.has(candidate.id)
      ) {
        merged.set(candidate.id, {
          id: candidate.id,
          item: candidate,
          kind: "related-record",
          label: "RELATED RECORD",
          origin: "metadata",
          direction: "unspecified",
          recordIds: [candidate.id, item.id],
        });
      }
    });
    return [...merged.values()];
  }
  function related(item) {
    return links(item)
      .map((link) => link.item)
      .filter(Boolean);
  }
  function placeEdges() {
    return PLACE_LINKS.slice();
  }
  function placeLinksFor(item) {
    const places = window.JIHANKI_GEOGRAPHY?.locations(item) || [];
    return PLACE_LINKS.filter(
      (edge) => places.includes(edge.from) || places.includes(edge.to),
    );
  }
  function trails() {
    return TRAILS.map((trail) => ({
      ...trail,
      stops: Array.isArray(trail.stops) ? trail.stops.slice() : [],
      evidence: Array.isArray(trail.evidence) ? trail.evidence.map((entry) => ({ ...entry })) : [],
    }));
  }
  function eventEvidence() {
    const entries = Array.isArray(window.JIHANKI_EVENT_DATA?.events) ? window.JIHANKI_EVENT_DATA.events : [];
    return entries.map((event) => ({
      ...event,
      sourceIds: Array.isArray(event.sourceIds) ? event.sourceIds.slice() : [],
      placeIds: Array.isArray(event.placeIds) ? event.placeIds.slice() : [],
      dayIds: Array.isArray(event.dayIds) ? event.dayIds.slice() : [],
      documentIds: Array.isArray(event.documentIds) ? event.documentIds.slice() : [],
      date: event.date && typeof event.date === "object" ? { ...event.date } : event.date,
    }));
  }
  function placeEvidence() {
    return PLACE_LINKS.map((edge) => ({
      ...edge,
      evidence: Array.isArray(edge.evidence) ? edge.evidence.map((entry) => ({ ...entry })) : [],
    }));
  }
  function validateEvidenceReferences() {
    const events = eventEvidence();
    const recordIds = new Set(allRecords().map((record) => record.id));
    const placeNames = new Set(window.JIHANKI_GEOGRAPHY?.places?.().map((place) => place.name) || []);
    return {
      unresolvedEventSources: events.flatMap((event) => event.sourceIds.filter((id) => !recordIds.has(id)).map((id) => ({ eventId: event.id, sourceId: id }))),
      unresolvedEventPlaces: events.flatMap((event) => event.placeIds.filter((id) => !placeNames.has(id)).map((id) => ({ eventId: event.id, placeId: id }))),
      unresolvedEventDocuments: events.flatMap((event) => (event.documentIds || []).filter((id) => !window.JIHANKI_DOCUMENTS?.get?.(id) && !window.JIHANKI_EVENT_DOCUMENTS?.get?.(id)).map((id) => ({ eventId: event.id, documentId: id }))),
      unresolvedRouteSources: TRAILS.flatMap((trail) => (trail.evidence || []).flatMap((entry) => (entry.sourceIds || []).filter((id) => !recordIds.has(id)).map((id) => ({ trailId: trail.id, sourceId: id })))),
    };
  }
  function validate() {
    const ids = new Set(allRecords().map((record) => record.id));
    const unresolvedSources = Object.keys(LINKS).filter((id) => !ids.has(id));
    const unresolvedTargets = [];
    const duplicateEdges = [],
      selfLinks = [];
    Object.entries(LINKS).forEach(([from, targets]) => {
      const seen = new Set();
      targets.forEach((link) => {
        if (!ids.has(link.id))
          unresolvedTargets.push({ from, to: link.id, source: "curated" });
        if (link.id === from)
          selfLinks.push({ from, to: link.id, source: "curated" });
        if (seen.has(link.id))
          duplicateEdges.push({ from, to: link.id, source: "curated" });
        seen.add(link.id);
      });
    });
    const duplicateMetadataEdges = [],
      selfMetadataLinks = [];
    allRecords().forEach((item) => {
      const seen = new Set();
      metadataIds(item).forEach((to) => {
        if (!ids.has(to))
          unresolvedTargets.push({ from: item.id, to, source: "metadata" });
        if (to === item.id)
          selfMetadataLinks.push({ from: item.id, to, source: "metadata" });
        if (seen.has(to))
          duplicateMetadataEdges.push({
            from: item.id,
            to,
            source: "metadata",
          });
        seen.add(to);
      });
    });
    const knownPlaces = new Set(
      window.JIHANKI_GEOGRAPHY?.places().map((place) => place.name) || [],
    );
    const unresolvedPlaces = PLACE_LINKS.filter(
      (edge) => !knownPlaces.has(edge.from) || !knownPlaces.has(edge.to),
    );
    const placeEdgeKeys = new Set(),
      duplicatePlaceEdges = [];
    PLACE_LINKS.forEach((edge) => {
      const key = [edge.from, edge.to, edge.kind].join("|");
      if (placeEdgeKeys.has(key))
        duplicatePlaceEdges.push({
          from: edge.from,
          to: edge.to,
          kind: edge.kind,
        });
      placeEdgeKeys.add(key);
    });
    return {
      unresolvedSources,
      unresolvedTargets,
      unresolvedPlaces,
      duplicateEdges,
      selfLinks,
      duplicateMetadataEdges,
      selfMetadataLinks,
      duplicatePlaceEdges,
    };
  }
  window.JIHANKI_RELATIONSHIPS = {
    links,
    related,
    placeEdges,
    placeLinksFor,
    placeEvidence,
    eventEvidence,
    trails,
    validateEvidenceReferences,
    validate,
    forId(id) {
      const item = byId(id);
      return item ? related(item) : [];
    },
    linkDefinitions: LINKS,
  };
})();
