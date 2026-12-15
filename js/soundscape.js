!(function () {
  "use strict";
  const e = /\.(mp3|wav|ogg|m4a|aac|flac|opus)$/i,
    t = "jihanki.acoustic-field.traces.v1",
    a = "__all__",
    s = "__unlocated__",
    n = new WeakMap(),
    r = new WeakSet(),
    o = (e) =>
      String(e ?? "").replace(
        /[&<>"']/g,
        (e) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;",
          })[e],
      );
  function i() {
    return (
      window.JIHANKI_ARCHIVE_CATALOGUE?.all?.() ||
      window.JIHANKI_ARCHIVE ||
      []
    ).filter(
      (t) =>
        "audio" === t?.type &&
        "sound" === t.category &&
        "string" == typeof t.file &&
        e.test(t.file) &&
        !String(t.group || "").startsWith("JIHANKI /"),
    );
  }
  function d(e) {
    return (
      window.JIHANKI_ARCHIVE_CATALOGUE?.get?.(e) ||
      i().find((t) => t.id === e) ||
      null
    );
  }
  function l(e) {
    const t =
      window.JIHANKI_GEOGRAPHY?.locations?.(e) || e?.metadata?.locations || [];
    return [...new Set(t.map((e) => String(e || "").trim()).filter(Boolean))];
  }
  function u() {
    const e = new Map();
    return (
      i().forEach((t) => {
        const a = l(t);
        (a.length ? a : [s]).forEach((t) => e.set(t, (e.get(t) || 0) + 1));
      }),
      [...e.entries()]
        .map(([e, t]) => ({
          id: e,
          name: e === s ? "LOCATION UNRESOLVED" : e,
          count: t,
          description:
            e === s
              ? "The archive does not establish a specific recording location."
              : window.JIHANKI_GEOGRAPHY?.description?.(e) ||
                "Archive recordings associated with this place.",
        }))
        .sort((e, t) => t.count - e.count || e.name.localeCompare(t.name))
    );
  }
  function c(e) {
    return e && e !== a
      ? e === s
        ? i().filter((e) => !l(e).length)
        : i().filter((t) => l(t).includes(e))
      : i();
  }
  function p(e) {
    return e
      ? window.JIHANKI_RELATIONSHIPS?.links
        ? window.JIHANKI_RELATIONSHIPS.links(e).filter((e) => e?.item)
        : (e.metadata?.related || [])
            .map((e) => ({
              item: d(e),
              origin: "metadata",
              label: "RELATED RECORD",
            }))
            .filter((e) => e.item)
      : [];
  }
  function E(e, t, a) {
    return (
      [...e.querySelectorAll("[" + t + "]")].find(
        (e) => e.getAttribute(t) === a,
      ) || null
    );
  }
  function v() {
    try {
      const e = JSON.parse(window.localStorage?.getItem(t) || "[]");
      return Array.isArray(e)
        ? e.filter((e) => e && Array.isArray(e.sources)).slice(-30)
        : [];
    } catch (e) {
      return [];
    }
  }
  function I(e) {
    try {
      return (
        window.localStorage?.setItem(t, JSON.stringify(e.slice(-30))),
        !0
      );
    } catch (e) {
      return !1;
    }
  }
  function b(e) {
    return e
      ? e.matches?.(".sound-installation")
        ? e
        : e.querySelector?.(".sound-installation") || null
      : null;
  }
  function g(e) {
    let t = n.get(e);
    return (
      t ||
        ((t = {
          view: "field",
          placeId: a,
          selectedId: i()[0]?.id || null,
          layers: [],
          traces: v(),
          preview: e.querySelector("[data-sound-preview]"),
          status:
            "Select a recording to inspect its source and archive relationships.",
        }),
        n.set(e, t)),
      t
    );
  }
  function A(e) {
    if (!Number.isFinite(e) || e < 0) return "--:--";
    const t = Math.floor(e);
    return (
      String(Math.floor(t / 60)).padStart(2, "0") +
      ":" +
      String(t % 60).padStart(2, "0")
    );
  }
  function R(e) {
    return d(e.selectedId);
  }
  function m(e) {
    const t = c(e.placeId),
      n = t.find((t) => t.id === e.selectedId) || t[0] || null;
    n && (e.selectedId = n.id);
    const r = u(),
      d =
        '<button type="button" class="sound-place-entry' +
        (e.placeId === a ? " is-selected" : "") +
        '" data-sound-place="' +
        a +
        '" aria-pressed="' +
        String(e.placeId === a) +
        '"><span>ALL RECORDS</span><small>' +
        i().length +
        "</small></button>" +
        r
          .map(
            (t) =>
              '<button type="button" class="sound-place-entry' +
              (e.placeId === t.id ? " is-selected" : "") +
              '" data-sound-place="' +
              o(t.id) +
              '" aria-pressed="' +
              String(e.placeId === t.id) +
              '"><span>' +
              o(t.name) +
              "</span><small>" +
              t.count +
              "</small></button>",
          )
          .join("");
    return (
      '<div class="sound-field-layout"><aside class="sound-field-locations" aria-label="Filter recordings by location"><div class="sound-panel-heading"><span>01 / LOCATION INDEX</span><small>' +
      r.length +
      ' REFERENCES</small></div><div class="sound-place-list">' +
      d +
      '</div></aside><section class="sound-field-main" aria-label="Archive relationships"><div class="sound-panel-heading"><span>02 / ACOUSTIC RELATIONS</span><small>ARCHIVE LINKS</small></div><p class="sound-field-context">Positions arrange recordings for navigation. Lines represent declared archive relationships, not inferred geographic routes.</p>' +
      (function (e, t) {
        const a = e.slice(0, 14);
        if (!a.length)
          return '<div class="sound-field-empty">NO RECORDINGS IN THIS FIELD</div>';
        const s = new Map();
        a.forEach((e, t) => {
          const n = -Math.PI / 2 + (2 * Math.PI * t) / a.length,
            r = a.length <= 2 ? 15 : a.length <= 5 ? 25 : 35;
          s.set(e.id, { x: 50 + Math.cos(n) * r, y: 50 + Math.sin(n) * r });
        });
        const n = new Set(a.map((e) => e.id)),
          r = [],
          i = new Set();
        return (
          a.forEach((e) =>
            p(e).forEach((t) => {
              if (!t.item || !n.has(t.item.id) || t.item.id === e.id) return;
              const a = [e.id, t.item.id].sort(),
                o = a.join("|");
              i.has(o) ||
                (i.add(o),
                r.push({
                  from: s.get(a[0]),
                  to: s.get(a[1]),
                  origin: "curated" === t.origin ? "curated" : "metadata",
                }));
            }),
          ),
          '<div class="sound-field-network" role="group" aria-label="Archive relationship field"><svg class="sound-field-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
            r
              .map(
                (e) =>
                  '<line class="sound-field-edge sound-field-edge--' +
                  e.origin +
                  '" x1="' +
                  e.from.x.toFixed(2) +
                  '" y1="' +
                  e.from.y.toFixed(2) +
                  '" x2="' +
                  e.to.x.toFixed(2) +
                  '" y2="' +
                  e.to.y.toFixed(2) +
                  '"></line>',
              )
              .join("") +
            "</svg>" +
            a
              .map((e, a) => {
                const n = s.get(e.id);
                return (
                  '<button type="button" class="sound-field-node' +
                  (e.id === t ? " is-selected" : "") +
                  '" style="--sound-node-x:' +
                  n.x.toFixed(2) +
                  "%;--sound-node-y:" +
                  n.y.toFixed(2) +
                  '%" data-sound-record="' +
                  o(e.id) +
                  '" title="' +
                  o(e.title) +
                  '" aria-label="Open recording: ' +
                  o(e.title || e.id) +
                  '" aria-pressed="' +
                  String(e.id === t) +
                  '">' +
                  String(a + 1).padStart(2, "0") +
                  "</button>"
                );
              })
              .join("") +
            '<div class="sound-field-network-caption"><span>RELATIONSHIP FIELD / NOT A GEOGRAPHIC MAP</span><span>' +
            a.length +
            " / " +
            e.length +
            " SHOWN</span></div></div>"
        );
      })(t, n?.id) +
      '<div class="sound-record-strip"><div class="sound-panel-heading"><span>RECORDINGS / ' +
      o(
        e.placeId === a
          ? "ALL FIELDS"
          : e.placeId === s
            ? "UNLOCATED"
            : e.placeId,
      ) +
      "</span><small>" +
      t.length +
      " RECORDS</small></div>" +
      (t.length
        ? t
            .map((e) =>
              (function (e, t) {
                return (
                  '<button type="button" class="sound-record-entry' +
                  (t ? " is-selected" : "") +
                  '" data-sound-record="' +
                  o(e.id) +
                  '" aria-pressed="' +
                  String(t) +
                  '"><span class="sound-record-entry-copy"><strong>' +
                  o(e.title || "UNTITLED RECORDING") +
                  "</strong><small>" +
                  o(e.group || e.author || "FIELD ARCHIVE") +
                  "</small></span>" +
                  (e.metadata?.eventId
                    ? '<span class="sound-record-kind">EVENT</span>'
                    : "") +
                  "</button>"
                );
              })(e, e.id === n?.id),
            )
            .join("")
        : '<p class="sound-detail-note">No recordings are indexed under this place.</p>') +
      '</div></section><aside class="sound-field-detail" aria-label="Selected source record"><div class="sound-panel-heading"><span>03 / SOURCE RECORD</span><small>' +
      (n?.metadata?.eventId ? "EVENT RECORD" : "ARCHIVE") +
      "</small></div>" +
      (function (e) {
        if (!e)
          return '<div class="sound-detail-empty">NO RECORDINGS IN THIS FIELD.</div>';
        const t = e.metadata || {},
          a = l(e),
          s = [
            t.sourceConfidence,
            t.locationConfidence,
            t.animalIdentification,
          ].filter(Boolean),
          n = [t.locationContext, t.sourceContext, t.recordingContext].filter(
            Boolean,
          ),
          r = p(e),
          i = a.length
            ? a
                .map(
                  (e) => '<span class="sound-detail-tag">' + o(e) + "</span>",
                )
                .join("")
            : '<span class="sound-detail-tag is-unresolved">LOCATION UNRESOLVED</span>',
          d = r.length
            ? r
                .map(
                  (e) =>
                    '<button type="button" class="sound-related-record" data-sound-record="' +
                    o(e.item.id) +
                    '"><strong>' +
                    o(e.item.title || e.item.id) +
                    "</strong><small>" +
                    o(e.label || "RELATED RECORD") +
                    " / " +
                    ("curated" === e.origin
                      ? "CURATED LINK"
                      : "SOURCE METADATA") +
                    "</small></button>",
                )
                .join("")
            : '<p class="sound-detail-note">No explicit related-record link is catalogued.</p>';
        return (
          '<div class="sound-detail-body"><div class="sound-detail-id"><span>' +
          o(e.id) +
          "</span><span>" +
          o(e.date || "DATE NOT SPECIFIED") +
          '</span></div><h3 class="sound-detail-title">' +
          o(e.title || "UNTITLED RECORDING") +
          '</h3><p class="sound-detail-description">' +
          o(e.description || "No description is recorded.") +
          '</p><div class="sound-detail-metadata"><span>GROUP</span><strong>' +
          o(e.group || "UNCLASSIFIED") +
          "</strong><span>CONTRIBUTOR</span><strong>" +
          o(e.author || "NOT SPECIFIED") +
          '</strong></div><div class="sound-detail-subsection"><span class="sound-section-label">PLACE REFERENCES</span><div class="sound-detail-tags">' +
          i +
          "</div></div>" +
          (n.length
            ? '<div class="sound-detail-subsection"><span class="sound-section-label">SOURCE CONTEXT</span><p class="sound-detail-note">' +
              o(n.join(" ")) +
              "</p></div>"
            : "") +
          (s.length
            ? '<div class="sound-detail-subsection sound-detail-provenance"><span class="sound-section-label">UNCERTAINTY / ATTRIBUTION</span><p>' +
              o(s.join(" · ")) +
              "</p></div>"
            : "") +
          (t.listeningNotes
            ? '<div class="sound-detail-subsection"><span class="sound-section-label">LISTENING NOTE</span><p class="sound-detail-note">' +
              o(t.listeningNotes) +
              "</p></div>"
            : "") +
          '<div class="sound-detail-subsection"><span class="sound-section-label">RECORD RELATIONS</span><div class="sound-related-list">' +
          d +
          '</div></div><div class="sound-detail-actions"><button type="button" data-sound-preview-toggle aria-pressed="false">PLAY SOURCE</button><button type="button" class="is-primary" data-sound-add-layer>LOAD TO INSTRUMENT</button></div><div class="sound-preview-transport"><input type="range" min="0" max="1000" value="0" data-sound-preview-seek aria-label="Recording position" disabled><span data-sound-preview-time>--:-- / --:--</span></div></div>'
        );
      })(n) +
      "</aside></div>"
    );
  }
  function f(e, t) {
    const a = d(e.id);
    if (!a) return "";
    const s = a.title || a.id;
    return (
      '<article class="sound-layer" data-sound-layer-row="' +
      o(e.id) +
      '"><div class="sound-layer-heading"><span class="sound-layer-number">0' +
      (t + 1) +
      "</span><div><strong>" +
      o(s) +
      "</strong><small>" +
      o(a.id) +
      " / " +
      o(a.group || "FIELD ARCHIVE") +
      '</small></div><button type="button" class="sound-layer-remove" data-sound-layer-remove="' +
      o(e.id) +
      '" aria-label="Remove ' +
      o(s) +
      '">×</button></div><div class="sound-layer-signal" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><div class="sound-layer-controls"><button type="button" data-sound-layer-play="' +
      o(e.id) +
      '" aria-label="' +
      o((e.audio.paused ? "Play " : "Pause ") + s) +
      '" aria-pressed="' +
      String(!e.audio.paused) +
      '">' +
      (e.audio.paused ? "PLAY" : "PAUSE") +
      '</button><button type="button" data-sound-layer-loop="' +
      o(e.id) +
      '" aria-label="' +
      o((e.loop ? "Disable loop for " : "Enable loop for ") + s) +
      '" aria-pressed="' +
      String(e.loop) +
      '" class="' +
      (e.loop ? "is-active" : "") +
      '">LOOP</button><button type="button" data-sound-layer-reverse="' +
      o(e.id) +
      '" aria-label="' +
      o((e.reversed ? "Disable reverse for " : "Reverse ") + s) +
      '" aria-pressed="' +
      String(e.reversed) +
      '" class="' +
      (e.reversed ? "is-active" : "") +
      '"' +
      (e.processor?.getReversedSource ? "" : " disabled") +
      (e.reversing ? ' aria-busy="true"' : "") +
      '>REVERSE</button><button type="button" data-sound-layer-echo="' +
      o(e.id) +
      '" aria-label="' +
      o((e.echo ? "Disable echo for " : "Enable echo for ") + s) +
      '" aria-pressed="' +
      String(e.echo) +
      '" class="' +
      (e.echo ? "is-active" : "") +
      '"' +
      (e.processor ? "" : " disabled") +
      '>ECHO</button><label class="sound-layer-rate">DRIFT <select data-sound-layer-rate="' +
      o(e.id) +
      '"><option value="0.75"' +
      (0.75 === e.speed ? " selected" : "") +
      '>×0.75</option><option value="1"' +
      (1 === e.speed ? " selected" : "") +
      '>×1.00</option><option value="1.25"' +
      (1.25 === e.speed ? " selected" : "") +
      '>×1.25</option></select></label><label class="sound-layer-level">LEVEL <input type="range" min="0" max="100" value="' +
      Math.round(100 * e.volume) +
      '" data-sound-layer-volume="' +
      o(e.id) +
      '" aria-label="' +
      o("Volume for " + s) +
      '" aria-valuetext="' +
      Math.round(100 * e.volume) +
      ' percent"><output data-sound-layer-level="' +
      o(e.id) +
      '">' +
      Math.round(100 * e.volume) +
      '%</output></label><label class="sound-layer-pan">PAN <input type="range" min="-100" max="100" value="' +
      Math.round(100 * e.pan) +
      '" data-sound-layer-pan="' +
      o(e.id) +
      '" aria-label="' +
      o("Pan for " + s) +
      '" aria-valuetext="' +
      (e.pan < -0.05 ? "Left" : e.pan > 0.05 ? "Right" : "Center") +
      '"' +
      (e.processor?.supportsPan ? "" : " disabled") +
      '><output data-sound-layer-pan-value="' +
      o(e.id) +
      '">' +
      (e.pan < -0.05 ? "L" : e.pan > 0.05 ? "R" : "C") +
      "</output></label></div></article>"
    );
  }
  function S(e, t) {
    const a = e.querySelector("[data-sound-stage]");
    (a &&
      (a.innerHTML =
        "instrument" === t.view
          ? (function (e) {
              const t = e.layers.length;
              return (
                '<div class="sound-instrument-view"><div class="sound-view-intro"><div><span class="sound-section-label">INSTRUMENT / RAW SOURCE MATERIAL</span><h2>Build a playable field</h2></div><span class="sound-layer-count">' +
                String(t).padStart(2, "0") +
                ' / 03 LAYERS</span></div><p class="sound-view-description">Load up to three individual archive recordings and work with repetition, playback speed, spatial position and level. Original files are never modified.</p>' +
                (t
                  ? '<div class="sound-layer-list">' +
                    e.layers.map(f).join("") +
                    "</div>"
                  : '<div class="sound-instrument-empty"><strong>NO SOURCE LOADED</strong><span>Return to FIELD and select a recording to load it here.</span></div>') +
                '<div class="sound-instrument-actions"><button type="button" data-sound-weave' +
                (t ? "" : " disabled") +
                '>WEAVE / PLAY ALL</button><button type="button" data-sound-stop' +
                (t ? "" : " disabled") +
                '>STOP ALL</button><button type="button" data-sound-back-field>RETURN TO FIELD</button></div><div class="sound-operations-note"><span>OPERATIONS</span><p><b>LOOP</b> repeats a source. <b>REVERSE</b> plays a decoded copy backwards. <b>DRIFT</b> changes playback rate. <b>PAN</b> shifts stereo position. <b>ECHO</b> applies a short delay when Web Audio is available. <b>WEAVE</b> starts loaded sources together.</p></div></div>'
              );
            })(t)
          : "trace" === t.view
            ? (function (e) {
                const t = e.layers.length
                    ? '<div class="sound-trace-current">' +
                      e.layers
                        .map((e, t) => {
                          const a = d(e.id);
                          return (
                            '<div class="sound-trace-source"><span>0' +
                            (t + 1) +
                            " / " +
                            o(a?.title || e.id) +
                            "</span><small>" +
                            (e.loop ? "LOOP" : "ONCE") +
                            (e.reversed ? " · REVERSE" : "") +
                            " · ×" +
                            e.speed.toFixed(2) +
                            " · " +
                            Math.round(100 * e.volume) +
                            "% · PAN " +
                            Math.round(100 * e.pan) +
                            "</small></div>"
                          );
                        })
                        .join("") +
                      "</div>"
                    : '<div class="sound-instrument-empty"><strong>NO TRACE IN PROGRESS</strong><span>Load recordings in INSTRUMENT before preserving an arrangement.</span></div>',
                  a = e.traces.length
                    ? e.traces
                        .slice()
                        .reverse()
                        .map(
                          (e) =>
                            '<article class="sound-saved-trace"><div><strong>' +
                            o(e.name || "UNTITLED TRACE") +
                            "</strong><small>" +
                            o(e.createdAt || "DATE NOT RECORDED") +
                            " / " +
                            e.sources.length +
                            " SOURCES</small><span>" +
                            e.sources.map((e) => o(e.id)).join(" · ") +
                            '</span></div><button type="button" data-sound-trace-restore="' +
                            o(e.id) +
                            '" aria-label="Restore trace ' +
                            o(e.name || e.id) +
                            '">RESTORE</button><button type="button" data-sound-trace-delete="' +
                            o(e.id) +
                            '" aria-label="Delete trace ' +
                            o(e.name || e.id) +
                            '">×</button></article>',
                        )
                        .join("")
                    : '<p class="sound-detail-note">No local traces have been preserved in this browser.</p>';
                return (
                  '<div class="sound-trace-view"><div class="sound-view-intro"><div><span class="sound-section-label">TRACE / PERSONAL ACOUSTIC MEMORY</span><h2>Preserve an arrangement</h2></div><span class="sound-layer-count">' +
                  e.layers.length +
                  ' SOURCE(S)</span></div><p class="sound-view-description">A trace stores canonical source IDs and instrument settings. Original recordings stay in the archive; the arrangement is saved locally in this browser.</p><section class="sound-trace-preserve"><div class="sound-panel-heading"><span>CURRENT ARRANGEMENT</span><small>LOCAL / PRIVATE</small></div>' +
                  t +
                  '<form class="sound-trace-form" data-sound-trace-form><label for="sound-trace-name">TRACE NAME</label><input id="sound-trace-name" name="name" maxlength="80" placeholder="UNTITLED TRACE"><button type="submit"' +
                  (e.layers.length ? "" : " disabled") +
                  '>PRESERVE TRACE</button></form></section><section class="sound-trace-library"><div class="sound-panel-heading"><span>PRESERVED TRACES</span><small>' +
                  e.traces.length +
                  " / 30</small></div>" +
                  a +
                  "</section></div>"
                );
              })(t)
            : m(t)),
      e.querySelectorAll("[data-sound-view]").forEach((e) => {
        const a = e.dataset.soundView === t.view;
        (e.classList.toggle("is-active", a),
          e.setAttribute("aria-pressed", String(a)));
      }));
    const s = e.querySelector("[data-sound-status]");
    s && (s.textContent = t.status);
  }
  function y(e, t, a) {
    t.status = a;
    const s = e.querySelector("[data-sound-status]");
    s && (s.textContent = a);
  }
  function O(e, t, a) {
    ["field", "instrument", "trace"].includes(a) &&
      ((t.view = a),
      S(e, t),
      window.JIHANKI_EVENTS?.record?.("sound-lab-view-opened", { view: a }));
  }
  function h(e, t) {
    const a = t.preview;
    if (!a) return;
    const s = e.querySelector("[data-sound-preview-toggle]");
    s &&
      ((s.textContent = a.paused ? "PLAY SOURCE" : "PAUSE SOURCE"),
      s.setAttribute("aria-pressed", String(!a.paused)));
    const n = Number(a.duration),
      r = Number(a.currentTime) || 0,
      o = e.querySelector("[data-sound-preview-seek]");
    if (o) {
      const e = Number.isFinite(n) && n > 0;
      ((o.disabled = !e),
        (o.value = e ? String(Math.round((r / n) * 1e3)) : "0"),
        o.setAttribute("aria-valuetext", A(r) + " of " + A(n)));
    }
    const i = e.querySelector("[data-sound-preview-time]");
    i && (i.textContent = A(r) + " / " + A(n));
  }
  function N(e, t, a) {
    const s = d(a);
    s &&
      ((t.selectedId = s.id),
      t.preview &&
        t.preview.dataset.recordId !== s.id &&
        (t.preview.pause(),
        (t.preview.currentTime = 0),
        (t.preview.src = s.file),
        (t.preview.dataset.recordId = s.id),
        t.preview.load()),
      y(e, t, "SOURCE SELECTED / " + s.id + "."),
      S(e, t),
      h(e, t),
      window.JIHANKI_EVENTS?.record?.("sound-source-selected", {
        recordId: s.id,
      }));
  }
  async function T(e, t, a, s = !a.reversed) {
    if (!a?.processor?.getReversedSource)
      return (
        y(e, t, "REVERSE REQUIRES WEB AUDIO SUPPORT IN THIS BROWSER."),
        !1
      );
    if (a.reversing || s === a.reversed) return !1;
    ((a.reversing = !0), D(e, a));
    const n = a.audio,
      r = !n.paused,
      o = a.reversed ? a.reverseSource : a.originalSource;
    try {
      const o = s
          ? a.reverseSource ||
            (a.reverseSource = await a.processor.getReversedSource())
          : a.originalSource,
        i = new Promise((e, t) => {
          const a = () => {
              (n.removeEventListener("loadedmetadata", s),
                n.removeEventListener("error", r));
            },
            s = () => {
              (a(), e());
            },
            r = () => {
              (a(), t(new Error("REVERSED SOURCE COULD NOT BE LOADED.")));
            };
          (n.addEventListener("loadedmetadata", s, { once: !0 }),
            n.addEventListener("error", r, { once: !0 }),
            n.pause(),
            (n.src = o),
            n.load(),
            n.readyState >= 1 && s());
        });
      return (
        await i,
        (n.currentTime = 0),
        (a.reversed = s),
        r && (await n.play()),
        y(
          e,
          t,
          (s ? "REVERSE APPLIED TO " : "REVERSE REMOVED FROM ") + a.id + ".",
        ),
        window.JIHANKI_EVENTS?.record?.("sound-layer-reversed", {
          recordId: a.id,
          reversed: s,
        }),
        !0
      );
    } catch (a) {
      if (o && n.src !== o)
        try {
          ((n.src = o), n.load());
        } catch (e) {}
      return (y(e, t, a?.message || "REVERSE COULD NOT BE APPLIED."), !1);
    } finally {
      ((a.reversing = !1), D(e, a));
    }
  }
  function L(e, t, a, s = {}) {
    if (!a?.file) return null;
    if (t.layers.some((e) => e.id === a.id))
      return (y(e, t, a.id + " IS ALREADY LOADED."), null);
    if (t.layers.length >= 3)
      return (
        y(
          e,
          t,
          "THREE LAYERS OCCUPIED. REMOVE A SOURCE BEFORE LOADING ANOTHER.",
        ),
        null
      );
    const n = document.createElement("audio");
    ((n.preload = "metadata"),
      (n.loop = !!s.loop),
      (n.playbackRate = Number(s.speed) || 1),
      (n.dataset.soundLabOriginalSrc = a.file),
      (n.src = a.file));
    const r = e.querySelector("[data-sound-audio-bank]");
    if (!r) return null;
    r.append(n);
    const o = window.JIHANKI_AUDIO?.createSoundLabLayer?.(n) || null,
      i = {
        id: a.id,
        audio: n,
        processor: o,
        originalSource: a.file,
        reverseSource: null,
        reversed: !1,
        reversing: !1,
        loop: !!s.loop,
        speed: Number(s.speed) || 1,
        volume: Math.max(0, Math.min(1, Number(s.volume ?? 0.72))),
        pan: Math.max(-1, Math.min(1, Number(s.pan || 0))),
        echo: !!s.echo,
      };
    return (
      o
        ? ((n.volume = 1),
          o.setGain(i.volume),
          o.setPan(i.pan),
          o.setEcho(i.echo))
        : (n.volume = i.volume),
      window.JIHANKI_AUDIO?.bindMedia?.(r),
      t.layers.push(i),
      window.JIHANKI_EVENTS?.record?.("sound-layer-added", {
        recordId: a.id,
        layerCount: t.layers.length,
      }),
      i
    );
  }
  function w(e) {
    try {
      (e.audio.pause(), e.audio.removeAttribute("src"), e.audio.load());
    } catch (e) {}
    (e.processor?.destroy?.(),
      window.JIHANKI_AUDIO?.releaseSoundLabLayer?.(e.audio),
      e.audio.remove());
  }
  function C(e) {
    (e.layers.forEach(w), (e.layers = []));
  }
  function D(e, t) {
    const a = E(e, "data-sound-layer-row", t.id);
    if (!a) return;
    const s = d(t.id)?.title || t.id,
      n = a.querySelector("[data-sound-layer-play]");
    n &&
      ((n.textContent = t.audio.paused ? "PLAY" : "PAUSE"),
      n.setAttribute("aria-label", (t.audio.paused ? "Play " : "Pause ") + s),
      n.setAttribute("aria-pressed", String(!t.audio.paused)));
    const r = a.querySelector("[data-sound-layer-loop]");
    r &&
      (r.classList.toggle("is-active", t.loop),
      r.setAttribute(
        "aria-label",
        (t.loop ? "Disable loop for " : "Enable loop for ") + s,
      ),
      r.setAttribute("aria-pressed", String(t.loop)));
    const o = a.querySelector("[data-sound-layer-reverse]");
    o &&
      (o.classList.toggle("is-active", t.reversed),
      o.setAttribute(
        "aria-label",
        (t.reversed ? "Disable reverse for " : "Reverse ") + s,
      ),
      o.setAttribute("aria-pressed", String(t.reversed)),
      (o.disabled = !t.processor?.getReversedSource || t.reversing),
      t.reversing
        ? o.setAttribute("aria-busy", "true")
        : o.removeAttribute("aria-busy"));
    const i = a.querySelector("[data-sound-layer-echo]");
    i &&
      (i.classList.toggle("is-active", t.echo),
      i.setAttribute(
        "aria-label",
        (t.echo ? "Disable echo for " : "Enable echo for ") + s,
      ),
      i.setAttribute("aria-pressed", String(t.echo)));
  }
  function U(e, t, a) {
    const s = window.JIHANKI_AUDIO;
    if (s?.isMuted?.())
      return (
        y(e, t, "SOUND IS OFF. ENABLE IT FROM THE MACHINE HOME CONTROL."),
        D(e, a),
        !1
      );
    try {
      s?.acquire?.({ owner: "acoustic-field", element: a.audio, mode: "mix" });
      const n = a.audio.play();
      return (
        n?.catch &&
          n.catch(() => {
            (s?.releaseMedia?.(a.audio),
              y(e, t, "SOURCE UNAVAILABLE: " + a.id + "."),
              D(e, a));
          }),
        D(e, a),
        !0
      );
    } catch (n) {
      return (
        s?.releaseMedia?.(a.audio),
        y(e, t, "SOURCE UNAVAILABLE: " + a.id + "."),
        D(e, a),
        !1
      );
    }
  }
  function P(e, t) {
    if (!t.layers.length)
      return (y(e, t, "LOAD AT LEAST ONE RECORDING BEFORE WEAVING."), 0);
    if (window.JIHANKI_AUDIO?.isMuted?.())
      return (
        y(e, t, "SOUND IS OFF. ENABLE IT FROM THE MACHINE HOME CONTROL."),
        0
      );
    const a = t.layers.filter((a) => U(e, t, a));
    return a.length
      ? (y(e, t, "WEAVING " + a.length + " ARCHIVE SOURCE(S)."),
        window.JIHANKI_EVENTS?.record?.("sound-weave-started", {
          sources: a.map((e) => e.id),
        }),
        a.length)
      : 0;
  }
  function M(e, t) {
    (t.layers.forEach((t) => {
      try {
        (t.audio.pause(), (t.audio.currentTime = 0));
      } catch (e) {}
      D(e, t);
    }),
      t.layers.length && y(e, t, "INSTRUMENT STOPPED."));
  }
  window.JIHANKI_SOUNDSCAPE = Object.freeze({
    tracks: i,
    places: u,
    render: function () {
      const e = {
        view: "field",
        placeId: a,
        selectedId: i()[0]?.id || null,
        layers: [],
        traces: [],
        status:
          "Select a recording to inspect its source and archive relationships.",
      };
      return (
        '<div class="sound-suite"><section class="sound-installation" aria-labelledby="sound-lab-heading"><header class="sound-lab-header"><div class="sound-lab-brand"><span class="sound-lab-kicker">自販機 / JIHANKI</span><h2 id="sound-lab-heading">SOUND LAB</h2><span class="sound-lab-subtitle">音のフィールド / ACOUSTIC FIELD</span></div><p>Navigate JIHANKI through sound.</p></header><nav class="sound-lab-nav" aria-label="Sound Lab views"><button type="button" data-sound-view="field" aria-controls="sound-lab-stage" class="is-active" aria-pressed="true"><span>01</span> FIELD</button><button type="button" data-sound-view="instrument" aria-controls="sound-lab-stage" aria-pressed="false"><span>02</span> INSTRUMENT</button><button type="button" data-sound-view="trace" aria-controls="sound-lab-stage" aria-pressed="false"><span>03</span> TRACE</button></nav><div id="sound-lab-stage" class="sound-lab-stage" data-sound-stage role="region" aria-label="Sound Lab workspace">' +
        m(e) +
        '</div><p class="sound-lab-status" data-sound-status role="status" aria-live="polite">' +
        o(e.status) +
        '</p><div class="sound-lab-audio-bank" data-sound-audio-bank hidden><audio data-sound-preview preload="none"></audio></div></section></div>'
      );
    },
    bind: function (e) {
      const t = b(e);
      if (!t || r.has(t)) return !1;
      r.add(t);
      const a = g(t);
      return (
        (a.preview = t.querySelector("[data-sound-preview]")),
        window.JIHANKI_AUDIO?.bindMedia?.(t),
        a.preview?.addEventListener("timeupdate", () => h(t, a)),
        a.preview?.addEventListener("loadedmetadata", () => h(t, a)),
        a.preview?.addEventListener("ended", () => h(t, a)),
        a.preview?.addEventListener("error", () =>
          y(t, a, "SOURCE PREVIEW COULD NOT BE LOADED."),
        ),
        t.addEventListener("click", (e) => {
          const s = e.target.closest?.("[data-sound-view]");
          if (s) return O(t, a, s.dataset.soundView);
          const n = e.target.closest?.("[data-sound-place]");
          if (n) {
            a.placeId = n.dataset.soundPlace;
            const e = c(a.placeId);
            return (
              (a.selectedId = e[0]?.id || null),
              void (a.selectedId
                ? N(t, a, a.selectedId)
                : (a.preview?.pause(),
                  a.preview?.removeAttribute("src"),
                  S(t, a),
                  y(t, a, "NO RECORDINGS ARE INDEXED UNDER THIS PLACE.")))
            );
          }
          const r = e.target.closest?.("[data-sound-record]");
          if (r) return N(t, a, r.dataset.soundRecord);
          if (e.target.closest?.("[data-sound-preview-toggle]"))
            return (async function (e, t) {
              const a = R(t),
                s = t.preview;
              if (a && s) {
                if (window.JIHANKI_AUDIO?.isMuted?.())
                  return (
                    y(
                      e,
                      t,
                      "SOUND IS OFF. ENABLE IT FROM THE MACHINE HOME CONTROL.",
                    ),
                    void h(e, t)
                  );
                if (
                  (s.dataset.recordId !== a.id &&
                    ((s.src = a.file), (s.dataset.recordId = a.id), s.load()),
                  s.paused)
                )
                  try {
                    (window.JIHANKI_AUDIO?.acquire?.({
                      owner: "acoustic-field-preview",
                      element: s,
                      mode: "foreground",
                    }),
                      await s.play(),
                      y(
                        e,
                        t,
                        s.paused
                          ? "SOURCE PREVIEW DID NOT REMAIN ACTIVE."
                          : "PLAYING SOURCE / " + a.id + ".",
                      ));
                  } catch (a) {
                    (window.JIHANKI_AUDIO?.releaseMedia?.(s),
                      y(e, t, "SOURCE PREVIEW COULD NOT START."));
                  }
                else (s.pause(), y(e, t, "SOURCE PREVIEW PAUSED."));
                h(e, t);
              }
            })(t, a);
          if (e.target.closest?.("[data-sound-add-layer]")) {
            const e = R(a);
            return void (
              L(t, a, e) &&
              (y(t, a, e.id + " LOADED INTO THE INSTRUMENT."),
              O(t, a, "instrument"))
            );
          }
          const o = e.target.closest?.("[data-sound-layer-play]");
          if (o) {
            const e = a.layers.find((e) => e.id === o.dataset.soundLayerPlay);
            return void (
              e && (e.audio.paused ? U(t, a, e) : (e.audio.pause(), D(t, e)))
            );
          }
          const i = e.target.closest?.("[data-sound-layer-loop]");
          if (i) {
            const e = a.layers.find((e) => e.id === i.dataset.soundLayerLoop);
            return void (
              e &&
              ((e.loop = !e.loop),
              (e.audio.loop = e.loop),
              D(t, e),
              y(t, a, e.id + (e.loop ? " WILL REPEAT." : " WILL PLAY ONCE.")))
            );
          }
          const l = e.target.closest?.("[data-sound-layer-reverse]");
          if (l) {
            const e = a.layers.find(
              (e) => e.id === l.dataset.soundLayerReverse,
            );
            return void (e && T(t, a, e));
          }
          const u = e.target.closest?.("[data-sound-layer-echo]");
          if (u) {
            const e = a.layers.find((e) => e.id === u.dataset.soundLayerEcho);
            return void (
              e?.processor &&
              ((e.echo = !e.echo),
              e.processor.setEcho(e.echo),
              D(t, e),
              y(
                t,
                a,
                e.echo
                  ? "ECHO APPLIED TO " + e.id + "."
                  : "ECHO REMOVED FROM " + e.id + ".",
              ))
            );
          }
          const p = e.target.closest?.("[data-sound-layer-remove]");
          if (p) {
            const e = a.layers.findIndex(
              (e) => e.id === p.dataset.soundLayerRemove,
            );
            if (e >= 0) {
              const [s] = a.layers.splice(e, 1);
              (w(s), S(t, a), y(t, a, s.id + " REMOVED FROM THE INSTRUMENT."));
            }
            return;
          }
          if (e.target.closest?.("[data-sound-weave]")) return P(t, a);
          if (e.target.closest?.("[data-sound-stop]")) return M(t, a);
          if (e.target.closest?.("[data-sound-back-field]"))
            return O(t, a, "field");
          const E = e.target.closest?.("[data-sound-trace-restore]");
          if (E)
            return (async function (e, t, a) {
              const s = t.traces.find((e) => e.id === a);
              if (!s) return;
              (M(e, t), C(t));
              const n = [],
                r = [];
              for (const a of s.sources.slice(0, 3)) {
                const s = d(a.id);
                if (!s) {
                  n.push(a.id);
                  continue;
                }
                const o = L(e, t, s, a);
                o && a.reversed && !(await T(e, t, o, !0)) && r.push(a.id);
              }
              (O(e, t, "instrument"),
                y(
                  e,
                  t,
                  "TRACE RESTORED / " +
                    (s.name || s.id) +
                    (n.length ? " / MISSING SOURCES: " + n.join(", ") : "") +
                    (r.length
                      ? " / REVERSE UNAVAILABLE: " + r.join(", ")
                      : "") +
                    ".",
                ),
                window.JIHANKI_EVENTS?.record?.("sound-trace-restored", {
                  traceId: s.id,
                  sourceIds: t.layers.map((e) => e.id),
                }));
            })(t, a, E.dataset.soundTraceRestore);
          const v = e.target.closest?.("[data-sound-trace-delete]");
          return v
            ? (function (e, t, a) {
                const s = t.traces.filter((e) => e.id !== a);
                I(s)
                  ? ((t.traces = s),
                    y(e, t, "TRACE REMOVED FROM THIS BROWSER."),
                    S(e, t))
                  : y(
                      e,
                      t,
                      "LOCAL STORAGE IS UNAVAILABLE. TRACE WAS NOT DELETED.",
                    );
              })(t, a, v.dataset.soundTraceDelete)
            : void 0;
        }),
        t.addEventListener("input", (e) => {
          const s = e.target.closest?.("[data-sound-preview-seek]");
          if (s && a.preview) {
            const e = Number(a.preview.duration);
            return (
              Number.isFinite(e) &&
                e > 0 &&
                (a.preview.currentTime = (Number(s.value) / 1e3) * e),
              void h(t, a)
            );
          }
          const n = e.target.closest?.("[data-sound-layer-volume]");
          if (n) {
            const e = a.layers.find((e) => e.id === n.dataset.soundLayerVolume);
            if (!e) return;
            ((e.volume = Math.max(0, Math.min(1, Number(n.value) / 100))),
              e.processor
                ? e.processor.setGain(e.volume)
                : (e.audio.volume = e.volume));
            const s = E(t, "data-sound-layer-level", e.id);
            return (
              s && (s.textContent = Math.round(100 * e.volume) + "%"),
              void n.setAttribute(
                "aria-valuetext",
                Math.round(100 * e.volume) + " percent",
              )
            );
          }
          const r = e.target.closest?.("[data-sound-layer-pan]");
          if (r) {
            const e = a.layers.find((e) => e.id === r.dataset.soundLayerPan);
            if (!e) return;
            e.pan = Math.max(-1, Math.min(1, Number(r.value) / 100));
            const s = e.processor?.setPan?.(e.pan),
              n = e.pan < -0.05 ? "Left" : e.pan > 0.05 ? "Right" : "Center",
              o = E(t, "data-sound-layer-pan-value", e.id);
            (o &&
              (o.textContent = "Left" === n ? "L" : "Right" === n ? "R" : "C"),
              r.setAttribute("aria-valuetext", n),
              e.processor &&
                !1 === s &&
                y(t, a, "STEREO POSITION IS NOT AVAILABLE IN THIS BROWSER."));
          }
        }),
        t.addEventListener("change", (e) => {
          const s = e.target.closest?.("[data-sound-layer-rate]");
          if (!s) return;
          const n = a.layers.find((e) => e.id === s.dataset.soundLayerRate);
          n &&
            ((n.speed = Math.max(0.5, Math.min(1.5, Number(s.value) || 1))),
            (n.audio.playbackRate = n.speed),
            y(t, a, "DRIFT RATE ×" + n.speed.toFixed(2) + " / " + n.id + "."));
        }),
        t.addEventListener("submit", (e) => {
          const s = e.target.closest?.("[data-sound-trace-form]");
          s &&
            (e.preventDefault(),
            (function (e, t, a) {
              if (!t.layers.length) return;
              const s =
                  String(a.elements.name?.value || "")
                    .trim()
                    .slice(0, 80) || "UNTITLED TRACE",
                n = {
                  id: "trace-" + Date.now().toString(36),
                  schemaVersion: 1,
                  name: s,
                  createdAt: new Date().toISOString(),
                  sources: t.layers.map((e) => ({
                    id: e.id,
                    loop: e.loop,
                    speed: e.speed,
                    volume: e.volume,
                    pan: e.pan,
                    echo: e.echo,
                    reversed: e.reversed,
                  })),
                },
                r = [...t.traces, n].slice(-30);
              I(r)
                ? ((t.traces = r),
                  y(e, t, "TRACE PRESERVED LOCALLY / " + n.name + "."),
                  window.JIHANKI_EVENTS?.record?.("sound-trace-saved", {
                    traceId: n.id,
                    sourceIds: n.sources.map((e) => e.id),
                  }),
                  S(e, t))
                : y(e, t, "LOCAL STORAGE IS UNAVAILABLE. TRACE WAS NOT SAVED.");
            })(t, a, s));
        }),
        t.addEventListener("keydown", (e) => {
          e.target.matches?.("input, textarea, select") ||
            ("1" === e.key
              ? O(t, a, "field")
              : "2" === e.key
                ? O(t, a, "instrument")
                : "3" === e.key && O(t, a, "trace"));
        }),
        S(t, a),
        h(t, a),
        !0
      );
    },
    start: function (e) {
      const t = b(e);
      return t ? P(t, g(t)) : 0;
    },
    stop: function (e, t) {
      const a = b(e);
      if (!a) return;
      const s = g(a);
      (M(a, s), t || y(a, s, "INSTRUMENT STOPPED."));
    },
    dispose: function (e) {
      const t = b(e);
      if (!t) return;
      const a = g(t);
      try {
        (a.preview?.pause(),
          a.preview?.removeAttribute("src"),
          a.preview?.load());
      } catch (e) {}
      C(a);
    },
    getState: function (e) {
      const t = b(e);
      if (!t)
        return { view: "field", running: !1, activeIds: [], layerIds: [] };
      const a = g(t),
        s = a.layers.filter((e) => !e.audio.paused).map((e) => e.id);
      return {
        view: a.view,
        placeId: a.placeId,
        selectedId: a.selectedId,
        running: s.length > 0,
        activeIds: s,
        layerIds: a.layers.map((e) => e.id),
      };
    },
  });
})();
