import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const source = await readFile(
  new URL("../js/atlas.js", import.meta.url),
  "utf8",
);

function fixture() {
  const records = [
    {
      id: "photo-portal",
      title: "Uno-Misaki Tunnel / Portal",
      date: "2026-07-25T21:14",
      category: "photo",
      file: "media/photo/portal.jpg",
      places: ["Uno-Misaki Tunnel"],
    },
    {
      id: "photo-interior",
      title: "Uno-Misaki Tunnel / Interior",
      date: "2026-07-25T21:18",
      category: "photo",
      file: "media/photo/interior.jpg",
      places: ["Uno-Misaki Tunnel"],
    },
    {
      id: "sound-bell",
      title: "Bicycle bell",
      date: "2026-07-25",
      category: "sound",
      file: "media/sound/bell.opus",
      places: ["Lake Saiko"],
    },
    {
      id: "work-tunnel",
      title: "TUNNEL",
      date: "2026",
      category: "video",
      file: "media/video/tunnel.mp4",
      places: [],
    },
  ];
  const linksById = {
    "photo-portal": [
      {
        id: "photo-interior",
        kind: "same-named-location",
        label: "SAME NAMED TUNNEL / TWO PHOTOGRAPHIC VIEWS",
        item: records[1],
      },
      {
        id: "sound-bell",
        kind: "related-record",
        label: "RELATED RECORD",
        item: records[2],
      },
    ],
  };
  const mapCalls = [];
  const edges = [
    {
      from: "Uno-Misaki Tunnel",
      to: "Lake Shōji",
      kind: "near",
      label: "ROAD AROUND LAKE SHŌJI",
    },
    {
      from: "Uno-Misaki Tunnel",
      to: "Yamanashi",
      kind: "within",
      label: "IN PREFECTURE",
    },
  ];
  const trails = [
    {
      id: "arrival",
      title: "HANEDA — SHINJUKU — KAWAGUCHIKO",
      kind: "arrival-sequence",
      mode: "ARRIVAL / AIRPORT LIMOUSINE THEN CONTINUATION",
      description:
        "The ticket confirms the first leg; the onward arrival is recorded in the daily note.",
      stops: ["Haneda", "Shinjuku", "Kawaguchiko"],
      stages: [
        { title: "ARRIVAL", detail: "The ticket names the airport leg." },
      ],
      photoIds: ["photo-portal"],
    },
    {
      id: "summit",
      title: "SAIKONEON — FIRST SUMMIT NEAR SAIKO",
      kind: "hiking-sequence",
      mode: "DOCUMENTED HIKING OUTING",
      description: "The summit is not precisely identified.",
      stops: ["Lake Saiko", "First summit near Saiko"],
      mapLine: false,
      stages: [],
      photoIds: [],
    },
  ];
  const window = {
    JIHANKI_ARCHIVE: records,
    JIHANKI_GEOGRAPHY: {
      places() {
        return [
          {
            name: "Uno-Misaki Tunnel",
            count: 2,
            description: "Named road tunnel",
            nonPointReason: null,
          },
          {
            name: "Lake Saiko",
            count: 1,
            description: "Named lake",
            nonPointReason: null,
          },
          {
            name: "First summit near Saiko",
            count: 0,
            description: "Approximate ascent context",
            nonPointReason: "The exact summit is not identified.",
          },
        ];
      },
      locations(record) {
        return record?.places || [];
      },
      entries(place) {
        return records.filter((record) => record.places.includes(place));
      },
      description(place) {
        return (
          this.places().find((item) => item.name === place)?.description || ""
        );
      },
    },
    JIHANKI_MAP: {
      positions: {
        "Uno-Misaki Tunnel": [100, 100, "site"],
        "Lake Saiko": [200, 200, "locality"],
      },
      render(mode) {
        mapCalls.push(mode);
        return (
          '<section class="memory-map-panel">' +
          '<div class="map-toolbar"><div><strong>Place index</strong></div>' +
          '<div class="map-mode-switch"><button data-map-mode="memory">Memory</button></div></div>' +
          '<p class="map-mode-description">Legacy map description</p>' +
          '<div class="map-legend">MAP LEGEND</div>' +
          '<div class="map-canvas"><div class="map-pan-layer">' +
          '<button data-map-place="Uno-Misaki Tunnel">Tunnel</button>' +
          "</div></div></section>"
        );
      },
    },
    JIHANKI_RELATIONSHIPS: {
      links(record) {
        return linksById[record?.id] || [];
      },
      placeEdges() {
        return edges.slice();
      },
      trails() {
        return trails.slice();
      },
    },
    JIHANKI_DISCOVERY: {
      search(query) {
        if (!query) return records.slice();
        const needle = query.toLowerCase();
        return records.filter((record) =>
          (record.title + " " + record.id).toLowerCase().includes(needle),
        );
      },
    },
    JIHANKI_TEMPORAL: {
      render() {
        return '<section class="temporal-archive">EXISTING CHRONOLOGY</section>';
      },
      stats() {
        return {
          total: 4,
          minute: 2,
          day: 1,
          month: 0,
          year: 1,
          undated: 0,
          images: 2,
          years: [2026],
        };
      },
    },
  };
  return { window, records, mapCalls, edges, trails };
}

