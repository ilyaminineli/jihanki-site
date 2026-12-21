/* Synthetic M12 target-model fixtures. No IDs or claims refer to the live archive. */

const evidence = (type, id, supports, provenance, limitations = []) => ({
  source: { type, id },
  supports,
  provenance,
  limitations,
});

const documentaryEvidence = (documentId, claim) =>
  evidence(
    "document",
    documentId,
    [claim],
    "Synthetic source fixture authored only to exercise the M12 validator.",
    ["This fixture is not a historical source and must never be migrated."],
  );

export function makeValidM12Fixture() {
  const context = {
    archiveRecordIds: ["synthetic-photo-001", "synthetic-photo-002"],
    documents: [
      {
        id: "synthetic-day-2026-08-15",
        documentType: "travel-diary",
        temporalScope: "day",
        date: "2026-08-15",
      },
      {
        id: "synthetic-day-2026-08-16",
        documentType: "travel-diary",
        temporalScope: "day",
        date: "2026-08-16",
      },
      {
        id: "synthetic-august-journey",
        documentType: "travel-diary",
        temporalScope: "journey",
        date: "2026-08",
      },
      {
        id: "synthetic-event-alpha-document",
        documentType: "event-memory",
        date: "2026-08-15",
      },
      {
        id: "synthetic-event-beta-document",
        documentType: "event-memory",
        date: "2026-08-15",
      },
    ],
  };

  const places = {
    schemaVersion: 1,
    places: [
      {
        id: "place-synthetic-park",
        name: "Example Park",
        names: [{ value: "例公園", language: "ja", role: "alternate" }],
        kind: "venue",
        disambiguation: "Synthetic park fixture",
        status: "active",
        spatialAnchor: null,
      },
      {
        id: "place-synthetic-city",
        name: "Example City",
        names: [{ value: "Shared label", language: "en", role: "alternate" }],
        kind: "city",
        disambiguation: "Synthetic city fixture",
        status: "active",
        spatialAnchor: null,
      },
      {
        id: "place-synthetic-other",
        name: "Example Other",
        names: [{ value: "Shared label", language: "en", role: "alternate" }],
        kind: "site",
        disambiguation: "Second place intentionally shares a synthetic alias",
        status: "active",
        spatialAnchor: null,
      },
    ],
  };

  const observations = {
    schemaVersion: 1,
    observations: [
      {
        id: "observation-synthetic-exif-001",
        subject: { type: "archive-record", id: "synthetic-photo-001" },
        kind: "exif-gps",
        latitude: 35.5,
        longitude: 138.75,
        altitudeMeters: null,
        horizontalAccuracyMeters: 8.5,
        source: {
          artifactId: "synthetic-export-001",
          rowKey: "synthetic-photo-001",
          path: "tests/fixtures/m12-contract-fixtures.mjs",
          extractor: "fixture-generator/1.0",
        },
        rawValues: { latitude: "35.500000", longitude: "138.750000" },
      },
      {
        id: "observation-synthetic-track-001",
        subject: {
          type: "route-segment",
          routeId: "synthetic-measured-route",
          segmentId: "synthetic-segment-001",
        },
        kind: "track-point",
        latitude: 35.5,
        longitude: 138.75,
        altitudeMeters: 10.2,
        horizontalAccuracyMeters: 2,
        source: {
          artifactId: "synthetic-track-001",
          rowKey: "point-001",
          path: "tests/fixtures/m12-contract-fixtures.mjs",
          extractor: "fixture-generator/1.0",
        },
        rawValues: { latitude: "35.500000", longitude: "138.750000" },
      },
      {
        id: "observation-synthetic-track-002",
        subject: {
          type: "route-segment",
          routeId: "synthetic-measured-route",
          segmentId: "synthetic-segment-001",
        },
        kind: "track-point",
        latitude: 35.51,
        longitude: 138.76,
        altitudeMeters: 11.1,
        horizontalAccuracyMeters: 2.5,
        source: {
          artifactId: "synthetic-track-001",
          rowKey: "point-002",
          path: "tests/fixtures/m12-contract-fixtures.mjs",
          extractor: "fixture-generator/1.0",
        },
        rawValues: { latitude: "35.510000", longitude: "138.760000" },
      },
    ],
  };

  const events = {
    schemaVersion: 3,
    events: [
      {
        id: "synthetic-event-alpha",
        title: "Synthetic multi-day occurrence",
        date: {
          kind: "interval",
          start: { value: "2026-08-15", precision: "day" },
          end: { value: "2026-08-16", precision: "day" },
          endpoints: "inclusive",
          semantics: "event-occurrence",
          truthLayer: "documentary",
          status: "confirmed",
          evidence: [
            documentaryEvidence(
              "synthetic-event-alpha-document",
              "event-occurrence-date",
            ),
          ],
        },
        sourceIds: ["synthetic-photo-001"],
        documentIds: [
          "synthetic-event-alpha-document",
          "synthetic-august-journey",
        ],
        dayChapterIds: ["synthetic-day-2026-08-15", "synthetic-day-2026-08-16"],
      },
      {
        id: "synthetic-event-beta",
        title: "Second event on the same day",
        date: {
          kind: "point",
          value: "2026-08-15",
          precision: "day",
          semantics: "event-occurrence",
          truthLayer: "documentary",
          status: "confirmed",
          evidence: [
            documentaryEvidence(
              "synthetic-event-beta-document",
              "event-occurrence-date",
            ),
          ],
        },
        sourceIds: ["synthetic-photo-002"],
        documentIds: ["synthetic-event-beta-document"],
        dayChapterIds: ["synthetic-day-2026-08-15"],
      },
    ],
  };

  const assignments = {
    schemaVersion: 1,
    assignments: [
      {
        id: "assignment-synthetic-photo-park",
        subject: { type: "archive-record", id: "synthetic-photo-001" },
        placeId: "place-synthetic-park",
        role: "depicts",
        spatialPrecision: "venue",
        truthLayer: "documentary",
        status: "confirmed",
        evidence: [
          documentaryEvidence(
            "synthetic-event-alpha-document",
            "park-in-photo",
          ),
        ],
      },
      {
        id: "assignment-synthetic-event-park",
        subject: { type: "event", id: "synthetic-event-alpha" },
        placeId: "place-synthetic-park",
        role: "event-venue",
        spatialPrecision: "venue",
        truthLayer: "documentary",
        status: "confirmed",
        evidence: [
          documentaryEvidence("synthetic-event-alpha-document", "event-venue"),
        ],
      },
      {
        id: "assignment-sequence-start",
        subject: {
          type: "route-stop",
          routeId: "synthetic-sequence-route",
          stopId: "sequence-stop-001",
        },
        placeId: "place-synthetic-park",
        role: "origin",
        spatialPrecision: "venue",
        truthLayer: "documentary",
        status: "confirmed",
        evidence: [
          documentaryEvidence("synthetic-august-journey", "sequence-origin"),
        ],
      },
      {
        id: "assignment-sequence-end",
        subject: {
          type: "route-stop",
          routeId: "synthetic-sequence-route",
          stopId: "sequence-stop-002",
        },
        placeId: "place-synthetic-city",
        role: "destination",
        spatialPrecision: "city",
        truthLayer: "recollection",
        status: "confirmed",
        evidence: [
          documentaryEvidence(
            "synthetic-august-journey",
            "sequence-destination",
          ),
        ],
      },
      {
        id: "assignment-measured-start",
        subject: {
          type: "route-stop",
          routeId: "synthetic-measured-route",
          stopId: "measured-stop-001",
        },
        placeId: "place-synthetic-park",
        role: "origin",
        spatialPrecision: "venue",
        truthLayer: "documentary",
        status: "confirmed",
        evidence: [
          documentaryEvidence("synthetic-august-journey", "measured-origin"),
        ],
      },
      {
        id: "assignment-measured-end",
        subject: {
          type: "route-stop",
          routeId: "synthetic-measured-route",
          stopId: "measured-stop-002",
        },
        placeId: "place-synthetic-city",
        role: "destination",
        spatialPrecision: "city",
        truthLayer: "documentary",
        status: "confirmed",
        evidence: [
          documentaryEvidence(
            "synthetic-august-journey",
            "measured-destination",
          ),
        ],
      },
      {
        id: "assignment-candidate-location",
        subject: { type: "archive-record", id: "synthetic-photo-002" },
        placeId: "place-synthetic-other",
        role: "context-only",
        spatialPrecision: "unknown",
        truthLayer: "uncertain",
        status: "candidate",
        evidence: [
          documentaryEvidence(
            "synthetic-event-beta-document",
            "candidate-context",
          ),
        ],
      },
      {
        id: "assignment-interpretive-location",
        subject: { type: "archive-record", id: "synthetic-photo-002" },
        placeId: "place-synthetic-park",
        role: "context-only",
        spatialPrecision: "unknown",
        truthLayer: "interpretive",
        status: "confirmed",
        evidence: [
          documentaryEvidence(
            "synthetic-event-beta-document",
            "interpretive-association",
          ),
        ],
      },
    ],
  };

  const routes = {
    schemaVersion: 2,
    routes: [
      {
        id: "synthetic-sequence-route",
        title: "Synthetic sequence only",
        date: {
          kind: "period",
          value: "2026-08",
          precision: "month",
          semantics: "event-occurrence",
          truthLayer: "recollection",
          status: "confirmed",
          evidence: [
            documentaryEvidence("synthetic-august-journey", "route-month"),
          ],
        },
        mode: "car",
        evidence: [
          documentaryEvidence(
            "synthetic-august-journey",
            "ordered-city-sequence",
          ),
        ],
        stops: [
          {
            id: "sequence-stop-001",
            order: 1,
            placeAssignmentId: "assignment-sequence-start",
            role: "origin",
          },
          {
            id: "sequence-stop-002",
            order: 2,
            placeAssignmentId: "assignment-sequence-end",
            role: "destination",
          },
        ],
        segments: [],
      },
      {
        id: "synthetic-measured-route",
        title: "Synthetic measured segment",
        mode: "walk",
        evidence: [
          documentaryEvidence(
            "synthetic-august-journey",
            "measured-route-sequence",
          ),
        ],
        stops: [
          {
            id: "measured-stop-001",
            order: 1,
            placeAssignmentId: "assignment-measured-start",
            role: "origin",
          },
          {
            id: "measured-stop-002",
            order: 2,
            placeAssignmentId: "assignment-measured-end",
            role: "destination",
          },
        ],
        segments: [
          {
            id: "synthetic-segment-001",
            order: 1,
            fromStopId: "measured-stop-001",
            toStopId: "measured-stop-002",
            mode: "walk",
            evidence: [
              evidence(
                "location-observation",
                "observation-synthetic-track-001",
                ["measured-segment"],
                "Synthetic track fixture only.",
                ["No real route or place is represented."],
              ),
            ],
            geometry: {
              type: "LineString",
              coordinates: [
                [138.75, 35.5],
                [138.76, 35.51],
              ],
              sourceObservationIds: [
                "observation-synthetic-track-001",
                "observation-synthetic-track-002",
              ],
              coverage: "complete",
              limitations: [
                "Synthetic geometry; never use as a real map feature.",
              ],
            },
          },
        ],
      },
    ],
  };

  const placeLinks = {
    schemaVersion: 2,
    links: [
      {
        fromPlaceId: "place-synthetic-park",
        toPlaceId: "place-synthetic-city",
        kind: "within",
        label: "SYNTHETIC CONTAINMENT",
        evidence: [
          documentaryEvidence(
            "synthetic-august-journey",
            "synthetic-place-link",
          ),
        ],
      },
    ],
  };

  return {
    context,
    places,
    assignments,
    observations,
    events,
    placeLinks,
    routes,
  };
}

