import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import vm from "node:vm";

const relationshipsSource = await readFile(
  new URL("../js/relationships.js", import.meta.url),
  "utf8",
);
const atlasSource = await readFile(new URL("../js/atlas.js", import.meta.url), "utf8");
const sharedRegexSource = await readFile(new URL("../js/shared/regex.js", import.meta.url), "utf8");
const sharedTextSource = await readFile(new URL("../js/shared/text.js", import.meta.url), "utf8");

function loadArchiveContext() {
  const records = [
    {
      id: "festival-2026-08-15-record",
      title: "Festival event record",
      date: "2026-08-15",
      category: "text",
      file: "data/events/2026/08/15-event.json",
      locations: ["Uno-Misaki Tunnel"],
    },
    {
      id: "portal",
      title: "Uno-Misaki Tunnel / Portal",
      date: "2026-07-25T21:14",
      category: "photo",
      file: "media/photo/portal.jpg",
      metadata: { related: ["metadata-out"] },
      locations: ["Uno-Misaki Tunnel"],
    },
    {
      id: "interior",
      title: "Uno-Misaki Tunnel / Interior",
      date: "2026-07-25T21:18",
      category: "photo",
      file: "media/photo/interior.jpg",
      locations: ["Uno-Misaki Tunnel"],
    },
    {
      id: "daily-2026-08-15",
      title: "15 August day chapter",
      date: "2026-08-15",
      category: "text",
      file: "data/events/2026/08/15-daily-2026-08-15/document.json",
      locations: ["Uno-Misaki Tunnel"],
    },
    {
      id: "diary",
      title: "25 July field note",
      date: "2026-07-25",
      category: "text",
      file: "data/events/2026/07/25-daily-2026-07-25/document.json",
      locations: ["Uno-Misaki Tunnel"],
    },
    {
      id: "metadata-out",
      title: "Metadata-linked sound",
      date: "2026-07-25",
      category: "sound",
      file: "media/sound/bell.opus",
      locations: ["Lake Saiko"],
    },
    {
      id: "metadata-in",
      title: "Metadata source note",
      date: "2026",
      category: "text",
      file: "data/notes/source-note.json",
      metadata: { related: ["portal"] },
      locations: [],
    },
    {
      id: "unconnected",
      title: "Unconnected record",
      date: "",
      category: "photo",
      file: "media/photo/unconnected.jpg",
      locations: ["Uno-Misaki Tunnel"],
    },
  ];

  const window = {
    JIHANKI_ARCHIVE: records,
    JIHANKI_RELATIONSHIP_DATA: {
      recordLinks: {
        portal: [
          {
            id: "interior",
            kind: "same-named-location",
            label: "SAME NAMED TUNNEL / TWO PHOTOGRAPHIC VIEWS",
          },
        ],
        diary: [
          {
            id: "portal",
            kind: "field-observation",
            label: "SOURCE OBSERVATION / PORTAL PHOTOGRAPH",
          },
        ],
      },
      placeLinks: [
        {
          from: "Uno-Misaki Tunnel",
          to: "Lake Shōji",
          kind: "near",
          label: "ROAD AROUND LAKE SHŌJI",
          evidence: [
            {
              documentIds: ["daily-2026-08-15"],
              supports: ["place-context"],
              limitations: ["The relation does not establish a route."],
            },
          ],
        },
      ],
      trails: [
        {
          id: "tunnel-visit",
          kind: "documented-visit",
          title: "UNO-MISAKI / DOCUMENTED VISIT",
          description: "A source-authored visit sequence.",
          stops: ["Uno-Misaki Tunnel"],
          photoIds: ["portal"],
          evidence: [
            {
              id: "daily-source",
              title: "Daily source chapter",
              strength: "direct",
              recordIds: ["portal"],
              documentIds: ["daily-2026-08-15"],
              placeIds: ["Uno-Misaki Tunnel"],
              supports: ["ordered-visit"],
              provenance: "The daily chapter records the named visit.",
              limitations: ["No camera position is recorded."],
            },
          ],
          uncertainty: {
            datePrecision: "day",
            sequence: "source-derived",
            stopPrecision: "named-site",
            geometry: "not-reconstructed",
            gaps: ["Camera position remains unknown."],
          },
        },
      ],
    },
    JIHANKI_GEOGRAPHY: {
      places() {
        return [
          { name: "Uno-Misaki Tunnel", count: 3, description: "Named tunnel" },
          { name: "Lake Saiko", count: 1, description: "Named lake" },
          { name: "Lake Shōji", count: 0, description: "Regional context" },
        ];
      },
      locations(record) {
        return record?.locations || [];
      },
      entries(place) {
        return records.filter((record) => (record.locations || []).includes(place));
      },
      description(place) {
        return this.places().find((entry) => entry.name === place)?.description || "";
      },
    },
    JIHANKI_DOCUMENTS: {
      ids() {
        return ["event-2026-08-15-nagahama-furusato-festival", "daily-2026-08-15"];
      },
      entries() {
        return [
          {
            id: "event-2026-08-15-nagahama-furusato-festival",
            documentType: "event-memory",
          },
          { id: "daily-2026-08-15", documentType: "travel-diary" },
        ];
      },
      get() {
        return null;
      },
    },
    JIHANKI_MAP: {
      positions: { "Uno-Misaki Tunnel": [100, 100, "site"] },
      render() {
        return '<section class="memory-map-panel"><div class="map-toolbar">LEGACY</div><div class="map-legend">MAP LEGEND</div><div class="map-canvas">MAP</div></section>';
      },
    },
    JIHANKI_DISCOVERY: {
      search(query) {
        const needle = String(query || "").toLowerCase();
        return records.filter((record) =>
          (record.title + " " + record.id).toLowerCase().includes(needle),
        );
      },
    },
    JIHANKI_TEMPORAL: {
      stats() {
        return {
          total: records.length,
          minute: 2,
          day: 1,
          month: 0,
          year: 1,
          undated: 1,
        };
      },
      parseDate(value) {
        return value === "2026-07-25T21:14" ? { precision: "minute" } : null;
      },
      render() {
        return '<section class="temporal-archive">EXISTING CHRONOLOGY</section>';
      },
    },
  };

  window.JIHANKI_EVENT_DATA = {
    events: [
      {
        id: "festival-2026-08-15",
        archiveRecordId: "festival-2026-08-15-record",
        dailyChapterIds: ["daily-2026-08-15"],
        placeIds: ["Uno-Misaki Tunnel"],
        sourceIds: ["diary"],
        documentIds: ["event-2026-08-15-nagahama-furusato-festival"],
        sourceDocuments: [
          {
            documentId: "event-2026-08-15-nagahama-furusato-festival",
            supports: ["event-date"],
          },
        ],
        date: {
          value: "2026-08-15",
          precision: "day",
          basis: "owner-confirmed",
        },
        status: "confirmed",
      },
    ],
  };
  const context = vm.createContext({ window });
  vm.runInContext(sharedRegexSource, context, {
    filename: "js/shared/regex.js",
  });
  vm.runInContext(sharedTextSource, context, {
    filename: "js/shared/text.js",
  });
  vm.runInContext(relationshipsSource, context, {
    filename: "js/relationships.js",
  });
  vm.runInContext(atlasSource, context, { filename: "js/atlas.js" });
  return { window, atlas: window.JIHANKI_ATLAS, records };
}

