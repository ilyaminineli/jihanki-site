/* Atlas of Traces — visitor-facing projections over existing archive domains. */
(function () {
  "use strict";

  const VIEWS = Object.freeze([
    {
      id: "territory",
      label: "Territory",
      question: "WHERE",
      description: "Places, geographic anchors and the records indexed to them.",
    },
    {
      id: "constellations",
      label: "Constellations",
      question: "WHAT BELONGS TOGETHER",
      description: "Follow source-defined relationships between archive records.",
    },
    {
      id: "chronicle",
      label: "Chronicle",
      question: "WHEN",
      description: "Read dated records without inventing missing precision or sequence.",
    },
    {
      id: "trajectories",
      label: "Trajectories",
      question: "HOW A JOURNEY UNFOLDS",
      description: "Explore authored journeys and ordered visit sequences.",
    },
  ]);

  const esc = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  function catalogue() {
    return (
      window.JIHANKI_ARCHIVE_CATALOGUE?.all?.() ||
      window.JIHANKI_ARCHIVE ||
      []
    );
  }

  function byId(id) {
    return (
      window.JIHANKI_ARCHIVE_CATALOGUE?.get?.(id) ||
      catalogue().find((record) => record.id === id) ||
      null
    );
  }

  function validView(view) {
    return VIEWS.some((entry) => entry.id === view) ? view : "territory";
  }

  function navigation(selected) {
    return (
      '<nav class="atlas-lenses" aria-label="Atlas perspectives">' +
      VIEWS.map(
        (view) =>
          '<button type="button" class="atlas-lens" data-atlas-view="' +
          view.id +
          '" aria-pressed="' +
          (selected === view.id ? "true" : "false") +
          '"><span class="atlas-lens-question">' +
          esc(view.question) +
          '</span><strong>' +
          esc(view.label) +
          "</strong></button>",
      ).join("") +
      "</nav>"
    );
  }

  function intro(view) {
    const selected = VIEWS.find((entry) => entry.id === view) || VIEWS[0];
    return (
      '<header class="atlas-view-heading"><span class="atlas-eyebrow">' +
      esc(selected.question) +
      '</span><h2>' +
      esc(selected.label) +
      "</h2><p>" +
      esc(selected.description) +
      "</p></header>"
    );
  }

  function mapWithoutLegacySwitcher(markup) {
    const start = markup.indexOf('<div class="map-toolbar">');
    const end = markup.indexOf('<div class="map-legend">', start);
    if (start < 0 || end <= start) return markup;
    return (markup.slice(0, start) + markup.slice(end)).replace(
      '<div class="map-legend">',
      '<div class="map-legend atlas-map-legend">',
    );
  }

  function placeIndexMarkup() {
    const places = window.JIHANKI_GEOGRAPHY?.places?.() || [];
    const positions = window.JIHANKI_MAP?.positions || {};
    const unplotted = places.filter((place) => !positions[place.name]);
    if (!unplotted.length) return "";
    return (
      '<section class="atlas-unplotted"><div class="atlas-section-heading"><span>UNPLOTTED / NO EXACT MAP ANCHOR</span><small>' +
      unplotted.length +
      " place references</small></div><p>These place names remain in the archive index but have no mapped anchor in the current geography source. Their absence from the map is intentional.</p>" +
      '<div class="atlas-unplotted-list">' +
      unplotted
        .map(
          (place) =>
            '<button type="button" class="atlas-unplotted-item" data-atlas-place="' +
            esc(place.name) +
            '"><strong>' +
            esc(place.name) +
            "</strong><small>" +
            esc(
              place.nonPointReason ||
                "No map coordinate is assigned in the current geography source.",
            ) +
            "</small></button>",
        )
        .join("") +
      "</div></section>"
    );
  }

  function recordRow(item, index, relation) {
    if (!item) return "";
    const media =
      (item.category === "photo" || item.type === "image") &&
      (item.image || item.file)
        ? '<span class="atlas-record-media"><img src="' +
          esc(item.image || item.file) +
          '" alt="" loading="lazy" decoding="async"></span>'
        : '<span class="atlas-record-media atlas-record-media--text" aria-hidden="true">RECORD</span>';
    return (
      '<article class="atlas-record-row">' +
      media +
      '<div class="atlas-record-copy"><span class="atlas-record-number">' +
      String(index + 1).padStart(2, "0") +
      '</span><strong>' +
      esc(item.title || "UNTITLED") +
      "</strong><small>" +
      esc(item.date || "DATE NOT RECORDED") +
      " / " +
      esc(item.machineCategory || item.category || item.type || "ARCHIVE") +
      "</small>" +
      (relation
        ? '<span class="atlas-relation-label">' +
          esc(relation.label || relation.kind || "RELATED RECORD") +
          '</span><small class="atlas-relation-kind">' +
          esc(relation.kind || "related-record") +
          "</small>" +
          (relation.kind === "related-record"
            ? '<small class="atlas-relation-note">Relationship type not specified by source.</small>'
            : "")
        : "") +
      '</div><div class="atlas-record-actions"><button type="button" data-atlas-record="' +
      esc(item.id) +
      '">FOLLOW CONNECTION</button><button type="button" data-atlas-open-record="' +
      esc(item.id) +
      '">OPEN SOURCE</button></div></article>'
    );
  }

  function renderTerritory(state) {
    const place = String(state.place || "").trim();
    if (place) return renderPlace(place);
    const map = window.JIHANKI_MAP?.render?.("geography") || "";
    return (
      '<section class="atlas-territory"><p class="atlas-explainer">Territory answers where archive material is located. Map anchors and record counts belong here; record relationships and journeys are explored in their own lenses.</p>' +
      mapWithoutLegacySwitcher(map) +
      placeIndexMarkup() +
      "</section>"
    );
  }

  function renderPlace(place) {
    const geography = window.JIHANKI_GEOGRAPHY;
    const relationships = window.JIHANKI_RELATIONSHIPS;
    const known = (geography?.places?.() || []).find(
      (entry) => entry.name === place,
    );
    const records = geography?.entries?.(place) || [];
    const edges = (relationships?.placeEdges?.() || []).filter(
      (edge) => edge.from === place || edge.to === place,
    );
    const description =
      known?.description || geography?.description?.(place) || "";
    const recordRows = records
      .map((item, index) => recordRow(item, index, null))
      .join("");
    const edgeRows = edges
      .map((edge) => {
        const other = edge.from === place ? edge.to : edge.from;
        return (
          '<div class="atlas-place-edge"><div><span>' +
          esc(edge.label || edge.kind || "PLACE RELATIONSHIP") +
          '</span><small>' +
          esc(edge.kind || "unspecified") +
          '</small></div><button type="button" data-atlas-place="' +
          esc(other) +
          '">' +
          esc(edge.from) +
          " — " +
          esc(edge.to) +
          "</button></div>"
        );
      })
      .join("");
    return (
      '<section class="atlas-place-detail"><button type="button" class="atlas-local-back" data-atlas-view="territory">← ALL TERRITORY</button><span class="atlas-eyebrow">PLACE / GEOGRAPHIC CONTEXT</span><h3>' +
      esc(place) +
      "</h3><p>" +
      esc(description) +
      '</p><section class="atlas-place-records"><div class="atlas-section-heading"><span>RECORDS INDEXED TO THIS PLACE</span><small>' +
      records.length +
      '</small></div>' +
      (recordRows ||
        '<p class="atlas-empty">NO RECORDS ARE CURRENTLY INDEXED TO THIS PLACE.</p>') +
      "</section>" +
      '<section class="atlas-place-relationships"><div class="atlas-section-heading"><span>AUTHORED PLACE RELATIONSHIPS</span><small>' +
      edges.length +
      '</small></div><p>These are place-to-place relationships from the geographic relationship source. They are not record links or measured routes.</p>' +
      (edgeRows ||
        '<p class="atlas-empty">NO EXPLICIT PLACE RELATIONSHIPS ARE RECORDED FOR THIS PLACE.</p>') +
      "</section></section>"
    );
  }

  function renderConstellationSearch(query) {
    const needle = String(query || "").trim();
    const source = window.JIHANKI_DISCOVERY?.search?.(needle) || [];
    const relationships = window.JIHANKI_RELATIONSHIPS;
    const connected = source
      .map((item) => ({
        item,
        count: relationships?.links?.(item)?.length || 0,
      }))
      .filter((entry) => entry.count > 0)
      .sort(
        (a, b) =>
          b.count - a.count ||
          String(a.item.title || "").localeCompare(
            String(b.item.title || ""),
          ),
      )
      .slice(0, 16);
    return (
      '<form class="atlas-search" data-atlas-search-form><label for="atlas-record-search">FIND A RECORD TO FOLLOW</label><div><input id="atlas-record-search" type="search" name="query" value="' +
      esc(needle) +
      '" placeholder="Title, date, sound, place…" autocomplete="off"><button type="submit">SEARCH</button></div></form>' +
      '<div class="atlas-section-heading"><span>' +
      (needle ? "MATCHING RECORDS WITH CONNECTIONS" : "RECORDS WITH CONNECTIONS") +
      '</span><small>' +
      connected.length +
      "</small></div>" +
      (connected.length
        ? '<div class="atlas-record-results">' +
          connected
            .map(
              (entry) =>
                '<button type="button" class="atlas-record-result" data-atlas-record="' +
                esc(entry.item.id) +
                '"><span>' +
                esc(entry.item.category || entry.item.type || "RECORD") +
                '</span><strong>' +
                esc(entry.item.title || entry.item.id) +
                "</strong><small>" +
                entry.count +
                (entry.count === 1 ? " direct connection" : " direct connections") +
                " / " +
                esc(entry.item.date || "DATE NOT RECORDED") +
                "</small></button>",
            )
            .join("") +
          "</div>"
        : '<p class="atlas-empty">NO CONNECTED RECORDS MATCH THIS SEARCH. TRY A DIFFERENT TERM OR OPEN A RECORD FROM THE ARCHIVE.</p>')
    );
  }

  function renderConstellationRecord(recordId) {
    const record = byId(recordId);
    if (!record)
      return (
        '<section class="atlas-constellation-detail"><p class="atlas-empty">RECORD NOT FOUND IN THE CURRENT ARCHIVE.</p><button type="button" data-atlas-view="constellations">BACK TO CONNECTION SEARCH</button></section>'
      );
    const links = window.JIHANKI_RELATIONSHIPS?.links?.(record) || [];
    const locations = window.JIHANKI_GEOGRAPHY?.locations?.(record) || [];
    const rows = links
      .map((link, index) =>
        recordRow(link.item || byId(link.id), index, link),
      )
      .join("");
    return (
      '<section class="atlas-constellation-detail"><button type="button" class="atlas-local-back" data-atlas-view="constellations">← CONNECTION SEARCH</button><div class="atlas-record-origin"><span>SELECTED RECORD / ' +
      esc(record.category || record.type || "ARCHIVE") +
      '</span><h3>' +
      esc(record.title || record.id) +
      '</h3><small>' +
      esc(record.date || "DATE NOT RECORDED") +
      " / " +
      esc(record.id) +
      '</small><button type="button" data-atlas-open-record="' +
      esc(record.id) +
      '">OPEN CANONICAL SOURCE RECORD</button></div>' +
      '<section class="atlas-record-connections"><div class="atlas-section-heading"><span>RECORD CONNECTIONS</span><small>' +
      links.length +
      '</small></div><p>Each row preserves the relationship label and kind supplied by the archive. The list does not imply a direction or chronological order unless the source label says so.</p>' +
      (rows ||
        '<p class="atlas-empty">NO EXPLICIT RECORD CONNECTIONS ARE RECORDED FOR THIS ITEM.</p>') +
      "</section>" +
      '<section class="atlas-record-locations"><div class="atlas-section-heading"><span>PLACE MEMBERSHIP / SEPARATE INDEX</span><small>' +
      locations.length +
      '</small></div><p>Shared place membership is locational context, not proof that two records describe the same event or are otherwise related.</p>' +
      (locations.length
        ? locations
            .map(
              (name) =>
                '<button type="button" data-atlas-place="' +
                esc(name) +
                '">' +
                esc(name) +
                "</button>",
            )
            .join("")
        : '<p class="atlas-empty">NO PLACE MEMBERSHIP IS RECORDED FOR THIS ITEM.</p>') +
      "</section></section>"
    );
  }

  function renderConstellations(state) {
    if (state.recordId)
      return renderConstellationRecord(String(state.recordId));
    return (
      '<section class="atlas-constellations"><p class="atlas-explainer">A constellation begins with one archive record. Follow only its source-defined record relationships; geographic place membership stays separate.</p>' +
      renderConstellationSearch(state.query) +
      "</section>"
    );
  }

  function renderChronicle() {
    const temporal = window.JIHANKI_TEMPORAL;
    if (!temporal)
      return '<p class="atlas-empty">THE CHRONICLE MODULE IS NOT AVAILABLE.</p>';
    const stats = temporal.stats?.() || {};
    return (
      '<section class="atlas-chronicle"><p class="atlas-explainer">Chronicle reuses the archive timeline. Minute, day, month and year precision remain distinct; undated records are not assigned a date.</p><div class="atlas-chronicle-stats"><span><strong>' +
      Number(stats.total || 0) +
      "</strong> records</span><span><strong>" +
      Number(stats.minute || 0) +
      "</strong> timestamped</span><span><strong>" +
      Number(stats.day || 0) +
      "</strong> day-level</span><span><strong>" +
      Number(stats.month || 0) +
      "</strong> month-level</span><span><strong>" +
      Number(stats.year || 0) +
      "</strong> year-only</span><span><strong>" +
      Number(stats.undated || 0) +
      "</strong> undated</span></div>" +
      temporal.render() +
      "</section>"
    );
  }

  function renderTrajectory(trail) {
    const archive = catalogue();
    const stops = (trail.stops || [])
      .map(
        (name, index) =>
          '<li><span>' +
          String(index + 1).padStart(2, "0") +
          '</span><button type="button" data-atlas-place="' +
          esc(name) +
          '">' +
          esc(name) +
          "</button></li>",
      )
      .join("");
    const stages = Array.isArray(trail.stages)
      ? trail.stages
          .map(
            (stage) =>
              '<li><strong>' +
              esc(stage.title || "STAGE") +
              "</strong><span>" +
              esc(stage.detail || "") +
              "</span></li>",
          )
          .join("")
      : "";
    const photos = (trail.photoIds || [])
      .map((id) => archive.find((item) => item.id === id) || byId(id))
      .filter((item) => item && item.file);
    const media = photos.length
      ? '<div class="atlas-trajectory-media"><span>CONNECTED SOURCE MEDIA</span><div>' +
        photos
          .map(
            (item) =>
              '<button type="button" data-atlas-open-record="' +
              esc(item.id) +
              '"><img src="' +
              esc(item.image || item.file) +
              '" alt="" loading="lazy" decoding="async"><small>' +
              esc(item.title || item.id) +
              "</small></button>",
          )
          .join("") +
        "</div></div>"
      : "";
    return (
      '<article class="atlas-trajectory"><span class="atlas-eyebrow">' +
      esc(trail.mode || trail.kind || "DOCUMENTED SEQUENCE") +
      '</span><h3>' +
      esc(trail.title || trail.id) +
      "</h3><p>" +
      esc(trail.description || "") +
      '</p><p class="atlas-sequence-note">Ordered stops are presented as authored. This view does not draw route geometry or imply a measured path.</p>' +
      (stages
        ? '<ol class="atlas-trajectory-stages">' + stages + "</ol>"
        : "") +
      '<ol class="atlas-trajectory-stops">' +
      stops +
      "</ol>" +
      media +
      "</article>"
    );
  }

  function renderTrajectoryIndex(trail) {
    const stops = (trail.stops || [])
      .map(
        (name, index) =>
          '<li><span>' +
          String(index + 1).padStart(2, "0") +
          '</span><button type="button" data-atlas-place="' +
          esc(name) +
          '">' +
          esc(name) +
          "</button></li>",
      )
      .join("");
    const recordCount = (trail.photoIds || []).length;
    return (
      '<article class="atlas-trajectory-index-item"><div class="atlas-trajectory-index-copy"><span class="atlas-eyebrow">' +
      esc(trail.mode || trail.kind || "DOCUMENTED SEQUENCE") +
      '</span><h3>' +
      esc(trail.title || trail.id) +
      "</h3><p>" +
      esc(trail.description || "") +
      '</p><small>' +
      (trail.stops || []).length +
      " ordered stops / " +
      recordCount +
      ' linked media references</small></div><ol class="atlas-trajectory-index-stops">' +
      stops +
      '</ol><button type="button" class="atlas-trajectory-open" data-atlas-trail="' +
      esc(trail.id) +
      '">FOLLOW THIS SEQUENCE</button></article>'
    );
  }

  function renderTrajectories(state) {
    const trails = window.JIHANKI_RELATIONSHIPS?.trails?.() || [];
    if (!trails.length)
      return '<section class="atlas-trajectories"><p class="atlas-empty">NO AUTHORED TRAJECTORIES ARE AVAILABLE.</p></section>';
    const selected = state.trailId
      ? trails.find((trail) => trail.id === state.trailId)
      : null;
    const content = selected
      ? renderTrajectory(selected)
      : '<div class="atlas-trajectory-index">' +
        trails.map(renderTrajectoryIndex).join("") +
        "</div>";
    return (
      '<section class="atlas-trajectories"><p class="atlas-explainer">Trajectories are authored journeys or visit sequences. Stops remain in their recorded order; no route geometry, transfer or exact travel path is inferred.</p>' +
      (selected
        ? '<button type="button" class="atlas-local-back" data-atlas-view="trajectories">← ALL TRAJECTORIES</button>'
        : "") +
      content +
      "</section>"
    );
  }

  function currentViewMarkup(view, state = {}) {
    const selected = validView(view);
    const settings = state && typeof state === "object" ? state : {};
    if (selected === "territory") return renderTerritory(settings);
    if (selected === "constellations") return renderConstellations(settings);
    if (selected === "chronicle") return renderChronicle();
    return renderTrajectories(settings);
  }

  function render(view = "territory", state = {}) {
    const selected = validView(view);
    return (
      '<section class="atlas-shell" data-atlas-root data-atlas-current-view="' +
      selected +
      '"><header class="atlas-header"><span class="atlas-eyebrow">JIHANKI / LIVING ARCHIVE</span><h1>ATLAS OF TRACES</h1><p>One archive. Four ways to encounter its structure.</p></header>' +
      navigation(selected) +
      intro(selected) +
      '<div class="atlas-view-content">' +
      currentViewMarkup(selected, state) +
      "</div></section>"
    );
  }

  window.JIHANKI_ATLAS = {
    views() {
      return VIEWS.map((view) => ({ ...view }));
    },
    render,
    currentViewMarkup,
  };
})();
