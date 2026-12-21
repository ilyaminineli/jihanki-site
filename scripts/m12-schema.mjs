/* M12 target-model validation. Pure, deterministic and independent of production data. */

const PLACE_KINDS = new Set([
  "country",
  "region",
  "administrative-area",
  "city",
  "locality",
  "district",
  "venue",
  "site",
  "natural-feature",
  "transport-node",
  "corridor",
]);
const PLACE_STATUSES = new Set(["active", "superseded", "withdrawn"]);
const ASSIGNMENT_ROLES = new Set([
  "captured-at",
  "depicts",
  "event-venue",
  "event-area",
  "context-only",
  "origin",
  "destination",
  "visited-stop",
]);
const SPATIAL_PRECISIONS = new Set([
  "coordinate",
  "site",
  "venue",
  "district",
  "locality",
  "city",
  "region",
  "country",
  "unknown",
]);
const TRUTH_LAYERS = new Set([
  "documentary",
  "recollection",
  "supported-inference",
  "uncertain",
  "interpretive",
]);
const REVIEW_STATUSES = new Set([
  "confirmed",
  "candidate",
  "unresolved",
  "rejected",
]);
const DATE_SEMANTICS = new Set([
  "event-occurrence",
  "media-capture",
  "filename-label",
  "inscription",
  "document-authored",
  "imported",
]);
const DATE_PRECISIONS = new Set(["minute", "day", "month", "year"]);
const OBSERVATION_KINDS = new Set([
  "exif-gps",
  "track-point",
  "surveyed-point",
]);
const ROUTE_STOP_ROLES = new Set([
  "origin",
  "visit",
  "transfer",
  "destination",
]);
const EVIDENCE_SOURCE_TYPES = new Set([
  "archive-record",
  "document",
  "location-observation",
  "event",
  "place-assignment",
]);

const isObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);
const nonEmptyString = (value) =>
  typeof value === "string" && value.trim().length > 0;
const stringArray = (value) =>
  Array.isArray(value) && value.every(nonEmptyString);
const uniqueStrings = (value) =>
  stringArray(value) && new Set(value).size === value.length;
const normalizedLabel = (value) =>
  String(value || "")
    .normalize("NFKC")
    .trim()
    .toLocaleLowerCase();

function checkStore(store, version, key, path, add) {
  if (!isObject(store)) {
    add("M12_STORE_REQUIRED", path, "Expected a schema-versioned object.");
    return [];
  }
  if (store.schemaVersion !== version) {
    add(
      "M12_STORE_VERSION",
      path + ".schemaVersion",
      "Expected schemaVersion " + version + ".",
    );
  }
  if (!Array.isArray(store[key])) {
    add("M12_STORE_COLLECTION", path + "." + key, "Expected an array.");
    return [];
  }
  return store[key];
}

function collectById(items, path, add) {
  const map = new Map();
  items.forEach((item, index) => {
    const itemPath = path + "[" + index + "]";
    if (!isObject(item) || !nonEmptyString(item.id)) {
      add(
        "M12_ID_INVALID",
        itemPath + ".id",
        "Expected a non-empty stable ID.",
      );
      return;
    }
    if (map.has(item.id)) {
      add(
        "M12_ID_DUPLICATE",
        itemPath + ".id",
        "Duplicate ID: " + item.id + ".",
      );
      return;
    }
    map.set(item.id, item);
  });
  return map;
}

function isLeapYear(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

function validCalendarDate(year, month, day) {
  if (!Number.isInteger(year) || year < 1 || year > 9999) return false;
  if (!Number.isInteger(month) || month < 1 || month > 12) return false;
  const days = [
    31,
    isLeapYear(year) ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];
  return Number.isInteger(day) && day >= 1 && day <= days[month - 1];
}

function parsePointValue(value, precision) {
  if (typeof value !== "string") return null;
  let match;
  if (precision === "year" && (match = /^(\d{4})$/.exec(value))) {
    const year = Number(match[1]);
    return year >= 1 ? { year, month: 1, day: 1, minute: 0 } : null;
  }
  if (precision === "month" && (match = /^(\d{4})-(\d{2})$/.exec(value))) {
    const year = Number(match[1]),
      month = Number(match[2]);
    return validCalendarDate(year, month, 1)
      ? { year, month, day: 1, minute: 0 }
      : null;
  }
  if (
    precision === "day" &&
    (match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value))
  ) {
    const year = Number(match[1]),
      month = Number(match[2]),
      day = Number(match[3]);
    return validCalendarDate(year, month, day)
      ? { year, month, day, minute: 0 }
      : null;
  }
  if (
    precision === "minute" &&
    (match =
      /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(Z|([+-])(\d{2}):(\d{2}))?$/.exec(
        value,
      ))
  ) {
    const year = Number(match[1]),
      month = Number(match[2]),
      day = Number(match[3]);
    const hour = Number(match[4]),
      minute = Number(match[5]);
    const offsetHour = match[8] === undefined ? 0 : Number(match[8]);
    const offsetMinute = match[9] === undefined ? 0 : Number(match[9]);
    if (
      !validCalendarDate(year, month, day) ||
      hour > 23 ||
      minute > 59 ||
      offsetHour > 14 ||
      offsetMinute > 59 ||
      (offsetHour === 14 && offsetMinute !== 0)
    )
      return null;
    const offsetMinutes = match[6]
      ? (match[7] === "-" ? -1 : 1) * (offsetHour * 60 + offsetMinute)
      : null;
    return {
      year,
      month,
      day,
      minute: hour * 60 + minute,
      offsetMinutes,
    };
  }
  return null;
}

