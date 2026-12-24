!(function () {
  "use strict";
  const e = window.JIHANKI_SHARED.escapeHTML,
    t = new Map(),
    r = new Map(),
    n = new Map(),
    a = new Map();
  function o(e) {
    const t = String(e || "").trim();
    if (!t || /^(javascript|data|vbscript):/i.test(t) || t.startsWith("//"))
      return "#";
    try {
      const e = new URL(t, new URL("./", location.href));
      return ["http:", "https:"].includes(e.protocol) ? e.href : "#";
    } catch (e) {
      return "#";
    }
  }
  function s(t) {
    let r = e(t);
    const n = [],
      a = (e) => {
        const t = "@@JHDOC" + n.length + "@@";
        return (n.push(e), t);
      };
    r = r.replace(window.JIHANKI_REGEX.markdown.inlineLink, (t, r, n) =>
      a(
        '<a class="markdown-link" href="' +
          e(o(n)) +
          '" target="_blank" rel="noopener noreferrer">' +
          r +
          "</a>",
      ),
    );
    const s = window.JIHANKI_REGEX.markdown.inlineCode;
    return (
      (r = r.replace(s, (e, t) => a("<code>" + t + "</code>"))),
      (r = r
        .replace(
          window.JIHANKI_REGEX.markdown.strongAsterisk,
          "<strong>$1</strong>",
        )
        .replace(
          window.JIHANKI_REGEX.markdown.strongUnderscore,
          "<strong>$1</strong>",
        )),
      (r = r
        .replace(window.JIHANKI_REGEX.markdown.emphasisAsterisk, "<em>$1</em>")
        .replace(
          window.JIHANKI_REGEX.markdown.emphasisUnderscore,
          "<em>$1</em>",
        )),
      (r = r.replace(/\n/g, "<br>")),
      r.replace(/@@JHDOC(\d+)@@/g, (e, t) => n[Number(t)])
    );
  }
  const i = Object.freeze({
      visited: { label: "VISITED", tone: "visited" },
      subjective_observation: {
        label: "PERSONAL OBSERVATION",
        tone: "observation",
      },
      "unverified lead": { label: "UNVERIFIED LEAD", tone: "unverified" },
      planned: { label: "PLANNED", tone: "planned" },
      completed: { label: "COMPLETED", tone: "completed" },
      recorded: { label: "RECORDED", tone: "recorded" },
      "cross-reference": { label: "RELATED ACCOUNT", tone: "reference" },
      "route context": { label: "ROUTE CONTEXT", tone: "context" },
      "visit reference": { label: "VISIT REFERENCE", tone: "reference" },
      research_required: { label: "RESEARCH REQUIRED", tone: "unverified" },
      unidentified: { label: "UNIDENTIFIED", tone: "unverified" },
      "status unclear": { label: "STATUS UNCLEAR", tone: "unverified" },
      soundtrack: { label: "SOUNDTRACK", tone: "context" },
      "creative work": { label: "CREATIVE WORK", tone: "context" },
      "archive development": { label: "ARCHIVE DEVELOPMENT", tone: "context" },
    }),
    c = new Set([
      "origin",
      "field-journal",
      "travel-atlas",
      "memory-record",
      "event-record",
      "dossier",
      "evidence-note",
      "broadcast-fiction",
      "sonic-dossier",
      "place-memory",
      "departure-record",
      "arrival-record",
      "city-fieldnote",
      "historical-fieldnote",
      "summit-fieldnote",
      "companion-diary",
      "first-person-account",
      "music-work",
      "internal-casefile",
      "internal-review",
    ]),
    l = new Set([
      "concept",
      "memory",
      "quote",
      "observation",
      "record",
      "caution",
    ]);
  function d(t, r) {
    const n = o(t.src);
    if ("#" === n) return "";
    const a = t.caption
      ? '<figcaption class="markdown-image-caption">' +
        s(t.caption) +
        "</figcaption>"
      : "";
    return (
      '<figure class="' +
      r +
      '"><img class="markdown-image" src="' +
      e(n) +
      '" alt="' +
      e(t.alt || "") +
      '" loading="lazy" decoding="async">' +
      a +
      "</figure>"
    );
  }
  function u(t, r, n, a) {
    return (t || [])
      .map((t) => {
        if (!t || "object" != typeof t) return "";
        if ("include-fragment" === t.type) {
          const e = String(t.fragmentId || "");
          if (a.has("fragment:" + e)) return "";
          const o = new Set(a);
          return (
            o.add("fragment:" + e),
            u(r.sharedFragments?.[e] || [], r, n, o)
          );
        }
        if ("include-section" === t.type) {
          const e = String(t.sectionId || "");
          if (a.has("section:" + e)) return "";
          const o = new Set(a);
          o.add("section:" + e);
          const s = (function (e) {
            return new Map((e.sections || []).map((e) => [e.id, e]));
          })(r).get(e);
          return s ? u(s.blocks, r, n, o) : "";
        }
        if ("text" === n)
          return [
            t.text,
            t.label,
            t.alt,
            t.href,
            t.src,
            t.label,
            ...(Array.isArray(t.items)
              ? t.items.flatMap((e) =>
                  e && "object" == typeof e
                    ? [e.label, e.value, e.alt, e.caption, e.src]
                    : [e],
                )
              : []),
          ]
            .filter(Boolean)
            .join(" ");
        switch (t.type) {
          case "paragraph":
            return (function (t) {
              const r = (function (e) {
                const t = String(e || ""),
                  r = t.match(/^\[([^\]]+)\]\s*/);
                if (!r) return null;
                const n = r[1]
                    .split(/\s*·\s*/)
                    .map((e) => e.trim())
                    .filter(Boolean),
                  a = (n.shift() || "")
                    .split(/\s*\/\s*/)
                    .map((e) => e.trim())
                    .filter(Boolean),
                  o = (a.shift() || "").toLowerCase().replace(/\s+/g, " "),
                  s = i[o];
                if (!s) return null;
                const c = [...a, ...n],
                  l =
                    /\b(?:around\s+)?\d{1,2}\s+[A-Za-z]+(?:\s+\d{4})?|\b(?:early|mid|late)\s+[A-Za-z]+(?:\s+\d{4})?|\b[A-Za-z]+\s+\d{4}\b/i,
                  d = c.filter((e) => l.test(e)),
                  u = c.filter((e) => !l.test(e));
                return {
                  ...s,
                  date: d.join(" · "),
                  context: u.join(" · "),
                  text: t.slice(r[0].length).trim(),
                };
              })(t);
              if (!r) return "<p>" + s(t || "") + "</p>";
              const n = r.date
                  ? '<span class="archive-block-date">' + e(r.date) + "</span>"
                  : "",
                a = r.context
                  ? '<span class="archive-block-context">' +
                    e(r.context) +
                    "</span>"
                  : "";
              return (
                '<div class="archive-document-paragraph archive-document-paragraph--tagged archive-document-paragraph--' +
                r.tone +
                '"><div class="archive-block-meta" aria-label="Entry status and date"><span class="archive-block-status">' +
                e(r.label) +
                "</span>" +
                n +
                a +
                "</div><p>" +
                s(r.text) +
                "</p></div>"
              );
            })(t.text || "");
          case "lead":
            return '<p class="note-lead">' + s(t.text || "") + "</p>";
          case "metadata":
            return (function (t) {
              const r = Array.isArray(t.items) ? t.items : [];
              return r.length
                ? '<dl class="note-meta-grid">' +
                    r
                      .filter((e) => e && e.value)
                      .map(
                        (t) =>
                          '<div class="note-meta-item"><dt>' +
                          e(t.label || "DETAIL") +
                          "</dt><dd>" +
                          s(t.value) +
                          "</dd></div>",
                      )
                      .join("") +
                    "</dl>"
                : "";
            })(t);
          case "callout":
            return (function (t) {
              const r = String(t.tone || "record").toLowerCase(),
                n = l.has(r) ? r : "record";
              return String(t.text || "").trim()
                ? '<aside class="note-callout note-callout--' +
                    n +
                    '">' +
                    (t.label
                      ? '<span class="note-callout-label">' +
                        e(t.label) +
                        "</span>"
                      : "") +
                    '<div class="note-callout-copy">' +
                    s(t.text) +
                    "</div></aside>"
                : "";
            })(t);
          case "gallery":
            return (function (e) {
              const t = Array.isArray(e.items) ? e.items : [],
                r = "feature" === e.layout ? "feature" : "strip",
                n = t
                  .slice(0, 8)
                  .map((e) =>
                    e && "object" == typeof e
                      ? d(e, "note-gallery-figure")
                      : "",
                  )
                  .join("");
              return n
                ? '<div class="note-gallery note-gallery--' +
                    r +
                    '">' +
                    n +
                    "</div>"
                : "";
            })(t);
          case "quote":
            return "<blockquote>" + s(t.text || "") + "</blockquote>";
          case "heading": {
            const e = Math.min(4, Math.max(3, Number(t.level) || 3));
            return "<h" + e + ">" + s(t.text || "") + "</h" + e + ">";
          }
          case "flow":
            return (
              '<pre class="archive-document-flow">' + e(t.text || "") + "</pre>"
            );
          case "divider":
            return "<hr>";
          case "list": {
            const e = t.ordered ? "ol" : "ul";
            return (
              "<" +
              e +
              ">" +
              (Array.isArray(t.items) ? t.items : [])
                .map((e) => "<li>" + s(e) + "</li>")
                .join("") +
              "</" +
              e +
              ">"
            );
          }
          case "image": {
            const r = o(t.src),
              n = t.caption
                ? '<figcaption class="markdown-image-caption">' +
                  s(t.caption) +
                  "</figcaption>"
                : "";
            return (
              '<figure class="markdown-image-frame"><img class="markdown-image" src="' +
              e(r) +
              '" alt="' +
              e(t.alt || "") +
              '" loading="lazy" decoding="async">' +
              n +
              "</figure>"
            );
          }
          case "audio": {
            const r = o(t.src);
            return (
              '<div class="markdown-audio"><div class="markdown-audio-label">' +
              s(t.label || "AUDIO") +
              '</div><audio controls preload="metadata" src="' +
              e(r) +
              '"></audio></div>'
            );
          }
          case "link": {
            const r = o(t.href);
            return (
              '<p><a class="markdown-link" href="' +
              e(r) +
              '" target="_blank" rel="noopener noreferrer">' +
              s(t.label || r) +
              "</a></p>"
            );
          }
          default:
            return "";
        }
      })
      .join("");
  }
  async function m(e) {
    if (!(await S())) return null;
    const a = String(e || "");
    if (!a) return null;
    const o = r.get(a);
    if (!o || "internal" === o.visibility) return null;
    if (t.has(a)) return t.get(a);
    if (n.has(a)) return n.get(a);
    const s = fetch("data/" + o.path, { cache: "no-cache" })
      .then((e) => {
        if (!e.ok) throw new Error("HTTP " + e.status);
        return e.json();
      })
      .then((e) => {
        if (!e || e.id !== a || !Array.isArray(e.sections))
          throw new Error("Invalid document body: " + a);
        return (t.set(a, e), e);
      })
      .catch(
        (e) => (
          console.error("JIHANKI document could not be loaded:", a, e),
          null
        ),
      )
      .finally(() => n.delete(a));
    return (n.set(a, s), s);
  }
  const h = new Map(),
    f = new Map(),
    p = new Map(),
    g = new Map(),
    w = new Map();
  let y = [],
    b = 0,
    v = null;
  async function E(e) {
    let t;
    for (let r = 0; r < 2; r += 1)
      try {
        const t = await fetch(e, { cache: "no-cache" });
        if (!t.ok) throw new Error("HTTP " + t.status + " for " + e);
        return await t.json();
      } catch (e) {
        t = e;
      }
    throw t || new Error("Unable to fetch " + e);
  }
  function k(e) {
    const t =
      [
        ...String(e || "")
          .normalize("NFC")
          .toLocaleLowerCase(),
      ][0] || "";
    return /^[a-z]$/u.test(t) ? t : /^[0-9]$/u.test(t) ? "0-9" : "other";
  }
  function A(e) {
    const t =
      [
        ...String(e || "")
          .normalize("NFC")
          .toLocaleLowerCase(),
      ][0] || "";
    return /^[a-z]$/u.test(t) ? t : /^[0-9]$/u.test(t) ? "0-9" : "other";
  }
  function I(e) {
    const t = [...String(e || "")],
      r = 2 === t.length ? 2 : 3,
      n = new Set();
    if (t.length < r) return [];
    for (let e = 0; e <= t.length - r; e += 1)
      n.add(t.slice(e, e + r).join(""));
    return [...n];
  }
  async function S() {
    try {
      return (
        await (v ||
          ((v = Promise.all([
            E("data/documents/index.json"),
            E("data/documents/search-index/index.json"),
          ])
            .then(([e, t]) => {
              if (
                2 !== e?.schemaVersion ||
                !Array.isArray(e.documents) ||
                1 !== t?.schemaVersion ||
                "alphabetical-document-shards-with-ngram-shard-bitmasks" !==
                  t.strategy ||
                !Array.isArray(t.documentShards) ||
                !Array.isArray(t.termShards)
              )
                throw new Error("Unsupported modular document/search index");
              e.documents.forEach((e) => {
                if (
                  !e ||
                  "string" != typeof e.id ||
                  !e.id.trim() ||
                  r.has(e.id) ||
                  "string" != typeof e.path ||
                  (!e.path.startsWith("events/") &&
                    !e.path.startsWith("documents/"))
                )
                  throw new Error(
                    "Invalid or duplicate document manifest entry",
                  );
                r.set(e.id, e);
              });
              const n = new Set(
                [...r.values()]
                  .filter((e) => "internal" !== e.visibility)
                  .map((e) => e.id),
              );
              let a = 0;
              if (
                (t.documentShards.forEach((e) => {
                  if (
                    !e ||
                    !/^(?:[a-z]|0-9|other)$/u.test(e.key) ||
                    e.path !==
                      "documents/search-index/documents/" + e.key + ".json" ||
                    !Number.isInteger(e.count) ||
                    e.count < 1 ||
                    g.has(e.key)
                  )
                    throw new Error("Invalid document search shard descriptor");
                  (g.set(e.key, e), (a += e.count));
                }),
                g.size > 30)
              )
                throw new Error(
                  "Document search shard bitmask exceeds its supported width",
                );
              if (
                ((y = [...g.keys()]),
                (b = 2 ** y.length - 1),
                a !== n.size || t.documentCount !== n.size)
              )
                throw new Error(
                  "Document search shard count does not match public document manifest",
                );
              for (const e of n)
                if (!g.has(k(e)))
                  throw new Error("Missing document search shard for " + e);
              let o = 0;
              if (
                (t.termShards.forEach((e) => {
                  if (
                    !e ||
                    !/^(?:[a-z]|0-9|other)$/u.test(e.key) ||
                    e.path !==
                      "documents/search-index/terms/" + e.key + ".json" ||
                    !Number.isInteger(e.count) ||
                    e.count < 1 ||
                    w.has(e.key)
                  )
                    throw new Error("Invalid term search shard descriptor");
                  (w.set(e.key, e), (o += e.count));
                }),
                t.termShardCount !== w.size || o < w.size)
              )
                throw new Error("Term search shard count mismatch");
              return !0;
            })
            .catch((e) => {
              throw (
                (v = null),
                r.clear(),
                g.clear(),
                w.clear(),
                (y = []),
                (b = 0),
                e
              );
            })),
          v)),
        !0
      );
    } catch (e) {
      return (
        console.error(
          "JIHANKI modular document indexes could not be loaded:",
          e,
        ),
        !1
      );
    }
  }
  function x(e) {
    if (h.has(e)) return h.get(e);
    const t = g.get(e);
    if (!t) return Promise.resolve(!1);
    const r = E("data/" + t.path)
      .then((r) => {
        if (
          1 !== r?.schemaVersion ||
          r.prefix !== e ||
          !Array.isArray(r.documents) ||
          r.documents.length !== t.count
        )
          throw new Error("Invalid document search shard: " + e);
        const n = new Set();
        for (const t of r.documents) {
          if (
            !t ||
            !N(t.id) ||
            k(t.id) !== e ||
            !Array.isArray(t.terms) ||
            n.has(t.id) ||
            a.has(t.id) ||
            t.terms.some((e) => "string" != typeof e)
          )
            throw new Error(
              "Invalid or duplicate document entry in shard: " + e,
            );
          n.add(t.id);
        }
        for (const e of r.documents) a.set(e.id, e.terms);
        return !0;
      })
      .catch(
        (t) => (
          h.delete(e),
          console.error(
            "JIHANKI document search shard could not be loaded:",
            e,
            t,
          ),
          !1
        ),
      );
    return (h.set(e, r), r);
  }
  function N(e) {
    const t = r.get(e);
    return Boolean(t && "internal" !== t.visibility);
  }
  function C(e) {
    if (f.has(e)) return f.get(e);
    const t = w.get(e);
    if (!t) return Promise.resolve(!0);
    const r = E("data/" + t.path)
      .then((r) => {
        if (
          1 !== r?.schemaVersion ||
          r.prefix !== e ||
          !Array.isArray(r.grams) ||
          r.grams.length !== t.count
        )
          throw new Error("Invalid term search shard: " + e);
        const n = new Set();
        for (const t of r.grams) {
          if (
            !t ||
            "string" != typeof t.gram ||
            A(t.gram) !== e ||
            !Number.isSafeInteger(t.mask) ||
            t.mask <= 0 ||
            t.mask > b ||
            n.has(t.gram) ||
            p.has(t.gram)
          )
            throw new Error("Invalid term posting in shard: " + e);
          n.add(t.gram);
        }
        for (const e of r.grams) p.set(e.gram, e.mask);
        return !0;
      })
      .catch(
        (t) => (
          f.delete(e),
          console.error("JIHANKI term search shard could not be loaded:", e, t),
          !1
        ),
      );
    return (f.set(e, r), r);
  }
  async function j(e) {
    if (!(await S())) return !1;
    const t = String(e || "")
      .toLocaleLowerCase()
      .trim()
      .split(/\s+/u)
      .filter((e) => e.length > 1);
    if (!t.length) return !0;
    const r = new Set(),
      n = t.map(I);
    for (const e of n) for (const t of e) r.add(t);
    const a = new Set([...r].map(A));
    if ((await Promise.all([...a].map(C))).some((e) => !e)) return !1;
    let o = null;
    for (const e of n) {
      if (!e.length) continue;
      let t = null;
      for (const r of e) {
        const e = p.get(r) || 0;
        if (((t = null === t ? e : t & e), !t)) break;
      }
      if (((o = null === o ? t : o & t), !o)) break;
    }
    const s = [];
    if (o) for (let e = 0; e < y.length; e += 1) o & (2 ** e) && s.push(y[e]);
    return !(await Promise.all(s.map(x))).some((e) => !e);
  }
  const R = S();
  ((window.JIHANKI_DOCUMENTS_READY = R),
    (window.JIHANKI_DOCUMENTS = {
      get: (e) => t.get(String(e || "")) || null,
      prepareQuery: j,
      retry: async function () {
        return (
          (v = null),
          h.clear(),
          f.clear(),
          p.clear(),
          g.clear(),
          w.clear(),
          (y = []),
          (b = 0),
          r.clear(),
          a.clear(),
          S()
        );
      },
      load: m,
      getAsync: m,
      searchText: function (e) {
        const t = String(e || ""),
          n = r.get(t);
        if (!n || "internal" === n.visibility) return "";
        const o = a.get(t);
        return o ? o.join(" ") : "";
      },
      search: async function (e, t) {
        if (!(await S())) return [];
        const n = String(e || "")
          .toLocaleLowerCase()
          .trim()
          .split(/\s+/u)
          .filter((e) => e.length > 1);
        if (!n.length) return [];
        if (!(await j(e))) return [];
        const o = Math.max(1, Math.min(100, Number(t?.limit) || 30));
        return [...a.entries()]
          .filter(([, e]) => n.every((t) => e.some((e) => e.includes(t))))
          .map(([e]) => {
            const t = r.get(e);
            return {
              id: e,
              title: t?.title || e,
              date: t?.date || null,
              documentType: t?.documentType || null,
            };
          })
          .sort(
            (e, t) =>
              String(t.date || "").localeCompare(String(e.date || "")) ||
              e.id.localeCompare(t.id),
          )
          .slice(0, o);
      },
      render: function (r) {
        const n = t.get(String(r || ""));
        if (!n) return "";
        const a = (function (t) {
            const r = t.presentation || {};
            return (
              '<header class="note-document-header note-document-header--' +
              (c.has(r.style) ? r.style : "standard") +
              '">' +
              (r.eyebrow
                ? '<p class="note-document-eyebrow">' + e(r.eyebrow) + "</p>"
                : "") +
              (r.subtitle
                ? '<p class="note-document-subtitle">' + s(r.subtitle) + "</p>"
                : "") +
              (r.hero
                ? d(
                    {
                      src: r.hero,
                      alt: r.heroAlt || t.title || "",
                      caption: r.heroCaption || "",
                    },
                    "note-document-hero",
                  )
                : "") +
              "</header>"
            );
          })(n),
          i = (n.sections || [])
            .map((e) => {
              const t = u(e.blocks, n, "html", new Set());
              return (
                '<section class="archive-document-section">' +
                (e.title ? "<h2>" + s(e.title) + "</h2>" : "") +
                t +
                "</section>"
              );
            })
            .join(""),
          l = (n.credits || []).length
            ? '<section class="archive-document-credits"><h2>Credits</h2><ul>' +
              n.credits
                .map(
                  (e) =>
                    "<li><strong>" +
                    s(e.role || "") +
                    ":</strong> " +
                    s(e.name || "") +
                    "</li>",
                )
                .join("") +
              "</ul></section>"
            : "",
          m = (n.testimony || []).length
            ? '<section class="archive-document-testimony"><h2>Original testimony</h2><ul>' +
              n.testimony
                .map(
                  (e) =>
                    "<li>" +
                    (e.speaker ? "<strong>" + s(e.speaker) + "</strong>" : "") +
                    "<blockquote>" +
                    s(e.text || "") +
                    "</blockquote>" +
                    (e.context ? "<p>" + s(e.context) + "</p>" : "") +
                    (e.handling ? "<small>" + s(e.handling) + "</small>" : "") +
                    "</li>",
                )
                .join("") +
              "</ul></section>"
            : "",
          h = (n.notes || []).length
            ? '<section class="archive-document-notes"><h2>Archive notes</h2><ul>' +
              n.notes.map((e) => "<li>" + s(e) + "</li>").join("") +
              "</ul></section>"
            : "",
          f = (n.claims || []).length
            ? '<section class="archive-document-evidence"><h2>Evidence and editorial status</h2><ul>' +
              n.claims
                .map(
                  (t) =>
                    "<li>" +
                    s(t.statement || "") +
                    (t.status ? " <small>[" + e(t.status) + "]</small>" : "") +
                    "</li>",
                )
                .join("") +
              "</ul></section>"
            : "",
          p = (n.citations || []).length
            ? '<section class="archive-document-citations"><h2>Sources and citations</h2><ol>' +
              n.citations
                .map((t) => {
                  const r = o(t.url);
                  return (
                    '<li><a class="markdown-link" href="' +
                    e(r) +
                    '" target="_blank" rel="noopener noreferrer">' +
                    s(t.title || t.url) +
                    "</a>" +
                    (t.context ? "<p>" + s(t.context) + "</p>" : "") +
                    "</li>"
                  );
                })
                .join("") +
              "</ol></section>"
            : "";
        return (
          a +
          (n.fictionNotice
            ? '<p class="archive-document-notice">' +
              s(n.fictionNotice) +
              "</p>"
            : "") +
          l +
          m +
          h +
          i +
          f +
          p
        );
      },
      ids: () => [...r.keys()],
      entries: () => [...r.values()].filter((e) => "internal" !== e.visibility),
      isLoaded: (e) => t.has(String(e || "")),
    }));
})();
