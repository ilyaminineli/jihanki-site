!(function () {
  const e = "jihanki.receipts.v1",
    t = "jihanki.receipt-sequence.v1",
    n = (e) =>
      String(e ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
  function a() {
    try {
      const t = JSON.parse(localStorage.getItem(e) || "[]");
      return Array.isArray(t) ? t : [];
    } catch (e) {
      return [];
    }
  }
  function r(e) {
    return a().find((t) => t.id === e) || null;
  }
  window.JIHANKI_RECEIPTS = {
    all: a,
    create: function (n) {
      const r = new Date();
      let o = 1;
      try {
        ((o = Number(localStorage.getItem(t) || "0") + 1),
          localStorage.setItem(t, String(o)));
      } catch (e) {}
      const c = String(r.getFullYear()).slice(-2),
        i = Math.random().toString(36).slice(2, 7).toUpperCase(),
        d = "JHK-" + c + "-" + String(o).padStart(4, "0") + "-" + i,
        s = {
          id: d,
          code: d,
          itemId: n.id,
          title: n.title || "UNTITLED",
          category: n.machineCategory || n.category || n.type || "archive",
          archiveDate: n.date || "UNDATED",
          purchasedAt: r.toISOString(),
          purchasedLabel: r.toLocaleString("en-GB", {
            dateStyle: "medium",
            timeStyle: "short",
          }),
          author: n.author || "ARCHIVE",
          statement: "ITEM DISPENSED.",
        };
      try {
        const t = a();
        (t.push(s), localStorage.setItem(e, JSON.stringify(t.slice(-500))));
      } catch (e) {}
      return (
        window.JIHANKI_EVENTS?.record("receipt-generated", {
          code: d,
          itemId: n.id,
        }),
        s
      );
    },
    get: r,
    markup: function (e) {
      return e
        ? '<section class="receipt-ticket" aria-label="Purchase receipt"><div class="receipt-top">自販機 <span>JIHANKI</span></div><div class="receipt-rule"></div><div class="receipt-heading">PURCHASE RECEIPT</div><div class="receipt-row"><span>ITEM</span><strong>' +
            n(e.title) +
            '</strong></div><div class="receipt-row"><span>CATEGORY</span><strong>' +
            n(e.category) +
            '</strong></div><div class="receipt-row"><span>ARCHIVE DATE</span><strong>' +
            n(e.archiveDate) +
            '</strong></div><div class="receipt-row"><span>TRANSACTION</span><strong>' +
            n(e.purchasedLabel) +
            '</strong></div><div class="receipt-code-label">ARCHIVE CODE</div><div class="receipt-code">' +
            n(e.code) +
            '</div><div class="receipt-rule"></div><div class="receipt-statement">' +
            n(e.statement) +
            '</div><div class="receipt-actions"><button type="button" data-receipt-action="print" data-receipt-id="' +
            n(e.id) +
            '">PRINT</button><button type="button" data-receipt-action="download" data-receipt-id="' +
            n(e.id) +
            '">SAVE TICKET</button></div></section>'
        : "";
    },
    print: function (e) {
      const t = r(e);
      if (!t) return !1;
      const n = window.open("", "_blank", "width=420,height=680");
      if (!n) return (window.alert("Allow pop-ups to print this receipt."), !1);
      const a = n.document;
      ((a.documentElement.lang = "en"), (a.title = t.code));
      const o = a.createElement("meta");
      (o.setAttribute("charset", "utf-8"), a.head.appendChild(o));
      const c = a.createElement("link");
      ((c.rel = "stylesheet"),
        (c.href = new URL("css/modular-style.css", window.location.href).href),
        a.head.appendChild(c));
      const i = a.createElement("link");
      ((i.rel = "preconnect"),
        (i.href = "https://fonts.googleapis.com"),
        a.head.appendChild(i));
      const d = a.createElement("link");
      ((d.rel = "preconnect"),
        (d.href = "https://fonts.gstatic.com"),
        (d.crossOrigin = "anonymous"),
        a.head.appendChild(d));
      const s = a.createElement("link");
      ((s.rel = "stylesheet"),
        (s.href =
          "https://fonts.googleapis.com/css2?family=VT323&display=swap"),
        a.head.appendChild(s));
      const l = a.createElement("style");
      ((l.textContent = [
        ":root{color-scheme:light}",
        "body{margin:0;padding:28px;background:var(--jhk-export-page);font:12px/1.5 var(--jhk-font-mono)}",
        ".ticket{width:280px;margin:auto;padding:22px 18px;background:var(--jhk-export-white);color:var(--jhk-export-ink-strong);box-shadow:0 2px 12px var(--jhk-export-edge)}",
        ".center{text-align:center}",
        ".rule{border-top:1px dashed var(--jhk-export-dark-rule);margin:12px 0}",
        ".row{margin:9px 0}",
        ".row span{display:block;color:var(--jhk-export-muted);font-size:10px}",
        ".code{font-size:18px;letter-spacing:1px;text-align:center;margin:14px 0}",
        "@media print{body{background:var(--jhk-export-white);padding:0}.ticket{box-shadow:none}}",
      ].join("")),
        a.head.appendChild(l));
      const p = a.createElement("main");
      ((p.className = "ticket"), a.body.appendChild(p));
      const h = a.createElement("div");
      ((h.className = "center"),
        h.appendChild(a.createTextNode("自販機")),
        h.appendChild(a.createElement("br")));
      const m = a.createElement("b");
      ((m.textContent = "JIHANKI"),
        h.appendChild(m),
        h.appendChild(a.createElement("br")),
        h.appendChild(a.createTextNode("MEMORY ARCHIVE")),
        p.appendChild(h));
      const E = () => {
          const e = a.createElement("div");
          ((e.className = "rule"), p.appendChild(e));
        },
        u = (e, t, n) => {
          const r = a.createElement("div");
          r.className = "row";
          const o = a.createElement("span");
          if (((o.textContent = e), r.appendChild(o), void 0 !== t)) {
            const e = a.createElement(n ? "b" : "span");
            ((e.textContent = String(t)), r.appendChild(e));
          }
          p.appendChild(r);
        };
      E();
      const g = a.createElement("div");
      ((g.className = "center"),
        (g.textContent = "PURCHASE RECEIPT"),
        p.appendChild(g),
        u("ITEM", t.title, !0),
        u("CATEGORY", t.category, !1),
        u("ARCHIVE DATE", t.archiveDate, !1),
        u("TRANSACTION", t.purchasedLabel, !1),
        u("ARCHIVE CODE"));
      const C = a.createElement("div");
      ((C.className = "code"), (C.textContent = t.code), p.appendChild(C), E());
      const v = a.createElement("div");
      ((v.className = "center"),
        (v.textContent = t.statement),
        p.appendChild(v));
      const I = () => n.requestAnimationFrame(() => n.print());
      return (
        a.fonts?.ready ? a.fonts.ready.then(I, I) : I(),
        window.JIHANKI_EVENTS?.record("receipt-print-dialog-opened", {
          code: t.code,
        }),
        window.dispatchEvent(
          new CustomEvent("jihanki:receipt-printed", {
            detail: { receiptCode: t.code },
          }),
        ),
        !0
      );
    },
    download: function (e) {
      const t = r(e);
      if (!t) return !1;
      window.JIHANKI_EVENTS?.record("receipt-exported", { code: t.code });
      const n = [
          "自販機 / JIHANKI",
          "PURCHASE RECEIPT",
          "ITEM: " + t.title,
          "CATEGORY: " + t.category,
          "ARCHIVE DATE: " + t.archiveDate,
          "TRANSACTION: " + t.purchasedLabel,
          "ARCHIVE CODE: " + t.code,
          t.statement,
        ].join("\n"),
        a = new Blob([n], { type: "text/plain;charset=utf-8" }),
        o = URL.createObjectURL(a),
        c = document.createElement("a");
      return (
        (c.href = o),
        (c.download = t.code + ".txt"),
        document.body.appendChild(c),
        c.click(),
        c.remove(),
        URL.revokeObjectURL(o),
        window.JIHANKI_EVENTS?.record("receipt-download-started", {
          code: t.code,
        }),
        window.dispatchEvent(
          new CustomEvent("jihanki:receipt-download-started", {
            detail: { receiptCode: t.code },
          }),
        ),
        !0
      );
    },
  };
})();
