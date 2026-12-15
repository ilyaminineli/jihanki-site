!(function () {
  const e = "jihanki.collection.v1",
    t = "jihanki.collectibles.v1";
  let r = [],
    i = [],
    o = !0;
  const c = {
      video: "VIDEO / ARCHIVE",
      photo: "PHOTO / ARCHIVE",
      utau: "UTAU / ARCHIVE",
      text: "DOCUMENT / ARCHIVE",
      notes: "FIELD NOTE / ARCHIVE",
      music: "MUSIC / ARCHIVE",
      sound: "SOUND / ARCHIVE",
      performance: "PERF / ARCHIVE",
    },
    n = [
      "ISSUED BY THE JIHANKI MACHINE.",
      "ADDED TO YOUR LOCAL COLLECTION.",
      "ONE ITEM FROM THE JIHANKI ARCHIVE.",
      "COLLECTED THROUGH THE PICK-UP SLOT.",
      "KEEP THIS WITH YOUR OTHER RECORDS.",
      "FILED UNDER ITS ORIGINAL ARCHIVE DATE.",
    ],
    a = (e) =>
      String(e ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
  function s() {
    try {
      const t = localStorage.getItem(e);
      if (null == t) return r.slice();
      const i = JSON.parse(t);
      return Array.isArray(i) ? i : [];
    } catch (e) {
      return ((o = !1), r.slice());
    }
  }
  function l() {
    try {
      const e = localStorage.getItem(t);
      if (null == e) return i.slice();
      const r = JSON.parse(e);
      return Array.isArray(r) ? r : [];
    } catch (e) {
      return ((o = !1), i.slice());
    }
  }
  function d(t) {
    r = t.slice();
    try {
      return (localStorage.setItem(e, JSON.stringify(r)), (o = !0), !0);
    } catch (e) {
      return ((o = !1), !1);
    }
  }
  function p(e) {
    i = e.slice();
    try {
      return (localStorage.setItem(t, JSON.stringify(i)), (o = !0), !0);
    } catch (e) {
      return ((o = !1), !1);
    }
  }
  function u() {
    return s()
      .slice()
      .sort((e, t) =>
        String(t.lastCollectedAt || "").localeCompare(
          String(e.lastCollectedAt || ""),
        ),
      );
  }
  function I() {
    return l()
      .slice()
      .sort((e, t) =>
        String(t.createdAt || "").localeCompare(String(e.createdAt || "")),
      );
  }
  function A(e, t) {
    const r = e.machineCategory || e.category || e.type || "archive",
      i = t?.code || "LOCAL-" + Date.now().toString(36).toUpperCase(),
      o = Array.from(i).reduce((e, t) => (31 * e + t.charCodeAt(0)) >>> 0, 7);
    return {
      id: "OBJ-" + i,
      archiveId: e.id,
      receiptCode: t?.code || "",
      title: e.title || "UNTITLED ITEM",
      category: r,
      stamp: c[r] || "ARCHIVE ITEM",
      inscription: n[o % n.length],
      serial: String(o % 9999).padStart(4, "0"),
      createdAt: new Date().toISOString(),
      archiveDate: e.date || "UNDATED",
    };
  }
  function g(e, t) {
    const r = I();
    return (
      (t && r.find((e) => e.receiptCode === t)) ||
      r.find((t) => t.archiveId === e) ||
      null
    );
  }
  function m(e) {
    if (
      !e ||
      "JIHANKI-COLLECTION" !== e.format ||
      ![1, 2].includes(Number(e.version)) ||
      !Array.isArray(e.records) ||
      e.records.length > 2e3 ||
      (void 0 !== e.objects &&
        (!Array.isArray(e.objects) || e.objects.length > 2e3))
    )
      throw new Error("Unsupported or malformed JIHANKI collection file.");
    if (
      e.records.some(
        (e) =>
          !e || "string" != typeof e.id || !e.id || "string" != typeof e.title,
      )
    )
      throw new Error("Collection records must have a stable ID and title.");
    const t = e.objects || [];
    if (
      t.some(
        (e) =>
          !e ||
          "string" != typeof e.id ||
          "string" != typeof e.archiveId ||
          "string" != typeof e.title,
      )
    )
      throw new Error("Collectible objects are malformed.");
    const r = s().map((e) => ({ ...e }));
    e.records.forEach((e) => {
      const t = r.find((t) => t.id === e.id);
      t
        ? ((t.purchaseCount = Math.max(
            Number(t.purchaseCount || 0),
            Number(e.purchaseCount || 0),
          )),
          (t.lastCollectedAt =
            [t.lastCollectedAt, e.lastCollectedAt]
              .filter(Boolean)
              .sort()
              .at(-1) || t.lastCollectedAt),
          (t.receiptCodes = [
            ...new Set([...(t.receiptCodes || []), ...(e.receiptCodes || [])]),
          ].slice(-100)))
        : r.push({
            id: e.id,
            title: e.title,
            date: String(e.date || "UNDATED"),
            type: String(e.type || "text"),
            category: String(e.category || "archive"),
            author: String(e.author || "ARCHIVE"),
            group: String(e.group || ""),
            file: String(e.file || ""),
            image: String(e.image || ""),
            projectPath: String(e.projectPath || ""),
            voices: Array.isArray(e.voices)
              ? e.voices.filter((e) => "string" == typeof e).slice(0, 50)
              : [],
            credits: Array.isArray(e.credits)
              ? e.credits
                  .filter(
                    (e) =>
                      e &&
                      "string" == typeof e.role &&
                      "string" == typeof e.name,
                  )
                  .map((e) => ({
                    role: e.role.slice(0, 160),
                    name: e.name.slice(0, 240),
                  }))
                  .slice(0, 30)
              : [],
            metadata: { locations: [], related: [] },
            firstCollectedAt: String(
              e.firstCollectedAt || new Date().toISOString(),
            ),
            lastCollectedAt: String(
              e.lastCollectedAt || new Date().toISOString(),
            ),
            purchaseCount: Math.max(0, Number(e.purchaseCount || 0)),
            receiptCodes: Array.isArray(e.receiptCodes)
              ? e.receiptCodes.filter((e) => "string" == typeof e).slice(-100)
              : [],
          });
    });
    const i = l(),
      o = new Set(i.map((e) => e.id));
    if (
      (t.forEach((e) => {
        o.has(e.id) ||
          (i.push({
            id: e.id,
            archiveId: e.archiveId,
            receiptCode: String(e.receiptCode || ""),
            title: e.title,
            category: String(e.category || "archive"),
            stamp: String(e.stamp || "ARCHIVE ITEM"),
            inscription: String(e.inscription || ""),
            serial: String(e.serial || "0000"),
            createdAt: String(e.createdAt || new Date().toISOString()),
            archiveDate: String(e.archiveDate || "UNDATED"),
            ...("field-impression" === e.kind
              ? {
                  kind: "field-impression",
                  sourceIds: Array.isArray(e.sourceIds)
                    ? e.sourceIds
                        .filter((e) => "string" == typeof e)
                        .slice(0, 20)
                    : [],
                }
              : {}),
          }),
          o.add(e.id));
      }),
      r.length > 3e3 || i.length > 3e3)
    )
      throw new Error("The imported collection exceeds the supported size.");
    return (
      d(r),
      p(i),
      window.JIHANKI_EVENTS?.record("collection-imported", {
        records: e.records.length,
        objects: t.length,
      }),
      { records: e.records.length, objects: t.length }
    );
  }
  window.JIHANKI_COLLECTION = {
    all: u,
    objects: I,
    add: function (e, t) {
      if (!e?.id) return null;
      const r = s();
      let i = r.find((t) => t.id === e.id);
      const c = new Date().toISOString();
      (i ||
        ((i = {
          id: e.id,
          title: e.title || "UNTITLED",
          date: e.date || "UNDATED",
          type: e.type || "text",
          category: e.machineCategory || e.category || e.type || "archive",
          author: e.author || "ARCHIVE",
          group: e.group || "",
          file: e.file || "",
          image: e.image || "",
          projectPath: e.projectPath || "",
          voices: Array.isArray(e.voices) ? e.voices.slice() : [],
          credits: Array.isArray(e.credits)
            ? e.credits.map((e) => ({
                role: String(e.role || ""),
                name: String(e.name || ""),
              }))
            : [],
          stock: e.stock
            ? { ...e.stock }
            : { status: "available", quantity: null },
          metadata: e.metadata
            ? {
                ...e.metadata,
                locations: [...(e.metadata.locations || [])],
                related: [...(e.metadata.related || [])],
              }
            : { locations: [], related: [] },
          firstCollectedAt: c,
          lastCollectedAt: c,
          purchaseCount: 0,
          receiptCodes: [],
        }),
        r.push(i)),
        (i.title = e.title || i.title),
        (i.credits = Array.isArray(e.credits)
          ? e.credits.map((e) => ({
              role: String(e.role || ""),
              name: String(e.name || ""),
            }))
          : Array.isArray(i.credits)
            ? i.credits
            : []),
        (i.lastCollectedAt = c),
        (i.purchaseCount = Number(i.purchaseCount || 0) + 1),
        Array.isArray(i.receiptCodes) || (i.receiptCodes = []),
        t?.code &&
          !i.receiptCodes.includes(t.code) &&
          i.receiptCodes.push(t.code),
        (i.receiptCodes = i.receiptCodes.slice(-100)),
        d(r));
      const n = l();
      return (
        t?.code &&
          !n.some((e) => e.receiptCode === t.code) &&
          p([...n, A(e, t)].slice(-1e3)),
        window.JIHANKI_EVENTS?.record("collection-added", {
          itemId: e.id,
          purchaseCount: i.purchaseCount,
          receipt: t?.code || null,
          persistent: o,
        }),
        i
      );
    },
    addFieldPass: function (e) {
      const t = String(e?.id || "")
          .trim()
          .toLowerCase(),
        r = String(e?.title || "").trim(),
        i = Array.isArray(e?.sourceIds)
          ? [
              ...new Set(
                e.sourceIds.filter(
                  (e) =>
                    "string" == typeof e &&
                    /^[a-z0-9][a-z0-9-]{1,79}$/i.test(e),
                ),
              ),
            ].slice(0, 20)
          : [];
      if (!/^[a-z0-9][a-z0-9-]{2,79}$/.test(t) || !r || !i.length)
        throw new Error(
          "A field impression needs a stable ID, title and source fragments.",
        );
      const o = "memory-trace" === e.kind ? "memory-trace" : "field-impression",
        c =
          "OBJ-" +
          ("memory-trace" === o ? "TRACE-" : "FIELD-") +
          t.toUpperCase(),
        n = o + ":" + t,
        a = I().find((e) => e.id === c);
      if (a) return { object: a, created: !1 };
      const s = {
        id: c,
        archiveId: n,
        receiptCode: "",
        title: r,
        category: "field-impression",
        stamp: String(e.stamp || "FIELD IMPRESSION").slice(0, 100),
        inscription: String(
          e.inscription || "A record from the JIHANKI archive.",
        ).slice(0, 240),
        serial: String(e.serial || "LOCAL FIELD").slice(0, 40),
        createdAt: new Date().toISOString(),
        archiveDate: String(e.archiveDate || "UNDATED").slice(0, 40),
        kind: o,
        sourceIds: i,
      };
      return (
        p([...l(), s].slice(-1e3)),
        window.JIHANKI_EVENTS?.record(
          "memory-trace" === o
            ? "memory-trace-completed"
            : "field-impression-awarded",
          { impressionId: t, sourceIds: i },
        ),
        { object: s, created: !0 }
      );
    },
    resolve: function (e) {
      return e
        ? (window.JIHANKI_ARCHIVE || []).find((t) => t.id === e.id) || e
        : null;
    },
    objectFor: g,
    objectMarkup: function (e, t) {
      const r = g(e, t);
      return r
        ? '<section class="collectible-object" aria-label="Collected archive item"><div class="collectible-top"><span>自販機 / JIHANKI</span><span>' +
            a(r.stamp) +
            '</span></div><div class="collectible-title">' +
            a(r.title) +
            '</div><div class="collectible-inscription">“' +
            a(r.inscription) +
            '”</div><div class="collectible-bottom"><span>ARCHIVE ' +
            a(r.archiveDate) +
            "</span><strong>NO. " +
            a(r.serial) +
            '</strong></div><button type="button" data-collectible-download="' +
            a(r.id) +
            '">SAVE COLLECTIBLE</button></section>'
        : "";
    },
    downloadObject: function (e) {
      const t = I().find((t) => t.id === e);
      if (!t) return !1;
      const r = [
          "自販機 / JIHANKI",
          t.stamp,
          t.title,
          "",
          t.inscription,
          "",
          "ARCHIVE DATE: " + t.archiveDate,
          "SERIAL: " + t.serial,
          "OBJECT: " + t.id,
          "RECEIPT: " + t.receiptCode,
        ].join("\n"),
        i = new Blob([r], { type: "text/plain;charset=utf-8" }),
        o = URL.createObjectURL(i),
        c = document.createElement("a");
      return (
        (c.href = o),
        (c.download = t.id.toLowerCase() + ".txt"),
        document.body.appendChild(c),
        c.click(),
        c.remove(),
        URL.revokeObjectURL(o),
        window.JIHANKI_EVENTS?.record("collectible-exported", { objectId: e }),
        !0
      );
    },
    importFile: async function (e) {
      if (!e) throw new Error("No collection file selected.");
      let t;
      try {
        t = JSON.parse(await e.text());
      } catch (e) {
        throw new Error("The selected file is not valid JSON.");
      }
      return m(t);
    },
    importPayload: m,
    count: function () {
      return u().length;
    },
    totalPurchases: function () {
      return u().reduce((e, t) => e + Number(t.purchaseCount || 0), 0);
    },
    clear: function () {
      (d([]), p([]));
      try {
        (localStorage.removeItem(e), localStorage.removeItem(t));
      } catch (e) {
        o = !1;
      }
      return (window.JIHANKI_EVENTS?.record("collection-cleared", {}), !0);
    },
    exportFile: function () {
      const e = u(),
        t = I(),
        r = {
          format: "JIHANKI-COLLECTION",
          version: 2,
          exportedAt: new Date().toISOString(),
          records: e,
          objects: t,
        },
        i = new Blob([JSON.stringify(r, null, 2)], {
          type: "application/json",
        }),
        o = URL.createObjectURL(i),
        c = document.createElement("a");
      return (
        (c.href = o),
        (c.download =
          "jihanki-collection-" +
          new Date().toISOString().slice(0, 10) +
          ".json"),
        document.body.appendChild(c),
        c.click(),
        c.remove(),
        URL.revokeObjectURL(o),
        window.JIHANKI_EVENTS?.record("collection-exported", {
          records: e.length,
          objects: t.length,
        }),
        e.length
      );
    },
    storageAvailable: () => o,
    contains: (e) => u().some((t) => t.id === e),
  };
})();
