!(function () {
  "use strict";
  const e = window.JIHANKI_SHARED.escapeHTML,
    t = new Map(),
    n = new Map(),
    r = new Map(),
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
  function i(t) {
    let n = e(t);
    const r = [],
      a = (e) => {
        const t = "@@JHDOC" + r.length + "@@";
        return (r.push(e), t);
      };
    n = n.replace(window.JIHANKI_REGEX.markdown.inlineLink, (t, n, r) =>
      a(
        '<a class="markdown-link" href="' +
          e(o(r)) +
          '" target="_blank" rel="noopener noreferrer">' +
          n +
          "</a>",
      ),
    );
    const s = window.JIHANKI_REGEX.markdown.inlineCode;
    return (
      (n = n.replace(s, (e, t) => a("<code>" + t + "</code>"))),
      (n = n
        .replace(
          window.JIHANKI_REGEX.markdown.strongAsterisk,
          "<strong>$1</strong>",
        )
        .replace(
          window.JIHANKI_REGEX.markdown.strongUnderscore,
          "<strong>$1</strong>",
        )),
      (n = n
        .replace(window.JIHANKI_REGEX.markdown.emphasisAsterisk, "<em>$1</em>")
        .replace(
          window.JIHANKI_REGEX.markdown.emphasisUnderscore,
          "<em>$1</em>",
        )),
      (n = n.replace(/\n/g, "<br>")),
      n.replace(/@@JHDOC(\d+)@@/g, (e, t) => r[Number(t)])
    );
  }
  const s = Object.freeze({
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
  });
  const c = new Set([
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
  function d(t, n) {
    const r = o(t.src);
    if ("#" === r) return "";
    const a = t.caption
      ? '<figcaption class="markdown-image-caption">' +
        i(t.caption) +
        "</figcaption>"
      : "";
    return (
      '<figure class="' +
      n +
      '"><img class="markdown-image" src="' +
      e(r) +
      '" alt="' +
      e(t.alt || "") +
      '" loading="lazy" decoding="async">' +
      a +
      "</figure>"
    );
  }
  function u(t, n, r, a) {
    return (t || [])
      .map((t) => {
        if (!t || "object" != typeof t) return "";
        if ("include-fragment" === t.type) {
          const e = String(t.fragmentId || "");
          if (a.has("fragment:" + e)) return "";
          const o = new Set(a);
          return (
            o.add("fragment:" + e),
            u(n.sharedFragments?.[e] || [], n, r, o)
          );
        }
        if ("include-section" === t.type) {
          const e = String(t.sectionId || "");
          if (a.has("section:" + e)) return "";
          const o = new Set(a);
          o.add("section:" + e);
          const i = (function (e) {
            return new Map((e.sections || []).map((e) => [e.id, e]));
          })(n).get(e);
          return i ? u(i.blocks, n, r, o) : "";
        }
        if ("text" === r)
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
              const n = (function (e) {
                const t = String(e || ""),
                  n = t.match(/^\[([^\]]+)\]\s*/);
                if (!n) return null;
                const r = n[1]
                    .split(/\s*·\s*/)
                    .map((e) => e.trim())
                    .filter(Boolean),
                  a = (r.shift() || "")
                    .split(/\s*\/\s*/)
                    .map((e) => e.trim())
                    .filter(Boolean),
                  o = (a.shift() || "").toLowerCase().replace(/\s+/g, " "),
                  i = s[o];
                if (!i) return null;
                const c = [...a, ...r],
                  l =
                    /\b(?:around\s+)?\d{1,2}\s+[A-Za-z]+(?:\s+\d{4})?|\b(?:early|mid|late)\s+[A-Za-z]+(?:\s+\d{4})?|\b[A-Za-z]+\s+\d{4}\b/i,
                  d = c.filter((e) => l.test(e)),
                  u = c.filter((e) => !l.test(e));
                return {
                  ...i,
                  date: d.join(" · "),
                  context: u.join(" · "),
                  text: t.slice(n[0].length).trim(),
                };
              })(t);
              if (!n) return "<p>" + i(t || "") + "</p>";
              const r = n.date
                  ? '<span class="archive-block-date">' + e(n.date) + "</span>"
                  : "",
                a = n.context
                  ? '<span class="archive-block-context">' +
                    e(n.context) +
                    "</span>"
                  : "";
              return (
                '<div class="archive-document-paragraph archive-document-paragraph--tagged archive-document-paragraph--' +
                n.tone +
                '"><div class="archive-block-meta" aria-label="Entry status and date"><span class="archive-block-status">' +
                e(n.label) +
                "</span>" +
                r +
                a +
                "</div><p>" +
                i(n.text) +
                "</p></div>"
              );
            })(t.text || "");
          case "lead":
            return '<p class="note-lead">' + i(t.text || "") + "</p>";
          case "metadata":
            return (function (t) {
              const n = Array.isArray(t.items) ? t.items : [];
              return n.length
                ? '<dl class="note-meta-grid">' +
                    n
                      .filter((e) => e && e.value)
                      .map(
                        (t) =>
                          '<div class="note-meta-item"><dt>' +
                          e(t.label || "DETAIL") +
                          "</dt><dd>" +
                          i(t.value) +
                          "</dd></div>",
                      )
                      .join("") +
                    "</dl>"
                : "";
            })(t);
          case "callout":
            return (function (t) {
              const n = String(t.tone || "record").toLowerCase(),
                r = l.has(n) ? n : "record";
              return String(t.text || "").trim()
                ? '<aside class="note-callout note-callout--' +
                    r +
                    '">' +
                    (t.label
                      ? '<span class="note-callout-label">' +
                        e(t.label) +
                        "</span>"
                      : "") +
                    '<div class="note-callout-copy">' +
                    i(t.text) +
                    "</div></aside>"
                : "";
            })(t);
          case "gallery":
            return (function (e) {
              const t = Array.isArray(e.items) ? e.items : [],
                n = "feature" === e.layout ? "feature" : "strip",
                r = t
                  .slice(0, 8)
                  .map((e) =>
                    e && "object" == typeof e
                      ? d(e, "note-gallery-figure")
                      : "",
                  )
                  .join("");
              return r
                ? '<div class="note-gallery note-gallery--' +
                    n +
                    '">' +
                    r +
                    "</div>"
                : "";
            })(t);
          case "quote":
            return "<blockquote>" + i(t.text || "") + "</blockquote>";
          case "heading": {
            const e = Math.min(4, Math.max(3, Number(t.level) || 3));
            return "<h" + e + ">" + i(t.text || "") + "</h" + e + ">";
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
                .map((e) => "<li>" + i(e) + "</li>")
                .join("") +
              "</" +
              e +
              ">"
            );
          }
          case "image": {
            const n = o(t.src),
              r = t.caption
                ? '<figcaption class="markdown-image-caption">' +
                  i(t.caption) +
                  "</figcaption>"
                : "";
            return (
              '<figure class="markdown-image-frame"><img class="markdown-image" src="' +
              e(n) +
              '" alt="' +
              e(t.alt || "") +
              '" loading="lazy" decoding="async">' +
              r +
              "</figure>"
            );
          }
          case "audio": {
            const n = o(t.src);
            return (
              '<div class="markdown-audio"><div class="markdown-audio-label">' +
              i(t.label || "AUDIO") +
              '</div><audio controls preload="metadata" src="' +
              e(n) +
              '"></audio></div>'
            );
          }
          case "link": {
            const n = o(t.href);
            return (
              '<p><a class="markdown-link" href="' +
              e(n) +
              '" target="_blank" rel="noopener noreferrer">' +
              i(t.label || n) +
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
    if (!(await ensureReady())) return null;
    const a = String(e || "");
    if (!a) return null;
    const o = n.get(a);
    if (!o || "internal" === o.visibility) return null;
    if (t.has(a)) return t.get(a);
    if (r.has(a)) return r.get(a);
    const i = fetch("data/" + o.path, { cache: "no-cache" })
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
      .finally(() => r.delete(a));
    return (r.set(a, i), i);
  }
  const documentShardRequests = new Map();
  const termShardRequests = new Map();
  const termPostings = new Map();
  const documentShardDescriptors = new Map();
  const termShardDescriptors = new Map();
  let documentShardKeys = [];
  let allDocumentShardMask = 0;
  let p = null;

  async function fetchJsonWithRetry(resource) {
    let lastError;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const response = await fetch(resource, { cache: "no-cache" });
        if (!response.ok)
          throw new Error("HTTP " + response.status + " for " + resource);
        return await response.json();
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError || new Error("Unable to fetch " + resource);
  }

  function shardKeyForId(id) {
    const first =
      [
        ...String(id || "")
          .normalize("NFC")
          .toLocaleLowerCase(),
      ][0] || "";
    return /^[a-z]$/u.test(first)
      ? first
      : /^[0-9]$/u.test(first)
        ? "0-9"
        : "other";
  }

  function shardKeyForGram(gram) {
    const first =
      [
        ...String(gram || "")
          .normalize("NFC")
          .toLocaleLowerCase(),
      ][0] || "";
    return /^[a-z]$/u.test(first)
      ? first
      : /^[0-9]$/u.test(first)
        ? "0-9"
        : "other";
  }

  function queryGrams(token) {
    const chars = [...String(token || "")];
    const size = chars.length === 2 ? 2 : 3;
    const grams = new Set();
    if (chars.length < size) return [];
    for (let i = 0; i <= chars.length - size; i += 1)
      grams.add(chars.slice(i, i + size).join(""));
    return [...grams];
  }

  function initialize() {
    if (p) return p;
    p = Promise.all([
      fetchJsonWithRetry("data/documents/index.json"),
      fetchJsonWithRetry("data/documents/search-index/index.json"),
    ])
      .then(([manifest, searchManifest]) => {
        if (
          2 !== manifest?.schemaVersion ||
          !Array.isArray(manifest.documents) ||
          1 !== searchManifest?.schemaVersion ||
          "alphabetical-document-shards-with-ngram-shard-bitmasks" !==
            searchManifest.strategy ||
          !Array.isArray(searchManifest.documentShards) ||
          !Array.isArray(searchManifest.termShards)
        )
          throw new Error("Unsupported modular document/search index");

        manifest.documents.forEach((entry) => {
          if (
            !entry ||
            "string" != typeof entry.id ||
            !entry.id.trim() ||
            n.has(entry.id) ||
            "string" != typeof entry.path ||
            (!entry.path.startsWith("events/") &&
              !entry.path.startsWith("documents/"))
          )
            throw new Error("Invalid or duplicate document manifest entry");
          n.set(entry.id, entry);
        });

        const publicIds = new Set(
          [...n.values()]
            .filter((entry) => "internal" !== entry.visibility)
            .map((entry) => entry.id),
        );
        let documentTotal = 0;
        searchManifest.documentShards.forEach((entry) => {
          if (
            !entry ||
            !/^(?:[a-z]|0-9|other)$/u.test(entry.key) ||
            entry.path !==
              "documents/search-index/documents/" + entry.key + ".json" ||
            !Number.isInteger(entry.count) ||
            entry.count < 1 ||
            documentShardDescriptors.has(entry.key)
          )
            throw new Error("Invalid document search shard descriptor");
          documentShardDescriptors.set(entry.key, entry);
          documentTotal += entry.count;
        });
        if (documentShardDescriptors.size > 30)
          throw new Error(
            "Document search shard bitmask exceeds its supported width",
          );
        documentShardKeys = [...documentShardDescriptors.keys()];
        allDocumentShardMask = 2 ** documentShardKeys.length - 1;
        if (
          documentTotal !== publicIds.size ||
          searchManifest.documentCount !== publicIds.size
        )
          throw new Error(
            "Document search shard count does not match public document manifest",
          );

        for (const id of publicIds) {
          if (!documentShardDescriptors.has(shardKeyForId(id)))
            throw new Error("Missing document search shard for " + id);
        }

        let termTotal = 0;
        searchManifest.termShards.forEach((entry) => {
          if (
            !entry ||
            !/^(?:[a-z]|0-9|other)$/u.test(entry.key) ||
            entry.path !==
              "documents/search-index/terms/" + entry.key + ".json" ||
            !Number.isInteger(entry.count) ||
            entry.count < 1 ||
            termShardDescriptors.has(entry.key)
          )
            throw new Error("Invalid term search shard descriptor");
          termShardDescriptors.set(entry.key, entry);
          termTotal += entry.count;
        });
        if (
          searchManifest.termShardCount !== termShardDescriptors.size ||
          termTotal < termShardDescriptors.size
        )
          throw new Error("Term search shard count mismatch");
        return true;
      })
      .catch((error) => {
        p = null;
        n.clear();
        documentShardDescriptors.clear();
        termShardDescriptors.clear();
        documentShardKeys = [];
        allDocumentShardMask = 0;
        throw error;
      });
    return p;
  }

  async function ensureReady() {
    try {
      await initialize();
      return true;
    } catch (error) {
      console.error(
        "JIHANKI modular document indexes could not be loaded:",
        error,
      );
      return false;
    }
  }

  function loadDocumentShard(key) {
    if (documentShardRequests.has(key)) return documentShardRequests.get(key);
    const descriptor = documentShardDescriptors.get(key);
    if (!descriptor) return Promise.resolve(false);
    const request = fetchJsonWithRetry("data/" + descriptor.path)
      .then((shard) => {
        if (
          1 !== shard?.schemaVersion ||
          shard.prefix !== key ||
          !Array.isArray(shard.documents) ||
          shard.documents.length !== descriptor.count
        )
          throw new Error("Invalid document search shard: " + key);
        const ids = new Set();
        for (const entry of shard.documents) {
          if (
            !entry ||
            !publicDocumentId(entry.id) ||
            shardKeyForId(entry.id) !== key ||
            !Array.isArray(entry.terms) ||
            ids.has(entry.id) ||
            a.has(entry.id) ||
            entry.terms.some((term) => "string" != typeof term)
          )
            throw new Error(
              "Invalid or duplicate document entry in shard: " + key,
            );
          ids.add(entry.id);
        }
        for (const entry of shard.documents) a.set(entry.id, entry.terms);
        return true;
      })
      .catch((error) => {
        documentShardRequests.delete(key);
        console.error(
          "JIHANKI document search shard could not be loaded:",
          key,
          error,
        );
        return false;
      });
    documentShardRequests.set(key, request);
    return request;
  }

  function publicDocumentId(id) {
    const entry = n.get(id);
    return Boolean(entry && "internal" !== entry.visibility);
  }

  function loadTermShard(key) {
    if (termShardRequests.has(key)) return termShardRequests.get(key);
    const descriptor = termShardDescriptors.get(key);
    if (!descriptor) return Promise.resolve(true);
    const request = fetchJsonWithRetry("data/" + descriptor.path)
      .then((shard) => {
        if (
          1 !== shard?.schemaVersion ||
          shard.prefix !== key ||
          !Array.isArray(shard.grams) ||
          shard.grams.length !== descriptor.count
        )
          throw new Error("Invalid term search shard: " + key);
        const grams = new Set();
        for (const entry of shard.grams) {
          if (
            !entry ||
            "string" != typeof entry.gram ||
            shardKeyForGram(entry.gram) !== key ||
            !Number.isSafeInteger(entry.mask) ||
            entry.mask <= 0 ||
            entry.mask > allDocumentShardMask ||
            grams.has(entry.gram) ||
            termPostings.has(entry.gram)
          )
            throw new Error("Invalid term posting in shard: " + key);
          grams.add(entry.gram);
        }
        for (const entry of shard.grams)
          termPostings.set(entry.gram, entry.mask);
        return true;
      })
      .catch((error) => {
        termShardRequests.delete(key);
        console.error(
          "JIHANKI term search shard could not be loaded:",
          key,
          error,
        );
        return false;
      });
    termShardRequests.set(key, request);
    return request;
  }

  async function prepareQuery(query) {
    if (!(await ensureReady())) return false;
    const tokens = String(query || "")
      .toLocaleLowerCase()
      .trim()
      .split(/\s+/u)
      .filter((term) => term.length > 1);
    if (!tokens.length) return true;

    const gramsToLoad = new Set();
    const tokenGrams = tokens.map(queryGrams);
    for (const grams of tokenGrams)
      for (const gram of grams) gramsToLoad.add(gram);

    const termKeys = new Set([...gramsToLoad].map(shardKeyForGram));
    const loadedTerms = await Promise.all([...termKeys].map(loadTermShard));
    if (loadedTerms.some((loaded) => !loaded)) return false;

    // Each posting is a compact bitmask over the ordered document-shard list.
    // Intersect within each token and across tokens. The original document
    // terms remain the exact-match authority after candidate shards load.
    let candidateMask = null;
    for (const grams of tokenGrams) {
      if (!grams.length) continue;
      let tokenMask = null;
      for (const gram of grams) {
        const mask = termPostings.get(gram) || 0;
        tokenMask = tokenMask === null ? mask : tokenMask & mask;
        if (!tokenMask) break;
      }
      candidateMask =
        candidateMask === null ? tokenMask : candidateMask & tokenMask;
      if (!candidateMask) break;
    }

    const documentKeys = [];
    if (candidateMask) {
      for (let index = 0; index < documentShardKeys.length; index += 1) {
        if (candidateMask & (2 ** index))
          documentKeys.push(documentShardKeys[index]);
      }
    }
    const loadedDocuments = await Promise.all(
      documentKeys.map(loadDocumentShard),
    );
    return !loadedDocuments.some((loaded) => !loaded);
  }

  async function retryIndexes() {
    p = null;
    documentShardRequests.clear();
    termShardRequests.clear();
    termPostings.clear();
    documentShardDescriptors.clear();
    termShardDescriptors.clear();
    documentShardKeys = [];
    allDocumentShardMask = 0;
    n.clear();
    a.clear();
    return ensureReady();
  }

  const initialReady = ensureReady();
  ((window.JIHANKI_DOCUMENTS_READY = initialReady),
    (window.JIHANKI_DOCUMENTS = {
      get: (e) => t.get(String(e || "")) || null,
      prepareQuery,
      retry: retryIndexes,
      load: m,
      getAsync: m,
      searchText: function (e) {
        const t = String(e || ""),
          r = n.get(t);
        if (!r || "internal" === r.visibility) return "";
        const o = a.get(t);
        return o ? o.join(" ") : "";
      },
      search: async function (e, t) {
        if (!(await ensureReady())) return [];
        const queryTerms = String(e || "")
          .toLocaleLowerCase()
          .trim()
          .split(/\s+/u)
          .filter((term) => term.length > 1);
        if (!queryTerms.length) return [];
        if (!(await prepareQuery(e))) return [];
        const limit = Math.max(1, Math.min(100, Number(t?.limit) || 30));
        return [...a.entries()]
          .filter(([, terms]) =>
            queryTerms.every((term) =>
              terms.some((candidate) => candidate.includes(term)),
            ),
          )
          .map(([id]) => {
            const entry = n.get(id);
            return {
              id,
              title: entry?.title || id,
              date: entry?.date || null,
              documentType: entry?.documentType || null,
            };
          })
          .sort(
            (left, right) =>
              String(right.date || "").localeCompare(String(left.date || "")) ||
              left.id.localeCompare(right.id),
          )
          .slice(0, limit);
      },
      render: function (n) {
        const r = t.get(String(n || ""));
        if (!r) return "";
        const a = (function (t) {
            const n = t.presentation || {};
            return (
              '<header class="note-document-header note-document-header--' +
              (c.has(n.style) ? n.style : "standard") +
              '">' +
              (n.eyebrow
                ? '<p class="note-document-eyebrow">' + e(n.eyebrow) + "</p>"
                : "") +
              (n.subtitle
                ? '<p class="note-document-subtitle">' + i(n.subtitle) + "</p>"
                : "") +
              (n.hero
                ? d(
                    {
                      src: n.hero,
                      alt: n.heroAlt || t.title || "",
                      caption: n.heroCaption || "",
                    },
                    "note-document-hero",
                  )
                : "") +
              "</header>"
            );
          })(r),
          s = (r.sections || [])
            .map((e) => {
              const t = u(e.blocks, r, "html", new Set());
              return (
                '<section class="archive-document-section">' +
                (e.title ? "<h2>" + i(e.title) + "</h2>" : "") +
                t +
                "</section>"
              );
            })
            .join(""),
          l = (r.credits || []).length
            ? '<section class="archive-document-credits"><h2>Credits</h2><ul>' +
              r.credits
                .map(
                  (e) =>
                    "<li><strong>" +
                    i(e.role || "") +
                    ":</strong> " +
                    i(e.name || "") +
                    "</li>",
                )
                .join("") +
              "</ul></section>"
            : "",
          m = (r.testimony || []).length
            ? '<section class="archive-document-testimony"><h2>Original testimony</h2><ul>' +
              r.testimony
                .map(
                  (e) =>
                    "<li>" +
                    (e.speaker ? "<strong>" + i(e.speaker) + "</strong>" : "") +
                    "<blockquote>" +
                    i(e.text || "") +
                    "</blockquote>" +
                    (e.context ? "<p>" + i(e.context) + "</p>" : "") +
                    (e.handling ? "<small>" + i(e.handling) + "</small>" : "") +
                    "</li>",
                )
                .join("") +
              "</ul></section>"
            : "",
          p = (r.notes || []).length
            ? '<section class="archive-document-notes"><h2>Archive notes</h2><ul>' +
              r.notes.map((e) => "<li>" + i(e) + "</li>").join("") +
              "</ul></section>"
            : "",
          h = (r.claims || []).length
            ? '<section class="archive-document-evidence"><h2>Evidence and editorial status</h2><ul>' +
              r.claims
                .map(
                  (t) =>
                    "<li>" +
                    i(t.statement || "") +
                    (t.status ? " <small>[" + e(t.status) + "]</small>" : "") +
                    "</li>",
                )
                .join("") +
              "</ul></section>"
            : "",
          f = (r.citations || []).length
            ? '<section class="archive-document-citations"><h2>Sources and citations</h2><ol>' +
              r.citations
                .map((t) => {
                  const n = o(t.url);
                  return (
                    '<li><a class="markdown-link" href="' +
                    e(n) +
                    '" target="_blank" rel="noopener noreferrer">' +
                    i(t.title || t.url) +
                    "</a>" +
                    (t.context ? "<p>" + i(t.context) + "</p>" : "") +
                    "</li>"
                  );
                })
                .join("") +
              "</ol></section>"
            : "";
        return (
          a +
          (r.fictionNotice
            ? '<p class="archive-document-notice">' +
              i(r.fictionNotice) +
              "</p>"
            : "") +
          l +
          m +
          p +
          s +
          h +
          f
        );
      },
      ids: () => [...n.keys()],
      entries: () => [...n.values()].filter((e) => "internal" !== e.visibility),
      isLoaded: (e) => t.has(String(e || "")),
    }));
})();
