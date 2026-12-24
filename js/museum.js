!(function () {
  "use strict";
  const e = "jihanki.museum.v1",
    t = "jihanki.museum.preferences.v1",
    r = 250,
    i = [
      "overview",
      "works",
      "objects",
      "shelves",
      "more",
      "kept",
      "trail",
      "care",
    ],
    s = (e) => (Array.isArray(e) ? e : []);
  let n = { version: 1, kept: [], shelves: [], trail: [] },
    o = { version: 1, lastTab: "overview", sort: "recent", category: "all" };
  function l(e) {
    return {
      version: 1,
      kept: [
        ...new Set(s(e.kept).filter((e) => "string" == typeof e && e)),
      ].slice(0, 2e3),
      shelves: s(e.shelves)
        .filter(
          (e) =>
            e &&
            "string" == typeof e.id &&
            "string" == typeof e.name &&
            e.name.trim(),
        )
        .slice(0, 12)
        .map((e) => ({
          id: e.id.slice(0, 100),
          name: e.name.trim().slice(0, 36),
          itemIds: [
            ...new Set(s(e.itemIds).filter((e) => "string" == typeof e && e)),
          ].slice(0, r),
        })),
      trail: s(e.trail)
        .filter(
          (e) => e && "string" == typeof e.id && "string" == typeof e.title,
        )
        .slice(-500)
        .map((e) => ({
          id: e.id.slice(0, 200),
          title: e.title.slice(0, 240),
          category: String(e.category || "archive").slice(0, 80),
          visitedAt: String(e.visitedAt || new Date().toISOString()),
        })),
    };
  }
  function a() {
    try {
      return (localStorage.setItem(e, JSON.stringify(n)), !0);
    } catch (e) {
      return !1;
    }
  }
  function c() {
    try {
      return (localStorage.setItem(t, JSON.stringify(o)), !0);
    } catch (e) {
      return !1;
    }
  }
  function d(e) {
    const t = n.shelves.find((t) => t.id === String(e));
    if (!t) return "";
    const r = (e) =>
        String(e ?? "")
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;")
          .replaceAll("'", "&#039;"),
      i = t.itemIds
        .map((e) => (window.JIHANKI_ARCHIVE || []).find((t) => t.id === e))
        .filter(Boolean),
      s = i
        .map(
          (e, t) =>
            "<li><span>" +
            String(t + 1).padStart(2, "0") +
            "</span><div><strong>" +
            r(e.title || e.id) +
            "</strong><small>" +
            r(e.date || "UNDATED") +
            " / " +
            r(e.id) +
            "</small></div></li>",
        )
        .join(""),
      o = r(new URL("css/modular-style.css", window.location.href).href);
    return (
      '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      r(t.name) +
      ' — JIHANKI</title><link rel="stylesheet" href="' +
      o +
      '"><style>:root{color-scheme:light}*{box-sizing:border-box}body{margin:0;padding:48px 24px;background:var(--jhk-export-page);color:var(--jhk-export-ink);font:14px/1.5 var(--jhk-font-body)}.card{max-width:720px;margin:auto;padding:42px;border:1px solid var(--jhk-export-edge);background:var(--jhk-export-paper)}.mark{font:10px monospace;letter-spacing:.18em;color:var(--jhk-export-muted)}.rule{height:1px;background:var(--jhk-export-edge);margin:24px 0}.title{font-size:clamp(28px,6vw,48px);font-weight:400;line-height:1.05;overflow-wrap:anywhere}ol{list-style:none;padding:0;margin:30px 0}li{display:flex;gap:18px;padding:13px 0;border-bottom:1px solid var(--jhk-export-soft-rule)}li>span,small{font:10px monospace;color:var(--jhk-export-subtle)}li div{display:grid;gap:4px}li strong{font-weight:400;font-size:16px}.foot{font:10px monospace;color:var(--jhk-export-subtle);letter-spacing:.1em}@media print{body{padding:0;background:var(--jhk-export-white)}.card{border:0;max-width:none;padding:18mm} }</style><body><main class="card"><div class="mark">自販機 / JIHANKI — PERSONAL CABINET</div><div class="rule"></div><h1 class="title">' +
      r(t.name) +
      '</h1><p class="foot">A SMALL EXHIBITION / ' +
      i.length +
      ' WORKS</p><div class="rule"></div><ol>' +
      s +
      '</ol><div class="rule"></div><p class="foot">ARRANGED FROM THE JIHANKI ARCHIVE · ' +
      new Date().toISOString().slice(0, 10) +
      "</p></main></body></html>"
    );
  }
  function m(e) {
    return n.kept.includes(String(e));
  }
  function h() {
    return {
      kept: n.kept.length,
      shelves: n.shelves.length,
      visits: n.trail.length,
    };
  }
  function p(e) {
    if (
      !e ||
      "JIHANKI-MUSEUM" !== e.format ||
      1 !== Number(e.version) ||
      !Array.isArray(e.kept) ||
      !Array.isArray(e.shelves) ||
      !Array.isArray(e.trail) ||
      e.kept.length > 2e3 ||
      e.shelves.length > 12 ||
      e.trail.length > 500
    )
      throw new Error("Unsupported or malformed museum backup.");
    if (
      e.kept.some((e) => "string" != typeof e || !e) ||
      e.shelves.some(
        (e) =>
          !e ||
          "string" != typeof e.id ||
          "string" != typeof e.name ||
          !e.name.trim() ||
          !Array.isArray(e.itemIds) ||
          e.itemIds.length > r ||
          e.itemIds.some((e) => "string" != typeof e || !e),
      ) ||
      e.trail.some(
        (e) =>
          !e ||
          "string" != typeof e.id ||
          "string" != typeof e.title ||
          (e.visitedAt && Number.isNaN(Date.parse(e.visitedAt))),
      )
    )
      throw new Error(
        "Museum backup contains invalid saved items, shelves or visit entries.",
      );
    const t = l(n);
    if (
      ((t.kept = [...new Set([...t.kept, ...e.kept])].slice(0, 2e3)),
      e.shelves.forEach((e) => {
        const i = t.shelves.find((t) => t.id === e.id);
        if (i)
          i.itemIds = [...new Set([...i.itemIds, ...e.itemIds])].slice(0, r);
        else {
          const i = t.shelves.some(
            (t) => t.name.toLowerCase() === e.name.trim().toLowerCase(),
          );
          t.shelves.push({
            id: i
              ? e.id + "-import-" + Math.random().toString(36).slice(2, 6)
              : e.id,
            name: i
              ? (e.name + " (IMPORTED)").slice(0, 36)
              : e.name.trim().slice(0, 36),
            itemIds: [...new Set(e.itemIds)].slice(0, r),
          });
        }
      }),
      t.shelves.length > 12)
    )
      throw new Error("The combined museum would exceed the shelf limit.");
    const i = new Set(t.trail.map((e) => e.id + "|" + e.visitedAt));
    return (
      e.trail.forEach((e) => {
        const r = e.id + "|" + e.visitedAt;
        i.has(r) ||
          (t.trail.push({
            id: e.id,
            title: e.title.slice(0, 240),
            category: String(e.category || "archive").slice(0, 80),
            visitedAt: String(e.visitedAt || new Date().toISOString()),
          }),
          i.add(r));
      }),
      (t.trail = t.trail.slice(-500)),
      (n = l(t)),
      a(),
      window.JIHANKI_EVENTS?.record("museum-imported", {
        kept: e.kept.length,
        shelves: e.shelves.length,
        trail: e.trail.length,
      }),
      h()
    );
  }
  (window.addEventListener("jihanki:event", (e) => {
    const t = e.detail || {};
    if ("memory-opened" !== t.type) return;
    const r = t.detail?.itemId,
      i = (window.JIHANKI_ARCHIVE || []).find((e) => e.id === r);
    !(function (e, t, r) {
      if (!e) return;
      const i = new Date(),
        s = n.trail[n.trail.length - 1];
      (s && s.id === String(e) && i - Date.parse(s.visitedAt) < 5e3) ||
        (n.trail.push({
          id: String(e),
          title: String(t || "UNTITLED").slice(0, 240),
          category: String(r || "archive").slice(0, 80),
          visitedAt: i.toISOString(),
        }),
        (n.trail = n.trail.slice(-500)),
        a());
    })(r, i?.title || r, i?.machineCategory || i?.category);
  }),
    (function () {
      try {
        const t = JSON.parse(localStorage.getItem(e) || "null");
        t && 1 === t.version && (n = l(t));
      } catch (e) {
        n = { version: 1, kept: [], shelves: [], trail: [] };
      }
      try {
        const e = JSON.parse(localStorage.getItem(t) || "null");
        e &&
          1 === e.version &&
          (o = {
            version: 1,
            lastTab: "overview",
            sort: "recent",
            category: "all",
            ...e,
            lastTab: i.includes(e.lastTab) ? e.lastTab : "overview",
            sort: ["recent", "title", "oldest", "most"].includes(e.sort)
              ? e.sort
              : "recent",
            category: "string" == typeof e.category ? e.category : "all",
          });
      } catch (e) {
        o = {
          version: 1,
          lastTab: "overview",
          sort: "recent",
          category: "all",
        };
      }
    })(),
    (window.JIHANKI_MUSEUM = {
      shelves: function () {
        return n.shelves.map((e) => ({ ...e, itemIds: e.itemIds.slice() }));
      },
      shelfCardHtml: d,
      exportShelfCard: function (e) {
        const t = d(e);
        if (!t) return !1;
        const r = n.shelves.find((t) => t.id === String(e)),
          i = new Blob([t], { type: "text/html;charset=utf-8" }),
          s = URL.createObjectURL(i),
          o = document.createElement("a");
        return (
          (o.href = s),
          (o.download =
            "jihanki-cabinet-" +
            String(r.name)
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "") +
            ".html"),
          document.body.appendChild(o),
          o.click(),
          o.remove(),
          URL.revokeObjectURL(s),
          window.JIHANKI_EVENTS?.record("museum-shelf-card-exported", {
            shelfId: r.id,
            works: r.itemIds.length,
          }),
          !0
        );
      },
      keptIds: function () {
        return n.kept.slice();
      },
      trail: function () {
        return n.trail.map((e) => ({ ...e }));
      },
      isKept: m,
      toggleKeep: function (e) {
        const t = String(e || "");
        return (
          !!t &&
          ((n.kept = m(t) ? n.kept.filter((e) => e !== t) : [...n.kept, t]),
          a(),
          window.JIHANKI_EVENTS?.record("museum-keep-changed", {
            itemId: t,
            kept: m(t),
          }),
          m(t))
        );
      },
      createShelf: function (e) {
        const t = String(e || "")
          .trim()
          .replace(/\s+/g, " ")
          .slice(0, 36);
        if (!t) throw new Error("Give the shelf a name first.");
        if (n.shelves.length >= 12)
          throw new Error("The museum can hold up to 12 shelves.");
        if (n.shelves.some((e) => e.name.toLowerCase() === t.toLowerCase()))
          throw new Error("A shelf with that name already exists.");
        const r = {
          id:
            "shelf-" +
            Date.now().toString(36) +
            "-" +
            Math.random().toString(36).slice(2, 7),
          name: t,
          itemIds: [],
        };
        return (
          n.shelves.push(r),
          a(),
          window.JIHANKI_EVENTS?.record("museum-shelf-created", {
            shelfId: r.id,
          }),
          { ...r }
        );
      },
      addToShelf: function (e, t) {
        const i = n.shelves.find((t) => t.id === String(e)),
          s = String(t || "");
        if (!i || !s) return !1;
        if (!i.itemIds.includes(s)) {
          if (i.itemIds.length >= r)
            throw new Error("This shelf has reached its item limit.");
          (i.itemIds.push(s), a());
        }
        return (
          window.JIHANKI_EVENTS?.record("museum-shelf-item-added", {
            shelfId: i.id,
            itemId: s,
          }),
          !0
        );
      },
      removeFromShelf: function (e, t) {
        const r = n.shelves.find((t) => t.id === String(e));
        return (
          !!r &&
          ((r.itemIds = r.itemIds.filter((e) => e !== String(t))), a(), !0)
        );
      },
      deleteShelf: function (e) {
        const t = n.shelves.length;
        return (
          (n.shelves = n.shelves.filter((t) => t.id !== String(e))),
          a(),
          n.shelves.length !== t
        );
      },
      clearKept: function () {
        ((n.kept = []), a());
      },
      clearShelves: function () {
        ((n.shelves = []), a());
      },
      clearTrail: function () {
        ((n.trail = []), a());
      },
      resetPreferences: function () {
        ((o = {
          version: 1,
          lastTab: "overview",
          sort: "recent",
          category: "all",
        }),
          c());
      },
      stats: h,
      setView: function (e, t, r) {
        return (
          e && (o.lastTab = i.includes(e) ? e : "overview"),
          t &&
            (o.sort = ["recent", "title", "oldest", "most"].includes(t)
              ? t
              : "recent"),
          r && (o.category = String(r)),
          c(),
          { ...o }
        );
      },
      preferences: () => ({ ...o }),
      exportFile: function () {
        const e = {
            format: "JIHANKI-MUSEUM",
            version: 1,
            exportedAt: new Date().toISOString(),
            kept: n.kept,
            shelves: n.shelves,
            trail: n.trail,
          },
          t = new Blob([JSON.stringify(e, null, 2)], {
            type: "application/json",
          }),
          r = URL.createObjectURL(t),
          i = document.createElement("a");
        return (
          (i.href = r),
          (i.download =
            "jihanki-museum-" +
            new Date().toISOString().slice(0, 10) +
            ".json"),
          document.body.appendChild(i),
          i.click(),
          i.remove(),
          URL.revokeObjectURL(r),
          window.JIHANKI_EVENTS?.record("museum-exported", h()),
          e
        );
      },
      importFile: async function (e) {
        if (!e) throw new Error("No museum backup selected.");
        let t;
        try {
          t = JSON.parse(await e.text());
        } catch (e) {
          throw new Error("The selected file is not valid JSON.");
        }
        return p(t);
      },
      importPayload: p,
      get storageAvailable() {
        try {
          const e = "jihanki.museum.storage-test";
          return (localStorage.setItem(e, "1"), localStorage.removeItem(e), !0);
        } catch (e) {
          return !1;
        }
      },
    }));
})();