test("relationship API preserves curated endpoints and direction relative to the selected record", () => {
  const { window, records } = loadArchiveContext();
  const portal = records.find((record) => record.id === "portal");
  const links = new Map(window.JIHANKI_RELATIONSHIPS.links(portal).map((link) => [link.id, link]));

  const outgoing = links.get("interior");
  assert.equal(outgoing.origin, "curated");
  assert.equal(outgoing.direction, "outgoing");
  assert.equal(outgoing.fromRecordId, "portal");
  assert.equal(outgoing.toRecordId, "interior");

  const incoming = links.get("diary");
  assert.equal(incoming.origin, "curated");
  assert.equal(incoming.direction, "incoming");
  assert.equal(incoming.fromRecordId, "diary");
  assert.equal(incoming.toRecordId, "portal");
});

test("metadata.related remains an undirected, untyped association", () => {
  const { window, records } = loadArchiveContext();
  const portal = records.find((record) => record.id === "portal");
  const links = new Map(window.JIHANKI_RELATIONSHIPS.links(portal).map((link) => [link.id, link]));

  const outgoing = links.get("metadata-out");
  assert.equal(outgoing.origin, "metadata");
  assert.equal(outgoing.direction, "unspecified");
  assert.deepEqual(Array.from(outgoing.recordIds), ["portal", "metadata-out"]);

  const incoming = links.get("metadata-in");
  assert.equal(incoming.origin, "metadata");
  assert.equal(incoming.direction, "unspecified");
  assert.deepEqual(Array.from(incoming.recordIds), ["metadata-in", "portal"]);
});

