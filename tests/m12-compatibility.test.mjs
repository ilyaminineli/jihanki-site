import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

import {
  buildLegacyEventPlaceProjection,
  buildLegacyEventDayProjection,
  buildLegacyGeographyProjection,
  buildLegacyPlaceLinkProjection,
  buildLegacyTrailProjection,
} from "../scripts/m12-compatibility.mjs";
import { makeValidM12Fixture } from "./fixtures/m12-contract-fixtures.mjs";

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

async function loadLegacyGeography() {
  const context = vm.createContext({ window: {} });
  const files = [
    ...collectionFiles,
    "../data/archive.js",
    "../js/categories.js",
    "../js/geography.js",
    "../data/relationships/places.js",
    "../data/relationships/place-assignments.js",
    "../data/relationships/events.js",
  ];
  for (const path of files) {
    const source = await readFile(new URL(path, import.meta.url), "utf8");
    vm.runInContext(source, context, { filename: path });
  }
  return context.window;
}

test("M12 place adapter preserves field-for-field legacy geography parity across the archive", async () => {
  const window = await loadLegacyGeography();
  const records = window.JIHANKI_ARCHIVE;
  const geography = window.JIHANKI_GEOGRAPHY;
  const baselineRows = Array.from(records, (record) => ({
    id: record.id,
    locations: Array.from(geography.locations(record)),
  }));
  const baselineLocationsByRecordId = new Map(baselineRows.map((row) => [row.id, row.locations]));
  const baselinePlaceCounts = Array.from(geography.places(), ({ name, count }) => ({
    name,
    count,
  }));

  const before = JSON.stringify({
    records: records.map((record) => ({
      id: record.id,
      date: record.date,
      locations: record.metadata?.locations || [],
    })),
    places: window.JIHANKI_RELATIONSHIP_DATA.placeEntities,
    assignments: window.JIHANKI_RELATIONSHIP_DATA.placeAssignments,
  });

  const projection = buildLegacyGeographyProjection({
    records,
    baselineLocationsByRecordId,
    placeEntities: window.JIHANKI_RELATIONSHIP_DATA.placeEntities,
    placeAssignments: window.JIHANKI_RELATIONSHIP_DATA.placeAssignments,
  });

  assert.deepEqual(projection.diagnostics, []);
  assert.deepEqual(
    projection.records.map((row) => [row.id, row.locations]),
    baselineRows.map((row) => [row.id, row.locations]),
  );
  assert.deepEqual(projection.places, baselinePlaceCounts);
  assert.deepEqual(projection.appliedAssignmentIds, ["assignment-photo-251-uno-misaki-tunnel"]);
  assert.equal(
    JSON.stringify({
      records: records.map((record) => ({
        id: record.id,
        date: record.date,
        locations: record.metadata?.locations || [],
      })),
      places: window.JIHANKI_RELATIONSHIP_DATA.placeEntities,
      assignments: window.JIHANKI_RELATIONSHIP_DATA.placeAssignments,
    }),
    before,
    "the compatibility preview must not mutate source records or target stores",
  );
});

test("photo-251 retains its broad legacy context while its target site name is canonical", async () => {
  const window = await loadLegacyGeography();
  const record = window.JIHANKI_ARCHIVE.find((item) => item.id === "photo-251");
  const baseline = new Map([["photo-251", Array.from(window.JIHANKI_GEOGRAPHY.locations(record))]]);
  const projection = buildLegacyGeographyProjection({
    records: [record],
    baselineLocationsByRecordId: baseline,
    placeEntities: window.JIHANKI_RELATIONSHIP_DATA.placeEntities,
    placeAssignments: window.JIHANKI_RELATIONSHIP_DATA.placeAssignments,
  });
  assert.deepEqual(projection.records[0].locations, ["Uno-Misaki Tunnel", "Yamanashi"]);
});

test("confirmed August event-place assignments reproduce legacy event place labels without mutation", async () => {
  const window = await loadLegacyGeography();
  const events = window.JIHANKI_EVENT_DATA.events;
  const placeEntities = window.JIHANKI_RELATIONSHIP_DATA.placeEntities;
  const placeAssignments = window.JIHANKI_RELATIONSHIP_DATA.placeAssignments;
  const before = JSON.stringify({ events, placeEntities, placeAssignments });

  const projection = buildLegacyEventPlaceProjection({
    events,
    placeEntities,
    placeAssignments,
  });

  assert.deepEqual(projection.diagnostics, []);
  assert.deepEqual(
    Array.from(projection.events, (event) => ({
      id: event.id,
      placeIds: Array.from(event.placeIds),
    })),
    Array.from(events, (event) => ({ id: event.id, placeIds: Array.from(event.placeIds) })),
  );
  assert.deepEqual(projection.appliedAssignmentIds, [
    "assignment-event-2026-08-15-nagahama-area",
    "assignment-event-2026-08-15-lake-kawaguchi-area",
    "assignment-event-2026-08-16-oishi-park-venue",
    "assignment-event-2026-08-16-lake-kawaguchi-area",
  ]);
  assert.equal(JSON.stringify({ events, placeEntities, placeAssignments }), before);
});