function daysFromCivil(year, month, day) {
  const adjustedYear = year - (month <= 2 ? 1 : 0);
  const era = Math.floor(adjustedYear / 400);
  const yearOfEra = adjustedYear - era * 400;
  const adjustedMonth = month + (month > 2 ? -3 : 9);
  const dayOfYear = Math.floor((153 * adjustedMonth + 2) / 5) + day - 1;
  const dayOfEra =
    yearOfEra * 365 +
    Math.floor(yearOfEra / 4) -
    Math.floor(yearOfEra / 100) +
    dayOfYear;
  return era * 146097 + dayOfEra;
}

function compareCivilPoints(left, right) {
  const hasLeftOffset =
    left.offsetMinutes !== null && left.offsetMinutes !== undefined;
  const hasRightOffset =
    right.offsetMinutes !== null && right.offsetMinutes !== undefined;
  if (hasLeftOffset !== hasRightOffset) return null;
  if (hasLeftOffset && hasRightOffset) {
    const leftUtc =
      daysFromCivil(left.year, left.month, left.day) * 1440 +
      left.minute -
      left.offsetMinutes;
    const rightUtc =
      daysFromCivil(right.year, right.month, right.day) * 1440 +
      right.minute -
      right.offsetMinutes;
    return leftUtc - rightUtc;
  }
  const a = [left.year, left.month, left.day, left.minute];
  const b = [right.year, right.month, right.day, right.minute];
  for (let index = 0; index < a.length; index += 1) {
    if (a[index] !== b[index]) return a[index] - b[index];
  }
  return 0;
}

function validateDateClaim(claim, path, add, evidenceCheck) {
  if (!isObject(claim)) {
    add("M12_DATE_CLAIM_REQUIRED", path, "Expected a tagged date claim.");
    return;
  }
  const kind = claim.kind;
  if (!["point", "period", "interval", "unknown"].includes(kind)) {
    add(
      "M12_DATE_KIND",
      path + ".kind",
      "Expected point, period, interval or unknown.",
    );
    return;
  }
  if (!DATE_SEMANTICS.has(claim.semantics)) {
    add(
      "M12_DATE_SEMANTICS",
      path + ".semantics",
      "Unsupported date semantics.",
    );
  }
  if (!TRUTH_LAYERS.has(claim.truthLayer)) {
    add(
      "M12_DATE_TRUTH_LAYER",
      path + ".truthLayer",
      "Unsupported truth layer.",
    );
  }
  if (!REVIEW_STATUSES.has(claim.status)) {
    add("M12_DATE_STATUS", path + ".status", "Unsupported review status.");
  }

  if (kind === "point") {
    if (!DATE_PRECISIONS.has(claim.precision)) {
      add(
        "M12_DATE_PRECISION",
        path + ".precision",
        "Unsupported point precision.",
      );
    } else if (!parsePointValue(claim.value, claim.precision)) {
      add(
        "M12_DATE_POINT_VALUE_INVALID",
        path + ".value",
        "Point value is not a real calendar value matching its precision.",
      );
    }
  } else if (kind === "period") {
    if (!["month", "year"].includes(claim.precision)) {
      add(
        "M12_DATE_PERIOD_PRECISION",
        path + ".precision",
        "Periods require month or year precision.",
      );
    } else if (!parsePointValue(claim.value, claim.precision)) {
      add(
        "M12_DATE_PERIOD_VALUE_INVALID",
        path + ".value",
        "Period value must be YYYY-MM for month or YYYY for year precision.",
      );
    }
  } else if (kind === "interval") {
    if (claim.endpoints !== "inclusive") {
      add(
        "M12_DATE_INTERVAL_ENDPOINTS",
        path + ".endpoints",
        "Interval endpoints must be explicitly inclusive.",
      );
    }
    const validEndpoint = (endpoint, endpointPath, isEnd) => {
      if (
        !isObject(endpoint) ||
        !["day", "minute"].includes(endpoint.precision)
      ) {
        add(
          "M12_DATE_INTERVAL_ENDPOINT",
          endpointPath,
          "Interval endpoints require a source-supported day or minute value.",
        );
        return null;
      }
      const parsed = parsePointValue(endpoint.value, endpoint.precision);
      if (!parsed) {
        add(
          "M12_DATE_INTERVAL_VALUE_INVALID",
          endpointPath + ".value",
          "Interval endpoint is not a real calendar value matching its precision.",
        );
      } else if (endpoint.precision === "day") {
        // Inclusive day bounds cover the full calendar day.
        parsed.minute = isEnd ? 1439 : 0;
      }
      return parsed;
    };
    const start = validEndpoint(claim.start, path + ".start", false);
    const end = validEndpoint(claim.end, path + ".end", true);
    if (start && end) {
      const comparison = compareCivilPoints(start, end);
      if (comparison === null) {
        add(
          "M12_DATE_INTERVAL_TIMEZONE_MISMATCH",
          path,
          "Interval endpoints must both carry explicit timezone offsets or both remain timezone-unspecified.",
        );
      } else if (comparison > 0) {
        add(
          "M12_DATE_INTERVAL_REVERSED",
          path,
          "Interval end precedes its start.",
        );
      }
    }
  } else {
    if (!nonEmptyString(claim.reason)) {
      add(
        "M12_DATE_UNKNOWN_REASON",
        path + ".reason",
        "Unknown dates require an explicit reason.",
      );
    }
    if (
      claim.value !== undefined ||
      claim.start !== undefined ||
      claim.end !== undefined
    ) {
      add(
        "M12_DATE_UNKNOWN_HAS_VALUE",
        path,
        "Unknown dates cannot carry a point or interval value.",
      );
    }
    if (claim.truthLayer !== "uncertain" || claim.status !== "unresolved") {
      add(
        "M12_DATE_UNKNOWN_STATUS",
        path,
        "Unknown dates must use truthLayer uncertain and status unresolved.",
      );
    }
  }

  if (kind !== "unknown") {
    if (!Array.isArray(claim.evidence) || claim.evidence.length === 0) {
      add(
        "M12_DATE_EVIDENCE_REQUIRED",
        path + ".evidence",
        "Dated claims require source evidence.",
      );
    } else {
      claim.evidence.forEach((entry, index) =>
        evidenceCheck(entry, path + ".evidence[" + index + "]"),
      );
    }
  }
}

