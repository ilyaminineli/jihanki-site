!(function () {
  "use strict";
  const r = Object.freeze([
      "videos",
      "photos",
      "utau",
      "music",
      "sound",
      "fieldSound",
      "notes",
      "text",
      "performance",
    ]),
    t = window.ARCHIVE,
    e = window.JIHANKI_ARCHIVE;
  if (!t || !Array.isArray(e))
    throw new Error(
      "JIHANKI archive catalogue requires data/archive.js to load first",
    );
  const o = new Map();
  (r.forEach((r) => {
    const e = t[r];
    if (!Array.isArray(e))
      throw new Error("JIHANKI archive catalogue group is missing: " + r);
    e.forEach((r) => {
      if (!r || "string" != typeof r.id || !r.id.trim())
        throw new Error(
          "JIHANKI archive catalogue contains a record without a stable ID",
        );
      if (o.has(r.id))
        throw new Error(
          "JIHANKI archive catalogue contains duplicate ID: " + r.id,
        );
      o.set(r.id, r);
    });
  }),
    (window.JIHANKI_ARCHIVE_CATALOGUE = Object.freeze({
      groups: r,
      all: function () {
        return e.slice();
      },
      get: function (r) {
        return o.get(String(r ?? "")) || null;
      },
      group: function (e) {
        return r.includes(e) ? t[e].slice() : [];
      },
      byCategory: function (r) {
        const t = String(r ?? "")
          .trim()
          .toLowerCase();
        return t
          ? e.filter(
              (r) =>
                String(r.category || "")
                  .trim()
                  .toLowerCase() === t,
            )
          : [];
      },
      count: () => o.size,
    })));
})();