test("Constellations render curated record links as endpoint threads with visible direction", () => {
  const { atlas } = loadArchiveContext();
  const html = atlas.render("constellations", { recordId: "portal" });

  assert.match(html, /Uno-Misaki Tunnel \/ Portal/);
  assert.match(html, /SAME NAMED TUNNEL \/ TWO PHOTOGRAPHIC VIEWS/);
  assert.match(html, /same-named-location/);
  assert.match(html, /FROM THIS RECORD/);
  assert.match(html, /TO RELATED RECORD/);
  assert.match(html, /FROM RELATED RECORD/);
  assert.match(html, /TO THIS RECORD/);
  assert.match(html, /SOURCE OBSERVATION \/ PORTAL PHOTOGRAPH/);
  assert.match(html, /data-atlas-record="interior"/);
  assert.match(html, /data-atlas-record="diary"/);
  assert.doesNotMatch(html, /<svg|<line|map-connections/);
  assert.doesNotMatch(html, /Lake Shōji/);
});

test("Constellations display metadata associations without inventing direction or relation type", () => {
  const { atlas } = loadArchiveContext();
  const html = atlas.render("constellations", { recordId: "portal" });
  const cards = html.split('class="atlas-connection-card');
  const outgoing = cards.find((card) => card.includes("metadata-out"));
  const incoming = cards.find((card) => card.includes("metadata-in"));

  assert.ok(outgoing);
  assert.ok(incoming);
  for (const card of [outgoing, incoming]) {
    assert.match(card, /ASSOCIATED RECORD/);
    assert.match(card, /RELATIONSHIP TYPE NOT SPECIFIED BY SOURCE/);
    assert.match(card, /DIRECTION NOT SPECIFIED/);
    assert.doesNotMatch(card, /→/);
  }
});

test("Territory keeps the focused record visible while showing its place membership", () => {
  const { atlas } = loadArchiveContext();
  const html = atlas.render("territory", { focusRecordId: "portal" });

  assert.match(html, /ACTIVE TRACE/);
  assert.match(html, /Uno-Misaki Tunnel \/ Portal/);
  assert.match(html, /data-atlas-place="Uno-Misaki Tunnel"/);
  assert.match(html, /PLACE MEMBERSHIP/);
});

test("Chronicle calls the date field a catalogue date and does not assign event or capture semantics", () => {
  const { atlas } = loadArchiveContext();
  const html = atlas.render("chronicle", { focusRecordId: "portal" });

  assert.match(html, /CATALOGUE DATE FIELD/);
  assert.match(html, /2026-07-25T21:14/);
  assert.match(html, /does not establish capture, event, inscription or import time/i);
  assert.equal((html.match(/atlas-focus-record-date/g) || []).length, 1);
  assert.doesNotMatch(html, /atlas-focus-date/);
  assert.match(html, /EXISTING CHRONOLOGY/);
});