function validateEvidence(entry, path, add, resolveSource) {
  if (!isObject(entry)) {
    add("M12_EVIDENCE_ENTRY", path, "Evidence entries must be objects.");
    return;
  }
  if (
    !isObject(entry.source) ||
    !EVIDENCE_SOURCE_TYPES.has(entry.source.type) ||
    !nonEmptyString(entry.source.id)
  ) {
    add(
      "M12_EVIDENCE_SOURCE",
      path + ".source",
      "Evidence requires a typed source reference.",
    );
  } else if (!resolveSource(entry.source.type, entry.source.id)) {
    add(
      "M12_EVIDENCE_SOURCE_UNRESOLVED",
      path + ".source",
      "Evidence source does not resolve: " +
        entry.source.type +
        "/" +
        entry.source.id +
        ".",
    );
  }
  if (!uniqueStrings(entry.supports) || entry.supports.length === 0) {
    add(
      "M12_EVIDENCE_SUPPORTS",
      path + ".supports",
      "Evidence must name one or more supported claims.",
    );
  }
  if (!nonEmptyString(entry.provenance)) {
    add(
      "M12_EVIDENCE_PROVENANCE",
      path + ".provenance",
      "Evidence requires a provenance statement.",
    );
  }
  if (!stringArray(entry.limitations)) {
    add(
      "M12_EVIDENCE_LIMITATIONS",
      path + ".limitations",
      "Evidence limitations must be an explicit string array; use [] when none are known.",
    );
  }
}

function isDayChapter(document) {
  if (
    !isObject(document) ||
    document.documentType !== "travel-diary" ||
    document.temporalScope !== "day"
  )
    return false;
  return Boolean(parsePointValue(document.date, "day"));
}

function validSubject(subject, archiveIds, documentMap, eventMap, routeMap) {
  if (!isObject(subject) || !nonEmptyString(subject.type)) return false;
  if (subject.type === "archive-record") return archiveIds.has(subject.id);
  if (subject.type === "event") return eventMap.has(subject.id);
  if (subject.type === "day-chapter")
    return isDayChapter(documentMap.get(subject.id));
  if (subject.type === "route-stop") {
    const route = routeMap.get(subject.routeId);
    return Boolean(route?.stops?.some((stop) => stop.id === subject.stopId));
  }
  return false;
}

function checkUniqueReferenceArray(values, path, add, known, code, label) {
  if (!Array.isArray(values)) {
    add(
      "M12_REFERENCE_ARRAY",
      path,
      "Expected an array of " + label + " references.",
    );
    return;
  }
  const seen = new Set();
  values.forEach((id, index) => {
    if (!nonEmptyString(id)) {
      add(
        "M12_REFERENCE_ID",
        path + "[" + index + "]",
        "Reference IDs must be non-empty strings.",
      );
    } else if (seen.has(id)) {
      add(
        "M12_REFERENCE_DUPLICATE",
        path + "[" + index + "]",
        "Duplicate reference: " + id + ".",
      );
    } else if (!known.has(id)) {
      add(
        code,
        path + "[" + index + "]",
        "Unresolved " + label + " reference: " + id + ".",
      );
    }
    seen.add(id);
  });
}

