import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

import { buildLegacyGeographyProjection } from "../scripts/m12-compatibility.mjs";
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
  const baselineLocationsByRecordId = new Map(
    baselineRows.map((row) => [row.id, row.locations]),
  );
  const baselinePlaceCounts = Array.from(
    geography.places(),
    ({ name, count }) => ({ name, count }),
  );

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
  assert.deepEqual(projection.appliedAssignmentIds, [
    "assignment-photo-251-uno-misaki-tunnel",
  ]);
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
  const baseline = new Map([
    ["photo-251", Array.from(window.JIHANKI_GEOGRAPHY.locations(record))],
  ]);
  const projection = buildLegacyGeographyProjection({
    records: [record],
    baselineLocationsByRecordId: baseline,
    placeEntities: window.JIHANKI_RELATIONSHIP_DATA.placeEntities,
    placeAssignments: window.JIHANKI_RELATIONSHIP_DATA.placeAssignments,
  });
  assert.deepEqual(projection.records[0].locations, [
    "Uno-Misaki Tunnel",
    "Yamanashi",
  ]);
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
  assert.deepEqual(candidateProjection.records[0].locations, [
    "Shared label",
    "Example City",
  ]);
  assert.deepEqual(candidateProjection.appliedAssignmentIds, []);

  assignments[0] = { ...assignments[0], status: "confirmed" };
  const ambiguousProjection = buildLegacyGeographyProjection({
    records: [record],
    baselineLocationsByRecordId: new Map([
      [record.id, ["Example Park", "例公園"]],
    ]),
    placeEntities: fixture.places,
    placeAssignments: { assignments },
  });
  assert.deepEqual(ambiguousProjection.records[0].locations, [
    "Example Park",
    "例公園",
  ]);
  assert.ok(
    ambiguousProjection.diagnostics.some(
      (issue) => issue.code === "M12_COMPAT_ALIAS_AMBIGUOUS",
    ),
  );
});