test("Trajectories only identify direct authored media references, never shared-place guesses", () => {
  const { atlas } = loadArchiveContext();
  const direct = atlas.render("trajectories", { focusRecordId: "portal" });
  const indirect = atlas.render("trajectories", {
    focusRecordId: "unconnected",
  });

  assert.match(direct, /DIRECT MEDIA REFERENCE/);
  assert.match(direct, /tunnel-visit/);
  assert.match(direct, /data-atlas-trail="tunnel-visit"/);
  assert.match(indirect, /NO AUTHORED TRAJECTORY REFERENCES THIS RECORD BY ID/);
  assert.match(indirect, /Shared place membership is not used to infer a journey/i);
});

test("missing focus records and empty relationship sources remain safe", () => {
  const { atlas, window } = loadArchiveContext();
  const missing = atlas.render("constellations", {
    recordId: "not-in-archive",
  });

  assert.match(missing, /RECORD NOT FOUND IN THE CURRENT ARCHIVE/);

  window.JIHANKI_RELATIONSHIPS.links = () => [];
  const empty = atlas.render("constellations", { recordId: "portal" });
  assert.match(empty, /NO EXPLICIT RECORD CONNECTIONS ARE RECORDED/);
});

test("Atlas lens normalization preserves the focused record across perspectives", () => {
  const { atlas } = loadArchiveContext();
  const constellation = atlas.normalizeState("constellations", {
    recordId: "portal",
  });
  const chronicle = atlas.normalizeState("chronicle", constellation);
  const territory = atlas.normalizeState("territory", chronicle);
  const returned = atlas.normalizeState("constellations", territory);
  const fresh = atlas.normalizeState("territory", {});

  assert.equal(chronicle.focusRecordId, "portal");
  assert.equal(chronicle.recordId, null);
  assert.equal(territory.focusRecordId, "portal");
  assert.equal(returned.recordId, "portal");
  assert.equal(fresh.focusRecordId, null);
});

test("event evidence preserves date precision, provenance and typed references", () => {
  const { window } = loadArchiveContext();
  const [event] = window.JIHANKI_RELATIONSHIPS.eventEvidence();
  assert.equal(event.id, "festival-2026-08-15");
  assert.equal(event.archiveRecordId, "festival-2026-08-15-record");
  assert.equal(event.date.precision, "day");
  assert.equal(event.date.basis, "owner-confirmed");
  assert.deepEqual(Array.from(event.sourceIds), ["diary"]);
  assert.deepEqual(Array.from(event.placeIds), ["Uno-Misaki Tunnel"]);
  assert.deepEqual(Array.from(event.dailyChapterIds), ["daily-2026-08-15"]);
  assert.deepEqual(Array.from(event.documentIds), ["event-2026-08-15-nagahama-furusato-festival"]);
  assert.equal(event.sourceDocuments[0].documentId, "event-2026-08-15-nagahama-furusato-festival");
  const validation = window.JIHANKI_RELATIONSHIPS.validateEvidenceReferences();
  assert.equal(validation.unresolvedEventRecords.length, 0);
  assert.equal(validation.unresolvedEventSources.length, 0);
  assert.equal(validation.unresolvedEventPlaces.length, 0);
  assert.equal(validation.unresolvedEventDocuments.length, 0);
  assert.equal(validation.unresolvedEventDailyChapters.length, 0);
  assert.equal(validation.unresolvedRouteSources.length, 0);
  assert.equal(validation.unresolvedRouteDocuments.length, 0);
  assert.equal(validation.unresolvedRoutePlaces.length, 0);
  assert.equal(validation.unresolvedPlaceEvidenceDocuments.length, 0);
});

