!(function () {
  const e = {
      video: { label: "VIDEO", aliases: ["video"] },
      photo: { label: "PHOTO", aliases: ["photo", "image"] },
      utau: { label: "UTAU", aliases: ["utau", "voicebank"] },
      text: { label: "TEXT", aliases: ["text", "yokai"] },
      music: { label: "MUSIC", aliases: ["music"] },
      sound: { label: "SOUND", aliases: ["sound"] },
      notes: { label: "NOTES", aliases: ["notes", "note"] },
      performance: { label: "PERF", aliases: ["performance"] },
    },
    a = {};
  function t(e) {
    const t = String(e?.category || e?.type || "").toLowerCase();
    return a[t] || "unclassified";
  }
  (Object.entries(e).forEach(([e, t]) => {
    t.aliases.forEach((t) => (a[t] = e));
  }),
    (window.JIHANKI_CATEGORIES = {
      config: e,
      categoryFor: t,
      items(e) {
        const a = window.JIHANKI_ARCHIVE || [];
        return e ? a.filter((a) => t(a) === e) : a.slice();
      },
      unknown: () =>
        (window.JIHANKI_ARCHIVE || []).filter((e) => "unclassified" === t(e)),
    }),
    (function () {
      Array.isArray(window.JIHANKI_ARCHIVE) || (window.JIHANKI_ARCHIVE = []);
      const e = window.JIHANKI_ARCHIVE,
        a = new Set();
      for (let t = e.length - 1; t >= 0; t--) {
        const i = e[t];
        !i?.id || a.has(i.id) ? e.splice(t, 1) : a.add(i.id);
      }
      const i = {
        id: "aokigahara-shrine-restock",
        title: "05 — SHRINE / RITUAL",
        date: "2026",
        type: "project",
        category: "music",
        author: "eli",
        group: "AOKIGAHARA / PENTALOGY",
        description:
          "The fifth environment of the Aokigahara / Fuji Sonic Pi pentalogy. The composition and environment belong to the project; the public render is still pending.",
        projectPath: "projects/aokigahara/index.html",
        documentId: "aokigahara-pentalogy",
        stock: {
          status: "restocking",
          quantity: 0,
          label: "FIFTH ENVIRONMENT",
          note: "Public render pending",
        },
        metadata: {
          locations: ["Mount Fuji", "Shrine"],
          related: ["aokigahara-pentalogy", "daily-2026-07-26"],
        },
      };
      (e.some((e) => e.id === i.id) || e.push(i),
        e.forEach((e) => {
          ((e.machineCategory = t(e)),
            (e.stock = e.stock || {
              status: e.isNew ? "new" : "available",
              quantity: null,
            }),
            (e.stock.status = String(
              e.stock.status || "available",
            ).toLowerCase()),
            (e.metadata = e.metadata || {}),
            Array.isArray(e.metadata.locations) || (e.metadata.locations = []),
            Array.isArray(e.metadata.related) || (e.metadata.related = []));
        }));
      const o = e.find((e) => "daily-2026-07-26" === e.id);
      (o && (o.title = "TOYS / RITUALS / SHRINES"),
        [
          {
            id: "daily-2026-07-27",
            title: "MANYŌ / MOUNTAIN ASCENT",
            date: "2026-07-27",
            type: "text",
            category: "notes",
            author: "archive",
            project: "japan-expedition",
            file: "documents/notes/daily/2026-07-27.md",
          },
          {
            id: "daily-2026-07-28",
            title: "TOKYO / ACCEPTED & REJECTED PLACES",
            date: "2026-07-28",
            type: "text",
            category: "notes",
            author: "archive",
            project: "japan-expedition",
            file: "documents/notes/daily/2026-07-28.md",
          },
        ].forEach((a) => {
          e.some((e) => e.id === a.id) ||
            ((a.machineCategory = "notes"),
            (a.stock = { status: "available", quantity: null }),
            (a.metadata = { locations: [], related: [] }),
            e.push(a));
        }),
        ["first-jihanki", "expedition-0722"].forEach((a) => {
          const t = e.findIndex((e) => e.id === a);
          t >= 0 && e.splice(t, 1);
        }),
        e.sort(
          (e, a) =>
            String(e.date || "").localeCompare(String(a.date || "")) ||
            String(e.id).localeCompare(String(a.id)),
        ),
        window.ARCHIVE?.notes &&
          (window.ARCHIVE.notes = e.filter(
            (e) => "notes" === e.machineCategory,
          )));
    })());
})();
