import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

import { isFactualPlaceAssignment, validateM12Contract } from "../scripts/m12-schema.mjs";

const collectionFiles = [
  "../data/archive/collections/videos.js",
  "../data/archive/collections/photos.js",
  "../data/archive/collections/utau.js",
  "../data/archive/collections/music.js",
  "../data/archive/collections/sound.js",
  "../data/archive/collections/field-recordings.js",
  "../data/archive/collections/notes.js",
  "../data/archive/collections/texts.js",
  "../data/archive/collections/performances.js",
];

async function loadSource() {
  const context = vm.createContext({ window: {} });
  const files = [
    ...collectionFiles,
    "../data/archive.js",
    "../data/relationships/events.js",
    "../data/relationships/places.js",
    "../data/relationships/place-assignments.js",
    "../data/relationships/location-observations.js",
  ];
  for (const path of files) {
    const source = await readFile(new URL(path, import.meta.url), "utf8");
    vm.runInContext(source, context, { filename: path });
  }

  const [nagahamaDocument, lanternDocument, journeyDocument] = await Promise.all(
    [
      "../data/events/2026/08/15-event-2026-08-15-nagahama-furusato-festival/document.json",
      "../data/events/2026/08/16-event-2026-08-16-mt-fuji-lantern-floating/document.json",
      "../data/documents/journeys/japan-trip-2026/document.json",
    ].map((path) => readFile(new URL(path, import.meta.url), "utf8").then(JSON.parse)),
  );

  return {
    window: context.window,
    documents: [nagahamaDocument, lanternDocument, journeyDocument],
  };
}

function projectLegacyEventToM12(event, sourceDocument) {
  return {
    id: event.id,
    title: event.title,
    archiveRecordId: null,
    date: {
      kind: "point",
      value: event.date.value,
      precision: event.date.precision,
      semantics: "event-occurrence",
      truthLayer: "documentary",
      status: "confirmed",
      evidence: [
        {
          source: { type: "document", id: sourceDocument.id },
          supports: ["event-occurrence-date"],
          provenance:
            "The canonical event-memory document states the occurrence date. " +
            "Legacy date basis retained for review context: " +
            event.date.basis +
            ".",
          limitations: [
            "This target-schema projection is test-only; the legacy v2 event row remains authoritative.",
          ],
        },
      ],
    },
    sourceIds: [...event.sourceIds],
    documentIds: [...event.documentIds],
    dayChapterIds: [...event.dailyChapterIds],
  };
}

test("August event-place assignments validate against target event/date references", async () => {
  const { window, documents } = await loadSource();
  const relationships = window.JIHANKI_RELATIONSHIP_DATA;
  const legacyEvents = window.JIHANKI_EVENT_DATA.events;
  const sourceDocuments = new Map(documents.map((document) => [document.id, document]));

  const targetEvents = legacyEvents.map((event) =>
    projectLegacyEventToM12(event, sourceDocuments.get(event.id)),
  );

  const model = {
    context: {
      archiveRecordIds: window.JIHANKI_ARCHIVE.map((record) => record.id),
      documents: documents.map((document) => ({
        id: document.id,
        documentType: document.documentType,
        date: document.date,
      })),
    },
    places: relationships.placeEntities,
    assignments: relationships.placeAssignments,
    observations: relationships.locationObservations,
    events: { schemaVersion: 3, events: targetEvents },
    placeLinks: { schemaVersion: 2, links: [] },
    routes: { schemaVersion: 2, routes: [] },
  };

  assert.deepEqual(validateM12Contract(model), []);
  assert.equal(window.JIHANKI_EVENT_DATA.schemaVersion, 2);
  assert.equal(legacyEvents[0].sourceDateConflict.sourceFilenameTimestamp, "2026-08-02T16:44");
  assert.deepEqual(Array.from(legacyEvents[0].placeIds), ["Nagahama", "Lake Kawaguchi"]);
  assert.deepEqual(Array.from(legacyEvents[1].placeIds), ["Oishi Park", "Lake Kawaguchi"]);
});

test("four owner-approved event-place relations are factual at their recorded precision", async () => {
  const { window } = await loadSource();
  const relationships = window.JIHANKI_RELATIONSHIP_DATA;
  const assignments = relationships.placeAssignments.assignments;
  const eventAssignments = assignments.filter((assignment) => assignment.subject?.type === "event");

  assert.equal(relationships.placeEntities.places.length, 4);
  assert.equal(eventAssignments.length, 4);
  assert.ok(eventAssignments.every((assignment) => assignment.status === "confirmed"));
  assert.ok(eventAssignments.every((assignment) => isFactualPlaceAssignment(assignment)));
  assert.ok(
    eventAssignments.every(
      (assignment) =>
        assignment.ownerApproval?.reviewer === "project-owner" &&
        assignment.ownerApproval?.decision === "approved" &&
        assignment.ownerApproval?.date === "2026-12-24",
    ),
    "each assignment records the project owner's explicit approval",
  );
  assert.equal(assignments.filter(isFactualPlaceAssignment).length, 5);

  const relations = Array.from(eventAssignments, (assignment) => [
    assignment.subject.id,
    assignment.placeId,
    assignment.role,
    assignment.spatialPrecision,
  ]);
  assert.deepEqual(relations, [
    ["event-2026-08-15-nagahama-furusato-festival", "place-nagahama", "event-area", "district"],
    ["event-2026-08-15-nagahama-furusato-festival", "place-lake-kawaguchi", "event-area", "site"],
    ["event-2026-08-16-mt-fuji-lantern-floating", "place-oishi-park", "event-venue", "venue"],
    ["event-2026-08-16-mt-fuji-lantern-floating", "place-lake-kawaguchi", "event-area", "site"],
  ]);

  assert.ok(
    eventAssignments.every((assignment) =>
      assignment.evidence.every((evidence) =>
        evidence.limitations.some((limitation) =>
          /camera position|camera coordinate|shoreline point|route geometry/.test(limitation),
        ),
      ),
    ),
    "confirmation must retain the original spatial and route limitations",
  );
  assert.ok(
    relationships.placeEntities.places.every((place) => place.spatialAnchor === null),
    "the bounded cluster must not invent coordinates",
  );
  assert.equal(relationships.locationObservations.observations.length, 0);
});