test("place and route evidence projections preserve authored content without guessing", () => {
  const { window } = loadArchiveContext();
  const [placeEdge] = window.JIHANKI_RELATIONSHIPS.placeEvidence();
  assert.equal(placeEdge.kind, "near");
  assert.equal(placeEdge.evidence[0].documentIds[0], "daily-2026-08-15");
  assert.deepEqual(Array.from(placeEdge.evidence[0].limitations), [
    "The relation does not establish a route.",
  ]);
  const [trail] = window.JIHANKI_RELATIONSHIPS.trails();
  assert.deepEqual(Array.from(trail.stops), ["Uno-Misaki Tunnel"]);
  assert.equal(trail.evidence[0].recordIds[0], "portal");
  assert.equal(trail.uncertainty.geometry, "not-reconstructed");
});

test("M12 trajectory details render typed provenance and explicit uncertainty", () => {
  const { atlas } = loadArchiveContext();
  const html = atlas.render("trajectories", { trailId: "tunnel-visit" });

  assert.match(html, /EVIDENCE AND PROVENANCE/);
  assert.match(html, /Daily source chapter/);
  assert.match(html, /daily-2026-08-15/);
  assert.match(html, /data-atlas-open-record="portal"/);
  assert.match(html, /PLACE REFERENCES/);
  assert.match(html, /SOURCE LIMITS/);
  assert.match(html, /UNCERTAINTY \/ UNRESOLVED DETAILS/);
  assert.match(html, /not reconstructed/i);
  assert.match(html, /Camera position remains unknown/);
  assert.doesNotMatch(html, /<svg|<line|map-connections/);
});

test("M11–M12 relationship projections deep-copy nested provenance arrays", () => {
  const { window } = loadArchiveContext();
  const sourceTrail = window.JIHANKI_RELATIONSHIP_DATA.trails[0];
  const trail = window.JIHANKI_RELATIONSHIPS.trails()[0];
  trail.evidence[0].recordIds.push("mutated");
  trail.evidence[0].limitations.push("mutated");
  trail.uncertainty.gaps.push("mutated");

  assert.deepEqual(Array.from(sourceTrail.evidence[0].recordIds), ["portal"]);
  assert.deepEqual(Array.from(sourceTrail.evidence[0].limitations), [
    "No camera position is recorded.",
  ]);
  assert.deepEqual(Array.from(sourceTrail.uncertainty.gaps), ["Camera position remains unknown."]);

  const edgeSource = window.JIHANKI_RELATIONSHIP_DATA.placeLinks[0];
  const edge = window.JIHANKI_RELATIONSHIPS.placeEvidence()[0];
  edge.evidence[0].documentIds.push("mutated");
  assert.deepEqual(Array.from(edgeSource.evidence[0].documentIds), ["daily-2026-08-15"]);
});

test("Kashima transit and the owner-confirmed Kashima Jingū visit remain distinct geography entries", async () => {
  const context = vm.createContext({ window: {} });
  for (const file of [
    "data/archive/collections/videos.js",
    "data/archive/collections/photos.js",
    "data/archive/collections/utau.js",
    "data/archive/collections/music.js",
    "data/archive/collections/sound.js",
    "data/archive/collections/field-recordings.js",
    "data/archive/collections/notes.js",
    "data/archive/collections/texts.js",
    "data/archive/collections/performances.js",
    "data/archive.js",
    "js/geography.js",
  ]) {
    vm.runInContext(await readFile(resolve(process.cwd(), file), "utf8"), context, {
      filename: file,
    });
  }

  const record = context.window.JIHANKI_ARCHIVE.find((item) => item.id === "takismana-katori");
  const places = context.window.JIHANKI_GEOGRAPHY.locations(record);
  assert.ok(places.includes("Kashima"), "the transit interchange remains represented");
  assert.ok(places.includes("Kashima Jingū"), "the owner-confirmed shrine visit must be represented separately");
  assert.ok(places.includes("Katori Station"));
  const geographyPlaces = context.window.JIHANKI_GEOGRAPHY.places();
  assert.ok(geographyPlaces.some((place) => place.name === "Kashima"));
  assert.ok(geographyPlaces.some((place) => place.name === "Kashima Jingū"));
});
