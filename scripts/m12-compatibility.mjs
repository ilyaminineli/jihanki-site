/* Read-only compatibility preview for the staged M12 place migration. */
import { getMappableRouteSegments, isFactualPlaceAssignment } from "./m12-schema.mjs";

const normalizeLabel = (value) =>
  String(value ?? "")
    .normalize("NFKC")
    .trim()
    .toLocaleLowerCase();

function asMap(value) {
  if (value instanceof Map) return value;
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return new Map(Object.entries(value));
  }
  throw new TypeError("Expected a Map or object keyed by archive record ID.");
}

function labelsFor(place) {
  return [
    place.name,
    ...(Array.isArray(place.names) ? place.names.map((entry) => entry?.value) : []),
  ].filter((value) => typeof value === "string" && value.trim());
}

/**
 * Build a copy of the legacy name-based geography projection.
 * Existing legacy arrays remain the baseline for records and places not yet
 * migrated. Only confirmed documentary target assignments are applied.
 * This function never mutates archive records, target stores or legacy arrays.
 */
export function buildLegacyGeographyProjection({
  records,
  baselineLocationsByRecordId,
  placeEntities,
  placeAssignments,
}) {
  if (!Array.isArray(records)) throw new TypeError("records must be an array.");
  if (!Array.isArray(placeEntities?.places)) {
    throw new TypeError("placeEntities.places must be an array.");
  }
  if (!Array.isArray(placeAssignments?.assignments)) {
    throw new TypeError("placeAssignments.assignments must be an array.");
  }

  const baseline = asMap(baselineLocationsByRecordId);
  const placeById = new Map(placeEntities.places.map((place) => [place.id, place]));
  const assignmentsByRecord = new Map();
  const diagnostics = [];
  const appliedAssignmentIds = [];

  for (const item of placeAssignments.assignments) {
    if (item?.subject?.type !== "archive-record" || !isFactualPlaceAssignment(item)) continue;
    const recordId = item.subject.id;
    if (!assignmentsByRecord.has(recordId)) assignmentsByRecord.set(recordId, []);
    assignmentsByRecord.get(recordId).push(item);
  }

  const knownRecordIds = new Set(Array.from(records, (record) => record?.id));
  for (const recordId of assignmentsByRecord.keys()) {
    if (!knownRecordIds.has(recordId)) {
      diagnostics.push({
        code: "M12_COMPAT_RECORD_UNRESOLVED",
        subjectId: recordId,
      });
    }
  }

  const projectedRecords = Array.from(records, (record) => {
    const baseLocations = baseline.get(record?.id);
    if (!Array.isArray(baseLocations)) {
      throw new TypeError("Missing legacy geography baseline for " + record?.id + ".");
    }
    const locations = [...baseLocations];
    const appliedPlaces = new Set();

    for (const item of assignmentsByRecord.get(record.id) || []) {
      const place = placeById.get(item.placeId);
      if (!place) {
        diagnostics.push({
          code: "M12_COMPAT_PLACE_UNRESOLVED",
          assignmentId: item.id,
          placeId: item.placeId,
        });
        continue;
      }
      if (appliedPlaces.has(place.id)) continue;

      const aliases = new Set(labelsFor(place).map(normalizeLabel));
      const matches = [];
      locations.forEach((label, index) => {
        if (aliases.has(normalizeLabel(label))) matches.push(index);
      });

      if (matches.length > 1) {
        diagnostics.push({
          code: "M12_COMPAT_ALIAS_AMBIGUOUS",
          assignmentId: item.id,
          recordId: record.id,
          matchingIndexes: matches,
        });
        continue;
      }

      if (matches.length === 1) {
        locations[matches[0]] = place.name;
      } else {
        locations.push(place.name);
      }

      appliedPlaces.add(place.id);
      appliedAssignmentIds.push(item.id);
    }

    return { id: record.id, locations };
  });

  const counts = new Map();
  for (const record of projectedRecords) {
    for (const name of record.locations) {
      counts.set(name, (counts.get(name) || 0) + 1);
    }
  }
  const places = [...counts.entries()]
    .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
    .map(([name, count]) => ({ name, count }));

  return {
    records: projectedRecords,
    places,
    appliedAssignmentIds,
    diagnostics,
  };
}

/**
 * Build a read-only compatibility view of legacy event place labels from the
 * confirmed target assignment store. Legacy event rows remain authoritative
 * until every downstream consumer has parity evidence.
 */
