import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

import { buildM12LegacyNameCoverage } from "../scripts/m12-legacy-coverage.mjs";

async function loadLegacyInputs() {
  const context = vm.createContext({ window: {} });
  for (const path of [
    "../data/relationships/places.js",
    "../data/relationships/events.js",
    "../data/relationships/place-links.js",
    "../data/relationships/trails.js",
  ]) {
    const source = await readFile(new URL(path, import.meta.url), "utf8");
    vm.runInContext(source, context, { filename: path });
  }
  return context.window;
}

test("legacy coverage census resolves the approved tunnel and August event place identities", async () => {
  const window = await loadLegacyInputs();
  const relationships = window.JIHANKI_RELATIONSHIP_DATA;
  const report = buildM12LegacyNameCoverage({
    events: window.JIHANKI_EVENT_DATA.events,
    placeLinks: relationships.placeLinks,
    routes: relationships.trails,
    placeEntities: relationships.placeEntities,
  });

  assert.equal(report.targetPlaceCount, 4);
  assert.ok(
    report.resolvedNames.some(
      (entry) =>
        entry.label === "Uno-Misaki Tunnel" &&
        entry.candidatePlaceIds.includes("place-uno-misaki-tunnel"),
    ),
  );
  for (const [label, placeId] of [
    ["Nagahama", "place-nagahama"],
    ["Lake Kawaguchi", "place-lake-kawaguchi"],
    ["Oishi Park", "place-oishi-park"],
  ]) {
    assert.ok(
      report.resolvedNames.some(
        (entry) =>
          entry.label === label && entry.candidatePlaceIds.includes(placeId),
      ),
      label + " must resolve to its reviewed stable place identity",
    );
    assert.ok(
      !report.unresolvedNames.some((entry) => entry.label === label),
      label + " must not remain in the unresolved-name set",
    );
  }
  assert.equal(report.ambiguousOccurrences, 0);
  assert.equal(report.domains.events.totalOccurrences, 4);
  assert.equal(report.domains.events.resolvedOccurrences, 4);
  assert.equal(report.domains.events.unresolvedOccurrences, 0);
  for (const counts of Object.values(report.domains)) {
    assert.equal(
      counts.totalOccurrences,
      counts.resolvedOccurrences +
        counts.unresolvedOccurrences +
        counts.ambiguousOccurrences,
    );
  }
  assert.equal(report.mapLineAudit.true, 0);
  assert.ok(report.domains.placeLinks.totalOccurrences > 0);
  assert.ok(report.domains.routes.totalOccurrences > 0);
});

test("legacy alias resolution uses the target entity and never mints IDs from labels", () => {
  const report = buildM12LegacyNameCoverage({
    events: [
      { id: "legacy-test", placeIds: ["Unamisaki Tunnel", "Mystery Stop"] },
    ],
    placeLinks: [],
    routes: [],
    placeEntities: {
      places: [
        {
          id: "place-uno-misaki-tunnel",
          name: "Uno-Misaki Tunnel",
          names: [
            {
              value: "Unamisaki Tunnel",
              language: "en",
              role: "transliteration",
            },
          ],
        },
      ],
    },
  });

  assert.equal(report.resolvedOccurrences, 1);
  assert.equal(report.unresolvedOccurrences, 1);
  assert.equal(
    report.resolvedNames[0].candidatePlaceIds[0],
    "place-uno-misaki-tunnel",
  );
  assert.deepEqual(report.unresolvedNames[0].candidatePlaceIds, []);
});

test("ambiguous place aliases retain every candidate instead of selecting one", () => {
  const report = buildM12LegacyNameCoverage({
    events: [{ id: "legacy-test", placeIds: ["Shared label"] }],
    placeLinks: [],
    routes: [],
    placeEntities: {
      places: [
        {
          id: "place-alpha",
          name: "Alpha",
          names: [{ value: "Shared label" }],
        },
        { id: "place-beta", name: "Beta", names: [{ value: "Shared label" }] },
      ],
    },
  });

  assert.equal(report.ambiguousOccurrences, 1);
  assert.deepEqual(report.ambiguousNames[0].candidatePlaceIds, [
    "place-alpha",
    "place-beta",
  ]);
});