export function makeInvalidM12Fixtures() {
  const invalidAssignments = makeValidM12Fixture();
  invalidAssignments.assignments.assignments.push({
    id: "assignment-invalid",
    subject: { type: "archive-record", id: "archive-record-does-not-exist" },
    placeId: "place-does-not-exist",
    role: "teleport",
    spatialPrecision: "street-address",
    truthLayer: "documentary",
    status: "confirmed",
    evidence: [],
  });

  const invalidDates = makeValidM12Fixture();
  invalidDates.events.events[0].date = {
    kind: "point",
    value: "2026-02-30",
    precision: "day",
    semantics: "event-occurrence",
    truthLayer: "documentary",
    status: "confirmed",
    evidence: [
      documentaryEvidence("synthetic-event-alpha-document", "impossible-date"),
    ],
  };
  invalidDates.events.events[1].date = {
    kind: "interval",
    start: { value: "2026-08-16", precision: "day" },
    end: { value: "2026-08-15", precision: "day" },
    endpoints: "inclusive",
    semantics: "event-occurrence",
    truthLayer: "documentary",
    status: "confirmed",
    evidence: [
      documentaryEvidence("synthetic-event-beta-document", "reversed-interval"),
    ],
  };

  const invalidRoutes = makeValidM12Fixture();
  invalidRoutes.routes.routes[0].mapLine = true;
  invalidRoutes.routes.routes[1].segments[0].geometry.coordinates[1] = [
    140, 91,
  ];

  const invalidDayLinks = makeValidM12Fixture();
  invalidDayLinks.events.events[0].dayChapterIds.push(
    "synthetic-august-journey",
    "synthetic-day-2026-08-15",
  );

  const duplicateGeometryObservation = makeValidM12Fixture();
  const duplicateGeometry =
    duplicateGeometryObservation.routes.routes[1].segments[0].geometry;
  duplicateGeometry.sourceObservationIds[1] =
    duplicateGeometry.sourceObservationIds[0];
  duplicateGeometry.coordinates[1] = duplicateGeometry.coordinates[0];

  return [
    {
      name: "invalid place assignments",
      fixture: invalidAssignments,
      expectedCodes: [
        "M12_ASSIGNMENT_PLACE_UNRESOLVED",
        "M12_ASSIGNMENT_ROLE",
        "M12_ASSIGNMENT_PRECISION",
        "M12_ASSIGNMENT_SUBJECT_UNRESOLVED",
        "M12_ASSIGNMENT_EVIDENCE_REQUIRED",
      ],
    },
    {
      name: "fabricated and reversed date claims",
      fixture: invalidDates,
      expectedCodes: [
        "M12_DATE_POINT_VALUE_INVALID",
        "M12_DATE_INTERVAL_REVERSED",
      ],
    },
    {
      name: "unsupported route geometry",
      fixture: invalidRoutes,
      expectedCodes: [
        "M12_ROUTE_LEGACY_MAP_LINE_FORBIDDEN",
        "M12_ROUTE_GEOMETRY_INVALID",
        "M12_ROUTE_GEOMETRY_UNSOURCED_COORDINATE",
      ],
    },
    {
      name: "invalid day/event relationship",
      fixture: invalidDayLinks,
      expectedCodes: [
        "M12_EVENT_DAY_REFERENCE_NOT_DAY",
        "M12_REFERENCE_DUPLICATE",
      ],
    },
    {
      name: "duplicate observation cannot masquerade as measured geometry",
      fixture: duplicateGeometryObservation,
      expectedCodes: ["M12_ROUTE_GEOMETRY_OBSERVATIONS_REQUIRED"],
    },
  ];
}