function loadAtlas() {
  const data = fixture();
  const context = vm.createContext({ window: data.window });
  vm.runInContext(source, context, { filename: "js/atlas.js" });
  return { ...data, atlas: data.window.JIHANKI_ATLAS };
}

test("Atlas exposes four stable lenses in one navigation shell", () => {
  const { atlas } = loadAtlas();
  const views = atlas.views();

  assert.deepEqual(
    Array.from(views, (view) => view.id),
    ["territory", "constellations", "chronicle", "trajectories"],
  );
  const html = atlas.render("constellations");
  assert.match(html, /ATLAS OF TRACES/);
  assert.match(html, /data-atlas-view="territory"/);
  assert.match(html, /data-atlas-view="constellations" aria-pressed="true"/);
  assert.match(html, /data-atlas-view="chronicle"/);
  assert.match(html, /data-atlas-view="trajectories"/);
});

test("Territory embeds the existing geography map without the legacy map-mode switcher", () => {
  const { atlas, mapCalls } = loadAtlas();
  const html = atlas.render("territory");

  assert.deepEqual(mapCalls, ["geography"]);
  assert.match(html, /class="map-canvas"/);
  assert.match(html, /class="map-legend atlas-map-legend"/);
  assert.match(html, /data-map-place="Uno-Misaki Tunnel"/);
  assert.doesNotMatch(html, /map-mode-switch|data-map-mode=/);
  assert.match(html, /First summit near Saiko/);
  assert.match(html, /exact summit is not identified/i);
});

test("Constellations separates record links from place membership and preserves authored labels", () => {
  const { atlas } = loadAtlas();
  const html = atlas.render("constellations", {
    recordId: "photo-portal",
  });

  assert.match(html, /Uno-Misaki Tunnel \/ Portal/);
  assert.match(html, /SAME NAMED TUNNEL \/ TWO PHOTOGRAPHIC VIEWS/);
  assert.match(html, /same-named-location/);
  assert.match(html, /data-atlas-record="photo-interior"/);
  assert.match(html, /RELATED RECORD/);
  assert.match(html, /Relationship type not specified/i);
  assert.match(html, /RECORD CONNECTIONS/);
  assert.match(html, /PLACE MEMBERSHIP \/ SEPARATE INDEX/);
  assert.match(html, /data-atlas-place="Uno-Misaki Tunnel"/);
  assert.doesNotMatch(html, /<svg|<line|map-connections/);
  assert.doesNotMatch(html, /Lake Shōji/);
});

