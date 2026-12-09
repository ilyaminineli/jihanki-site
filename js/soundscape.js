/* Acoustic Field: archive navigation, three-source instrument and local traces. */
(function () {
  "use strict";

  const EXT = /\.(mp3|wav|ogg|m4a|aac|flac|opus)$/i;
  const MAX_LAYERS = 3;
  const TRACE_KEY = "jihanki.acoustic-field.traces.v1";
  const ALL = "__all__";
  const UNKNOWN = "__unlocated__";
  const runtimes = new WeakMap();
  const bound = new WeakSet();

  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#039;",
        })[char],
    );

  function tracks() {
    const all =
      window.JIHANKI_ARCHIVE_CATALOGUE?.all?.() || window.JIHANKI_ARCHIVE || [];
    return all.filter(
      (item) =>
        item?.type === "audio" &&
        item.category === "sound" &&
        typeof item.file === "string" &&
        EXT.test(item.file) &&
        !String(item.group || "").startsWith("JIHANKI /"),
    );
  }

  function byId(id) {
    return (
      window.JIHANKI_ARCHIVE_CATALOGUE?.get?.(id) ||
      tracks().find((item) => item.id === id) ||
      null
    );
  }

  function locations(item) {
    const names =
      window.JIHANKI_GEOGRAPHY?.locations?.(item) ||
      item?.metadata?.locations ||
      [];
    return [
      ...new Set(
        names.map((name) => String(name || "").trim()).filter(Boolean),
      ),
    ];
  }

  function placeIndex() {
    const counts = new Map();
    tracks().forEach((item) => {
      const names = locations(item);
      (names.length ? names : [UNKNOWN]).forEach((name) =>
        counts.set(name, (counts.get(name) || 0) + 1),
      );
    });
    return [...counts.entries()]
      .map(([id, count]) => ({
        id,
        name: id === UNKNOWN ? "LOCATION UNRESOLVED" : id,
        count,
        description:
          id === UNKNOWN
            ? "The archive does not establish a specific recording location."
            : window.JIHANKI_GEOGRAPHY?.description?.(id) ||
              "Archive recordings associated with this place.",
      }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }

  function recordsAt(placeId) {
    if (!placeId || placeId === ALL) return tracks();
    if (placeId === UNKNOWN)
      return tracks().filter((item) => !locations(item).length);
    return tracks().filter((item) => locations(item).includes(placeId));
  }

  function linksFor(item) {
    if (!item) return [];
    if (window.JIHANKI_RELATIONSHIPS?.links)
      return window.JIHANKI_RELATIONSHIPS.links(item).filter(
        (link) => link?.item,
      );
    return (item.metadata?.related || [])
      .map((id) => ({
        item: byId(id),
        origin: "metadata",
        label: "RELATED RECORD",
      }))
      .filter((link) => link.item);
  }

  function findNode(scope, attribute, value) {
    return (
      [...scope.querySelectorAll("[" + attribute + "]")].find(
        (node) => node.getAttribute(attribute) === value,
      ) || null
    );
  }

  function readTraces() {
    try {
      const value = JSON.parse(window.localStorage?.getItem(TRACE_KEY) || "[]");
      return Array.isArray(value)
        ? value
            .filter((trace) => trace && Array.isArray(trace.sources))
            .slice(-30)
        : [];
    } catch (_) {
      return [];
    }
  }

  function writeTraces(traces) {
    try {
      window.localStorage?.setItem(
        TRACE_KEY,
        JSON.stringify(traces.slice(-30)),
      );
      return true;
    } catch (_) {
      return false;
    }
  }

  function resolveScope(root) {
    if (!root) return null;
    if (root.matches?.(".sound-installation")) return root;
    return root.querySelector?.(".sound-installation") || null;
  }

  function runtime(scope) {
    let state = runtimes.get(scope);
    if (!state) {
      state = {
        view: "field",
        placeId: ALL,
        selectedId: tracks()[0]?.id || null,
        layers: [],
        traces: readTraces(),
        preview: scope.querySelector("[data-sound-preview]"),
        status:
          "Select a recording to inspect its source and archive relationships.",
      };
      runtimes.set(scope, state);
    }
    return state;
  }

  function time(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "--:--";
    const whole = Math.floor(seconds);
    return (
      String(Math.floor(whole / 60)).padStart(2, "0") +
      ":" +
      String(whole % 60).padStart(2, "0")
    );
  }

  function selectedRecord(state) {
    return byId(state.selectedId);
  }

  function recordButton(item, selected) {
    return (
      '<button type="button" class="sound-record-entry' +
      (selected ? " is-selected" : "") +
      '" data-sound-record="' +
      esc(item.id) +
      '" aria-pressed="' +
      String(selected) +
      '">' +
      '<span class="sound-record-index">' +
      esc(item.id) +
      "</span>" +
      '<span class="sound-record-entry-copy"><strong>' +
      esc(item.title || "UNTITLED RECORDING") +
      "</strong><small>" +
      esc(item.group || item.author || "FIELD ARCHIVE") +
      "</small></span>" +
      (item.metadata?.eventId
        ? '<span class="sound-record-kind">EVENT</span>'
        : "") +
      "</button>"
    );
  }

  function graphMarkup(records, selectedId) {
    const shown = records.slice(0, 14);
    if (!shown.length)
      return '<div class="sound-field-empty">NO RECORDINGS IN THIS FIELD</div>';
    const positions = new Map();
    shown.forEach((item, index) => {
      const angle = -Math.PI / 2 + (Math.PI * 2 * index) / shown.length;
      const radius = shown.length <= 2 ? 15 : shown.length <= 5 ? 25 : 35;
      positions.set(item.id, {
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius,
      });
    });
    const visibleIds = new Set(shown.map((item) => item.id));
    const edges = [];
    const seen = new Set();
    shown.forEach((item) =>
      linksFor(item).forEach((link) => {
        if (
          !link.item ||
          !visibleIds.has(link.item.id) ||
          link.item.id === item.id
        )
          return;
        const pair = [item.id, link.item.id].sort();
        const key = pair.join("|");
        if (seen.has(key)) return;
        seen.add(key);
        edges.push({
          from: positions.get(pair[0]),
          to: positions.get(pair[1]),
          origin: link.origin === "curated" ? "curated" : "metadata",
        });
      }),
    );
    const lines = edges
      .map(
        (edge) =>
          '<line class="sound-field-edge sound-field-edge--' +
          edge.origin +
          '" x1="' +
          edge.from.x.toFixed(2) +
          '" y1="' +
          edge.from.y.toFixed(2) +
          '" x2="' +
          edge.to.x.toFixed(2) +
          '" y2="' +
          edge.to.y.toFixed(2) +
          '"></line>',
      )
      .join("");
    const nodes = shown
      .map((item, index) => {
        const point = positions.get(item.id);
        return (
          '<button type="button" class="sound-field-node' +
          (item.id === selectedId ? " is-selected" : "") +
          '" style="--sound-node-x:' +
          point.x.toFixed(2) +
          "%;--sound-node-y:" +
          point.y.toFixed(2) +
          '%" data-sound-record="' +
          esc(item.id) +
          '" title="' +
          esc(item.title) +
          '" aria-label="Open recording: ' +
          esc(item.title || item.id) +
          '" aria-pressed="' +
          String(item.id === selectedId) +
          '">' +
          String(index + 1).padStart(2, "0") +
          "</button>"
        );
      })
      .join("");
    return (
      '<div class="sound-field-network" role="group" aria-label="Archive relationship field">' +
      '<svg class="sound-field-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
      lines +
      "</svg>" +
      nodes +
      '<div class="sound-field-network-caption"><span>RELATIONSHIP FIELD / NOT A GEOGRAPHIC MAP</span><span>' +
      shown.length +
      " / " +
      records.length +
      " SHOWN</span></div></div>"
    );
  }

  function sourceDetail(item) {
    if (!item)
      return '<div class="sound-detail-empty">NO RECORDINGS IN THIS FIELD.</div>';
    const metadata = item.metadata || {};
    const names = locations(item);
    const confidence = [
      metadata.sourceConfidence,
      metadata.locationConfidence,
      metadata.animalIdentification,
    ].filter(Boolean);
    const context = [
      metadata.locationContext,
      metadata.sourceContext,
      metadata.recordingContext,
    ].filter(Boolean);
    const related = linksFor(item);
    const placeTags = names.length
      ? names
          .map(
            (name) => '<span class="sound-detail-tag">' + esc(name) + "</span>",
          )
          .join("")
      : '<span class="sound-detail-tag is-unresolved">LOCATION UNRESOLVED</span>';
    const relatedMarkup = related.length
      ? related
          .map(
            (link) =>
              '<button type="button" class="sound-related-record" data-sound-record="' +
              esc(link.item.id) +
              '"><strong>' +
              esc(link.item.title || link.item.id) +
              "</strong><small>" +
              esc(link.label || "RELATED RECORD") +
              " / " +
              (link.origin === "curated" ? "CURATED LINK" : "SOURCE METADATA") +
              "</small></button>",
          )
          .join("")
      : '<p class="sound-detail-note">No explicit related-record link is catalogued.</p>';
    return (
      '<div class="sound-detail-body">' +
      '<div class="sound-detail-id"><span>' +
      esc(item.id) +
      "</span><span>" +
      esc(item.date || "DATE NOT SPECIFIED") +
      "</span></div>" +
      '<h3 class="sound-detail-title">' +
      esc(item.title || "UNTITLED RECORDING") +
      "</h3>" +
      '<p class="sound-detail-description">' +
      esc(item.description || "No description is recorded.") +
      "</p>" +
      '<div class="sound-detail-metadata"><span>GROUP</span><strong>' +
      esc(item.group || "UNCLASSIFIED") +
      "</strong><span>CONTRIBUTOR</span><strong>" +
      esc(item.author || "NOT SPECIFIED") +
      "</strong></div>" +
      '<div class="sound-detail-subsection"><span class="sound-section-label">PLACE REFERENCES</span><div class="sound-detail-tags">' +
      placeTags +
      "</div></div>" +
      (context.length
        ? '<div class="sound-detail-subsection"><span class="sound-section-label">SOURCE CONTEXT</span><p class="sound-detail-note">' +
          esc(context.join(" ")) +
          "</p></div>"
        : "") +
      (confidence.length
        ? '<div class="sound-detail-subsection sound-detail-provenance"><span class="sound-section-label">UNCERTAINTY / ATTRIBUTION</span><p>' +
          esc(confidence.join(" · ")) +
          "</p></div>"
        : "") +
      (metadata.listeningNotes
        ? '<div class="sound-detail-subsection"><span class="sound-section-label">LISTENING NOTE</span><p class="sound-detail-note">' +
          esc(metadata.listeningNotes) +
          "</p></div>"
        : "") +
      '<div class="sound-detail-subsection"><span class="sound-section-label">RECORD RELATIONS</span><div class="sound-related-list">' +
      relatedMarkup +
      "</div></div>" +
      '<div class="sound-detail-actions"><button type="button" data-sound-preview-toggle aria-pressed="false">PLAY SOURCE</button>' +
      '<button type="button" class="is-primary" data-sound-add-layer>LOAD TO INSTRUMENT</button></div>' +
      '<div class="sound-preview-transport"><input type="range" min="0" max="1000" value="0" data-sound-preview-seek aria-label="Recording position" disabled>' +
      "<span data-sound-preview-time>--:-- / --:--</span></div></div>"
    );
  }

  function renderField(state) {
    const records = recordsAt(state.placeId);
    const active =
      records.find((item) => item.id === state.selectedId) ||
      records[0] ||
      null;
    if (active) state.selectedId = active.id;
    const index = placeIndex();
    const placeButtons =
      '<button type="button" class="sound-place-entry' +
      (state.placeId === ALL ? " is-selected" : "") +
      '" data-sound-place="' +
      ALL +
      '" aria-pressed="' +
      String(state.placeId === ALL) +
      '"><span>ALL RECORDS</span><small>' +
      tracks().length +
      "</small></button>" +
      index
        .map(
          (place) =>
            '<button type="button" class="sound-place-entry' +
            (state.placeId === place.id ? " is-selected" : "") +
            '" data-sound-place="' +
            esc(place.id) +
            '" aria-pressed="' +
            String(state.placeId === place.id) +
            '"><span>' +
            esc(place.name) +
            "</span><small>" +
            place.count +
            "</small></button>",
        )
        .join("");
    return (
      '<div class="sound-field-layout">' +
      '<aside class="sound-field-locations" aria-label="Filter recordings by location"><div class="sound-panel-heading"><span>01 / LOCATION INDEX</span><small>' +
      index.length +
      ' REFERENCES</small></div><div class="sound-place-list">' +
      placeButtons +
      "</div></aside>" +
      '<section class="sound-field-main" aria-label="Archive relationships"><div class="sound-panel-heading"><span>02 / ACOUSTIC RELATIONS</span><small>ARCHIVE LINKS</small></div>' +
      '<p class="sound-field-context">Positions arrange recordings for navigation. Lines represent declared archive relationships, not inferred geographic routes.</p>' +
      graphMarkup(records, active?.id) +
      '<div class="sound-record-strip"><div class="sound-panel-heading"><span>RECORDINGS / ' +
      esc(
        state.placeId === ALL
          ? "ALL FIELDS"
          : state.placeId === UNKNOWN
            ? "UNLOCATED"
            : state.placeId,
      ) +
      "</span><small>" +
      records.length +
      " RECORDS</small></div>" +
      (records.length
        ? records
            .map((item) => recordButton(item, item.id === active?.id))
            .join("")
        : '<p class="sound-detail-note">No recordings are indexed under this place.</p>') +
      "</div></section>" +
      '<aside class="sound-field-detail" aria-label="Selected source record"><div class="sound-panel-heading"><span>03 / SOURCE RECORD</span><small>' +
      (active?.metadata?.eventId ? "EVENT RECORD" : "ARCHIVE") +
      "</small></div>" +
      sourceDetail(active) +
      "</aside></div>"
    );
  }

  function renderLayer(layer, index) {
    const item = byId(layer.id);
    if (!item) return "";
    const title = item.title || item.id;
    return (
      '<article class="sound-layer" data-sound-layer-row="' +
      esc(layer.id) +
      '">' +
      '<div class="sound-layer-heading"><span class="sound-layer-number">0' +
      (index + 1) +
      "</span><div><strong>" +
      esc(title) +
      "</strong><small>" +
      esc(item.id) +
      " / " +
      esc(item.group || "FIELD ARCHIVE") +
      '</small></div><button type="button" class="sound-layer-remove" data-sound-layer-remove="' +
      esc(layer.id) +
      '" aria-label="Remove ' +
      esc(title) +
      '">×</button></div>' +
      '<div class="sound-layer-signal" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>' +
      '<div class="sound-layer-controls">' +
      '<button type="button" data-sound-layer-play="' +
      esc(layer.id) +
      '" aria-label="' +
      esc((layer.audio.paused ? "Play " : "Pause ") + title) +
      '" aria-pressed="' +
      String(!layer.audio.paused) +
      '">' +
      (layer.audio.paused ? "PLAY" : "PAUSE") +
      "</button>" +
      '<button type="button" data-sound-layer-loop="' +
      esc(layer.id) +
      '" aria-label="' +
      esc((layer.loop ? "Disable loop for " : "Enable loop for ") + title) +
      '" aria-pressed="' +
      String(layer.loop) +
      '" class="' +
      (layer.loop ? "is-active" : "") +
      '">LOOP</button>' +
      '<button type="button" data-sound-layer-reverse="' +
      esc(layer.id) +
      '" aria-label="' +
      esc((layer.reversed ? "Disable reverse for " : "Reverse ") + title) +
      '" aria-pressed="' +
      String(layer.reversed) +
      '" class="' +
      (layer.reversed ? "is-active" : "") +
      '"' +
      (layer.processor?.getReversedSource ? "" : " disabled") +
      (layer.reversing ? ' aria-busy="true"' : "") +
      ">REVERSE</button>" +
      '<button type="button" data-sound-layer-echo="' +
      esc(layer.id) +
      '" aria-label="' +
      esc((layer.echo ? "Disable echo for " : "Enable echo for ") + title) +
      '" aria-pressed="' +
      String(layer.echo) +
      '" class="' +
      (layer.echo ? "is-active" : "") +
      '"' +
      (layer.processor ? "" : " disabled") +
      ">ECHO</button>" +
      '<label class="sound-layer-rate">DRIFT <select data-sound-layer-rate="' +
      esc(layer.id) +
      '"><option value="0.75"' +
      (layer.speed === 0.75 ? " selected" : "") +
      '>×0.75</option><option value="1"' +
      (layer.speed === 1 ? " selected" : "") +
      '>×1.00</option><option value="1.25"' +
      (layer.speed === 1.25 ? " selected" : "") +
      ">×1.25</option></select></label>" +
      '<label class="sound-layer-level">LEVEL <input type="range" min="0" max="100" value="' +
      Math.round(layer.volume * 100) +
      '" data-sound-layer-volume="' +
      esc(layer.id) +
      '" aria-label="' +
      esc("Volume for " + title) +
      '" aria-valuetext="' +
      Math.round(layer.volume * 100) +
      ' percent"><output data-sound-layer-level="' +
      esc(layer.id) +
      '">' +
      Math.round(layer.volume * 100) +
      "%</output></label>" +
      '<label class="sound-layer-pan">PAN <input type="range" min="-100" max="100" value="' +
      Math.round(layer.pan * 100) +
      '" data-sound-layer-pan="' +
      esc(layer.id) +
      '" aria-label="' +
      esc("Pan for " + title) +
      '" aria-valuetext="' +
      (layer.pan < -0.05 ? "Left" : layer.pan > 0.05 ? "Right" : "Center") +
      '"' +
      (layer.processor?.supportsPan ? "" : " disabled") +
      '><output data-sound-layer-pan-value="' +
      esc(layer.id) +
      '">' +
      (layer.pan < -0.05 ? "L" : layer.pan > 0.05 ? "R" : "C") +
      "</output></label>" +
      "</div></article>"
    );
  }

  function renderInstrument(state) {
    const count = state.layers.length;
    return (
      '<div class="sound-instrument-view"><div class="sound-view-intro"><div><span class="sound-section-label">INSTRUMENT / RAW SOURCE MATERIAL</span>' +
      '<h2>Build a playable field</h2></div><span class="sound-layer-count">' +
      String(count).padStart(2, "0") +
      " / 03 LAYERS</span></div>" +
      '<p class="sound-view-description">Load up to three individual archive recordings and work with repetition, playback speed, spatial position and level. Original files are never modified.</p>' +
      (count
        ? '<div class="sound-layer-list">' +
          state.layers.map(renderLayer).join("") +
          "</div>"
        : '<div class="sound-instrument-empty"><strong>NO SOURCE LOADED</strong><span>Return to FIELD and select a recording to load it here.</span></div>') +
      '<div class="sound-instrument-actions"><button type="button" data-sound-weave' +
      (count ? "" : " disabled") +
      '>WEAVE / PLAY ALL</button><button type="button" data-sound-stop' +
      (count ? "" : " disabled") +
      '>STOP ALL</button><button type="button" data-sound-back-field>RETURN TO FIELD</button></div>' +
      '<div class="sound-operations-note"><span>OPERATIONS</span><p><b>LOOP</b> repeats a source. <b>REVERSE</b> plays a decoded copy backwards. <b>DRIFT</b> changes playback rate. <b>PAN</b> shifts stereo position. <b>ECHO</b> applies a short delay when Web Audio is available. <b>WEAVE</b> starts loaded sources together.</p></div></div>'
    );
  }

  function renderTrace(state) {
    const current = state.layers.length
      ? '<div class="sound-trace-current">' +
        state.layers
          .map((layer, index) => {
            const item = byId(layer.id);
            return (
              '<div class="sound-trace-source"><span>0' +
              (index + 1) +
              " / " +
              esc(item?.title || layer.id) +
              "</span><small>" +
              (layer.loop ? "LOOP" : "ONCE") +
              (layer.reversed ? " · REVERSE" : "") +
              " · ×" +
              layer.speed.toFixed(2) +
              " · " +
              Math.round(layer.volume * 100) +
              "% · PAN " +
              Math.round(layer.pan * 100) +
              "</small></div>"
            );
          })
          .join("") +
        "</div>"
      : '<div class="sound-instrument-empty"><strong>NO TRACE IN PROGRESS</strong><span>Load recordings in INSTRUMENT before preserving an arrangement.</span></div>';
    const saved = state.traces.length
      ? state.traces
          .slice()
          .reverse()
          .map(
            (trace) =>
              '<article class="sound-saved-trace"><div><strong>' +
              esc(trace.name || "UNTITLED TRACE") +
              "</strong><small>" +
              esc(trace.createdAt || "DATE NOT RECORDED") +
              " / " +
              trace.sources.length +
              " SOURCES</small><span>" +
              trace.sources.map((source) => esc(source.id)).join(" · ") +
              '</span></div><button type="button" data-sound-trace-restore="' +
              esc(trace.id) +
              '" aria-label="Restore trace ' +
              esc(trace.name || trace.id) +
              '">RESTORE</button><button type="button" data-sound-trace-delete="' +
              esc(trace.id) +
              '" aria-label="Delete trace ' +
              esc(trace.name || trace.id) +
              '">×</button></article>',
          )
          .join("")
      : '<p class="sound-detail-note">No local traces have been preserved in this browser.</p>';
    return (
      '<div class="sound-trace-view"><div class="sound-view-intro"><div><span class="sound-section-label">TRACE / PERSONAL ACOUSTIC MEMORY</span>' +
      '<h2>Preserve an arrangement</h2></div><span class="sound-layer-count">' +
      state.layers.length +
      " SOURCE(S)</span></div>" +
      '<p class="sound-view-description">A trace stores canonical source IDs and instrument settings. Original recordings stay in the archive; the arrangement is saved locally in this browser.</p>' +
      '<section class="sound-trace-preserve"><div class="sound-panel-heading"><span>CURRENT ARRANGEMENT</span><small>LOCAL / PRIVATE</small></div>' +
      current +
      '<form class="sound-trace-form" data-sound-trace-form><label for="sound-trace-name">TRACE NAME</label>' +
      '<input id="sound-trace-name" name="name" maxlength="80" placeholder="UNTITLED TRACE"><button type="submit"' +
      (state.layers.length ? "" : " disabled") +
      ">PRESERVE TRACE</button></form></section>" +
      '<section class="sound-trace-library"><div class="sound-panel-heading"><span>PRESERVED TRACES</span><small>' +
      state.traces.length +
      " / 30</small></div>" +
      saved +
      "</section></div>"
    );
  }

  function renderStage(scope, state) {
    const stage = scope.querySelector("[data-sound-stage]");
    if (stage)
      stage.innerHTML =
        state.view === "instrument"
          ? renderInstrument(state)
          : state.view === "trace"
            ? renderTrace(state)
            : renderField(state);
    scope.querySelectorAll("[data-sound-view]").forEach((button) => {
      const active = button.dataset.soundView === state.view;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const status = scope.querySelector("[data-sound-status]");
    if (status) status.textContent = state.status;
  }

  function setStatus(scope, state, message) {
    state.status = message;
    const output = scope.querySelector("[data-sound-status]");
    if (output) output.textContent = message;
  }

  function setView(scope, state, view) {
    if (!["field", "instrument", "trace"].includes(view)) return;
    state.view = view;
    renderStage(scope, state);
    window.JIHANKI_EVENTS?.record?.("sound-lab-view-opened", { view });
  }

  function updatePreview(scope, state) {
    const audio = state.preview;
    if (!audio) return;
    const button = scope.querySelector("[data-sound-preview-toggle]");
    if (button) {
      button.textContent = audio.paused ? "PLAY SOURCE" : "PAUSE SOURCE";
      button.setAttribute("aria-pressed", String(!audio.paused));
    }
    const duration = Number(audio.duration);
    const current = Number(audio.currentTime) || 0;
    const seek = scope.querySelector("[data-sound-preview-seek]");
    if (seek) {
      const canSeek = Number.isFinite(duration) && duration > 0;
      seek.disabled = !canSeek;
      seek.value = canSeek
        ? String(Math.round((current / duration) * 1000))
        : "0";
      seek.setAttribute(
        "aria-valuetext",
        time(current) + " of " + time(duration),
      );
    }
    const label = scope.querySelector("[data-sound-preview-time]");
    if (label) label.textContent = time(current) + " / " + time(duration);
  }

  function selectRecord(scope, state, id) {
    const item = byId(id);
    if (!item) return;
    state.selectedId = item.id;
    if (state.preview && state.preview.dataset.recordId !== item.id) {
      state.preview.pause();
      state.preview.currentTime = 0;
      state.preview.src = item.file;
      state.preview.dataset.recordId = item.id;
      state.preview.load();
    }
    setStatus(scope, state, "SOURCE SELECTED / " + item.id + ".");
    renderStage(scope, state);
    updatePreview(scope, state);
    window.JIHANKI_EVENTS?.record?.("sound-source-selected", {
      recordId: item.id,
    });
  }

  async function togglePreview(scope, state) {
    const item = selectedRecord(state);
    const audio = state.preview;
    if (!item || !audio) return;
    if (window.JIHANKI_AUDIO?.isMuted?.()) {
      setStatus(scope, state, "SOUND IS OFF. ENABLE IT FROM THE MACHINE HOME CONTROL.");
      updatePreview(scope, state);
      return;
    }
    if (audio.dataset.recordId !== item.id) {
      audio.src = item.file;
      audio.dataset.recordId = item.id;
      audio.load();
    }
    if (!audio.paused) {
      audio.pause();
      setStatus(scope, state, "SOURCE PREVIEW PAUSED.");
    } else {
      try {
        window.JIHANKI_AUDIO?.acquire?.({
          owner: "acoustic-field-preview",
          element: audio,
          mode: "foreground",
        });
        await audio.play();
        setStatus(
          scope,
          state,
          audio.paused
            ? "SOURCE PREVIEW DID NOT REMAIN ACTIVE."
            : "PLAYING SOURCE / " + item.id + ".",
        );
      } catch (_) {
        window.JIHANKI_AUDIO?.releaseMedia?.(audio);
        setStatus(scope, state, "SOURCE PREVIEW COULD NOT START.");
      }
    }
    updatePreview(scope, state);
  }

  async function setLayerReverse(
    scope,
    state,
    layer,
    enabled = !layer.reversed,
  ) {
    if (!layer?.processor?.getReversedSource) {
      setStatus(
        scope,
        state,
        "REVERSE REQUIRES WEB AUDIO SUPPORT IN THIS BROWSER.",
      );
      return false;
    }
    if (layer.reversing || enabled === layer.reversed) return false;

    layer.reversing = true;
    updateLayerRow(scope, layer);
    const audio = layer.audio;
    const wasPlaying = !audio.paused;
    const previousSource = layer.reversed
      ? layer.reverseSource
      : layer.originalSource;
    try {
      const nextSource = enabled
        ? layer.reverseSource ||
          (layer.reverseSource = await layer.processor.getReversedSource())
        : layer.originalSource;
      const metadataReady = new Promise((resolve, reject) => {
        const cleanup = () => {
          audio.removeEventListener("loadedmetadata", onReady);
          audio.removeEventListener("error", onError);
        };
        const onReady = () => {
          cleanup();
          resolve();
        };
        const onError = () => {
          cleanup();
          reject(new Error("REVERSED SOURCE COULD NOT BE LOADED."));
        };
        audio.addEventListener("loadedmetadata", onReady, { once: true });
        audio.addEventListener("error", onError, { once: true });
        audio.pause();
        audio.src = nextSource;
        audio.load();
        if (audio.readyState >= 1) onReady();
      });
      await metadataReady;
      audio.currentTime = 0;
      layer.reversed = enabled;
      if (wasPlaying) await audio.play();
      setStatus(
        scope,
        state,
        (enabled ? "REVERSE APPLIED TO " : "REVERSE REMOVED FROM ") +
          layer.id +
          ".",
      );
      window.JIHANKI_EVENTS?.record?.("sound-layer-reversed", {
        recordId: layer.id,
        reversed: enabled,
      });
      return true;
    } catch (error) {
      if (previousSource && audio.src !== previousSource) {
        try {
          audio.src = previousSource;
          audio.load();
        } catch (_) {}
      }
      setStatus(
        scope,
        state,
        error?.message || "REVERSE COULD NOT BE APPLIED.",
      );
      return false;
    } finally {
      layer.reversing = false;
      updateLayerRow(scope, layer);
    }
  }

  function addLayer(scope, state, item, config = {}) {
    if (!item?.file) return null;
    if (state.layers.some((layer) => layer.id === item.id)) {
      setStatus(scope, state, item.id + " IS ALREADY LOADED.");
      return null;
    }
    if (state.layers.length >= MAX_LAYERS) {
      setStatus(
        scope,
        state,
        "THREE LAYERS OCCUPIED. REMOVE A SOURCE BEFORE LOADING ANOTHER.",
      );
      return null;
    }
    const audio = document.createElement("audio");
    audio.preload = "metadata";
    audio.loop = !!config.loop;
    audio.playbackRate = Number(config.speed) || 1;
    audio.dataset.soundLabOriginalSrc = item.file;
    audio.src = item.file;
    const bank = scope.querySelector("[data-sound-audio-bank]");
    if (!bank) return null;
    bank.append(audio);
    const processor =
      window.JIHANKI_AUDIO?.createSoundLabLayer?.(audio) || null;
    const layer = {
      id: item.id,
      audio,
      processor,
      originalSource: item.file,
      reverseSource: null,
      reversed: false,
      reversing: false,
      loop: !!config.loop,
      speed: Number(config.speed) || 1,
      volume: Math.max(0, Math.min(1, Number(config.volume ?? 0.72))),
      pan: Math.max(-1, Math.min(1, Number(config.pan || 0))),
      echo: !!config.echo,
    };
    if (processor) {
      audio.volume = 1;
      processor.setGain(layer.volume);
      processor.setPan(layer.pan);
      processor.setEcho(layer.echo);
    } else {
      audio.volume = layer.volume;
    }
    window.JIHANKI_AUDIO?.bindMedia?.(bank);
    state.layers.push(layer);
    window.JIHANKI_EVENTS?.record?.("sound-layer-added", {
      recordId: item.id,
      layerCount: state.layers.length,
    });
    return layer;
  }

  function disposeLayer(layer) {
    try {
      layer.audio.pause();
      layer.audio.removeAttribute("src");
      layer.audio.load();
    } catch (_) {}
    layer.processor?.destroy?.();
    window.JIHANKI_AUDIO?.releaseSoundLabLayer?.(layer.audio);
    layer.audio.remove();
  }

  function clearLayers(state) {
    state.layers.forEach(disposeLayer);
    state.layers = [];
  }

  function updateLayerRow(scope, layer) {
    const row = findNode(scope, "data-sound-layer-row", layer.id);
    if (!row) return;
    const title = byId(layer.id)?.title || layer.id;
    const play = row.querySelector("[data-sound-layer-play]");
    if (play) {
      play.textContent = layer.audio.paused ? "PLAY" : "PAUSE";
      play.setAttribute(
        "aria-label",
        (layer.audio.paused ? "Play " : "Pause ") + title,
      );
      play.setAttribute("aria-pressed", String(!layer.audio.paused));
    }
    const loop = row.querySelector("[data-sound-layer-loop]");
    if (loop) {
      loop.classList.toggle("is-active", layer.loop);
      loop.setAttribute(
        "aria-label",
        (layer.loop ? "Disable loop for " : "Enable loop for ") + title,
      );
      loop.setAttribute("aria-pressed", String(layer.loop));
    }
    const reverse = row.querySelector("[data-sound-layer-reverse]");
    if (reverse) {
      reverse.classList.toggle("is-active", layer.reversed);
      reverse.setAttribute(
        "aria-label",
        (layer.reversed ? "Disable reverse for " : "Reverse ") + title,
      );
      reverse.setAttribute("aria-pressed", String(layer.reversed));
      reverse.disabled = !layer.processor?.getReversedSource || layer.reversing;
      if (layer.reversing) reverse.setAttribute("aria-busy", "true");
      else reverse.removeAttribute("aria-busy");
    }
    const echo = row.querySelector("[data-sound-layer-echo]");
    if (echo) {
      echo.classList.toggle("is-active", layer.echo);
      echo.setAttribute(
        "aria-label",
        (layer.echo ? "Disable echo for " : "Enable echo for ") + title,
      );
      echo.setAttribute("aria-pressed", String(layer.echo));
    }
  }

  function playLayer(scope, state, layer) {
    const manager = window.JIHANKI_AUDIO;
    if (manager?.isMuted?.()) {
      setStatus(scope, state, "SOUND IS OFF. ENABLE IT FROM THE MACHINE HOME CONTROL.");
      updateLayerRow(scope, layer);
      return false;
    }
    try {
      manager?.acquire?.({
        owner: "acoustic-field",
        element: layer.audio,
        mode: "mix",
      });
      const promise = layer.audio.play();
      if (promise?.catch)
        promise.catch(() => {
          manager?.releaseMedia?.(layer.audio);
          setStatus(scope, state, "SOURCE UNAVAILABLE: " + layer.id + ".");
          updateLayerRow(scope, layer);
        });
      updateLayerRow(scope, layer);
      return true;
    } catch (_) {
      manager?.releaseMedia?.(layer.audio);
      setStatus(scope, state, "SOURCE UNAVAILABLE: " + layer.id + ".");
      updateLayerRow(scope, layer);
      return false;
    }
  }

  function weave(scope, state) {
    if (!state.layers.length) {
      setStatus(scope, state, "LOAD AT LEAST ONE RECORDING BEFORE WEAVING.");
      return 0;
    }
    if (window.JIHANKI_AUDIO?.isMuted?.()) {
      setStatus(scope, state, "SOUND IS OFF. ENABLE IT FROM THE MACHINE HOME CONTROL.");
      return 0;
    }
    const started = state.layers.filter((layer) =>
      playLayer(scope, state, layer),
    );
    if (!started.length) return 0;
    setStatus(
      scope,
      state,
      "WEAVING " + started.length + " ARCHIVE SOURCE(S).",
    );
    window.JIHANKI_EVENTS?.record?.("sound-weave-started", {
      sources: started.map((layer) => layer.id),
    });
    return started.length;
  }

  function stopAll(scope, state) {
    state.layers.forEach((layer) => {
      try {
        layer.audio.pause();
        layer.audio.currentTime = 0;
      } catch (_) {}
      updateLayerRow(scope, layer);
    });
    if (state.layers.length) setStatus(scope, state, "INSTRUMENT STOPPED.");
  }

  function saveTrace(scope, state, form) {
    if (!state.layers.length) return;
    const name =
      String(form.elements.name?.value || "")
        .trim()
        .slice(0, 80) || "UNTITLED TRACE";
    const trace = {
      id: "trace-" + Date.now().toString(36),
      schemaVersion: 1,
      name,
      createdAt: new Date().toISOString(),
      sources: state.layers.map((layer) => ({
        id: layer.id,
        loop: layer.loop,
        speed: layer.speed,
        volume: layer.volume,
        pan: layer.pan,
        echo: layer.echo,
        reversed: layer.reversed,
      })),
    };
    const next = [...state.traces, trace].slice(-30);
    if (!writeTraces(next)) {
      setStatus(
        scope,
        state,
        "LOCAL STORAGE IS UNAVAILABLE. TRACE WAS NOT SAVED.",
      );
      return;
    }
    state.traces = next;
    setStatus(scope, state, "TRACE PRESERVED LOCALLY / " + trace.name + ".");
    window.JIHANKI_EVENTS?.record?.("sound-trace-saved", {
      traceId: trace.id,
      sourceIds: trace.sources.map((source) => source.id),
    });
    renderStage(scope, state);
  }

  async function restoreTrace(scope, state, id) {
    const trace = state.traces.find((entry) => entry.id === id);
    if (!trace) return;
    stopAll(scope, state);
    clearLayers(state);
    const unresolved = [];
    const reverseUnavailable = [];
    for (const source of trace.sources.slice(0, MAX_LAYERS)) {
      const item = byId(source.id);
      if (!item) {
        unresolved.push(source.id);
        continue;
      }
      const layer = addLayer(scope, state, item, source);
      if (
        layer &&
        source.reversed &&
        !(await setLayerReverse(scope, state, layer, true))
      )
        reverseUnavailable.push(source.id);
    }
    setView(scope, state, "instrument");
    setStatus(
      scope,
      state,
      "TRACE RESTORED / " +
        (trace.name || trace.id) +
        (unresolved.length
          ? " / MISSING SOURCES: " + unresolved.join(", ")
          : "") +
        (reverseUnavailable.length
          ? " / REVERSE UNAVAILABLE: " + reverseUnavailable.join(", ")
          : "") +
        ".",
    );
    window.JIHANKI_EVENTS?.record?.("sound-trace-restored", {
      traceId: trace.id,
      sourceIds: state.layers.map((layer) => layer.id),
    });
  }

  function deleteTrace(scope, state, id) {
    const next = state.traces.filter((trace) => trace.id !== id);
    if (!writeTraces(next)) {
      setStatus(
        scope,
        state,
        "LOCAL STORAGE IS UNAVAILABLE. TRACE WAS NOT DELETED.",
      );
      return;
    }
    state.traces = next;
    setStatus(scope, state, "TRACE REMOVED FROM THIS BROWSER.");
    renderStage(scope, state);
  }

  function render() {
    const initial = {
      view: "field",
      placeId: ALL,
      selectedId: tracks()[0]?.id || null,
      layers: [],
      traces: [],
      status:
        "Select a recording to inspect its source and archive relationships.",
    };
    return (
      '<div class="sound-suite"><section class="sound-installation" aria-labelledby="sound-lab-heading">' +
      '<header class="sound-lab-header"><div class="sound-lab-brand"><span class="sound-lab-kicker">自販機 / JIHANKI</span>' +
      '<h2 id="sound-lab-heading">SOUND LAB</h2><span class="sound-lab-subtitle">音のフィールド / ACOUSTIC FIELD</span></div>' +
      "<p>Navigate JIHANKI through sound. Discover recordings by place and relationship, then experiment with the archive as playable material.</p></header>" +
      '<nav class="sound-lab-nav" aria-label="Sound Lab views"><button type="button" data-jihanki-sfx="custom" data-sound-view="field" aria-controls="sound-lab-stage" class="is-active" aria-pressed="true"><span>01</span> FIELD</button>' +
      '<button type="button" data-jihanki-sfx="custom" data-sound-view="instrument" aria-controls="sound-lab-stage" aria-pressed="false"><span>02</span> INSTRUMENT</button>' +
      '<button type="button" data-jihanki-sfx="custom" data-sound-view="trace" aria-controls="sound-lab-stage" aria-pressed="false"><span>03</span> TRACE</button></nav>' +
      '<div id="sound-lab-stage" class="sound-lab-stage" data-sound-stage role="region" aria-label="Sound Lab workspace">' +
      renderField(initial) +
      "</div>" +
      '<p class="sound-lab-status" data-sound-status role="status" aria-live="polite">' +
      esc(initial.status) +
      "</p>" +
      '<div class="sound-lab-audio-bank" data-sound-audio-bank hidden><audio data-sound-preview preload="none"></audio></div>' +
      "</section></div>"
    );
  }

  function bind(root) {
    const scope = resolveScope(root);
    if (!scope || bound.has(scope)) return false;
    bound.add(scope);
    const state = runtime(scope);
    state.preview = scope.querySelector("[data-sound-preview]");
    window.JIHANKI_AUDIO?.bindMedia?.(scope);

    state.preview?.addEventListener("timeupdate", () =>
      updatePreview(scope, state),
    );
    state.preview?.addEventListener("loadedmetadata", () =>
      updatePreview(scope, state),
    );
    state.preview?.addEventListener("ended", () => updatePreview(scope, state));
    state.preview?.addEventListener("error", () =>
      setStatus(scope, state, "SOURCE PREVIEW COULD NOT BE LOADED."),
    );

    scope.addEventListener("click", (event) => {
      const view = event.target.closest?.("[data-sound-view]");
      if (view) {
        window.JIHANKI_AUDIO?.sfx?.("button", view);
        return setView(scope, state, view.dataset.soundView);
      }

      const place = event.target.closest?.("[data-sound-place]");
      if (place) {
        state.placeId = place.dataset.soundPlace;
        const list = recordsAt(state.placeId);
        state.selectedId = list[0]?.id || null;
        if (state.selectedId) selectRecord(scope, state, state.selectedId);
        else {
          state.preview?.pause();
          state.preview?.removeAttribute("src");
          renderStage(scope, state);
          setStatus(
            scope,
            state,
            "NO RECORDINGS ARE INDEXED UNDER THIS PLACE.",
          );
        }
        return;
      }

      const record = event.target.closest?.("[data-sound-record]");
      if (record) return selectRecord(scope, state, record.dataset.soundRecord);
      if (event.target.closest?.("[data-sound-preview-toggle]"))
        return togglePreview(scope, state);
      if (event.target.closest?.("[data-sound-add-layer]")) {
        const item = selectedRecord(state);
        const layer = addLayer(scope, state, item);
        if (layer) {
          setStatus(scope, state, item.id + " LOADED INTO THE INSTRUMENT.");
          setView(scope, state, "instrument");
        }
        return;
      }

      const play = event.target.closest?.("[data-sound-layer-play]");
      if (play) {
        const layer = state.layers.find(
          (entry) => entry.id === play.dataset.soundLayerPlay,
        );
        if (layer) {
          if (layer.audio.paused) playLayer(scope, state, layer);
          else {
            layer.audio.pause();
            updateLayerRow(scope, layer);
          }
        }
        return;
      }

      const loop = event.target.closest?.("[data-sound-layer-loop]");
      if (loop) {
        const layer = state.layers.find(
          (entry) => entry.id === loop.dataset.soundLayerLoop,
        );
        if (layer) {
          layer.loop = !layer.loop;
          layer.audio.loop = layer.loop;
          updateLayerRow(scope, layer);
          setStatus(
            scope,
            state,
            layer.id + (layer.loop ? " WILL REPEAT." : " WILL PLAY ONCE."),
          );
        }
        return;
      }

      const reverse = event.target.closest?.("[data-sound-layer-reverse]");
      if (reverse) {
        const layer = state.layers.find(
          (entry) => entry.id === reverse.dataset.soundLayerReverse,
        );
        if (layer) setLayerReverse(scope, state, layer);
        return;
      }

      const echo = event.target.closest?.("[data-sound-layer-echo]");
      if (echo) {
        const layer = state.layers.find(
          (entry) => entry.id === echo.dataset.soundLayerEcho,
        );
        if (layer?.processor) {
          layer.echo = !layer.echo;
          layer.processor.setEcho(layer.echo);
          updateLayerRow(scope, layer);
          setStatus(
            scope,
            state,
            layer.echo
              ? "ECHO APPLIED TO " + layer.id + "."
              : "ECHO REMOVED FROM " + layer.id + ".",
          );
        }
        return;
      }

      const remove = event.target.closest?.("[data-sound-layer-remove]");
      if (remove) {
        const index = state.layers.findIndex(
          (layer) => layer.id === remove.dataset.soundLayerRemove,
        );
        if (index >= 0) {
          const [layer] = state.layers.splice(index, 1);
          disposeLayer(layer);
          renderStage(scope, state);
          setStatus(scope, state, layer.id + " REMOVED FROM THE INSTRUMENT.");
        }
        return;
      }

      if (event.target.closest?.("[data-sound-weave]"))
        return weave(scope, state);
      if (event.target.closest?.("[data-sound-stop]"))
        return stopAll(scope, state);
      if (event.target.closest?.("[data-sound-back-field]"))
        return setView(scope, state, "field");

      const restore = event.target.closest?.("[data-sound-trace-restore]");
      if (restore)
        return restoreTrace(scope, state, restore.dataset.soundTraceRestore);
      const removeTrace = event.target.closest?.("[data-sound-trace-delete]");
      if (removeTrace)
        return deleteTrace(scope, state, removeTrace.dataset.soundTraceDelete);
    });

    scope.addEventListener("input", (event) => {
      const seek = event.target.closest?.("[data-sound-preview-seek]");
      if (seek && state.preview) {
        const duration = Number(state.preview.duration);
        if (Number.isFinite(duration) && duration > 0)
          state.preview.currentTime = (Number(seek.value) / 1000) * duration;
        updatePreview(scope, state);
        return;
      }
      const volume = event.target.closest?.("[data-sound-layer-volume]");
      if (volume) {
        const layer = state.layers.find(
          (entry) => entry.id === volume.dataset.soundLayerVolume,
        );
        if (!layer) return;
        layer.volume = Math.max(0, Math.min(1, Number(volume.value) / 100));
        if (layer.processor) layer.processor.setGain(layer.volume);
        else layer.audio.volume = layer.volume;
        const output = findNode(scope, "data-sound-layer-level", layer.id);
        if (output) output.textContent = Math.round(layer.volume * 100) + "%";
        volume.setAttribute(
          "aria-valuetext",
          Math.round(layer.volume * 100) + " percent",
        );
        return;
      }
      const pan = event.target.closest?.("[data-sound-layer-pan]");
      if (pan) {
        const layer = state.layers.find(
          (entry) => entry.id === pan.dataset.soundLayerPan,
        );
        if (!layer) return;
        layer.pan = Math.max(-1, Math.min(1, Number(pan.value) / 100));
        const applied = layer.processor?.setPan?.(layer.pan);
        const panLabel =
          layer.pan < -0.05 ? "Left" : layer.pan > 0.05 ? "Right" : "Center";
        const output = findNode(scope, "data-sound-layer-pan-value", layer.id);
        if (output)
          output.textContent =
            panLabel === "Left" ? "L" : panLabel === "Right" ? "R" : "C";
        pan.setAttribute("aria-valuetext", panLabel);
        if (layer.processor && applied === false)
          setStatus(
            scope,
            state,
            "STEREO POSITION IS NOT AVAILABLE IN THIS BROWSER.",
          );
      }
    });

    scope.addEventListener("change", (event) => {
      const rate = event.target.closest?.("[data-sound-layer-rate]");
      if (!rate) return;
      const layer = state.layers.find(
        (entry) => entry.id === rate.dataset.soundLayerRate,
      );
      if (!layer) return;
      layer.speed = Math.max(0.5, Math.min(1.5, Number(rate.value) || 1));
      layer.audio.playbackRate = layer.speed;
      setStatus(
        scope,
        state,
        "DRIFT RATE ×" + layer.speed.toFixed(2) + " / " + layer.id + ".",
      );
    });

    scope.addEventListener("submit", (event) => {
      const form = event.target.closest?.("[data-sound-trace-form]");
      if (!form) return;
      event.preventDefault();
      saveTrace(scope, state, form);
    });

    scope.addEventListener("keydown", (event) => {
      if (event.target.matches?.("input, textarea, select")) return;
      if (event.key === "1") setView(scope, state, "field");
      else if (event.key === "2") setView(scope, state, "instrument");
      else if (event.key === "3") setView(scope, state, "trace");
    });

    renderStage(scope, state);
    updatePreview(scope, state);
    return true;
  }

  function start(root) {
    const scope = resolveScope(root);
    return scope ? weave(scope, runtime(scope)) : 0;
  }

  function stop(root, quiet) {
    const scope = resolveScope(root);
    if (!scope) return;
    const state = runtime(scope);
    stopAll(scope, state);
    if (!quiet) setStatus(scope, state, "INSTRUMENT STOPPED.");
  }

  function dispose(root) {
    const scope = resolveScope(root);
    if (!scope) return;
    const state = runtime(scope);
    try {
      state.preview?.pause();
      state.preview?.removeAttribute("src");
      state.preview?.load();
    } catch (_) {}
    clearLayers(state);
  }

  function getState(root) {
    const scope = resolveScope(root);
    if (!scope)
      return { view: "field", running: false, activeIds: [], layerIds: [] };
    const state = runtime(scope);
    const active = state.layers
      .filter((layer) => !layer.audio.paused)
      .map((layer) => layer.id);
    return {
      view: state.view,
      placeId: state.placeId,
      selectedId: state.selectedId,
      running: active.length > 0,
      activeIds: active,
      layerIds: state.layers.map((layer) => layer.id),
    };
  }

  window.JIHANKI_SOUNDSCAPE = Object.freeze({
    tracks,
    places: placeIndex,
    render,
    bind,
    start,
    stop,
    dispose,
    getState,
  });
})();