export function buildLegacyEventPlaceProjection({ events, placeEntities, placeAssignments }) {
  if (!Array.isArray(events)) throw new TypeError("events must be an array.");
  if (!Array.isArray(placeEntities?.places)) {
    throw new TypeError("placeEntities.places must be an array.");
  }
  if (!Array.isArray(placeAssignments?.assignments)) {
    throw new TypeError("placeAssignments.assignments must be an array.");
  }

  const eventById = new Map(events.map((event) => [event.id, event]));
  const placeById = new Map(placeEntities.places.map((place) => [place.id, place]));
  const assignmentsByEvent = new Map();
  const diagnostics = [];
  const appliedAssignmentIds = [];

  for (const assignment of placeAssignments.assignments) {
    if (assignment?.subject?.type !== "event" || !isFactualPlaceAssignment(assignment)) continue;
    const eventId = assignment.subject.id;
    if (!eventById.has(eventId)) {
      diagnostics.push({ code: "M12_COMPAT_EVENT_UNRESOLVED", subjectId: eventId });
      continue;
    }
    const place = placeById.get(assignment.placeId);
    if (!place) {
      diagnostics.push({
        code: "M12_COMPAT_PLACE_UNRESOLVED",
        assignmentId: assignment.id,
        placeId: assignment.placeId,
      });
      continue;
    }
    if (!assignmentsByEvent.has(eventId)) assignmentsByEvent.set(eventId, []);
    assignmentsByEvent.get(eventId).push({ assignment, place });
  }

  const projectedEvents = events.map((event) => {
    const targetPlaceIds = (assignmentsByEvent.get(event.id) || []).map(({ assignment, place }) => {
      appliedAssignmentIds.push(assignment.id);
      return place.name;
    });
    const legacyPlaceIds = Array.isArray(event.placeIds) ? event.placeIds : [];
    if (
      targetPlaceIds.length !== legacyPlaceIds.length ||
      targetPlaceIds.some((name, index) => name !== legacyPlaceIds[index])
    ) {
      diagnostics.push({
        code: "M12_COMPAT_EVENT_PLACE_PARITY",
        eventId: event.id,
        legacyPlaceIds: [...legacyPlaceIds],
        targetPlaceIds,
      });
    }
    return { id: event.id, placeIds: targetPlaceIds };
  });

  return { events: projectedEvents, appliedAssignmentIds, diagnostics };
}


/**
 * Project target event/day membership into the legacy dailyChapterIds field.
 * Event rows remain the baseline owner for all other fields during migration.
 * A target event is applied only when every referenced document is a valid day
 * chapter; journey documents and partial memberships are never coerced.
 */
export function buildLegacyEventDayProjection({ events, targetEvents, documents }) {
  if (!Array.isArray(events)) throw new TypeError("events must be an array.");
  if (!Array.isArray(targetEvents)) throw new TypeError("targetEvents must be an array.");
  if (!Array.isArray(documents)) throw new TypeError("documents must be an array.");

  const legacyById = new Map(events.map((event) => [event.id, event]));
  const documentById = new Map(documents.map((document) => [document.id, document]));
  const diagnostics = [];
  const appliedEventIds = [];
  const seenTargetIds = new Set();
  const projectedMemberships = new Map();

  for (const target of targetEvents) {
    if (!target || typeof target.id !== "string" || !target.id.trim()) {
      diagnostics.push({ code: "M12_COMPAT_EVENT_ID_INVALID", eventId: target?.id ?? null });
      continue;
    }
    if (seenTargetIds.has(target.id)) {
      diagnostics.push({ code: "M12_COMPAT_EVENT_DUPLICATE", eventId: target.id });
      continue;
    }
    seenTargetIds.add(target.id);
    if (!legacyById.has(target.id)) {
      diagnostics.push({ code: "M12_COMPAT_EVENT_UNRESOLVED", eventId: target.id });
      continue;
    }
    if (!Array.isArray(target.dayChapterIds) ||
        new Set(target.dayChapterIds).size !== target.dayChapterIds.length ||
        target.dayChapterIds.some((id) => typeof id !== "string" || !id.trim())) {
      diagnostics.push({ code: "M12_COMPAT_EVENT_DAY_REFERENCES_INVALID", eventId: target.id });
      continue;
    }

    const invalidDay = target.dayChapterIds.find((id) => {
      const document = documentById.get(id);
      return !document ||
        document.documentType !== "travel-diary" ||
        document.temporalScope !== "day" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(document.date || "");
    });
    if (invalidDay !== undefined) {
      diagnostics.push({
        code: "M12_COMPAT_EVENT_DAY_UNRESOLVED",
        eventId: target.id,
        dayChapterId: invalidDay,
      });
      continue;
    }
    projectedMemberships.set(target.id, [...target.dayChapterIds]);
    appliedEventIds.push(target.id);
  }

  const projectedEvents = events.map((event) => ({
    ...event,
    ...(projectedMemberships.has(event.id)
      ? { dailyChapterIds: projectedMemberships.get(event.id) }
      : {}),
  }));
  return { events: projectedEvents, appliedEventIds, diagnostics };
}

