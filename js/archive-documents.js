/* Canonical structured document loader, reader and full-text source for JIHANKI. */
(function () {
  "use strict";
  const esc = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  const documents = new Map();
  const metadata = new Map();
  const pending = new Map();
  const searchIndex = new Map();

  function safeURL(value) {
    const raw = String(value || "").trim();
    if (
      !raw ||
      /^(javascript|data|vbscript):/i.test(raw) ||
      raw.startsWith("//")
    )
      return "#";
    try {
      const url = new URL(raw, new URL("./", location.href));
      return ["http:", "https:"].includes(url.protocol) ? url.href : "#";
    } catch (_) {
      return "#";
    }
  }

  function inline(value) {
    let text = esc(value);
    const tokens = [];
    const token = (html) => {
      const key = "@@JHDOC" + tokens.length + "@@";
      tokens.push(html);
      return key;
    };
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) =>
      token(
        '<a class="markdown-link" href="' +
          esc(safeURL(href)) +
          '" target="_blank" rel="noopener noreferrer">' +
          label +
          "</a>",
      ),
    );
    const tick = String.fromCharCode(96);
    const codePattern = new RegExp(tick + "([^" + tick + "]+)" + tick, "g");
    text = text.replace(codePattern, (_, code) =>
      token("<code>" + code + "</code>"),
    );
    text = text
      .replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>")
      .replace(/__([^_\n]+?)__/g, "<strong>$1</strong>");
    text = text
      .replace(/\*([^*\n]+?)\*/g, "<em>$1</em>")
      .replace(/_([^_\n]+?)_/g, "<em>$1</em>");
    text = text.replace(/\n/g, "<br>");
    return text.replace(/@@JHDOC(\d+)@@/g, (_, index) => tokens[Number(index)]);
  }

  const EDITORIAL_STATUS = Object.freeze({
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

  function editorialMeta(value) {
    const source = String(value || "");
    const marker = source.match(/^\[([^\]]+)\]\s*/);
    if (!marker) return null;
    const segments = marker[1]
      .split(/\s*·\s*/)
      .map((part) => part.trim())
      .filter(Boolean);
    const statusParts = (segments.shift() || "")
      .split(/\s*\/\s*/)
      .map((part) => part.trim())
      .filter(Boolean);
    const key = (statusParts.shift() || "").toLowerCase().replace(/\s+/g, " ");
    const presentation = EDITORIAL_STATUS[key];
    if (!presentation) return null;

    const details = [...statusParts, ...segments];
    const datePattern =
      /\b(?:around\s+)?\d{1,2}\s+[A-Za-z]+(?:\s+\d{4})?|\b(?:early|mid|late)\s+[A-Za-z]+(?:\s+\d{4})?|\b[A-Za-z]+\s+\d{4}\b/i;
    const dates = details.filter((part) => datePattern.test(part));
    const context = details.filter((part) => !datePattern.test(part));
    return {
      ...presentation,
      date: dates.join(" · "),
      context: context.join(" · "),
      text: source.slice(marker[0].length).trim(),
    };
  }

  function paragraphBlock(value) {
    const meta = editorialMeta(value);
    if (!meta) return "<p>" + inline(value || "") + "</p>";
    const date = meta.date
      ? '<span class="archive-block-date">' + esc(meta.date) + "</span>"
      : "";
    const context = meta.context
      ? '<span class="archive-block-context">' + esc(meta.context) + "</span>"
      : "";
    return (
      '<div class="archive-document-paragraph archive-document-paragraph--tagged archive-document-paragraph--' +
      meta.tone +
      '">' +
      '<div class="archive-block-meta" aria-label="Entry status and date">' +
      '<span class="archive-block-status">' +
      esc(meta.label) +
      "</span>" +
      date +
      context +
      "</div><p>" +
      inline(meta.text) +
      "</p></div>"
    );
  }

  const NOTE_STYLES = new Set([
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
  ]);
  const NOTE_TONES = new Set([
    "concept",
    "memory",
    "quote",
    "observation",
    "record",
    "caution",
  ]);
  function imageFigure(item, className) {
    const src = safeURL(item.src);
    if (src === "#") return "";
    const caption = item.caption
      ? '<figcaption class="markdown-image-caption">' +
        inline(item.caption) +
        "</figcaption>"
      : "";
    return (
      '<figure class="' +
      className +
      '"><img class="markdown-image" src="' +
      esc(src) +
      '" alt="' +
      esc(item.alt || "") +
      '" loading="lazy" decoding="async">' +
      caption +
      "</figure>"
    );
  }
  function renderMetadata(block) {
    const items = Array.isArray(block.items) ? block.items : [];
    if (!items.length) return "";
    return (
      '<dl class="note-meta-grid">' +
      items
        .filter((item) => item && item.value)
        .map(
          (item) =>
            '<div class="note-meta-item"><dt>' +
            esc(item.label || "DETAIL") +
            "</dt><dd>" +
            inline(item.value) +
            "</dd></div>",
        )
        .join("") +
      "</dl>"
    );
  }
  function renderCallout(block) {
    const requested = String(block.tone || "record").toLowerCase();
    const tone = NOTE_TONES.has(requested) ? requested : "record";
    if (!String(block.text || "").trim()) return "";
    return (
      '<aside class="note-callout note-callout--' +
      tone +
      '">' +
      (block.label
        ? '<span class="note-callout-label">' + esc(block.label) + "</span>"
        : "") +
      '<div class="note-callout-copy">' +
      inline(block.text) +
      "</div></aside>"
    );
  }
  function renderGallery(block) {
    const items = Array.isArray(block.items) ? block.items : [];
    const layout = block.layout === "feature" ? "feature" : "strip";
    const markup = items
      .slice(0, 8)
      .map((item) =>
        item && typeof item === "object"
          ? imageFigure(item, "note-gallery-figure")
          : "",
      )
      .join("");
    return markup
      ? '<div class="note-gallery note-gallery--' +
          layout +
          '">' +
          markup +
          "</div>"
      : "";
  }
  function renderDocumentHeader(document) {
    const p = document.presentation || {};
    const style = NOTE_STYLES.has(p.style) ? p.style : "standard";
    const eyebrow = p.eyebrow
      ? '<p class="note-document-eyebrow">' + esc(p.eyebrow) + "</p>"
      : "";
    const subtitle = p.subtitle
      ? '<p class="note-document-subtitle">' + inline(p.subtitle) + "</p>"
      : "";
    const hero = p.hero
      ? imageFigure(
          {
            src: p.hero,
            alt: p.heroAlt || document.title || "",
            caption: p.heroCaption || "",
          },
          "note-document-hero",
        )
      : "";
    return (
      '<header class="note-document-header note-document-header--' +
      style +
      '">' +
      eyebrow +
      subtitle +
      hero +
      "</header>"
    );
  }
  function sectionIndex(document) {
    return new Map(
      (document.sections || []).map((section) => [section.id, section]),
    );
  }

  function expandBlocks(blocks, document, mode, stack) {
    return (blocks || [])
      .map((block) => {
        if (!block || typeof block !== "object") return "";
        if (block.type === "include-fragment") {
          const id = String(block.fragmentId || "");
          if (stack.has("fragment:" + id)) return "";
          const next = new Set(stack);
          next.add("fragment:" + id);
          return expandBlocks(
            document.sharedFragments?.[id] || [],
            document,
            mode,
            next,
          );
        }
        if (block.type === "include-section") {
          const id = String(block.sectionId || "");
          if (stack.has("section:" + id)) return "";
          const next = new Set(stack);
          next.add("section:" + id);
          const section = sectionIndex(document).get(id);
          return section
            ? expandBlocks(section.blocks, document, mode, next)
            : "";
        }
        if (mode === "text") {
          return [
            block.text,
            block.label,
            block.alt,
            block.href,
            block.src,
            block.label,
            ...(Array.isArray(block.items)
              ? block.items.flatMap((item) =>
                  item && typeof item === "object"
                    ? [item.label, item.value, item.alt, item.caption, item.src]
                    : [item],
                )
              : []),
          ]
            .filter(Boolean)
            .join(" ");
        }
        switch (block.type) {
          case "paragraph":
            return paragraphBlock(block.text || "");
          case "lead":
            return '<p class="note-lead">' + inline(block.text || "") + "</p>";
          case "metadata":
            return renderMetadata(block);
          case "callout":
            return renderCallout(block);
          case "gallery":
            return renderGallery(block);
          case "quote":
            return "<blockquote>" + inline(block.text || "") + "</blockquote>";
          case "heading": {
            const level = Math.min(4, Math.max(3, Number(block.level) || 3));
            return (
              "<h" +
              level +
              ">" +
              inline(block.text || "") +
              "</h" +
              level +
              ">"
            );
          }
          case "flow":
            return (
              '<pre class="archive-document-flow">' +
              esc(block.text || "") +
              "</pre>"
            );
          case "divider":
            return "<hr>";
          case "list": {
            const tag = block.ordered ? "ol" : "ul";
            const items = Array.isArray(block.items) ? block.items : [];
            return (
              "<" +
              tag +
              ">" +
              items.map((item) => "<li>" + inline(item) + "</li>").join("") +
              "</" +
              tag +
              ">"
            );
          }
          case "image": {
            const src = safeURL(block.src);
            const caption = block.caption
              ? '<figcaption class="markdown-image-caption">' +
                inline(block.caption) +
                "</figcaption>"
              : "";
            return (
              '<figure class="markdown-image-frame"><img class="markdown-image" src="' +
              esc(src) +
              '" alt="' +
              esc(block.alt || "") +
              '" loading="lazy" decoding="async">' +
              caption +
              "</figure>"
            );
          }
          case "audio": {
            const src = safeURL(block.src);
            return (
              '<div class="markdown-audio"><div class="markdown-audio-label">' +
              inline(block.label || "AUDIO") +
              '</div><audio controls preload="metadata" src="' +
              esc(src) +
              '"></audio></div>'
            );
          }
          case "link": {
            const href = safeURL(block.href);
            return (
              '<p><a class="markdown-link" href="' +
              esc(href) +
              '" target="_blank" rel="noopener noreferrer">' +
              inline(block.label || href) +
              "</a></p>"
            );
          }
          default:
            return "";
        }
      })
      .join("");
  }

  function textFor(document) {
    const sections = (document.sections || []).map((section) =>
      [
        section.title,
        expandBlocks(section.blocks, document, "text", new Set()),
      ].join(" "),
    );
    const fragments = Object.values(document.sharedFragments || {}).map(
      (blocks) => expandBlocks(blocks, document, "text", new Set()),
    );
    const claims = (document.claims || []).map((claim) =>
      [
        claim.id,
        claim.statement,
        claim.status,
        ...(claim.recordIds || []),
        ...(claim.citationIds || []),
      ]
        .filter(Boolean)
        .join(" "),
    );
    const citations = (document.citations || []).map((source) =>
      [
        source.id,
        source.title,
        source.type,
        source.url,
        source.context,
        ...(source.supports || []),
      ]
        .filter(Boolean)
        .join(" "),
    );
    const testimony = (document.testimony || []).map((entry) =>
      [entry.speaker, entry.text, entry.context, entry.handling]
        .filter(Boolean)
        .join(" "),
    );
    const credits = (document.credits || []).map((credit) =>
      [credit.role, credit.name].filter(Boolean).join(" "),
    );
    const provenance = (document.sourceDocuments || []).map((source) =>
      [source.path, source.role].filter(Boolean).join(" "),
    );
    const identifiers = [
      document.id,
      document.projectId,
      document.cover,
      ...(document.presentation
        ? [
            document.presentation.style,
            document.presentation.eyebrow,
            document.presentation.subtitle,
            document.presentation.heroCaption,
          ]
        : []),
      ...(document.recordIds || []),
      ...(document.entityIds || []),
      ...(document.languages || []),
    ];
    const notes = document.notes || [];
    return [
      document.title,
      document.documentType,
      document.status,
      document.implementationStatus,
      document.fictionNotice,
      ...(document.tags || []),
      ...identifiers,
      ...notes,
      sections.join(" "),
      fragments.join(" "),
      claims.join(" "),
      citations.join(" "),
      testimony.join(" "),
      credits.join(" "),
      provenance.join(" "),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
  }

  function render(documentId) {
    const document = documents.get(String(documentId || ""));
    if (!document) return "";
    const header = renderDocumentHeader(document);
    const sections = (document.sections || [])
      .map((section) => {
        const content = expandBlocks(
          section.blocks,
          document,
          "html",
          new Set(),
        );
        return (
          '<section class="archive-document-section">' +
          (section.title ? "<h2>" + inline(section.title) + "</h2>" : "") +
          content +
          "</section>"
        );
      })
      .join("");
    const credits = (document.credits || []).length
      ? '<section class="archive-document-credits"><h2>Credits</h2><ul>' +
        document.credits
          .map(
            (credit) =>
              "<li><strong>" +
              inline(credit.role || "") +
              ":</strong> " +
              inline(credit.name || "") +
              "</li>",
          )
          .join("") +
        "</ul></section>"
      : "";
    const testimony = (document.testimony || []).length
      ? '<section class="archive-document-testimony"><h2>Original testimony</h2><ul>' +
        document.testimony
          .map(
            (entry) =>
              "<li>" +
              (entry.speaker
                ? "<strong>" + inline(entry.speaker) + "</strong>"
                : "") +
              "<blockquote>" +
              inline(entry.text || "") +
              "</blockquote>" +
              (entry.context ? "<p>" + inline(entry.context) + "</p>" : "") +
              (entry.handling
                ? "<small>" + inline(entry.handling) + "</small>"
                : "") +
              "</li>",
          )
          .join("") +
        "</ul></section>"
      : "";
    const notes = (document.notes || []).length
      ? '<section class="archive-document-notes"><h2>Archive notes</h2><ul>' +
        document.notes.map((note) => "<li>" + inline(note) + "</li>").join("") +
        "</ul></section>"
      : "";
    const claims = (document.claims || []).length
      ? '<section class="archive-document-evidence"><h2>Evidence and editorial status</h2><ul>' +
        document.claims
          .map(
            (claim) =>
              "<li>" +
              inline(claim.statement || "") +
              (claim.status
                ? " <small>[" + esc(claim.status) + "]</small>"
                : "") +
              "</li>",
          )
          .join("") +
        "</ul></section>"
      : "";
    const citations = (document.citations || []).length
      ? '<section class="archive-document-citations"><h2>Sources and citations</h2><ol>' +
        document.citations
          .map((source) => {
            const href = safeURL(source.url);
            return (
              '<li><a class="markdown-link" href="' +
              esc(href) +
              '" target="_blank" rel="noopener noreferrer">' +
              inline(source.title || source.url) +
              "</a>" +
              (source.context ? "<p>" + inline(source.context) + "</p>" : "") +
              "</li>"
            );
          })
          .join("") +
        "</ol></section>"
      : "";
    const notice = document.fictionNotice
      ? '<p class="archive-document-notice">' +
        inline(document.fictionNotice) +
        "</p>"
      : "";
    return (
      header +
      notice +
      credits +
      testimony +
      notes +
      sections +
      claims +
      citations
    );
  }

  async function load(id) {
    await ready;
    const key = String(id || "");
    if (!key) return null;
    const entry = metadata.get(key);
    if (!entry || entry.visibility === "internal") return null;
    if (documents.has(key)) return documents.get(key);
    if (pending.has(key)) return pending.get(key);
    const promise = fetch("data/" + entry.path, { cache: "no-cache" })
      .then((response) => {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then((document) => {
        if (
          !document ||
          document.id !== key ||
          !Array.isArray(document.sections)
        )
          throw new Error("Invalid document body: " + key);
        documents.set(key, document);
        return document;
      })
      .catch((error) => {
        console.error("JIHANKI document could not be loaded:", key, error);
        return null;
      })
      .finally(() => pending.delete(key));
    pending.set(key, promise);
    return promise;
  }

  function searchText(id) {
    const key = String(id || "");
    const entry = metadata.get(key);
    if (!entry || entry.visibility === "internal") return "";
    const terms = searchIndex.get(key);
    return terms ? terms.join(" ") : "";
  }

  async function search(query, options) {
    await ready;
    const queryTerms = String(query || "")
      .toLocaleLowerCase()
      .trim()
      .split(/\s+/u)
      .filter((term) => term.length > 1);
    if (!queryTerms.length) return [];
    const limit = Math.max(1, Math.min(100, Number(options?.limit) || 30));
    return [...searchIndex.entries()]
      .filter(([, terms]) =>
        queryTerms.every((queryTerm) =>
          terms.some((term) => term.includes(queryTerm)),
        ),
      )
      .map(([id]) => {
        const entry = metadata.get(id);
        return {
          id,
          title: entry?.title || id,
          date: entry?.date || null,
          documentType: entry?.documentType || null,
        };
      })
      .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
      .slice(0, limit);
  }

  const ready = Promise.all([
    fetch("data/documents/index.json", { cache: "no-cache" }),
    fetch("data/documents/search-index.json", { cache: "no-cache" }),
  ])
    .then(async ([manifestResponse, searchResponse]) => {
      if (!manifestResponse.ok || !searchResponse.ok)
        throw new Error("Document indexes could not be fetched");
      const [manifest, searchPayload] = await Promise.all([
        manifestResponse.json(),
        searchResponse.json(),
      ]);
      if (
        manifest?.schemaVersion !== 2 ||
        !Array.isArray(manifest.documents) ||
        searchPayload?.schemaVersion !== 1 ||
        !Array.isArray(searchPayload.documents)
      )
        throw new Error("Unsupported modular document index");
      manifest.documents.forEach((entry) => {
        if (
          !entry ||
          typeof entry.id !== "string" ||
          !entry.id.trim() ||
          metadata.has(entry.id) ||
          typeof entry.path !== "string" ||
          (!entry.path.startsWith("events/") &&
            !entry.path.startsWith("documents/"))
        )
          throw new Error("Invalid or duplicate document manifest entry");
        metadata.set(entry.id, entry);
      });
      searchPayload.documents.forEach((entry) => {
        if (
          !entry ||
          !metadata.has(entry.id) ||
          metadata.get(entry.id).visibility === "internal" ||
          !Array.isArray(entry.terms) ||
          searchIndex.has(entry.id) ||
          entry.terms.some((term) => typeof term !== "string")
        )
          throw new Error("Invalid or duplicate document search entry");
        searchIndex.set(entry.id, entry.terms);
      });
      for (const [id, entry] of metadata) {
        if (entry.visibility !== "internal" && !searchIndex.has(id))
          throw new Error("Missing public search terms: " + id);
        if (entry.visibility === "internal" && searchIndex.has(id))
          throw new Error("Internal document leaked into public search: " + id);
      }
      return true;
    })
    .catch((error) => {
      console.error(
        "JIHANKI modular document indexes could not be loaded:",
        error,
      );
      return false;
    });

  window.JIHANKI_DOCUMENTS_READY = ready;
  window.JIHANKI_DOCUMENTS = {
    get(id) {
      return documents.get(String(id || "")) || null;
    },
    load,
    getAsync: load,
    searchText,
    search,
    render,
    ids() {
      return [...metadata.keys()];
    },
    entries() {
      return [...metadata.values()].filter(
        (entry) => entry.visibility !== "internal",
      );
    },
    isLoaded(id) {
      return documents.has(String(id || ""));
    },
  };
})();
