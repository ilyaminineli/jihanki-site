/* Anonymous, browser-local purchase tickets */
(function () {
  const KEY = "jihanki.receipts.v1";
  const SEQ = "jihanki.receipt-sequence.v1";
  const esc = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  function all() {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (_) {
      return [];
    }
  }
  function create(item) {
    const now = new Date();
    let seq = 1;
    try {
      seq = Number(localStorage.getItem(SEQ) || "0") + 1;
      localStorage.setItem(SEQ, String(seq));
    } catch (_) {}
    const year = String(now.getFullYear()).slice(-2);
    const nonce = Math.random().toString(36).slice(2, 7).toUpperCase();
    const code =
      "JHK-" + year + "-" + String(seq).padStart(4, "0") + "-" + nonce;
    const receipt = {
      id: code,
      code,
      itemId: item.id,
      title: item.title || "UNTITLED",
      category: item.machineCategory || item.category || item.type || "archive",
      archiveDate: item.date || "UNDATED",
      purchasedAt: now.toISOString(),
      purchasedLabel: now.toLocaleString("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      author: item.author || "ARCHIVE",
      statement: "ITEM DISPENSED.",
    };
    try {
      const list = all();
      list.push(receipt);
      localStorage.setItem(KEY, JSON.stringify(list.slice(-500)));
    } catch (_) {}
    window.JIHANKI_EVENTS?.record("receipt-generated", {
      code,
      itemId: item.id,
    });
    return receipt;
  }
  function get(id) {
    return all().find((receipt) => receipt.id === id) || null;
  }
  function markup(receipt) {
    if (!receipt) return "";
    return (
      '<section class="receipt-ticket" aria-label="Purchase receipt">' +
      '<div class="receipt-top">自販機 <span>JIHANKI</span></div>' +
      '<div class="receipt-rule"></div>' +
      '<div class="receipt-heading">PURCHASE RECEIPT</div>' +
      '<div class="receipt-row"><span>ITEM</span><strong>' +
      esc(receipt.title) +
      "</strong></div>" +
      '<div class="receipt-row"><span>CATEGORY</span><strong>' +
      esc(receipt.category) +
      "</strong></div>" +
      '<div class="receipt-row"><span>ARCHIVE DATE</span><strong>' +
      esc(receipt.archiveDate) +
      "</strong></div>" +
      '<div class="receipt-row"><span>TRANSACTION</span><strong>' +
      esc(receipt.purchasedLabel) +
      "</strong></div>" +
      '<div class="receipt-code-label">ARCHIVE CODE</div><div class="receipt-code">' +
      esc(receipt.code) +
      "</div>" +
      '<div class="receipt-rule"></div><div class="receipt-statement">' +
      esc(receipt.statement) +
      "</div>" +
      '<div class="receipt-actions"><button type="button" data-receipt-action="print" data-receipt-id="' +
      esc(receipt.id) +
      '">PRINT</button><button type="button" data-receipt-action="download" data-receipt-id="' +
      esc(receipt.id) +
      '">SAVE TICKET</button></div>' +
      "</section>"
    );
  }
  function print(id) {
    const receipt = get(id);
    if (!receipt) return false;
    const win = window.open("", "_blank", "width=420,height=680");
    if (!win) {
      window.alert("Allow pop-ups to print this receipt.");
      return false;
    }
    const doc = win.document;
    doc.documentElement.lang = "en";
    doc.title = receipt.code;
    const charset = doc.createElement("meta");
    charset.setAttribute("charset", "utf-8");
    doc.head.appendChild(charset);
    const tokenStylesheet = doc.createElement("link");
    tokenStylesheet.rel = "stylesheet";
    tokenStylesheet.href = new URL(
      "css/modular-style.css",
      window.location.href,
    ).href;
    doc.head.appendChild(tokenStylesheet);
    const fontPreconnect = doc.createElement("link");
    fontPreconnect.rel = "preconnect";
    fontPreconnect.href = "https://fonts.googleapis.com";
    doc.head.appendChild(fontPreconnect);
    const fontFilePreconnect = doc.createElement("link");
    fontFilePreconnect.rel = "preconnect";
    fontFilePreconnect.href = "https://fonts.gstatic.com";
    fontFilePreconnect.crossOrigin = "anonymous";
    doc.head.appendChild(fontFilePreconnect);
    const fontStylesheet = doc.createElement("link");
    fontStylesheet.rel = "stylesheet";
    fontStylesheet.href =
      "https://fonts.googleapis.com/css2?family=VT323&display=swap";
    doc.head.appendChild(fontStylesheet);
    const printStyles = doc.createElement("style");
    printStyles.textContent = [
      ":root{color-scheme:light}",
      "body{margin:0;padding:28px;background:var(--jhk-export-page);font:12px/1.5 var(--jhk-font-mono)}",
      ".ticket{width:280px;margin:auto;padding:22px 18px;background:var(--jhk-export-white);color:var(--jhk-export-ink-strong);box-shadow:0 2px 12px var(--jhk-export-edge)}",
      ".center{text-align:center}",
      ".rule{border-top:1px dashed var(--jhk-export-dark-rule);margin:12px 0}",
      ".row{margin:9px 0}",
      ".row span{display:block;color:var(--jhk-export-muted);font-size:10px}",
      ".code{font-size:18px;letter-spacing:1px;text-align:center;margin:14px 0}",
      "@media print{body{background:var(--jhk-export-white);padding:0}.ticket{box-shadow:none}}",
    ].join("");
    doc.head.appendChild(printStyles);
    const ticket = doc.createElement("main");
    ticket.className = "ticket";
    doc.body.appendChild(ticket);
    const heading = doc.createElement("div");
    heading.className = "center";
    heading.appendChild(doc.createTextNode("自販機"));
    heading.appendChild(doc.createElement("br"));
    const brand = doc.createElement("b");
    brand.textContent = "JIHANKI";
    heading.appendChild(brand);
    heading.appendChild(doc.createElement("br"));
    heading.appendChild(doc.createTextNode("MEMORY ARCHIVE"));
    ticket.appendChild(heading);
    const addRule = () => {
      const rule = doc.createElement("div");
      rule.className = "rule";
      ticket.appendChild(rule);
    };
    const addRow = (label, value, emphasize) => {
      const row = doc.createElement("div");
      row.className = "row";
      const labelNode = doc.createElement("span");
      labelNode.textContent = label;
      row.appendChild(labelNode);
      if (value !== undefined) {
        const valueNode = doc.createElement(emphasize ? "b" : "span");
        valueNode.textContent = String(value);
        row.appendChild(valueNode);
      }
      ticket.appendChild(row);
    };
    addRule();
    const receiptHeading = doc.createElement("div");
    receiptHeading.className = "center";
    receiptHeading.textContent = "PURCHASE RECEIPT";
    ticket.appendChild(receiptHeading);
    addRow("ITEM", receipt.title, true);
    addRow("CATEGORY", receipt.category, false);
    addRow("ARCHIVE DATE", receipt.archiveDate, false);
    addRow("TRANSACTION", receipt.purchasedLabel, false);
    addRow("ARCHIVE CODE");
    const code = doc.createElement("div");
    code.className = "code";
    code.textContent = receipt.code;
    ticket.appendChild(code);
    addRule();
    const statement = doc.createElement("div");
    statement.className = "center";
    statement.textContent = receipt.statement;
    ticket.appendChild(statement);
    const printWhenReady = () => win.requestAnimationFrame(() => win.print());
    if (doc.fonts?.ready) doc.fonts.ready.then(printWhenReady, printWhenReady);
    else printWhenReady();
    window.JIHANKI_EVENTS?.record("receipt-print-dialog-opened", {
      code: receipt.code,
    });
    window.dispatchEvent(
      new CustomEvent("jihanki:receipt-printed", {
        detail: { receiptCode: receipt.code },
      }),
    );
    return true;
  }
  function download(id) {
    const receipt = get(id);
    if (!receipt) return false;
    window.JIHANKI_EVENTS?.record("receipt-exported", { code: receipt.code });
    const text = [
      "自販機 / JIHANKI",
      "PURCHASE RECEIPT",
      "ITEM: " + receipt.title,
      "CATEGORY: " + receipt.category,
      "ARCHIVE DATE: " + receipt.archiveDate,
      "TRANSACTION: " + receipt.purchasedLabel,
      "ARCHIVE CODE: " + receipt.code,
      receipt.statement,
    ].join("\n");
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = receipt.code + ".txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    window.JIHANKI_EVENTS?.record("receipt-download-started", {
      code: receipt.code,
    });
    window.dispatchEvent(
      new CustomEvent("jihanki:receipt-download-started", {
        detail: { receiptCode: receipt.code },
      }),
    );
    return true;
  }
  window.JIHANKI_RECEIPTS = { all, create, get, markup, print, download };
})();
