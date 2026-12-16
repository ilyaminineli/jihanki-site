!(function () {
  const t = window.JIHANKI_SHARED.escapeHTML;
  function e(t, e) {
    const n = String(t || "").trim();
    if (/^(javascript|data):/i.test(n)) return "#";
    try {
      const t = new URL(n, e);
      return ["http:", "https:"].includes(t.protocol) ? t.href : "#";
    } catch (t) {
      return "#";
    }
  }
  function n(n, a) {
    let l = t(n),
      s = [];
    const o = (t) => {
      const e = "@@JH" + s.length + "@@";
      return (s.push(t), e);
    };
    return (
      (l = l.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (n, l, s) =>
        o(
          '<span class="markdown-image-frame"><img class="markdown-image" src="' +
            t(e(s, a)) +
            '" alt="' +
            t(l) +
            '" loading="lazy" decoding="async"><span class="artifact-media-status" role="status" aria-live="polite"></span></span>',
        ),
      )),
      (l = l.replace(window.JIHANKI_REGEX.markdown.inlineLink, (n, l, s) => {
        const r = e(s, a),
          c = s.split("?")[0].split(".").pop().toLowerCase();
        return window.JIHANKI_REGEX.audioExtension.test(c)
          ? o(
              '<div class="markdown-audio"><div class="markdown-audio-label">' +
                l +
                '</div><audio controls preload="metadata" src="' +
                t(r) +
                '"></audio></div>',
            )
          : o(
              '<a class="markdown-link" href="' +
                t(r) +
                '" target="_blank" rel="noopener noreferrer">' +
                l +
                "</a>",
            );
      })),
      (l = l.replace(window.JIHANKI_REGEX.markdown.inlineCode, (e, n) =>
        o("<code>" + t(n) + "</code>"),
      )),
      (l = l
        .replace(
          window.JIHANKI_REGEX.markdown.strongAsterisk,
          "<strong>$1</strong>",
        )
        .replace(
          window.JIHANKI_REGEX.markdown.strongUnderscore,
          "<strong>$1</strong>",
        )),
      (l = l
        .replace(window.JIHANKI_REGEX.markdown.emphasisAsterisk, "<em>$1</em>")
        .replace(
          window.JIHANKI_REGEX.markdown.emphasisUnderscore,
          "<em>$1</em>",
        )),
      l.replace(/@@JH(\d+)@@/g, (t, e) => s[Number(e)])
    );
  }
  window.JIHANKI_MARKDOWN = {
    render: function (e, a) {
      const l = String(e || "")
        .replace(/\r\n?/g, "\n")
        .split("\n");
      let s = "",
        o = [],
        r = null,
        c = [],
        i = [],
        p = null;
      const d = () => {
          o.length && ((s += "<p>" + n(o.join(" "), a) + "</p>"), (o = []));
        },
        u = () => {
          (r && (s += "</" + r + ">"), (r = null));
        },
        m = () => {
          c.length &&
            ((s +=
              '<blockquote class="markdown-quote">' +
              c.map((t) => "<p>" + n(t, a) + "</p>").join("") +
              "</blockquote>"),
            (c = []));
        },
        g = () => {
          if (!i.length) return;
          const t = i.filter((t) => !/^\s*\|?\s*:?-{3,}/.test(t));
          if (t.length) {
            const e = (t) =>
              t
                .replace(/^\s*\|/, "")
                .replace(/\|\s*$/, "")
                .split("|")
                .map((t) => t.trim());
            s +=
              '<div class="markdown-table-scroll"><table class="markdown-table"><thead><tr>' +
              e(t[0])
                .map((t) => "<th>" + n(t, a) + "</th>")
                .join("") +
              "</tr></thead><tbody>" +
              t
                .slice(1)
                .map(
                  (t) =>
                    "<tr>" +
                    e(t)
                      .map((t) => "<td>" + n(t, a) + "</td>")
                      .join("") +
                    "</tr>",
                )
                .join("") +
              "</tbody></table></div>";
          }
          i = [];
        },
        h = () => {
          null !== p &&
            ((s +=
              '<pre class="markdown-code"><code>' +
              t(p.join("\n")) +
              "</code></pre>"),
            (p = null));
        },
        f = () => {
          (d(), u(), m(), g());
        };
      for (const t of l) {
        const e = t.trim();
        if (null !== p) {
          /^```/.test(e) ? h() : p.push(t);
          continue;
        }
        if (/^```/.test(e)) {
          (f(), (p = []));
          continue;
        }
        if (!e) {
          f();
          continue;
        }
        if (e.includes("|") && /^\s*\|?.+\|.+\|?\s*$/.test(e)) {
          (d(), u(), m(), i.push(e));
          continue;
        }
        if ((i.length && g(), /^---+$/.test(e))) {
          (f(), (s += "<hr>"));
          continue;
        }
        const l = e.match(/^(#{1,6})\s+(.*)$/);
        if (l) {
          f();
          const t = l[1].length;
          s += "<h" + t + ">" + n(l[2], a) + "</h" + t + ">";
          continue;
        }
        const w = e.match(/^>\s?(.*)$/);
        if (w) {
          (d(), u(), c.push(w[1]));
          continue;
        }
        c.length && m();
        const k = e.match(/^[-*+]\s+(.*)$/),
          $ = e.match(/^\d+\.\s+(.*)$/);
        if (k || $) {
          d();
          const t = k ? "ul" : "ol";
          (r !== t && (u(), (s += "<" + t + ">"), (r = t)),
            (s += "<li>" + n((k || $)[1], a) + "</li>"));
          continue;
        }
        (u(), o.push(e));
      }
      return (f(), h(), '<div class="jh-markdown-note">' + s + "</div>");
    },
    escape: t,
    safeURL: e,
  };
})();
