!(function () {
  "use strict";
  const t = Object.freeze([
      {
        id: "territory",
        label: "Territory",
        question: "WHERE",
        description:
          "Places, geographic anchors and the records indexed to them.",
      },
      {
        id: "constellations",
        label: "Constellations",
        question: "WHAT BELONGS TOGETHER",
        description:
          "Follow source-defined relationships between archive records.",
      },
      {
        id: "chronicle",
        label: "Chronicle",
        question: "WHEN",
        description: "",
      },
      {
        id: "trajectories",
        label: "Trajectories",
        question: "HOW A JOURNEY UNFOLDS",
        description: "Explore authored journeys and ordered visit sequences.",
      },
    ]),
    a = (t) =>
      String(t ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
  function s() {
    return (
      window.JIHANKI_ARCHIVE_CATALOGUE?.all?.() || window.JIHANKI_ARCHIVE || []
    );
  }
  function e(t) {
    return (
      window.JIHANKI_ARCHIVE_CATALOGUE?.get?.(t) ||
      s().find((a) => a.id === t) ||
      null
    );
  }
  function n(a) {
    return t.some((t) => t.id === a) ? a : "territory";
  }
  function l(t) {
    if (!t) return "";
    const s = e(t);
    if (!s)
      return '<section class="atlas-focus-record"><span class="atlas-eyebrow">ACTIVE TRACE</span><p class="atlas-empty">THE FOCUSED RECORD IS NO LONGER IN THE LIVE CATALOGUE.</p></section>';
    const n = window.JIHANKI_GEOGRAPHY?.locations?.(s) || [];
    return (
      '<section class="atlas-focus-record"><div class="atlas-focus-record-heading"><span class="atlas-eyebrow">ACTIVE TRACE / CANONICAL RECORD</span><small>' +
      a(s.id) +
      "</small></div><strong>" +
      a(s.title || s.id) +
      '</strong><span class="atlas-focus-record-date"><span>CATALOGUE DATE FIELD</span><span>' +
      a(s.date || "DATE NOT RECORDED") +
      '</span><small>This date does not establish capture, event, inscription or import time.</small></span><div class="atlas-focus-record-places"><span>PLACE MEMBERSHIP / SEPARATE INDEX</span>' +
      (n.length
        ? n
            .map(
              (t) =>
                '<button type="button" data-atlas-place="' +
                a(t) +
                '">' +
                a(t) +
                "</button>",
            )
            .join("")
        : "<small>NO PLACE MEMBERSHIP RECORDED</small>") +
      "</div></section>"
    );
  }
  function o(t, s) {
    return (
      '<div class="atlas-connection-node"><span>' +
      a(s) +
      '</span><button type="button" data-atlas-open-record="' +
      a(t.id) +
      '">' +
      a(t.title || t.id) +
      "</button><small>" +
      a(t.id) +
      "</small><small>" +
      a(t.category || t.type || "ARCHIVE RECORD") +
      "</small></div>"
    );
  }
  function i(t) {
    const s = String(t.place || "").trim();
    if (s)
      return (function (t, s = {}) {
        const e = window.JIHANKI_GEOGRAPHY,
          n = window.JIHANKI_RELATIONSHIPS,
          o = (e?.places?.() || []).find((a) => a.name === t),
          i = e?.entries?.(t) || [],
          c = (n?.placeEdges?.() || []).filter(
            (a) => a.from === t || a.to === t,
          ),
          r = o?.description || e?.description?.(t) || "",
          d = i
            .map((t, s) =>
              (function (t, s) {
                return t
                  ? '<article class="atlas-record-row">' +
                      (("photo" !== t.category && "image" !== t.type) ||
                      (!t.image && !t.file)
                        ? '<span class="atlas-record-media atlas-record-media--text" aria-hidden="true">RECORD</span>'
                        : '<span class="atlas-record-media"><img src="' +
                          a(t.image || t.file) +
                          '" alt="" loading="lazy" decoding="async"></span>') +
                      '<div class="atlas-record-copy"><span class="atlas-record-number">' +
                      String(s + 1).padStart(2, "0") +
                      "</span><strong>" +
                      a(t.title || "UNTITLED") +
                      "</strong><small>" +
                      a(t.date || "DATE NOT RECORDED") +
                      " / " +
                      a(
                        t.machineCategory || t.category || t.type || "ARCHIVE",
                      ) +
                      '</small></div><div class="atlas-record-actions"><button type="button" data-atlas-record="' +
                      a(t.id) +
                      '">FOLLOW CONNECTION</button><button type="button" data-atlas-open-record="' +
                      a(t.id) +
                      '">OPEN SOURCE</button></div></article>'
                  : "";
              })(t, s),
            )
            .join(""),
          p = c
            .map((s) => {
              const e = s.from === t ? s.to : s.from;
              return (
                '<div class="atlas-place-edge"><div><span>' +
                a(s.label || s.kind || "PLACE RELATIONSHIP") +
                "</span><small>" +
                a(s.kind || "unspecified") +
                '</small></div><button type="button" data-atlas-place="' +
                a(e) +
                '">' +
                a(s.from) +
                " — " +
                a(s.to) +
                "</button></div>"
              );
            })
            .join("");
        return (
          '<section class="atlas-place-detail"><button type="button" class="atlas-local-back" data-atlas-view="territory" data-atlas-clear-place>← ALL TERRITORY</button><span class="atlas-eyebrow">PLACE / GEOGRAPHIC CONTEXT</span><h3>' +
          a(t) +
          "</h3><p>" +
          a(r) +
          "</p>" +
          l(s.focusRecordId) +
          '<section class="atlas-place-records"><div class="atlas-section-heading"><span>RECORDS INDEXED TO THIS PLACE</span><small>' +
          i.length +
          "</small></div>" +
          (d ||
            '<p class="atlas-empty">NO RECORDS ARE CURRENTLY INDEXED TO THIS PLACE.</p>') +
          '</section><section class="atlas-place-relationships"><div class="atlas-section-heading"><span>AUTHORED PLACE RELATIONSHIPS</span><small>' +
          c.length +
          "</small></div><p>These are place-to-place relationships from the geographic relationship source. They are not record links or measured routes.</p>" +
          (p ||
            '<p class="atlas-empty">NO EXPLICIT PLACE RELATIONSHIPS ARE RECORDED FOR THIS PLACE.</p>') +
          "</section></section>"
        );
      })(s, t);
    const e = window.JIHANKI_MAP?.render?.("geography") || "";
    return (
      '<section class="atlas-territory"><p class="atlas-explainer"></p>' +
      l(t.focusRecordId) +
      (function (t) {
        const a = t.indexOf('<div class="map-toolbar">'),
          s = t.indexOf('<div class="map-legend">', a);
        return a < 0 || s <= a
          ? t
          : (t.slice(0, a) + t.slice(s)).replace(
              '<div class="map-legend">',
              '<div class="map-legend atlas-map-legend">',
            );
      })(e) +
      (function () {
        const t = window.JIHANKI_GEOGRAPHY?.places?.() || [],
          s = window.JIHANKI_MAP?.positions || {},
          e = t.filter((t) => !s[t.name]);
        return e.length
          ? '<section class="atlas-unplotted"><div class="atlas-section-heading"><span>UNPLOTTED / NO EXACT MAP ANCHOR</span><small>' +
              e.length +
              ' place references</small></div><p>These place names remain in the archive index but have no mapped anchor in the current geography source. Their absence from the map is intentional.</p><div class="atlas-unplotted-list">' +
              e
                .map(
                  (t) =>
                    '<button type="button" class="atlas-unplotted-item" data-atlas-place="' +
                    a(t.name) +
                    '"><strong>' +
                    a(t.name) +
                    "</strong><small>" +
                    a(
                      t.nonPointReason ||
                        "No map coordinate is assigned in the current geography source.",
                    ) +
                    "</small></button>",
                )
                .join("") +
              "</div></section>"
          : "";
      })() +
      "</section>"
    );
  }
  function c(t) {
    const s = t.recordId || t.focusRecordId;
    return s
      ? (function (t) {
          const s = e(t);
          if (!s)
            return '<section class="atlas-constellation-detail"><p class="atlas-empty">RECORD NOT FOUND IN THE CURRENT ARCHIVE.</p><button type="button" data-atlas-view="constellations">BACK TO CONNECTION SEARCH</button></section>';
          const n = window.JIHANKI_RELATIONSHIPS?.links?.(s) || [],
            l = window.JIHANKI_GEOGRAPHY?.locations?.(s) || [],
            i = n
              .map((t, n) =>
                (function (t, s, n) {
                  const l = s.item || e(s.id);
                  if (!l) return "";
                  const i =
                      "metadata" === s.origin ||
                      "unspecified" === s.direction ||
                      "related-record" === s.kind,
                    c = "outgoing" === s.direction || (!s.direction && !i),
                    r = i || c ? l : t,
                    d = i
                      ? '<div class="atlas-connection-association" aria-label="Association without specified direction">ASSOCIATED WITH</div>'
                      : '<div class="atlas-connection-arrow" aria-hidden="true">→</div>';
                  return (
                    '<article class="atlas-connection-card ' +
                    (i
                      ? "atlas-connection-card--unspecified"
                      : "atlas-connection-card--directed") +
                    '"><div class="atlas-connection-flow">' +
                    o(
                      i || c ? t : l,
                      i
                        ? "ASSOCIATED RECORD / FOCUSED"
                        : c
                          ? "FROM THIS RECORD"
                          : "FROM RELATED RECORD",
                    ) +
                    d +
                    o(
                      r,
                      i
                        ? "ASSOCIATED RECORD / RELATED"
                        : c
                          ? "TO RELATED RECORD"
                          : "TO THIS RECORD",
                    ) +
                    '</div><div class="atlas-connection-relationship"><span class="atlas-eyebrow">CONNECTION ' +
                    String(n + 1).padStart(2, "0") +
                    "</span><strong>" +
                    a(s.label || s.kind || "RELATED RECORD") +
                    "</strong><small>" +
                    a(s.kind || "related-record") +
                    '</small><small class="atlas-connection-origin">' +
                    (i
                      ? "ARCHIVE METADATA / RELATED FIELD"
                      : "CURATED RECORD-LINK SOURCE") +
                    "</small>" +
                    (i
                      ? '<p class="atlas-connection-qualification">RELATIONSHIP TYPE NOT SPECIFIED BY SOURCE. DIRECTION NOT SPECIFIED. This association is not shown as a directed or typed connection.</p>'
                      : "") +
                    '</div><div class="atlas-connection-actions"><button type="button" data-atlas-record="' +
                    a(l.id) +
                    '">FOLLOW CONNECTION</button><button type="button" data-atlas-open-record="' +
                    a(l.id) +
                    '">OPEN RELATED SOURCE</button></div></article>'
                  );
                })(s, t, n),
              )
              .filter(Boolean)
              .join("");
          return (
            '<section class="atlas-constellation-detail"><button type="button" class="atlas-local-back" data-atlas-view="constellations" data-atlas-clear-record>← CONNECTION SEARCH</button><div class="atlas-record-origin"><span>SELECTED RECORD / ' +
            a(s.category || s.type || "ARCHIVE") +
            "</span><h3>" +
            a(s.title || s.id) +
            "</h3><small>" +
            a(s.date || "DATE NOT RECORDED") +
            " / " +
            a(s.id) +
            '</small><button type="button" data-atlas-open-record="' +
            a(s.id) +
            '">OPEN CANONICAL SOURCE RECORD</button></div><section class="atlas-record-connections"><div class="atlas-section-heading"><span>RECORD CONNECTIONS</span><small>' +
            n.length +
            "</small></div><p>Each connection shows its two canonical endpoints. Curated links retain their authored direction; archive metadata associations stay untyped and undirected. No relationship is inferred from shared place membership.</p>" +
            (i
              ? '<div class="atlas-connection-list">' + i + "</div>"
              : '<p class="atlas-empty">NO EXPLICIT RECORD CONNECTIONS ARE RECORDED FOR THIS ITEM.</p>') +
            '</section><section class="atlas-record-locations"><div class="atlas-section-heading"><span>PLACE MEMBERSHIP / SEPARATE INDEX</span><small>' +
            l.length +
            "</small></div><p>Shared place membership is locational context, not proof that two records describe the same event or are otherwise related.</p>" +
            (l.length
              ? l
                  .map(
                    (t) =>
                      '<button type="button" data-atlas-place="' +
                      a(t) +
                      '">' +
                      a(t) +
                      "</button>",
                  )
                  .join("")
              : '<p class="atlas-empty">NO PLACE MEMBERSHIP IS RECORDED FOR THIS ITEM.</p>') +
            "</section></section>"
          );
        })(String(s))
      : '<section class="atlas-constellations"><p class="atlas-explainer"></p>' +
          (function (t) {
            const s = String(t || "").trim(),
              e = window.JIHANKI_DISCOVERY?.search?.(s) || [],
              n = window.JIHANKI_RELATIONSHIPS,
              l = e
                .map((t) => ({ item: t, count: n?.links?.(t)?.length || 0 }))
                .filter((t) => t.count > 0)
                .sort(
                  (t, a) =>
                    a.count - t.count ||
                    String(t.item.title || "").localeCompare(
                      String(a.item.title || ""),
                    ),
                )
                .slice(0, 16);
            return (
              '<form class="atlas-search" data-atlas-search-form><label for="atlas-record-search">FIND A RECORD TO FOLLOW</label><div><input id="atlas-record-search" type="search" name="query" value="' +
              a(s) +
              '" placeholder="Title, date, sound, place…" autocomplete="off"><button type="submit">SEARCH</button></div></form><div class="atlas-section-heading"><span>' +
              (s
                ? "MATCHING RECORDS WITH CONNECTIONS"
                : "RECORDS WITH CONNECTIONS") +
              "</span><small>" +
              l.length +
              "</small></div>" +
              (l.length
                ? '<div class="atlas-record-results">' +
                  l
                    .map(
                      (t) =>
                        '<button type="button" class="atlas-record-result" data-atlas-record="' +
                        a(t.item.id) +
                        '"><span>' +
                        a(t.item.category || t.item.type || "RECORD") +
                        "</span><strong>" +
                        a(t.item.title || t.item.id) +
                        "</strong><small>" +
                        t.count +
                        (1 === t.count
                          ? " direct connection"
                          : " direct connections") +
                        " / " +
                        a(t.item.date || "DATE NOT RECORDED") +
                        "</small></button>",
                    )
                    .join("") +
                  "</div>"
                : '<p class="atlas-empty">NO CONNECTED RECORDS MATCH THIS SEARCH. TRY A DIFFERENT TERM OR OPEN A RECORD FROM THE ARCHIVE.</p>')
            );
          })(t.query) +
          "</section>";
  }
  function r(t) {
    const s = (t.stops || [])
        .map(
          (t, s) =>
            "<li><span>" +
            String(s + 1).padStart(2, "0") +
            '</span><button type="button" data-atlas-place="' +
            a(t) +
            '">' +
            a(t) +
            "</button></li>",
        )
        .join(""),
      e = (t.photoIds || []).length,
      n = (t.evidence || []).length,
      l = new Set((t.evidence || []).flatMap((t) => t.documentIds || [])).size;
    return (
      '<article class="atlas-trajectory-index-item"><div class="atlas-trajectory-index-copy"><span class="atlas-eyebrow">' +
      a(t.mode || t.kind || "DOCUMENTED SEQUENCE") +
      "</span><h3>" +
      a(t.title || t.id) +
      "</h3><p>" +
      a(t.description || "") +
      "</p><small>" +
      (t.stops || []).length +
      " ordered stops / " +
      e +
      " linked media / " +
      n +
      " evidence notes / " +
      l +
      ' source documents</small></div><ol class="atlas-trajectory-index-stops">' +
      s +
      '</ol><button type="button" class="atlas-trajectory-open" data-atlas-trail="' +
      a(t.id) +
      '">FOLLOW THIS SEQUENCE</button></article>'
    );
  }
  function d(t) {
    const n = window.JIHANKI_RELATIONSHIPS?.trails?.() || [];
    if (!n.length)
      return '<section class="atlas-trajectories"><p class="atlas-empty">NO AUTHORED TRAJECTORIES ARE AVAILABLE.</p></section>';
    const o = t.trailId ? n.find((a) => a.id === t.trailId) : null,
      i = o
        ? (function (t) {
            const n = s(),
              l = (t.stops || [])
                .map(
                  (t, s) =>
                    "<li><span>" +
                    String(s + 1).padStart(2, "0") +
                    '</span><button type="button" data-atlas-place="' +
                    a(t) +
                    '">' +
                    a(t) +
                    "</button></li>",
                )
                .join(""),
              o = Array.isArray(t.stages)
                ? t.stages
                    .map(
                      (t) =>
                        "<li><strong>" +
                        a(t.title || "STAGE") +
                        "</strong><span>" +
                        a(t.detail || "") +
                        "</span></li>",
                    )
                    .join("")
                : "",
              i = (t.photoIds || [])
                .map((t) => n.find((a) => a.id === t) || e(t))
                .filter((t) => t && t.file),
              c = i.length
                ? '<div class="atlas-trajectory-media"><span>CONNECTED SOURCE MEDIA</span><div>' +
                  i
                    .map(
                      (t) =>
                        '<button type="button" data-atlas-open-record="' +
                        a(t.id) +
                        '"><img src="' +
                        a(t.image || t.file) +
                        '" alt="" loading="lazy" decoding="async"><small>' +
                        a(t.title || t.id) +
                        "</small></button>",
                    )
                    .join("") +
                  "</div></div>"
                : "",
              r = (t.evidence || [])
                .map((t) => {
                  const s = (t.recordIds || []).map(
                      (t) =>
                        '<button type="button" data-atlas-open-record="' +
                        a(t) +
                        '">' +
                        a(t) +
                        "</button>",
                    ),
                    e = (t.placeIds || []).map(
                      (t) =>
                        '<button type="button" data-atlas-place="' +
                        a(t) +
                        '">' +
                        a(t) +
                        "</button>",
                    ),
                    n = (t.documentIds || [])
                      .map((t) => "<code>" + a(t) + "</code>")
                      .join(""),
                    l = [
                      s.length
                        ? "<div><small>ARCHIVE RECORDS</small>" +
                          s.join("") +
                          "</div>"
                        : "",
                      n
                        ? "<div><small>SOURCE DOCUMENTS</small>" + n + "</div>"
                        : "",
                      e.length
                        ? "<div><small>PLACE REFERENCES</small>" +
                          e.join("") +
                          "</div>"
                        : "",
                    ].join(""),
                    o = (t.supports || [])
                      .map(
                        (t) => "<span>" + a(t.replace(/-/g, " ")) + "</span>",
                      )
                      .join(""),
                    i = (t.limitations || [])
                      .map((t) => "<li>" + a(t) + "</li>")
                      .join("");
                  return (
                    '<li class="atlas-trajectory-evidence-item"><div class="atlas-trajectory-evidence-heading"><strong>' +
                    a(t.title || t.id || "SOURCE") +
                    "</strong><small>" +
                    a(String(t.strength || "unspecified").toUpperCase()) +
                    "</small></div>" +
                    (t.provenance
                      ? '<p class="atlas-trajectory-provenance">' +
                        a(t.provenance) +
                        "</p>"
                      : "") +
                    (o
                      ? '<div class="atlas-trajectory-supports">' + o + "</div>"
                      : "") +
                    (l
                      ? '<div class="atlas-trajectory-references">' +
                        l +
                        "</div>"
                      : "") +
                    (i
                      ? '<div class="atlas-trajectory-limitations"><small>SOURCE LIMITS</small><ul>' +
                        i +
                        "</ul></div>"
                      : "") +
                    "</li>"
                  );
                })
                .join(""),
              d = r
                ? '<section class="atlas-trajectory-evidence"><h4>EVIDENCE AND PROVENANCE</h4><ol class="atlas-trajectory-evidence-list">' +
                  r +
                  "</ol></section>"
                : "",
              p = t.uncertainty || {},
              E = [
                ["DATE PRECISION", p.datePrecision],
                ["SEQUENCE BASIS", p.sequence],
                ["STOP PRECISION", p.stopPrecision],
                ["GEOMETRY", p.geometry],
              ]
                .filter(([, t]) => t)
                .map(
                  ([t, s]) =>
                    "<div><small>" +
                    t +
                    "</small><span>" +
                    a(String(s).replace(/-/g, " ")) +
                    "</span></div>",
                )
                .join(""),
              u = (p.gaps || []).map((t) => "<li>" + a(t) + "</li>").join(""),
              R =
                E || u
                  ? '<section class="atlas-trajectory-uncertainty"><h4>UNCERTAINTY / UNRESOLVED DETAILS</h4><div class="atlas-trajectory-uncertainty-grid">' +
                    E +
                    "</div>" +
                    (u
                      ? '<ul class="atlas-trajectory-gaps">' + u + "</ul>"
                      : "") +
                    "</section>"
                  : "";
            return (
              '<article class="atlas-trajectory"><span class="atlas-eyebrow">' +
              a(t.mode || t.kind || "DOCUMENTED SEQUENCE") +
              "</span><h3>" +
              a(t.title || t.id) +
              "</h3><p>" +
              a(t.description || "") +
              '</p><p class="atlas-sequence-note">Ordered stops are presented as authored. This view does not draw route geometry or imply a measured path.</p>' +
              (o ? '<ol class="atlas-trajectory-stages">' + o + "</ol>" : "") +
              '<ol class="atlas-trajectory-stops">' +
              l +
              "</ol>" +
              c +
              d +
              R +
              "</article>"
            );
          })(o)
        : '<div class="atlas-trajectory-index">' + n.map(r).join("") + "</div>",
      c = t.focusRecordId ? e(t.focusRecordId) : null,
      d = c ? n.filter((t) => (t.photoIds || []).includes(c.id)) : [],
      p = c
        ? '<section class="atlas-trajectory-focus"><div class="atlas-section-heading"><span>DIRECT MEDIA REFERENCE</span><small>' +
          d.length +
          "</small></div>" +
          (d.length
            ? d
                .map(
                  (t) =>
                    '<button type="button" class="atlas-trajectory-focus-item" data-atlas-trail="' +
                    a(t.id) +
                    '"><strong>' +
                    a(t.title || t.id) +
                    "</strong><small>" +
                    a(t.kind || "AUTHORED SEQUENCE") +
                    "</small></button>",
                )
                .join("")
            : '<p class="atlas-empty">NO AUTHORED TRAJECTORY REFERENCES THIS RECORD BY ID. Shared place membership is not used to infer a journey.</p>') +
          "</section>"
        : "";
    return (
      '<section class="atlas-trajectories"><p class="atlas-explainer"></p>' +
      l(t.focusRecordId) +
      p +
      (o
        ? '<button type="button" class="atlas-local-back" data-atlas-view="trajectories" data-atlas-clear-trail>← ALL TRAJECTORIES</button>'
        : "") +
      i +
      "</section>"
    );
  }
  function p(t, a = {}) {
    const s = n(t),
      e = a && "object" == typeof a ? a : {},
      l = e.focusRecordId || e.recordId || null;
    return {
      ...e,
      view: s,
      focusRecordId: l,
      recordId: "constellations" === s ? e.recordId || l : null,
      place: ("territory" === s && e.place) || null,
      trailId: ("trajectories" === s && e.trailId) || null,
    };
  }
  function E(t, a = {}) {
    const s = p(t, a),
      e = s.view;
    return "territory" === e
      ? i(s)
      : "constellations" === e
        ? c(s)
        : "chronicle" === e
          ? (function (t = {}) {
              const a = window.JIHANKI_TEMPORAL;
              return a
                ? '<section class="atlas-chronicle">' +
                    l(t.focusRecordId) +
                    a.render() +
                    "</section>"
                : '<p class="atlas-empty">THE CHRONICLE MODULE IS NOT AVAILABLE.</p>';
            })(s)
          : d(s);
  }
  window.JIHANKI_ATLAS = {
    views: () => t.map((t) => ({ ...t })),
    render: function (s = "territory", e = {}) {
      const l = n(s);
      return (
        '<section class="atlas-shell" data-atlas-root data-atlas-current-view="' +
        l +
        '"><header class="atlas-header"><span class="atlas-eyebrow">JIHANKI / LIVING ARCHIVE</span><h1>ATLAS OF TRACES</h1><p>One archive. Four ways to encounter its structure.</p></header>' +
        (function (s) {
          return (
            '<nav class="atlas-lenses" aria-label="Atlas perspectives">' +
            t
              .map(
                (t) =>
                  '<button type="button" class="atlas-lens" data-atlas-view="' +
                  t.id +
                  '" aria-pressed="' +
                  (s === t.id ? "true" : "false") +
                  '"><span class="atlas-lens-question">' +
                  a(t.question) +
                  "</span><strong>" +
                  a(t.label) +
                  "</strong></button>",
              )
              .join("") +
            "</nav>"
          );
        })(l) +
        (function (s) {
          const e = t.find((t) => t.id === s) || t[0];
          return (
            '<header class="atlas-view-heading"><span class="atlas-eyebrow">' +
            a(e.question) +
            "</span><h2>" +
            a(e.label) +
            "</h2>" +
            (e.description ? "<p>" + a(e.description) + "</p>" : "") +
            "</header>"
          );
        })(l) +
        '<div class="atlas-view-content">' +
        E(l, e) +
        "</div></section>"
      );
    },
    currentViewMarkup: E,
    normalizeState: p,
  };
})();
