!(function () {
  const t = (t) =>
    String(t ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  function e(t) {
    const e = String(t || "")
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean),
      a =
        window.JIHANKI_ARCHIVE_CATALOGUE?.all?.() ||
        window.JIHANKI_ARCHIVE ||
        [];
    return e.length
      ? a
          .map((t) => {
            const a = String(t.title || "").toLowerCase(),
              n = (function (t) {
                const e = window.JIHANKI_GEOGRAPHY?.locations(t) || [],
                  a = window.JIHANKI_DOCUMENTS?.searchText(t.documentId) || "";
                return [
                  t.title,
                  t.description,
                  t.group,
                  t.author,
                  t.date,
                  t.type,
                  t.category,
                  t.subtitle,
                  t.context,
                  ...(t.voices || []),
                  ...(t.tags || []),
                  ...e,
                  a,
                ]
                  .filter(Boolean)
                  .join(" ")
                  .toLowerCase();
              })(t);
            let o = 0;
            return (
              e.forEach((t) => {
                a.includes(t) ? (o += 5) : n.includes(t) && (o += 1);
              }),
              { item: t, score: o }
            );
          })
          .filter((t) => t.score > 0)
          .sort(
            (t, e) =>
              e.score - t.score ||
              String(t.item.title).localeCompare(String(e.item.title)),
          )
          .slice(0, 40)
          .map((t) => t.item)
      : a.slice(0, 24);
  }
  function a(t) {
    return t
      ? (window.JIHANKI_RELATIONSHIPS?.links(t) || [])
          .filter((t) => t.item)
          .slice(0, 12)
      : [];
  }
  function n(t) {
    const e =
      window.JIHANKI_ARCHIVE_CATALOGUE?.get?.(t) ||
      (window.JIHANKI_ARCHIVE || []).find((e) => e.id === t);
    return e ? { root: e, links: a(e) } : null;
  }
  window.JIHANKI_DISCOVERY = {
    search: e,
    links: a,
    graph: n,
    renderGraph: function (e) {
      const a = n(e);
      if (!a)
        return '<p class="exploration-empty">THIS RECORD IS NO LONGER IN THE LIVE CATALOGUE.</p>';
      const o = a.links
          .map((e, a) => {
            const n = e.item,
              o =
                (("photo" === n.category || "image" === n.type) &&
                  (n.image || n.file)) ||
                "",
              l = o
                ? '<span class="relation-media"><img src="' +
                  t(o) +
                  '" alt="" loading="lazy" decoding="async"></span>'
                : '<span class="relation-media relation-media-empty" aria-hidden="true">RECORD</span>';
            return (
              '<button class="archaeology-node" type="button" data-related-id="' +
              t(n.id) +
              '"><span class="archaeology-index">' +
              String(a + 1).padStart(2, "0") +
              "</span>" +
              l +
              '<span class="archaeology-node-copy"><strong>' +
              t(n.title) +
              "</strong><small>" +
              t(e.label || e.kind) +
              (e.evidence ? " / " + t(e.evidence) : "") +
              '</small></span><span class="archaeology-arrow" aria-hidden="true"></span></button>'
            );
          })
          .join(""),
        l = window.JIHANKI_GEOGRAPHY?.locations(a.root) || [],
        s = window.JIHANKI_RELATIONSHIPS?.placeLinksFor(a.root) || [],
        i = s
          .slice(0, 8)
          .map(
            (e) =>
              '<div class="archaeology-place-edge"><span>' +
              t(e.label || e.kind) +
              "</span><strong>" +
              t(e.from) +
              "</strong><small>" +
              t(e.kind) +
              "</small><strong>" +
              t(e.to) +
              "</strong></div>",
          )
          .join("");
      return (
        '<div class="archaeology-root"><span>SELECTED FRAGMENT</span><strong>' +
        t(a.root.title) +
        "</strong><small>" +
        t(a.root.date || "UNDATED") +
        " / " +
        t(a.root.machineCategory || a.root.category) +
        '</small></div><div class="archaeology-branch-label">CURATED RECORD CONNECTIONS / ' +
        a.links.length +
        "</div>" +
        (o ||
          '<div class="exploration-empty">NO CURATED RECORD CONNECTIONS FOUND.</div>') +
        (s.length
          ? '<div class="archaeology-places"><span>GEOGRAPHIC RELATIONSHIPS / SEPARATE FROM SHARED RECORDS</span>' +
            i +
            "</div>"
          : "") +
        (l.length
          ? '<div class="archaeology-places"><span>LOCATIONAL INDEX</span>' +
            l
              .map(
                (e) =>
                  '<button type="button" data-map-place="' +
                  t(e) +
                  '">' +
                  t(e) +
                  "</button>",
              )
              .join("") +
            "</div>"
          : "")
      );
    },
    renderSearchResults: function (a) {
      const n = e(a);
      return n.length
        ? n
            .map(
              (e, a) =>
                '<button class="search-result" type="button" data-search-open="' +
                t(e.id) +
                '"><span>' +
                String(a + 1).padStart(2, "0") +
                "</span><strong>" +
                t(e.title) +
                "</strong><small>" +
                t(e.date || "UNDATED") +
                " / " +
                t(e.machineCategory || e.category || e.type) +
                "</small></button>",
            )
            .join("")
        : '<div class="exploration-empty">NO MATCHING MEMORY FOUND.</div>';
    },
  };
})();