/**
 * Project stable-ID place edges back into the legacy name-based relationship
 * shape. Unresolved endpoints are reported and never guessed from partial text.
 */
export function buildLegacyPlaceLinkProjection({ placeEntities, placeLinkGraph }) {
  if (!Array.isArray(placeEntities?.places)) throw new TypeError("placeEntities.places must be an array.");
  if (!Array.isArray(placeLinkGraph?.links)) throw new TypeError("placeLinkGraph.links must be an array.");
  const placeById = new Map(placeEntities.places.map((place) => [place.id, place]));
  const diagnostics = [];
  const links = [];
  for (const [index, link] of placeLinkGraph.links.entries()) {
    const from = placeById.get(link?.fromPlaceId);
    const to = placeById.get(link?.toPlaceId);
    if (!from || !to) {
      diagnostics.push({
        code: "M12_COMPAT_PLACE_LINK_ENDPOINT_UNRESOLVED",
        index,
        fromPlaceId: link?.fromPlaceId ?? null,
        toPlaceId: link?.toPlaceId ?? null,
      });
      continue;
    }
    links.push({ ...link, from: from.name, to: to.name });
    delete links[links.length - 1].fromPlaceId;
    delete links[links.length - 1].toPlaceId;
  }
  return { links, diagnostics };
}

/**
 * Project target route stops back to the legacy ordered-name shape.
 * A route is emitted only when every stop resolves through its own confirmed
 * route-stop assignment. Map lines are derived exclusively from measured,
 * source-backed segment geometry; stop order alone never creates a line.
 */
export function buildLegacyTrailProjection({ routes, placeEntities, placeAssignments, locationObservations }) {
  if (!Array.isArray(routes?.routes)) throw new TypeError("routes.routes must be an array.");
  if (!Array.isArray(placeEntities?.places)) throw new TypeError("placeEntities.places must be an array.");
  if (!Array.isArray(placeAssignments?.assignments)) throw new TypeError("placeAssignments.assignments must be an array.");
  const placeById = new Map(placeEntities.places.map((place) => [place.id, place]));
  const assignmentById = new Map(placeAssignments.assignments.map((item) => [item.id, item]));
  const observationById = new Map((locationObservations?.observations || []).map((item) => [item.id, item]));
  const diagnostics = [];
  const projectedRoutes = [];
  const appliedRouteIds = [];

  for (const route of routes.routes) {
    const orderedStops = [...(Array.isArray(route?.stops) ? route.stops : [])]
      .sort((left, right) => left.order - right.order);
    const stopLabels = [];
    let complete = orderedStops.length >= 2;
    for (const stop of orderedStops) {
      const assignment = assignmentById.get(stop.placeAssignmentId);
      const place = placeById.get(assignment?.placeId);
      const validSubject =
        assignment?.subject?.type === "route-stop" &&
        assignment.subject.routeId === route.id &&
        assignment.subject.stopId === stop.id;
      if (!assignment || assignment.status !== "confirmed" || !place || !validSubject) {
        complete = false;
        diagnostics.push({
          code: "M12_COMPAT_ROUTE_STOP_UNRESOLVED",
          routeId: route.id,
          stopId: stop.id,
          assignmentId: stop.placeAssignmentId ?? null,
        });
        continue;
      }
      stopLabels.push(place.name);
    }
    if (!complete || stopLabels.length !== orderedStops.length) continue;
    const { segments = [], ...legacyRoute } = route;
    const hasMeasuredGeometry = getMappableRouteSegments({ segments }).some((segment) => {
      const geometry = segment.geometry;
      const observations = geometry.sourceObservationIds.map((id) => observationById.get(id));
      return observations.every((observation) =>
        observation &&
        ["track-point", "surveyed-point"].includes(observation.kind) &&
        observation.subject?.type === "route-segment" &&
        observation.subject.routeId === route.id &&
        observation.subject.segmentId === segment.id
      ) && geometry.coordinates.every((coordinate) =>
        observations.some((observation) =>
          observation.longitude === coordinate[0] && observation.latitude === coordinate[1]
        )
      );
    });
    projectedRoutes.push({ ...legacyRoute, stops: stopLabels, mapLine: hasMeasuredGeometry });
    appliedRouteIds.push(route.id);
  }
  return { routes: projectedRoutes, appliedRouteIds, diagnostics };
}
