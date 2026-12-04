/* Small safe Markdown renderer. */
(function () {
  const esc = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  function safeURL(path, base) {
    const raw = String(path || "").trim();
    if (/^(javascript|data):/i.test(raw)) return "#";
    try {
      const url = new URL(raw, base);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "#";
    } catch (_) {
      return "#";
    }
  }
  function inline(text, base) {
    let value = esc(text),
      tokens = [];
    const token = (html) => {
      const key = "@@JH" + tokens.length + "@@";
      tokens.push(html);
      return key;
    };
    value = value.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, path) =>
      token(
        '<span class="markdown-image-frame"><img class="markdown-image" src="' +
          esc(safeURL(path, base)) +
          '" alt="' +
          esc(alt) +
          '" loading="lazy" decoding="async"><span class="artifact-media-status" role="status" aria-live="polite"></span></span>',
      ),
    );
    value = value.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, path) => {
      const href = safeURL(path, base),
        ext = path.split("?")[0].split(".").pop().toLowerCase();
      if (/^(mp3|wav|ogg|m4a|aac|flac|opus)$/.test(ext))
        return token(
          '<div class="markdown-audio"><div class="markdown-audio-label">' +
            label +
            '</div><audio controls preload="metadata" src="' +
            esc(href) +
            '"></audio></div>',
        );
      return token(
        '<a class="markdown-link" href="' +
          esc(href) +
          '" target="_blank" rel="noopener noreferrer">' +
          label +
          "</a>",
      );
    });
    value = value.replace(/`([^`]+)`/g, (_, code) =>
      token("<code>" + esc(code) + "</code>"),
    );
    value = value
      .replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>")
      .replace(/__([^_\n]+?)__/g, "<strong>$1</strong>");
    value = value
      .replace(/\*([^*\n]+?)\*/g, "<em>$1</em>")
      .replace(/_([^_\n]+?)_/g, "<em>$1</em>");
    return value.replace(/@@JH(\d+)@@/g, (_, index) => tokens[Number(index)]);
  }
  function render(markdown, base) {
    const lines = String(markdown || "")
      .replace(/\r\n?/g, "\n")
      .split("\n");
    let html = "",
      paragraph = [],
      list = null,
      quote = [],
      table = [],
      code = null;
    const flush = () => {
      if (paragraph.length) {
        html += "<p>" + inline(paragraph.join(" "), base) + "</p>";
        paragraph = [];
      }
    };
    const closeList = () => {
      if (list) html += "</" + list + ">";
      list = null;
    };
    const flushQuote = () => {
      if (!quote.length) return;
      html +=
        '<blockquote class="markdown-quote">' +
        quote.map((line) => "<p>" + inline(line, base) + "</p>").join("") +
        "</blockquote>";
      quote = [];
    };
    const flushTable = () => {
      if (!table.length) return;
      const rows = table.filter((row) => !/^\s*\|?\s*:?-{3,}/.test(row));
      if (rows.length) {
        const cells = (row) =>
          row
            .replace(/^\s*\|/, "")
            .replace(/\|\s*$/, "")
            .split("|")
            .map((cell) => cell.trim());
        html +=
          '<div class="markdown-table-scroll"><table class="markdown-table"><thead><tr>' +
          cells(rows[0])
            .map((cell) => "<th>" + inline(cell, base) + "</th>")
            .join("") +
          "</tr></thead><tbody>" +
          rows
            .slice(1)
            .map(
              (row) =>
                "<tr>" +
                cells(row)
                  .map((cell) => "<td>" + inline(cell, base) + "</td>")
                  .join("") +
                "</tr>",
            )
            .join("") +
          "</tbody></table></div>";
      }
      table = [];
    };
    const flushCode = () => {
      if (code === null) return;
      html +=
        '<pre class="markdown-code"><code>' +
        esc(code.join("\n")) +
        "</code></pre>";
      code = null;
    };
    const flushAll = () => {
      flush();
      closeList();
      flushQuote();
      flushTable();
    };
    for (const raw of lines) {
      const line = raw.trim();
      if (code !== null) {
        if (/^```/.test(line)) flushCode();
        else code.push(raw);
        continue;
      }
      if (/^```/.test(line)) {
        flushAll();
        code = [];
        continue;
      }
      if (!line) {
        flushAll();
        continue;
      }
      if (line.includes("|") && /^\s*\|?.+\|.+\|?\s*$/.test(line)) {
        flush();
        closeList();
        flushQuote();
        table.push(line);
        continue;
      } else if (table.length) flushTable();
      if (/^---+$/.test(line)) {
        flushAll();
        html += "<hr>";
        continue;
      }
      const heading = line.match(/^(#{1,6})\s+(.*)$/);
      if (heading) {
        flushAll();
        const level = heading[1].length;
        html +=
          "<h" + level + ">" + inline(heading[2], base) + "</h" + level + ">";
        continue;
      }
      const quoteLine = line.match(/^>\s?(.*)$/);
      if (quoteLine) {
        flush();
        closeList();
        quote.push(quoteLine[1]);
        continue;
      } else if (quote.length) flushQuote();
      const unordered = line.match(/^[-*+]\s+(.*)$/),
        ordered = line.match(/^\d+\.\s+(.*)$/);
      if (unordered || ordered) {
        flush();
        const kind = unordered ? "ul" : "ol";
        if (list !== kind) {
          closeList();
          html += "<" + kind + ">";
          list = kind;
        }
        html += "<li>" + inline((unordered || ordered)[1], base) + "</li>";
        continue;
      }
      closeList();
      paragraph.push(line);
    }
    flushAll();
    flushCode();
    return '<div class="jh-markdown-note">' + html + "</div>";
  }
  window.JIHANKI_MARKDOWN = { render, escape: esc, safeURL };
})();