export function validateM12Contract(input) {
  const issues = [];
  const add = (code, path, message) => issues.push({ code, path, message });
  if (!isObject(input)) {
    return [
      {
        code: "M12_INPUT_OBJECT",
        path: "$",
        message: "Contract input must be an object.",
      },
    ];
  }

  const places = checkStore(input.places, 1, "places", "$.places", add);
  const assignments = checkStore(
    input.assignments,
    1,
    "assignments",
    "$.assignments",
    add,
  );
  const observations = checkStore(
    input.observations,
    1,
    "observations",
    "$.observations",
    add,
  );
  const events = checkStore(input.events, 3, "events", "$.events", add);
  const placeLinks = checkStore(
    input.placeLinks,
    2,
    "links",
    "$.placeLinks",
    add,
  );
  const routes = checkStore(input.routes, 2, "routes", "$.routes", add);

  const context = isObject(input.context) ? input.context : {};
  const archiveIds = new Set(
    Array.isArray(context.archiveRecordIds)
      ? context.archiveRecordIds.filter(nonEmptyString)
      : [],
  );
  if (!Array.isArray(context.archiveRecordIds)) {
    add(
      "M12_CONTEXT_ARCHIVE_IDS",
      "$.context.archiveRecordIds",
      "Expected synthetic or canonical archive record IDs.",
    );
  }
  const documents = Array.isArray(context.documents) ? context.documents : [];
  if (!Array.isArray(context.documents)) {
    add(
      "M12_CONTEXT_DOCUMENTS",
      "$.context.documents",
      "Expected a document reference catalogue.",
    );
  }
  const documentMap = collectById(documents, "$.context.documents", add);
  documents.forEach((document, index) => {
    if (document?.documentType === "travel-diary") {
      const path = "$.context.documents[" + index + "]";
      if (!["day", "journey"].includes(document.temporalScope)) {
        add(
          "M12_DOCUMENT_TEMPORAL_SCOPE",
          path + ".temporalScope",
          "Travel diaries require day or journey scope.",
        );
      }
      if (
        document.temporalScope === "day" &&
        !parsePointValue(document.date, "day")
      ) {
        add(
          "M12_DAY_DOCUMENT_DATE",
          path + ".date",
          "Day chapters require a real day-precision date.",
        );
      }
      if (
        document.temporalScope === "journey" &&
        !["day", "month", "year"].some((precision) =>
          parsePointValue(document.date, precision),
        )
      ) {
        add(
          "M12_JOURNEY_DOCUMENT_DATE",
          path + ".date",
          "Journey documents require a source-supported day, month or year date.",
        );
      }
    }
  });

  const placeMap = collectById(places, "$.places.places", add);
  const assignmentMap = collectById(
    assignments,
    "$.assignments.assignments",
    add,
  );
  const observationMap = collectById(
    observations,
    "$.observations.observations",
    add,
  );
  const eventMap = collectById(events, "$.events.events", add);
  const routeMap = collectById(routes, "$.routes.routes", add);

  const resolveEvidenceSource = (type, id) => {
    if (type === "archive-record") return archiveIds.has(id);
    if (type === "document") return documentMap.has(id);
    if (type === "location-observation") return observationMap.has(id);
    if (type === "event") return eventMap.has(id);
    if (type === "place-assignment") return assignmentMap.has(id);
    return false;
  };
  const evidenceCheck = (entry, path) =>
    validateEvidence(entry, path, add, resolveEvidenceSource);

  places.forEach((place, index) => {
    const path = "$.places.places[" + index + "]";
    if (!/^place-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(place?.id || "")) {
      add(
        "M12_PLACE_ID_FORMAT",
        path + ".id",
        "Place IDs must use the place-<ascii-kebab-id> namespace.",
      );
    }
    if (!nonEmptyString(place?.name))
      add("M12_PLACE_NAME", path + ".name", "Places require a preferred name.");
    if (!PLACE_KINDS.has(place?.kind))
      add("M12_PLACE_KIND", path + ".kind", "Unsupported place kind.");
    if (!PLACE_STATUSES.has(place?.status))
      add("M12_PLACE_STATUS", path + ".status", "Unsupported place status.");
    if (place?.names !== undefined) {
      if (!Array.isArray(place.names)) {
        add(
          "M12_PLACE_NAMES",
          path + ".names",
          "Alternate names must be an array.",
        );
      } else {
        place.names.forEach((name, nameIndex) => {
          const namePath = path + ".names[" + nameIndex + "]";
          if (
            !isObject(name) ||
            !nonEmptyString(name.value) ||
            !nonEmptyString(name.language) ||
            !/^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/.test(name.language) ||
            !["alternate", "historical", "transliteration"].includes(name.role)
          ) {
            add(
              "M12_PLACE_NAME_ENTRY",
              namePath,
              "Alternate names require value, a BCP 47 language tag and a supported role.",
            );
          }
        });
      }
    }
    if (place?.status === "superseded") {
      if (
        !nonEmptyString(place.replacedByPlaceId) ||
        place.replacedByPlaceId === place.id
      ) {
        add(
          "M12_PLACE_REPLACEMENT",
          path + ".replacedByPlaceId",
          "Superseded places require a different replacement place ID.",
        );
      } else if (!placeMap.has(place.replacedByPlaceId)) {
        add(
          "M12_PLACE_REPLACEMENT_UNRESOLVED",
          path + ".replacedByPlaceId",
          "Replacement place does not resolve.",
        );
      }
    }
    if (place?.spatialAnchor !== undefined && place.spatialAnchor !== null) {
      const anchor = place.spatialAnchor;
      if (
        !isObject(anchor) ||
        anchor.type !== "Point" ||
        !Array.isArray(anchor.coordinates) ||
        anchor.coordinates.length !== 2 ||
        !Number.isFinite(anchor.coordinates[0]) ||
        !Number.isFinite(anchor.coordinates[1]) ||
        anchor.coordinates[0] < -180 ||
        anchor.coordinates[0] > 180 ||
        anchor.coordinates[1] < -90 ||
        anchor.coordinates[1] > 90 ||
        !["representative", "entrance", "surveyed-point"].includes(
          anchor.anchorKind,
        )
      ) {
        add(
          "M12_PLACE_ANCHOR_INVALID",
          path + ".spatialAnchor",
          "Spatial anchors require a valid WGS 84 Point and explicit anchor kind.",
        );
      }
      if (!Array.isArray(anchor?.evidence) || anchor.evidence.length === 0) {
        add(
          "M12_PLACE_ANCHOR_EVIDENCE",
          path + ".spatialAnchor.evidence",
          "Spatial anchors require source evidence.",
        );
      } else {
        anchor.evidence.forEach((entry, evidenceIndex) =>
          evidenceCheck(
            entry,
            path + ".spatialAnchor.evidence[" + evidenceIndex + "]",
          ),
        );
      }
    }
  });

  observations.forEach((observation, index) => {
    const path = "$.observations.observations[" + index + "]";
    if (!OBSERVATION_KINDS.has(observation?.kind)) {
      add(
        "M12_OBSERVATION_KIND",
        path + ".kind",
        "Unsupported location observation kind.",
      );
    }
    const subject = observation?.subject;
    const subjectValid =
      isObject(subject) &&
      ((subject.type === "archive-record" && archiveIds.has(subject.id)) ||
        (subject.type === "route-segment" &&
          routeMap
            .get(subject.routeId)
            ?.segments?.some((segment) => segment.id === subject.segmentId)) ||
        (subject.type === "source-artifact" && nonEmptyString(subject.id)));
    if (!subjectValid)
      add(
        "M12_OBSERVATION_SUBJECT",
        path + ".subject",
        "Observation subject must resolve to an archive record, route segment or identified source artifact.",
      );
    if (
      !Number.isFinite(observation?.latitude) ||
      observation.latitude < -90 ||
      observation.latitude > 90 ||
      !Number.isFinite(observation?.longitude) ||
      observation.longitude < -180 ||
      observation.longitude > 180
    ) {
      add(
        "M12_OBSERVATION_COORDINATES",
        path,
        "Observations require finite WGS 84 latitude/longitude values in range.",
      );
    }
    for (const field of ["altitudeMeters", "horizontalAccuracyMeters"]) {
      if (
        observation?.[field] !== undefined &&
        observation[field] !== null &&
        (!Number.isFinite(observation[field]) ||
          (field === "horizontalAccuracyMeters" && observation[field] < 0))
      ) {
        add(
          "M12_OBSERVATION_MEASUREMENT",
          path + "." + field,
          "Optional measurement must be finite; accuracy cannot be negative.",
        );
      }
    }
    if (
      !isObject(observation?.source) ||
      !nonEmptyString(observation.source.artifactId) ||
      !nonEmptyString(observation.source.rowKey) ||
      !nonEmptyString(observation.source.path) ||
      !nonEmptyString(observation.source.extractor)
    ) {
      add(
        "M12_OBSERVATION_SOURCE",
        path + ".source",
        "Observations require source artifact, row locator, path and extractor provenance.",
      );
    }
    if (
      !isObject(observation?.rawValues) ||
      observation.rawValues.latitude === undefined ||
      observation.rawValues.longitude === undefined
    ) {
      add(
        "M12_OBSERVATION_RAW_VALUES",
        path + ".rawValues",
        "Original latitude and longitude source values must be preserved in rawValues.",
      );
    }
    if (
      observation?.captureTime !== undefined &&
      observation.captureTime !== null
    ) {
      validateDateClaim(
        observation.captureTime,
        path + ".captureTime",
        add,
        evidenceCheck,
      );
      if (observation.captureTime?.semantics !== "media-capture") {
        add(
          "M12_OBSERVATION_CAPTURE_SEMANTICS",
          path + ".captureTime.semantics",
          "Observation captureTime must use media-capture semantics.",
        );
      }
    }
  });

  assignments.forEach((assignment, index) => {
    const path = "$.assignments.assignments[" + index + "]";
    if (!placeMap.has(assignment?.placeId)) {
      add(
        "M12_ASSIGNMENT_PLACE_UNRESOLVED",
        path + ".placeId",
        "Assignment place ID does not resolve.",
      );
    }
    if (!ASSIGNMENT_ROLES.has(assignment?.role))
      add(
        "M12_ASSIGNMENT_ROLE",
        path + ".role",
        "Unsupported place-assignment role.",
      );
    if (!SPATIAL_PRECISIONS.has(assignment?.spatialPrecision))
      add(
        "M12_ASSIGNMENT_PRECISION",
        path + ".spatialPrecision",
        "Unsupported spatial precision.",
      );
    if (!TRUTH_LAYERS.has(assignment?.truthLayer))
      add(
        "M12_ASSIGNMENT_TRUTH_LAYER",
        path + ".truthLayer",
        "Unsupported assignment truth layer.",
      );
    if (!REVIEW_STATUSES.has(assignment?.status))
      add(
        "M12_ASSIGNMENT_STATUS",
        path + ".status",
        "Unsupported assignment review status.",
      );
    if (
      !validSubject(
        assignment?.subject,
        archiveIds,
        documentMap,
        eventMap,
        routeMap,
      )
    ) {
      add(
        "M12_ASSIGNMENT_SUBJECT_UNRESOLVED",
        path + ".subject",
        "Assignment subject does not resolve to its declared subject type.",
      );
    }
    if (
      !Array.isArray(assignment?.evidence) ||
      assignment.evidence.length === 0
    ) {
      add(
        "M12_ASSIGNMENT_EVIDENCE_REQUIRED",
        path + ".evidence",
        "Place assignments require at least one source record with provenance and limitations.",
      );
    } else {
      assignment.evidence.forEach((entry, evidenceIndex) =>
        evidenceCheck(entry, path + ".evidence[" + evidenceIndex + "]"),
      );
    }
    if (assignment?.ownerApproval !== undefined) {
      const approval = assignment.ownerApproval;
      if (
        !isObject(approval) ||
        approval.reviewer !== "project-owner" ||
        approval.decision !== "approved" ||
        !parsePointValue(approval.date, "day") ||
        !uniqueStrings(approval.scope) ||
        approval.scope.length === 0 ||
        assignment.status !== "confirmed" ||
        assignment.truthLayer !== "documentary"
      ) {
        add(
          "M12_ASSIGNMENT_OWNER_APPROVAL",
          path + ".ownerApproval",
          "Owner approval requires a project-owner approval decision, real day date, non-empty unique scope, and a confirmed documentary assignment.",
        );
      }
    }
  });

  events.forEach((event, index) => {
    const path = "$.events.events[" + index + "]";
    validateDateClaim(event?.date, path + ".date", add, evidenceCheck);
    if (
      event?.archiveRecordId !== undefined &&
      event.archiveRecordId !== null &&
      !archiveIds.has(event.archiveRecordId)
    ) {
      add(
        "M12_EVENT_ARCHIVE_RECORD",
        path + ".archiveRecordId",
        "Event archive record ID does not resolve.",
      );
    }
    checkUniqueReferenceArray(
      event?.sourceIds,
      path + ".sourceIds",
      add,
      archiveIds,
      "M12_EVENT_SOURCE_UNRESOLVED",
      "archive record",
    );
    checkUniqueReferenceArray(
      event?.documentIds,
      path + ".documentIds",
      add,
      new Set(documentMap.keys()),
      "M12_EVENT_DOCUMENT_UNRESOLVED",
      "document",
    );
    checkUniqueReferenceArray(
      event?.dayChapterIds,
      path + ".dayChapterIds",
      add,
      new Set(documentMap.keys()),
      "M12_EVENT_DAY_REFERENCE_UNRESOLVED",
      "day chapter",
    );
    (event?.dayChapterIds || []).forEach((id, dayIndex) => {
      if (documentMap.has(id) && !isDayChapter(documentMap.get(id))) {
        add(
          "M12_EVENT_DAY_REFERENCE_NOT_DAY",
          path + ".dayChapterIds[" + dayIndex + "]",
          "Event dayChapterIds must reference a day-scoped travel-diary document, not a journey or event-memory document.",
        );
      }
    });
  });

  placeLinks.forEach((link, index) => {
    const path = "$.placeLinks.links[" + index + "]";
    if (!placeMap.has(link?.fromPlaceId))
      add(
        "M12_PLACE_LINK_FROM",
        path + ".fromPlaceId",
        "Place-link source ID does not resolve.",
      );
    if (!placeMap.has(link?.toPlaceId))
      add(
        "M12_PLACE_LINK_TO",
        path + ".toPlaceId",
        "Place-link target ID does not resolve.",
      );
    if (link?.fromPlaceId === link?.toPlaceId)
      add(
        "M12_PLACE_LINK_SELF",
        path,
        "Place links cannot be self-referential.",
      );
    if (!nonEmptyString(link?.kind) || !nonEmptyString(link?.label)) {
      add(
        "M12_PLACE_LINK_LABEL",
        path,
        "Place links require a typed kind and visitor-facing label.",
      );
    }
    if (link?.evidence !== undefined) {
      if (!Array.isArray(link.evidence))
        add(
          "M12_PLACE_LINK_EVIDENCE",
          path + ".evidence",
          "Place-link evidence must be an array.",
        );
      else
        link.evidence.forEach((entry, evidenceIndex) =>
          evidenceCheck(entry, path + ".evidence[" + evidenceIndex + "]"),
        );
    }
  });
  placeLinks.forEach((link, index) => {
    const duplicate = placeLinks
      .slice(0, index)
      .some(
        (candidate) =>
          candidate?.fromPlaceId === link?.fromPlaceId &&
          candidate?.toPlaceId === link?.toPlaceId &&
          candidate?.kind === link?.kind,
      );
    if (duplicate) {
      add(
        "M12_PLACE_LINK_DUPLICATE",
        "$.placeLinks.links[" + index + "]",
        "Duplicate directed place link.",
      );
    }
  });

  routes.forEach((route, routeIndex) => {
    const path = "$.routes.routes[" + routeIndex + "]";
    if (!nonEmptyString(route?.title) || !nonEmptyString(route?.mode)) {
      add("M12_ROUTE_METADATA", path, "Routes require a title and mode.");
    }
    if (route?.date !== undefined && route.date !== null) {
      validateDateClaim(route.date, path + ".date", add, evidenceCheck);
    }
    if (route?.mapLine !== undefined) {
      add(
        "M12_ROUTE_LEGACY_MAP_LINE_FORBIDDEN",
        path + ".mapLine",
        "The target route schema does not store mapLine; line visibility is derived from validated measured segment geometry.",
      );
    }
    if (!Array.isArray(route?.stops) || route.stops.length < 2) {
      add(
        "M12_ROUTE_STOPS",
        path + ".stops",
        "Routes require at least two ordered stops.",
      );
    }
    const stopMap = new Map();
    (route?.stops || []).forEach((stop, stopIndex) => {
      const stopPath = path + ".stops[" + stopIndex + "]";
      if (!isObject(stop) || !nonEmptyString(stop.id)) {
        add(
          "M12_ROUTE_STOP_ID",
          stopPath + ".id",
          "Route stops require route-local stable IDs.",
        );
        return;
      }
      if (stopMap.has(stop.id))
        add(
          "M12_ROUTE_STOP_DUPLICATE",
          stopPath + ".id",
          "Duplicate route stop ID.",
        );
      stopMap.set(stop.id, stop);
      if (!Number.isInteger(stop.order) || stop.order < 1) {
        add(
          "M12_ROUTE_STOP_ORDER",
          stopPath + ".order",
          "Stop order must be a positive integer.",
        );
      }
      if (!ROUTE_STOP_ROLES.has(stop.role))
        add(
          "M12_ROUTE_STOP_ROLE",
          stopPath + ".role",
          "Unsupported route stop role.",
        );
      const assignment = assignmentMap.get(stop.placeAssignmentId);
      if (!assignment) {
        add(
          "M12_ROUTE_STOP_ASSIGNMENT",
          stopPath + ".placeAssignmentId",
          "Route stop requires a place assignment.",
        );
      } else if (
        assignment.subject?.type !== "route-stop" ||
        assignment.subject.routeId !== route.id ||
        assignment.subject.stopId !== stop.id
      ) {
        add(
          "M12_ROUTE_STOP_ASSIGNMENT_SUBJECT",
          stopPath + ".placeAssignmentId",
          "Stop assignment subject must point back to this route and stop ID.",
        );
      }
    });
    const orders = (route?.stops || [])
      .map((stop) => stop?.order)
      .filter(Number.isInteger)
      .sort((a, b) => a - b);
    if (
      orders.length &&
      (new Set(orders).size !== orders.length ||
        orders.some((order, index) => order !== index + 1))
    ) {
      add(
        "M12_ROUTE_STOP_ORDER_SEQUENCE",
        path + ".stops",
        "Stop orders must be unique and contiguous from 1.",
      );
    }
    if (!Array.isArray(route?.evidence) || route.evidence.length === 0) {
      add(
        "M12_ROUTE_EVIDENCE_REQUIRED",
        path + ".evidence",
        "Routes require evidence for the ordered sequence.",
      );
    } else {
      route.evidence.forEach((entry, evidenceIndex) =>
        evidenceCheck(entry, path + ".evidence[" + evidenceIndex + "]"),
      );
    }

    if (route?.segments !== undefined && !Array.isArray(route.segments)) {
      add(
        "M12_ROUTE_SEGMENTS",
        path + ".segments",
        "Route segments must be an array when provided.",
      );
    }
    const segmentMap = new Map();
    (Array.isArray(route?.segments) ? route.segments : []).forEach(
      (segment, segmentIndex) => {
        const segmentPath = path + ".segments[" + segmentIndex + "]";
        if (!isObject(segment) || !nonEmptyString(segment.id)) {
          add(
            "M12_ROUTE_SEGMENT_ID",
            segmentPath + ".id",
            "Segments require stable route-local IDs.",
          );
          return;
        }
        if (segmentMap.has(segment.id))
          add(
            "M12_ROUTE_SEGMENT_DUPLICATE",
            segmentPath + ".id",
            "Duplicate route segment ID.",
          );
        segmentMap.set(segment.id, segment);
        if (
          !stopMap.has(segment.fromStopId) ||
          !stopMap.has(segment.toStopId)
        ) {
          add(
            "M12_ROUTE_SEGMENT_ENDPOINT",
            segmentPath,
            "Segment endpoints must resolve to stops in the same route.",
          );
        } else if (
          stopMap.get(segment.fromStopId).order >=
          stopMap.get(segment.toStopId).order
        ) {
          add(
            "M12_ROUTE_SEGMENT_ORDER",
            segmentPath,
            "Segment must follow the route's ordered stop sequence.",
          );
        }
        if (!Number.isInteger(segment.order) || segment.order < 1) {
          add(
            "M12_ROUTE_SEGMENT_ORDER_VALUE",
            segmentPath + ".order",
            "Segment order must be a positive integer.",
          );
        }
        if (!nonEmptyString(segment.mode))
          add(
            "M12_ROUTE_SEGMENT_MODE",
            segmentPath + ".mode",
            "Segments require a mode.",
          );
        if (!Array.isArray(segment.evidence) || segment.evidence.length === 0) {
          add(
            "M12_ROUTE_SEGMENT_EVIDENCE",
            segmentPath + ".evidence",
            "Each segment requires its own evidence.",
          );
        } else {
          segment.evidence.forEach((entry, evidenceIndex) =>
            evidenceCheck(
              entry,
              segmentPath + ".evidence[" + evidenceIndex + "]",
            ),
          );
        }

        if (segment.geometry !== undefined && segment.geometry !== null) {
          const geometry = segment.geometry;
          if (
            !isObject(geometry) ||
            geometry.type !== "LineString" ||
            !Array.isArray(geometry.coordinates) ||
            geometry.coordinates.length < 2 ||
            geometry.coordinates.some(
              (coordinate) =>
                !Array.isArray(coordinate) ||
                coordinate.length !== 2 ||
                !Number.isFinite(coordinate[0]) ||
                !Number.isFinite(coordinate[1]) ||
                coordinate[0] < -180 ||
                coordinate[0] > 180 ||
                coordinate[1] < -90 ||
                coordinate[1] > 90,
            )
          ) {
            add(
              "M12_ROUTE_GEOMETRY_INVALID",
              segmentPath + ".geometry",
              "Measured geometry must be a valid WGS 84 GeoJSON LineString with at least two [longitude, latitude] positions.",
            );
          }
          if (
            !uniqueStrings(geometry?.sourceObservationIds) ||
            geometry.sourceObservationIds.length < 2
          ) {
            add(
              "M12_ROUTE_GEOMETRY_OBSERVATIONS_REQUIRED",
              segmentPath + ".geometry.sourceObservationIds",
              "Measured geometry requires at least two source location observations.",
            );
          } else {
            const sourceObservations = [];
            geometry.sourceObservationIds.forEach(
              (observationId, observationIndex) => {
                const observation = observationMap.get(observationId);
                if (!observation) {
                  add(
                    "M12_ROUTE_GEOMETRY_OBSERVATION_UNRESOLVED",
                    segmentPath +
                      ".geometry.sourceObservationIds[" +
                      observationIndex +
                      "]",
                    "Geometry observation does not resolve.",
                  );
                } else if (
                  observation.kind !== "track-point" &&
                  observation.kind !== "surveyed-point"
                ) {
                  add(
                    "M12_ROUTE_GEOMETRY_OBSERVATION_KIND",
                    segmentPath +
                      ".geometry.sourceObservationIds[" +
                      observationIndex +
                      "]",
                    "Measured route geometry requires track-point or surveyed-point observations.",
                  );
                } else if (
                  observation.subject?.type !== "route-segment" ||
                  observation.subject.routeId !== route.id ||
                  observation.subject.segmentId !== segment.id
                ) {
                  add(
                    "M12_ROUTE_GEOMETRY_OBSERVATION_SUBJECT",
                    segmentPath +
                      ".geometry.sourceObservationIds[" +
                      observationIndex +
                      "]",
                    "Geometry observations must be assigned to this exact route segment.",
                  );
                } else sourceObservations.push(observation);
              },
            );
            if (Array.isArray(geometry?.coordinates)) {
              geometry.coordinates.forEach((coordinate, coordinateIndex) => {
                const sourced = sourceObservations.some(
                  (observation) =>
                    observation.longitude === coordinate?.[0] &&
                    observation.latitude === coordinate?.[1],
                );
                if (!sourced) {
                  add(
                    "M12_ROUTE_GEOMETRY_UNSOURCED_COORDINATE",
                    segmentPath +
                      ".geometry.coordinates[" +
                      coordinateIndex +
                      "]",
                    "Every geometry coordinate must match a referenced source observation; unsupported points cannot be invented.",
                  );
                }
              });
            }
          }
          if (!["complete", "partial"].includes(geometry?.coverage)) {
            add(
              "M12_ROUTE_GEOMETRY_COVERAGE",
              segmentPath + ".geometry.coverage",
              "Geometry coverage must be explicitly complete or partial.",
            );
          }
          if (!stringArray(geometry?.limitations)) {
            add(
              "M12_ROUTE_GEOMETRY_LIMITATIONS",
              segmentPath + ".geometry.limitations",
              "Geometry coverage limitations must be an explicit string array.",
            );
          }
        }
      },
    );
    const segmentOrders = (Array.isArray(route?.segments) ? route.segments : [])
      .map((segment) => segment?.order)
      .filter(Number.isInteger)
      .sort((a, b) => a - b);
    if (
      segmentOrders.length &&
      (new Set(segmentOrders).size !== segmentOrders.length ||
        segmentOrders.some((order, index) => order !== index + 1))
    ) {
      add(
        "M12_ROUTE_SEGMENT_ORDER_SEQUENCE",
        path + ".segments",
        "Segment orders must be unique and contiguous from 1.",
      );
    }
  });

  assignments.forEach((assignment, index) => {
    if (assignment?.subject?.type !== "route-stop") return;
    const route = routeMap.get(assignment.subject.routeId);
    if (
      !route?.stops?.some(
        (stop) =>
          stop.id === assignment.subject.stopId &&
          stop.placeAssignmentId === assignment.id,
      )
    ) {
      add(
        "M12_ASSIGNMENT_ROUTE_STOP_UNRESOLVED",
        "$.assignments.assignments[" + index + "].subject",
        "Route-stop assignment must be referenced by its matching route stop.",
      );
    }
  });

  return issues;
}

