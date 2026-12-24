import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

import {
  isFactualPlaceAssignment,
  validateM12Contract,
} from "../scripts/m12-schema.mjs";

const context = vm.createContext({ window: {} });

for (const path of [
  "../data/archive/collections/photos.js",
  "../data/relationships/places.js",
  "../data/relationships/place-assignments.js",
  "../data/relationships/location-observations.js",
]) {
  const source = await readFile(new URL(path, import.meta.url), "utf8");
  vm.runInContext(source, context, { filename: path });
}

const photos = context.window.JIHANKI_ARCHIVE_GROUPS.photos;
const relationships = context.window.JIHANKI_RELATIONSHIP_DATA;
const photo = photos.find((record) => record.id === "photo-251");
const assignment = relationships.placeAssignments.assignments.find(
  (record) => record.id === "assignment-photo-251-uno-misaki-tunnel",
);
const place = relationships.placeEntities.places.find(
  (record) => record.id === "place-uno-misaki-tunnel",
);

const model = {
  context: {
    archiveRecordIds: photos.map((record) => record.id),
    documents: [],
  },
  places: relationships.placeEntities,
  assignments: {
    schemaVersion: 1,
    assignments: relationships.placeAssignments.assignments.filter(
      (entry) => entry.subject?.type === "archive-record",
    ),
  },
  observations: relationships.locationObservations,
  // This is a place-only pilot. Event v3, place-link v2 and route v2 stores
  // remain deliberately empty and are not migrated by this test.
  events: { schemaVersion: 3, events: [] },
  placeLinks: { schemaVersion: 2, links: [] },
  routes: { schemaVersion: 2, routes: [] },
};

test("Uno-Misaki target place pilot validates against canonical photo IDs", () => {
  assert.ok(
    photo,
    "photo-251 must still resolve in the canonical photo collection",
  );
  assert.deepEqual(validateM12Contract(model), []);
});

test("pilot preserves capture date and legacy photo metadata without migration", () => {
  assert.equal(photo.date, "2026-08-03T20:15");
  assert.deepEqual(Array.from(photo.metadata.locations), [
    "Uno-Misaki Tunnel",
    "Yamanashi",
  ]);
  assert.equal(place.spatialAnchor, null);
  assert.equal(relationships.locationObservations.observations.length, 0);
});

test("owner-approved assignment enters factual projections only within its approved scope", () => {
  assert.equal(assignment.status, "confirmed");
  assert.equal(assignment.role, "depicts");
  assert.equal(assignment.spatialPrecision, "site");
  assert.equal(isFactualPlaceAssignment(assignment), true);
  assert.deepEqual(JSON.parse(JSON.stringify(assignment.ownerApproval)), {
    reviewer: "project-owner",
    decision: "approved",
    date: "2026-12-21",
    scope: [
      "preferred-name: Uno-Misaki Tunnel",
      "Japanese-name: 宇の岬トンネル",
      "transliteration-alias: Unamisaki Tunnel",
      "role: depicts",
      "spatial-precision: site",
    ],
  });
});
