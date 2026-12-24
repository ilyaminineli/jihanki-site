/* Read-only compatibility preview for the staged M12 place migration. */
import { isFactualPlaceAssignment } from "./m12-schema.mjs";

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
export function buildLegacyEventPlaceProjection({
  events,
  placeEntities,
  placeAssignments,
}) {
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