test("unconfirmed assignments are ignored and ambiguous aliases are never selected arbitrarily", () => {
  const fixture = makeValidM12Fixture();
  const record = { id: "synthetic-photo-001" };
  const baseline = new Map([[record.id, ["Shared label", "Example City"]]]);
  const assignments = fixture.assignments.assignments.map((item) => ({
    ...item,
  }));
  assignments[0] = { ...assignments[0], status: "candidate" };
  const candidateProjection = buildLegacyGeographyProjection({
    records: [record],
    baselineLocationsByRecordId: baseline,
    placeEntities: fixture.places,
    placeAssignments: { assignments },
  });
  assert.deepEqual(candidateProjection.records[0].locations, ["Shared label", "Example City"]);
  assert.deepEqual(candidateProjection.appliedAssignmentIds, []);

  assignments[0] = { ...assignments[0], status: "confirmed" };
  const ambiguousProjection = buildLegacyGeographyProjection({
    records: [record],
    baselineLocationsByRecordId: new Map([[record.id, ["Example Park", "例公園"]]]),
    placeEntities: fixture.places,
    placeAssignments: { assignments },
  });
  assert.deepEqual(ambiguousProjection.records[0].locations, ["Example Park", "例公園"]);
  assert.ok(
    ambiguousProjection.diagnostics.some((issue) => issue.code === "M12_COMPAT_ALIAS_AMBIGUOUS"),
  );
});


test("M12 place-link adapter projects stable endpoints to exact legacy labels without mutation", () => {
  const fixture = makeValidM12Fixture();
  const before = JSON.stringify({ places: fixture.places, links: fixture.placeLinks });
  const projection = buildLegacyPlaceLinkProjection({
    placeEntities: fixture.places,
    placeLinkGraph: fixture.placeLinks,
  });
  assert.deepEqual(projection.diagnostics, []);
  assert.deepEqual(projection.links, [{
    kind: "within",
    label: "SYNTHETIC CONTAINMENT",
    evidence: fixture.placeLinks.links[0].evidence,
    from: "Example Park",
    to: "Example City",
  }]);
  assert.equal(JSON.stringify({ places: fixture.places, links: fixture.placeLinks }), before);
});

test("M12 route adapter preserves ordered stops and derives lines only from measured geometry", () => {
  const fixture = makeValidM12Fixture();
  const before = JSON.stringify({ routes: fixture.routes, assignments: fixture.assignments, places: fixture.places });
  const projection = buildLegacyTrailProjection({
    routes: fixture.routes,
    placeEntities: fixture.places,
    placeAssignments: fixture.assignments,
    locationObservations: fixture.observations,
  });
  assert.deepEqual(projection.diagnostics, []);
  assert.deepEqual(projection.routes.map((route) => ({
    id: route.id,
    stops: route.stops,
    mapLine: route.mapLine,
  })), [
    { id: "synthetic-sequence-route", stops: ["Example Park", "Example City"], mapLine: false },
    { id: "synthetic-measured-route", stops: ["Example Park", "Example City"], mapLine: true },
  ]);
  assert.deepEqual(projection.appliedRouteIds, ["synthetic-sequence-route", "synthetic-measured-route"]);
  assert.equal(JSON.stringify({ routes: fixture.routes, assignments: fixture.assignments, places: fixture.places }), before);
  const withoutObservations = buildLegacyTrailProjection({
    routes: { schemaVersion: 2, routes: [fixture.routes.routes[1]] },
    placeEntities: fixture.places,
    placeAssignments: fixture.assignments,
  });
  assert.equal(withoutObservations.routes[0].mapLine, false, "unresolved geometry sources must not produce a map line");
});

test("M12 route adapter withholds routes containing unconfirmed or unresolved stops", () => {
  const fixture = makeValidM12Fixture();
  fixture.assignments.assignments[2] = { ...fixture.assignments.assignments[2], status: "candidate" };
  const projection = buildLegacyTrailProjection({
    routes: { schemaVersion: 2, routes: [fixture.routes.routes[0]] },
    placeEntities: fixture.places,
    placeAssignments: fixture.assignments,
  });
  assert.deepEqual(projection.routes, []);
  assert.deepEqual(projection.appliedRouteIds, []);
  assert.ok(projection.diagnostics.some((issue) => issue.code === "M12_COMPAT_ROUTE_STOP_UNRESOLVED"));
});

