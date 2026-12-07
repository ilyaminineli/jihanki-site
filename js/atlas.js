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

  function focusRecordMarkup(recordId) {
    if (!recordId) return "";
    const record = byId(recordId);
    if (!record)
      return '<section class="atlas-focus-record"><span class="atlas-eyebrow">ACTIVE TRACE</span><p class="atlas-empty">THE FOCUSED RECORD IS NO LONGER IN THE LIVE CATALOGUE.</p></section>';
    const places = window.JIHANKI_GEOGRAPHY?.locations?.(record) || [];
    return (
      '<section class="atlas-focus-record"><div class="atlas-focus-record-heading"><span class="atlas-eyebrow">ACTIVE TRACE / CANONICAL RECORD</span><small>' +
      esc(record.id) +
      '</small></div><strong>' +
      esc(record.title || record.id) +
      '</strong><span class="atlas-focus-record-date">' +
      esc(record.date || "DATE NOT RECORDED") +
      '</span><div class="atlas-focus-record-places"><span>PLACE MEMBERSHIP / SEPARATE INDEX</span>' +
      (places.length
        ? places.map((place) =>
            '<button type="button" data-atlas-place="' +
            esc(place) +
            '">' +
            esc(place) +
            '</button>',
          ).join("")
        : '<small>NO PLACE MEMBERSHIP RECORDED</small>') +
      '</div></section>'
    );
  }

  function connectionEndpoint(record, relationTo) {
    return (
      '<div class="atlas-connection-node"><span>' +
      esc(relationTo) +
      '</span><button type="button" data-atlas-open-record="' +
      esc(record.id) +
      '">' +
      esc(record.title || record.id) +
      '</button><small>' +
      esc(record.id) +
      '</small><small>' +
      esc(record.category || record.type || "ARCHIVE RECORD") +
      '</small></div>'
    );
  }

  function renderConnectionCard(record, link, index) {
    const related = link.item || byId(link.id);
    if (!related) return "";
    const metadata =
      link.origin === "metadata" ||
      link.direction === "unspecified" ||
      link.kind === "related-record";
    const outgoing =
      link.direction === "outgoing" || (!link.direction && !metadata);
    const from = outgoing ? record : related;
    const to = outgoing ? related : record;
    const left = metadata ? record : from;
    const right = metadata ? related : to;
    const flow = metadata
      ? '<div class="atlas-connection-association" aria-label="Association without specified direction">ASSOCIATED WITH</div>'
      : '<div class="atlas-connection-arrow" aria-hidden="true">→</div>';
    return (
      '<article class="atlas-connection-card ' +
      (metadata ? "atlas-connection-card--unspecified" : "atlas-connection-card--directed") +
      '"><div class="atlas-connection-flow">' +
      connectionEndpoint(left, metadata ? "ASSOCIATED RECORD / FOCUSED" : outgoing ? "FROM THIS RECORD" : "FROM RELATED RECORD") +
      flow +
      connectionEndpoint(right, metadata ? "ASSOCIATED RECORD / RELATED" : outgoing ? "TO RELATED RECORD" : "TO THIS RECORD") +
      '</div><div class="atlas-connection-relationship"><span class="atlas-eyebrow">CONNECTION ' +
      String(index + 1).padStart(2, "0") +
      '</span><strong>' +
      esc(link.label || link.kind || "RELATED RECORD") +
      '</strong><small>' +
      esc(link.kind || "related-record") +
      '</small><small class="atlas-connection-origin">' +
      (metadata
        ? "ARCHIVE METADATA / RELATED FIELD"
        : "CURATED RECORD-LINK SOURCE") +
      '</small>' +
      (metadata
        ? '<p class="atlas-connection-qualification">RELATIONSHIP TYPE NOT SPECIFIED BY SOURCE. DIRECTION NOT SPECIFIED. This association is not shown as a directed or typed connection.</p>'
        : "") +
      '</div><div class="atlas-connection-actions"><button type="button" data-atlas-record="' +
      esc(related.id) +
      '">FOLLOW CONNECTION</button><button type="button" data-atlas-open-record="' +
      esc(related.id) +
      '">OPEN RELATED SOURCE</button></div></article>'
    );
  }

  function renderTerritory(state) {
    const place = String(state.place || "").trim();
    if (place) return renderPlace(place, state);
    const map = window.JIHANKI_MAP?.render?.("geography") || "";
    return (
      '<section class="atlas-territory"><p class="atlas-explainer">Territory answers where archive material is located. A pin is a geographic reference, not a record relationship; unplotted or approximate place references remain visible in the index.</p>' +
      focusRecordMarkup(state.focusRecordId) +
      mapWithoutLegacySwitcher(map) +
      placeIndexMarkup() +
      "</section>"
    );
  }

  function renderPlace(place, state = {}) {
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
      '<section class="atlas-place-detail"><button type="button" class="atlas-local-back" data-atlas-view="territory" data-atlas-clear-place>← ALL TERRITORY</button><span class="atlas-eyebrow">PLACE / GEOGRAPHIC CONTEXT</span><h3>' +
      esc(place) +
      "</h3><p>" +
      esc(description) +
      '</p>' +
      focusRecordMarkup(state.focusRecordId) +
      '<section class="atlas-place-records"><div class="atlas-section-heading"><span>RECORDS INDEXED TO THIS PLACE</span><small>' +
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
      .map((link, index) => renderConnectionCard(record, link, index))
      .filter(Boolean)
      .join("");
    return (
      '<section class="atlas-constellation-detail"><button type="button" class="atlas-local-back" data-atlas-view="constellations" data-atlas-clear-record>← CONNECTION SEARCH</button><div class="atlas-record-origin"><span>SELECTED RECORD / ' +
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
      '</small></div><p>Each connection shows its two canonical endpoints. Curated links retain their authored direction; archive metadata associations stay untyped and undirected. No relationship is inferred from shared place membership.</p>' +
      (rows
        ? '<div class="atlas-connection-list">' + rows + "</div>"
        : '<p class="atlas-empty">NO EXPLICIT RECORD CONNECTIONS ARE RECORDED FOR THIS ITEM.</p>') +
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
    const recordId = state.recordId || state.focusRecordId;
    if (recordId) return renderConstellationRecord(String(recordId));
    return (
      '<section class="atlas-constellations"><p class="atlas-explainer">A constellation begins with one archive record. Follow only its source-defined record relationships; geographic place membership stays separate.</p>' +
      renderConstellationSearch(state.query) +
      "</section>"
    );
  }

  function renderChronicle(state = {}) {
    const temporal = window.JIHANKI_TEMPORAL;
    if (!temporal)
      return '<p class="atlas-empty">THE CHRONICLE MODULE IS NOT AVAILABLE.</p>';
    const stats = temporal.stats?.() || {};
    const record = state.focusRecordId ? byId(state.focusRecordId) : null;
    const parsed = record?.date ? temporal.parseDate?.(record.date) : null;
    const focusDate = record
      ? '<section class="atlas-focus-date"><span class="atlas-eyebrow">CATALOGUE DATE FIELD</span><strong>' +
        esc(record.date || "DATE NOT RECORDED") +
        "</strong><small>" +
        (parsed?.precision
          ? "RECORDED PRECISION / " + esc(parsed.precision.toUpperCase())
          : "DATE PRECISION NOT PARSED") +
        '</small><p>This is the current archive record date field. It does not establish capture, event, inscription or import time.</p></section>'
      : "";
    return (
      '<section class="atlas-chronicle"><p class="atlas-explainer">Chronicle reuses the existing archive date index. The catalogue date field is retained as recorded; it does not by itself identify whether a date is capture, event, inscription or import time. Minute, day, month and year precision remain distinct, and undated records remain separate.</p>' +
      focusRecordMarkup(state.focusRecordId) +
      focusDate +
      '<div class="atlas-chronicle-stats"><span><strong>' +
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
              "<li><strong>" +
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
    const evidence = (trail.evidence || [])
      .map((entry) => {
        const records = (entry.recordIds || []).map(
          (id) =>
            '<button type="button" data-atlas-open-record="' +
            esc(id) +
            '">' +
            esc(id) +
            "</button>",
        );
        const places = (entry.placeIds || []).map(
          (id) =>
            '<button type="button" data-atlas-place="' +
            esc(id) +
            '">' +
            esc(id) +
            "</button>",
        );
        const documents = (entry.documentIds || [])
          .map((id) => "<code>" + esc(id) + "</code>")
          .join("");
        const references = [
          records.length
            ? '<div><small>ARCHIVE RECORDS</small>' + records.join("") + "</div>"
            : "",
          documents
            ? '<div><small>SOURCE DOCUMENTS</small>' + documents + "</div>"
            : "",
          places.length
            ? '<div><small>PLACE REFERENCES</small>' + places.join("") + "</div>"
            : "",
        ].join("");
        const supports = (entry.supports || [])
          .map((value) => "<span>" + esc(value.replace(/-/g, " ")) + "</span>")
          .join("");
        const limits = (entry.limitations || [])
          .map((value) => "<li>" + esc(value) + "</li>")
          .join("");
        return (
          '<li class="atlas-trajectory-evidence-item"><div class="atlas-trajectory-evidence-heading"><strong>' +
          esc(entry.title || entry.id || "SOURCE") +
          "</strong><small>" +
          esc(String(entry.strength || "unspecified").toUpperCase()) +
          "</small></div>" +
          (entry.provenance
            ? '<p class="atlas-trajectory-provenance">' +
              esc(entry.provenance) +
              "</p>"
            : "") +
          (supports
            ? '<div class="atlas-trajectory-supports">' + supports + "</div>"
            : "") +
          (references
            ? '<div class="atlas-trajectory-references">' + references + "</div>"
            : "") +
          (limits
            ? '<div class="atlas-trajectory-limitations"><small>SOURCE LIMITS</small><ul>' +
              limits +
              "</ul></div>"
            : "") +
          "</li>"
        );
      })
      .join("");
    const evidenceMarkup = evidence
      ? '<section class="atlas-trajectory-evidence"><h4>EVIDENCE AND PROVENANCE</h4><ol class="atlas-trajectory-evidence-list">' +
        evidence +
        "</ol></section>"
      : "";
    const uncertainty = trail.uncertainty || {};
    const uncertaintyRows = [
      ["DATE PRECISION", uncertainty.datePrecision],
      ["SEQUENCE BASIS", uncertainty.sequence],
      ["STOP PRECISION", uncertainty.stopPrecision],
      ["GEOMETRY", uncertainty.geometry],
    ]
      .filter(([, value]) => value)
      .map(
        ([label, value]) =>
          "<div><small>" +
          label +
          "</small><span>" +
          esc(String(value).replace(/-/g, " ")) +
          "</span></div>",
      )
      .join("");
    const gaps = (uncertainty.gaps || [])
      .map((gap) => "<li>" + esc(gap) + "</li>")
      .join("");
    const uncertaintyMarkup =
      uncertaintyRows || gaps
        ? '<section class="atlas-trajectory-uncertainty"><h4>UNCERTAINTY / UNRESOLVED DETAILS</h4><div class="atlas-trajectory-uncertainty-grid">' +
          uncertaintyRows +
          "</div>" +
          (gaps
            ? '<ul class="atlas-trajectory-gaps">' + gaps + "</ul>"
            : "") +
          "</section>"
        : "";
    return (
      '<article class="atlas-trajectory"><span class="atlas-eyebrow">' +
      esc(trail.mode || trail.kind || "DOCUMENTED SEQUENCE") +
      "</span><h3>" +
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
      evidenceMarkup +
      uncertaintyMarkup +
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
    const evidenceCount = (trail.evidence || []).length;
    const sourceCount = new Set((trail.evidence || []).flatMap((entry) => entry.documentIds || [])).size;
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
      " linked media / " +
      evidenceCount +
      " evidence notes / " +
      sourceCount +
      ' source documents</small></div><ol class="atlas-trajectory-index-stops">' +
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
    const focusRecord = state.focusRecordId ? byId(state.focusRecordId) : null;
    const directTrajectories = focusRecord
      ? trails.filter((trail) => (trail.photoIds || []).includes(focusRecord.id))
      : [];
    const focusTrajectories = focusRecord
      ? '<section class="atlas-trajectory-focus"><div class="atlas-section-heading"><span>DIRECT MEDIA REFERENCE</span><small>' +
        directTrajectories.length +
        '</small></div>' +
        (directTrajectories.length
          ? directTrajectories.map((trail) =>
              '<button type="button" class="atlas-trajectory-focus-item" data-atlas-trail="' +
              esc(trail.id) +
              '"><strong>' +
              esc(trail.title || trail.id) +
              '</strong><small>' +
              esc(trail.kind || "AUTHORED SEQUENCE") +
              '</small></button>',
            ).join("")
          : '<p class="atlas-empty">NO AUTHORED TRAJECTORY REFERENCES THIS RECORD BY ID. Shared place membership is not used to infer a journey.</p>') +
        "</section>"
      : "";
    return (
      '<section class="atlas-trajectories"><p class="atlas-explainer">Trajectories are authored journeys or visit sequences. Stops remain in their recorded order; no route geometry, transfer or exact travel path is inferred.</p>' +
      focusRecordMarkup(state.focusRecordId) +
      focusTrajectories +
      (selected
        ? '<button type="button" class="atlas-local-back" data-atlas-view="trajectories" data-atlas-clear-trail>← ALL TRAJECTORIES</button>'
        : "") +
      content +
      "</section>"
    );
  }

  function normalizeState(view, state = {}) {
    const selected = validView(view);
    const settings = state && typeof state === "object" ? state : {};
    const focusRecordId =
      settings.focusRecordId || settings.recordId || null;
    return {
      ...settings,
      view: selected,
      focusRecordId,
      recordId:
        selected === "constellations"
          ? settings.recordId || focusRecordId
          : null,
      place: selected === "territory" ? settings.place || null : null,
      trailId: selected === "trajectories" ? settings.trailId || null : null,
    };
  }

  function currentViewMarkup(view, state = {}) {
    const settings = normalizeState(view, state);
    const selected = settings.view;
    if (selected === "territory") return renderTerritory(settings);
    if (selected === "constellations") return renderConstellations(settings);
    if (selected === "chronicle") return renderChronicle(settings);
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
    normalizeState,
  };
})();