export function resolvePlaceNames(places, label) {
  const target = normalizedLabel(label);
  if (!target || !Array.isArray(places)) return [];
  return places
    .filter((place) => {
      const labels = [
        place?.name,
        ...(Array.isArray(place?.names)
          ? place.names.map((name) => name?.value)
          : []),
      ];
      return labels.some((value) => normalizedLabel(value) === target);
    })
    .map((place) => place.id)
    .filter(nonEmptyString);
}

export function isFactualPlaceAssignment(assignment) {
  return Boolean(
    assignment &&
    assignment.status === "confirmed" &&
    assignment.truthLayer === "documentary",
  );
}

export function getMappableRouteSegments(route) {
  if (!Array.isArray(route?.segments)) return [];
  return route.segments.filter((segment) => {
    const geometry = segment?.geometry;
    return Boolean(
      geometry?.type === "LineString" &&
      Array.isArray(geometry.coordinates) &&
      geometry.coordinates.length >= 2 &&
      geometry.coordinates.every(
        (coordinate) =>
          Array.isArray(coordinate) &&
          coordinate.length === 2 &&
          Number.isFinite(coordinate[0]) &&
          Number.isFinite(coordinate[1]) &&
          coordinate[0] >= -180 &&
          coordinate[0] <= 180 &&
          coordinate[1] >= -90 &&
          coordinate[1] <= 90,
      ) &&
      uniqueStrings(geometry.sourceObservationIds) &&
      geometry.sourceObservationIds.length >= 2 &&
      ["complete", "partial"].includes(geometry.coverage),
    );
  });
}

export function buildDayEventIndex(events) {
  const index = {};
  for (const event of Array.isArray(events) ? events : []) {
    for (const dayId of Array.isArray(event?.dayChapterIds)
      ? event.dayChapterIds
      : []) {
      if (!index[dayId]) index[dayId] = [];
      if (!index[dayId].includes(event.id)) index[dayId].push(event.id);
    }
  }
  return index;
}