test("M12 event/day adapter preserves many-to-many day membership without changing other event fields", () => {
  const fixture = makeValidM12Fixture();
  const legacyEvents = [
    { id: "synthetic-event-alpha", title: "Legacy alpha", dailyChapterIds: [], notes: ["keep"] },
    { id: "synthetic-event-beta", title: "Legacy beta", dailyChapterIds: [], status: "source-derived" },
  ];
  const before = JSON.stringify({ legacyEvents, targetEvents: fixture.events.events, documents: fixture.context.documents });
  const projection = buildLegacyEventDayProjection({
    events: legacyEvents,
    targetEvents: fixture.events.events,
    documents: fixture.context.documents,
  });

  assert.deepEqual(projection.diagnostics, []);
  assert.deepEqual(projection.appliedEventIds, ["synthetic-event-alpha", "synthetic-event-beta"]);
  assert.deepEqual(
    projection.events.map((event) => [event.id, event.dailyChapterIds]),
    [
      ["synthetic-event-alpha", ["synthetic-day-2026-08-15", "synthetic-day-2026-08-16"]],
      ["synthetic-event-beta", ["synthetic-day-2026-08-15"]],
    ],
  );
  assert.equal(projection.events[0].title, "Legacy alpha");
  assert.deepEqual(projection.events[0].notes, ["keep"]);
  assert.equal(projection.events[1].status, "source-derived");
  assert.equal(JSON.stringify({ legacyEvents, targetEvents: fixture.events.events, documents: fixture.context.documents }), before);
});

test("M12 event/day adapter withholds invalid, journey and unresolved day references", () => {
  const fixture = makeValidM12Fixture();
  const legacyEvents = [{ id: "synthetic-event-alpha", dailyChapterIds: ["legacy-day"] }];
  const targetEvents = [{
    ...fixture.events.events[0],
    dayChapterIds: ["synthetic-august-journey"],
  }];
  const projection = buildLegacyEventDayProjection({
    events: legacyEvents,
    targetEvents,
    documents: fixture.context.documents,
  });
  assert.deepEqual(projection.appliedEventIds, []);
  assert.deepEqual(projection.events[0].dailyChapterIds, ["legacy-day"]);
  assert.ok(projection.diagnostics.some((issue) =>
    issue.code === "M12_COMPAT_EVENT_DAY_UNRESOLVED" &&
    issue.dayChapterId === "synthetic-august-journey"
  ));
});

test("M12 compatibility projections preserve the public relationship consumer contract", async () => {
  const fixture = makeValidM12Fixture();
  const legacyEvents = [
    { id: "synthetic-event-alpha", title: "Legacy alpha", dailyChapterIds: [], sourceIds: [], documentIds: [] },
    { id: "synthetic-event-beta", title: "Legacy beta", dailyChapterIds: [], sourceIds: [], documentIds: [] },
  ];
  const eventProjection = buildLegacyEventDayProjection({
    events: legacyEvents,
    targetEvents: fixture.events.events,
    documents: fixture.context.documents,
  });
  const placeLinkProjection = buildLegacyPlaceLinkProjection({
    placeEntities: fixture.places,
    placeLinkGraph: fixture.placeLinks,
  });
  const trailProjection = buildLegacyTrailProjection({
    routes: fixture.routes,
    placeEntities: fixture.places,
    placeAssignments: fixture.assignments,
    locationObservations: fixture.observations,
  });

  assert.deepEqual(eventProjection.diagnostics, []);
  assert.deepEqual(placeLinkProjection.diagnostics, []);
  assert.deepEqual(trailProjection.diagnostics, []);

  const context = vm.createContext({ window: {
    JIHANKI_RELATIONSHIP_DATA: {
      recordLinks: {},
      placeLinks: placeLinkProjection.links,
      trails: trailProjection.routes,
    },
    JIHANKI_EVENT_DATA: { events: eventProjection.events },
    JIHANKI_ARCHIVE: [],
    JIHANKI_ARCHIVE_CATALOGUE: { all: () => [], get: () => null },
    JIHANKI_GEOGRAPHY: { locations: () => [], places: () => [] },
    JIHANKI_DOCUMENTS: {
      entries: () => fixture.context.documents,
      ids: () => fixture.context.documents.map((document) => document.id),
    },
  } });
  vm.runInContext(await readFile(new URL('../js/relationships.js', import.meta.url), 'utf8'), context, {
    filename: 'js/relationships.js',
  });
  const api = context.window.JIHANKI_RELATIONSHIPS;

  assert.deepEqual(
    Array.from(api.eventEvidence(), (event) => ({ id: event.id, dailyChapterIds: Array.from(event.dailyChapterIds) })),
    eventProjection.events.map((event) => ({ id: event.id, dailyChapterIds: event.dailyChapterIds })),
  );
  assert.deepEqual(
    Array.from(api.placeEdges(), (edge) => ({ from: edge.from, to: edge.to, kind: edge.kind })),
    placeLinkProjection.links.map((edge) => ({ from: edge.from, to: edge.to, kind: edge.kind })),
  );
  assert.deepEqual(
    Array.from(api.trails(), (route) => ({ id: route.id, stops: Array.from(route.stops), mapLine: route.mapLine })),
    trailProjection.routes.map((route) => ({ id: route.id, stops: route.stops, mapLine: route.mapLine })),
  );
});