test("Chronicle delegates to the existing precision-aware renderer without redundant navigation", async () => {
  const { atlas } = loadAtlas();
  const html = atlas.render("chronicle");

  assert.match(html, /EXISTING CHRONOLOGY/);
  assert.doesNotMatch(
    html,
    /class="atlas-chronicle-stats"|class="atlas-focus-date"/,
  );
  assert.doesNotMatch(
    html,
    /timestamped|day-level|month-level|RECORDED PRECISION/,
  );
  assert.doesNotMatch(
    html,
    /data-temporal-map|data-temporal-scroll|Jump to dates/,
  );
  const machine = await readFile(
    new URL("../js/machine.js", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(machine, /data-temporal-scroll|#temporal-timeline/);
});

test("Trajectories preserve authored stop order and do not draw route geometry", () => {
  const { atlas } = loadAtlas();
  const html = atlas.render("trajectories");
  const first = html.indexOf("Haneda");
  const second = html.indexOf("Shinjuku");
  const third = html.indexOf("Kawaguchiko");

  assert.ok(first >= 0 && second > first && third > second);
  assert.match(html, /The ticket confirms the first leg/);
  assert.match(html, /data-atlas-place="Lake Saiko"/);
  assert.match(html, /ordered stops/i);
  const detail = atlas.render("trajectories", { trailId: "arrival" });
  assert.match(detail, /data-atlas-open-record="photo-portal"/);
  assert.doesNotMatch(html + detail, /<svg|<line|marker-end|map-connections/);
});

test("Unknown views and missing selected records fall back safely", () => {
  const { atlas } = loadAtlas();
  const unknownView = atlas.render("not-a-lens");
  const unknownRecord = atlas.render("constellations", {
    recordId: "missing-record",
  });

  assert.match(unknownView, /data-atlas-view="territory" aria-pressed="true"/);
  assert.match(unknownRecord, /RECORD NOT FOUND IN THE CURRENT ARCHIVE/);
});

test("Atlas escapes archive-controlled labels before rendering", () => {
  const { atlas, window } = loadAtlas();
  window.JIHANKI_ARCHIVE[0].title = '<img src=x onerror="alert(1)">';
  const html = atlas.render("constellations", {
    recordId: "photo-portal",
  });

  assert.doesNotMatch(html, /<img src=x onerror=/);
  assert.match(html, /&lt;img src=x onerror=/);
});

test("empty relationship and trail sources remain empty instead of generating inferred connections", () => {
  const { atlas, window } = loadAtlas();
  window.JIHANKI_RELATIONSHIPS.links = () => [];
  window.JIHANKI_RELATIONSHIPS.trails = () => [];
  window.JIHANKI_DISCOVERY.search = () => [];
  const constellations = atlas.render("constellations");
  const trajectories = atlas.render("trajectories");

  assert.match(constellations, /NO CONNECTED RECORDS MATCH THIS SEARCH/);
  assert.match(trajectories, /NO AUTHORED TRAJECTORIES ARE AVAILABLE/);
  assert.doesNotMatch(
    constellations + trajectories,
    /auto-generated|inferred connection/i,
  );
});

test("machine registers Atlas as a first-class view and opens it from Home", async () => {
  const machine = await readFile(
    new URL("../js/machine.js", import.meta.url),
    "utf8",
  );
  const interactions = await readFile(
    new URL("../js/interaction-model.js", import.meta.url),
    "utf8",
  );
  assert.match(interactions, /"atlas"/);
  assert.match(machine, /function openAtlas\(/);
  assert.match(machine, /openSystemPanel\(\s*"ATLAS OF TRACES"/);
  assert.match(
    machine,
    /if \(action === "map"\)\s*\{\s*playCabinetPressCue\(\);\s*openAtlas\("territory"\)/,
  );
});

test("Atlas delegated navigation supports lenses, records, places, trails and search", async () => {
  const machine = await readFile(
    new URL("../js/machine.js", import.meta.url),
    "utf8",
  );
  assert.match(machine, /data-atlas-view/);
  assert.match(machine, /data-atlas-record/);
  assert.match(machine, /data-atlas-place/);
  assert.match(machine, /data-atlas-trail/);
  assert.match(machine, /data-atlas-search-form/);
  assert.match(machine, /data-atlas-open-record/);
  assert.match(machine, /window\.JIHANKI_ATLAS\.render/);
});

test("Atlas source records have a contextual Back action while X remains a close action", async () => {
  const machine = await readFile(
    new URL("../js/machine.js", import.meta.url),
    "utf8",
  );
  assert.match(machine, /function rememberAtlasReturn\(/);
  assert.match(machine, /function atlasReturnMarkup\(/);
  assert.match(machine, /return atlasReturnContext\s*\?/);
  assert.doesNotMatch(
    machine.slice(
      machine.indexOf("function atlasReturnMarkup("),
      machine.indexOf(
        "function returnToAtlas(",
        machine.indexOf("function atlasReturnMarkup("),
      ),
    ),
    /currentView\s*===\s*["']atlas["']/,
  );
  assert.match(machine, /function returnToAtlas\(/);
  assert.match(machine, /data-return-atlas/);
  assert.match(machine, /previousAtlasState/);
  assert.match(machine, /atlasReturnMarkup\(\)\s*\+/);
  assert.match(machine, /returnToAtlas\(\)/);
  assert.match(machine, /function closeArtifact\(/);
  assert.match(
    machine,
    /document\s*\.getElementById\("artifact-close"\)\s*\.addEventListener\("click", closeArtifact\)/,
  );
  assert.match(
    machine,
    /artifactClose\?\.addEventListener\("click", playCabinetPressCue\)/,
  );
  assert.ok(machine.includes("atlasReturnContext = null;"));
  assert.ok(
    machine.includes(
      "if (!preserveExperienceReturn) experienceReturnContext = null;",
    ),
  );
  assert.ok(machine.includes('applyTransition("CLOSE_OVERLAY")'));
});

test("Atlas scripts and styles are registered before the machine controller", async () => {
  const html = await readFile(
    new URL("../index.html", import.meta.url),
    "utf8",
  );
  assert.match(html, /css\/atlas\.css/);
  const atlasScript = html.indexOf('src="js/atlas.js"');
  const machineScript = html.indexOf('src="js/machine.js"');
  assert.ok(atlasScript >= 0 && machineScript > atlasScript);
});

test("Home exposes Atlas as the archive entry and removes the duplicate timeline button", async () => {
  const machine = await readFile(
    new URL("../js/machine.js", import.meta.url),
    "utf8",
  );
  assert.match(machine, /data-home-action="map"/);
  assert.doesNotMatch(machine, /data-home-action="temporal"/);
  assert.doesNotMatch(machine, /function openTemporalArchive\(/);
  assert.match(machine, /data-temporal-open/);
  assert.match(machine, /function openAtlas\(/);
});

test("Atlas controls use the cabinet press cue and closing a trace restarts ambient audio", async () => {
  const machine = await readFile(
    new URL("../js/machine.js", import.meta.url),
    "utf8",
  );
  assert.match(
    machine,
    /function playCabinetPressCue\(sourceControl\)[\s\S]*?sfx\?\.\("button", sourceControl\)/,
  );
  const cueStart = machine.indexOf(
    '  artifactContent.addEventListener(\n    "click",',
  );
  const cueEnd = machine.indexOf(
    '  artifactContent.addEventListener("click"',
    cueStart + 20,
  );
  assert.ok(cueStart >= 0 && cueEnd > cueStart);
  const cueHandler = machine.slice(cueStart, cueEnd);
  assert.match(cueHandler, /\.atlas-shell button/);
  assert.match(cueHandler, /playCabinetPressCue\(control\)/);
  const atlasViewStart = machine.indexOf(
    'const atlasView = event.target.closest("[data-atlas-view]")',
  );
  const atlasViewEnd = machine.indexOf(
    'const atlasRecord = event.target.closest("[data-atlas-record]")',
    atlasViewStart,
  );
  assert.ok(atlasViewStart >= 0 && atlasViewEnd > atlasViewStart);
  assert.doesNotMatch(
    machine.slice(atlasViewStart, atlasViewEnd),
    /playCabinetPressCue/,
  );

  const closeStart = machine.indexOf("function closeArtifact(");
  const closeEnd = machine.indexOf("function bindImageFallback", closeStart);
  assert.ok(closeStart >= 0 && closeEnd > closeStart);
  assert.match(
    machine.slice(closeStart, closeEnd),
    /setState\(restoreGameAudioState \|\| audioStateForView\(\)\);[\s\S]*?if \(wasOpen\) window\.JIHANKI_AUDIO\?\.start\?\.\(\)/,
  );
});
