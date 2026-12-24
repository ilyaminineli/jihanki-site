!(function () {
  const n = window.JIHANKI_SHARED.escapeHTML;
  function t(n, t) {
    const e = String(n || "").trim();
    if (/^(javascript|data):/i.test(e)) return "#";
    try {
      const n = new URL(e, t);
      return ["http:", "https:"].includes(n.protocol) ? n.href : "#";
    } catch (n) {
      return "#";
    }
  }
  function e(e, o) {
    let s = n(e),
      a = [];
    const r = (n) => {
      const t = "@@JH" + a.length + "@@";
      return (a.push(n), t);
    };
    return (
      (s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (e, s, a) =>
        r(
          '<span class="markdown-image-frame"><img class="markdown-image" src="' +
            n(t(a, o)) +
            '" alt="' +
            n(s) +
            '" loading="lazy" decoding="async"><span class="artifact-media-status" role="status" aria-live="polite"></span></span>',
        ),
      )),
      (s = s.replace(window.JIHANKI_REGEX.markdown.inlineLink, (e, s, a) => {
        const i = t(a, o),
          c = a.split("?")[0].split(".").pop().toLowerCase();
        return window.JIHANKI_REGEX.audioExtension.test(c)
          ? r(
              '<div class="markdown-audio"><div class="markdown-audio-label">' +
                s +
                '</div><audio controls preload="metadata" src="' +
                n(i) +
                '"></audio></div>',
            )
          : r(
              '<a class="markdown-link" href="' +
                n(i) +
                '" target="_blank" rel="noopener noreferrer">' +
                s +
                "</a>",
            );
      })),
      (s = s.replace(window.JIHANKI_REGEX.markdown.inlineCode, (t, e) =>
        r("<code>" + n(e) + "</code>"),
      )),
      (s = s
        .replace(
          window.JIHANKI_REGEX.markdown.strongAsterisk,
          "<strong>$1</strong>",
        )
        .replace(
          window.JIHANKI_REGEX.markdown.strongUnderscore,
          "<strong>$1</strong>",
        )),
      (s = s
        .replace(window.JIHANKI_REGEX.markdown.emphasisAsterisk, "<em>$1</em>")
        .replace(
          window.JIHANKI_REGEX.markdown.emphasisUnderscore,
          "<em>$1</em>",
        )),
      s.replace(/@@JH(\d+)@@/g, (n, t) => a[Number(t)])
    );
  }
  window.JIHANKI_MARKDOWN = {
    render: function (t, o) {
      const s = String(t || "")
        .replace(/\r\n?/g, "\n")
        .split("\n");
      let a = "",
        r = [],
        i = null,
        c = [],
        l = [],
        d = null;
      const p = () => {
          r.length && ((a += "<p>" + e(r.join(" "), o) + "</p>"), (r = []));
        },
        u = () => {
          (i && (a += "</" + i + ">"), (i = null));
        },
        m = () => {
          c.length &&
            ((a +=
              '<blockquote class="markdown-quote">' +
              c.map((n) => "<p>" + e(n, o) + "</p>").join("") +
              "</blockquote>"),
            (c = []));
        },
        w = () => {
          if (!l.length) return;
          const n = l.filter((n) => !/^\s*\|?\s*:?-{3,}/.test(n));
          if (n.length) {
            const t = (n) =>
              n
                .replace(/^\s*\|/, "")
                .replace(/\|\s*$/, "")
                .split("|")
                .map((n) => n.trim());
            a +=
              '<div class="markdown-table-scroll"><table class="markdown-table"><thead><tr>' +
              t(n[0])
                .map((n) => "<th>" + e(n, o) + "</th>")
                .join("") +
              "</tr></thead><tbody>" +
              n
                .slice(1)
                .map(
                  (n) =>
                    "<tr>" +
                    t(n)
                      .map((n) => "<td>" + e(n, o) + "</td>")
                      .join("") +
                    "</tr>",
                )
                .join("") +
              "</tbody></table></div>";
          }
          l = [];
        },
        h = () => {
          null !== d &&
            ((a +=
              '<pre class="markdown-code"><code>' +
              n(d.join("\n")) +
              "</code></pre>"),
            (d = null));
        },
        g = () => {
          (p(), u(), m(), w());
        };
      for (const n of s) {
        const t = n.trim();
        if (null !== d) {
          /^```/.test(t) ? h() : d.push(n);
          continue;
        }
        if (/^```/.test(t)) {
          (g(), (d = []));
          continue;
        }
        if (!t) {
          g();
          continue;
        }
        if (t.includes("|") && /^\s*\|?.+\|.+\|?\s*$/.test(t)) {
          (p(), u(), m(), l.push(t));
          continue;
        }
        if ((l.length && w(), /^---+$/.test(t))) {
          (g(), (a += "<hr>"));
          continue;
        }
        const s = t.match(/^(#{1,6})\s+(.*)$/);
        if (s) {
          g();
          const n = s[1].length;
          a += "<h" + n + ">" + e(s[2], o) + "</h" + n + ">";
          continue;
        }
        const f = t.match(/^>\s?(.*)$/);
        if (f) {
          (p(), u(), c.push(f[1]));
          continue;
        }
        c.length && m();
        const k = t.match(/^[-*+]\s+(.*)$/),
          I = t.match(/^\d+\.\s+(.*)$/);
        if (k || I) {
          p();
          const n = k ? "ul" : "ol";
          (i !== n && (u(), (a += "<" + n + ">"), (i = n)),
            (a += "<li>" + e((k || I)[1], o) + "</li>"));
          continue;
        }
        (u(), r.push(t));
      }
      return (g(), h(), '<div class="jh-markdown-note">' + a + "</div>");
    },
    escape: n,
    safeURL: t,
  };
})();
