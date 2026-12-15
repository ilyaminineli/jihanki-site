!(function () {
  "use strict";
  const e = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    t = /\.(?:jpe?g|png|webp|gif|svg)$/i;
  function r(e) {
    return String(null == e ? "" : e).replace(
      /[&<>"']/g,
      (e) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[e],
    );
  }
  function a(e) {
    const r = String(
      e?.image || (t.test(String(e?.file || "")) ? e.file : "") || "",
    ).trim();
    return !r ||
      !r.startsWith("media/") ||
      r.split("/").includes("..") ||
      /^[a-z][a-z0-9+.-]*:/i.test(r) ||
      r.startsWith("//")
      ? ""
      : encodeURI(r).replace(/#/g, "%23").replace(/\?/g, "%3F");
  }
  function n(e) {
    const t = String(null == e ? "" : e).trim();
    let r = t.match(/^(\d{4})$/);
    if (r) {
      const e = Number(r[1]);
      return e >= 1 && e <= 9999
        ? { year: e, month: 0, day: 0, precision: "year", raw: t }
        : null;
    }
    if (((r = t.match(/^(\d{4})-(\d{2})$/)), r)) {
      const e = Number(r[1]),
        a = Number(r[2]);
      return e >= 1 && a >= 1 && a <= 12
        ? { year: e, month: a, day: 0, precision: "month", raw: t }
        : null;
    }
    if (((r = t.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?$/)), !r))
      return null;
    const a = Number(r[1]),
      n = Number(r[2]),
      o = Number(r[3]),
      s = void 0 === r[4] ? null : Number(r[4]),
      i = void 0 === r[5] ? null : Number(r[5]),
      l = new Date(0);
    return (
      l.setUTCHours(0, 0, 0, 0),
      l.setUTCFullYear(a, n - 1, o),
      l.getUTCFullYear() !== a ||
      l.getUTCMonth() !== n - 1 ||
      l.getUTCDate() !== o ||
      (null !== s && (s < 0 || s > 23)) ||
      (null !== i && (i < 0 || i > 59))
        ? null
        : {
            year: a,
            month: n,
            day: o,
            hour: s,
            minute: i,
            precision: null === s ? "day" : "minute",
            raw: t,
          }
    );
  }
  function o() {
    const e =
      window.JIHANKI_ARCHIVE_CATALOGUE?.all?.() || window.JIHANKI_ARCHIVE;
    return Array.isArray(e)
      ? e.filter((e) => e && "string" == typeof e.id && e.id)
      : [];
  }
  function s(e) {
    return e.slice().sort((e, t) => {
      const r = n(e.date),
        a = n(t.date);
      if (r && a) {
        const n = a.year - r.year || a.month - r.month || a.day - r.day,
          o =
            "minute" === r.precision && "minute" === a.precision
              ? 60 * a.hour + a.minute - (60 * r.hour + r.minute)
              : 0;
        return (
          n || o || String(e.title || "").localeCompare(String(t.title || ""))
        );
      }
      return r
        ? -1
        : a
          ? 1
          : String(e.title || "").localeCompare(String(t.title || ""));
    });
  }
  function i(t) {
    const o = n(t.date),
      s = o
        ? (function (t) {
            if (!t) return "DATE NOT RECORDED";
            if ("year" === t.precision) return String(t.year);
            if ("month" === t.precision) return e[t.month - 1] + " " + t.year;
            const r = new Date(0);
            (r.setUTCHours(0, 0, 0, 0),
              r.setUTCFullYear(t.year, t.month - 1, t.day));
            const a = new Intl.DateTimeFormat("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
              timeZone: "UTC",
            }).format(r);
            return "minute" === t.precision
              ? a +
                  ", " +
                  String(t.hour).padStart(2, "0") +
                  ":" +
                  String(t.minute).padStart(2, "0")
              : a;
          })(o)
        : t.date
          ? "Date as recorded: " + String(t.date)
          : "Date not recorded",
      i = String(
        t.machineCategory || t.category || t.type || "Archive",
      ).replace(/[-_]/g, " "),
      l = a(t),
      c = l
        ? '<span class="temporal-record-media"><img src="' +
          r(l) +
          '" alt="" loading="lazy" decoding="async"><span class="artifact-media-status temporal-image-status" role="status" aria-live="polite"></span></span>'
        : "";
    return (
      '<button class="temporal-record' +
      (l ? " temporal-record--image" : " temporal-record--text") +
      '" type="button" data-temporal-open="' +
      r(t.id) +
      '" data-temporal-date="' +
      r(t.date || "") +
      '" aria-label="Open ' +
      r(t.title || "Untitled") +
      ", " +
      r(s) +
      '">' +
      c +
      '<span class="temporal-record-copy"><span class="temporal-record-date">' +
      r(s) +
      "</span><strong>" +
      r(t.title || "UNTITLED") +
      "</strong><small>" +
      r(i) +
      (t.author ? " / " + r(String(t.author).toUpperCase()) : "") +
      "</small></span></button>"
    );
  }
  function l(e) {
    return e.reduce(
      (e, t) => {
        const r = n(t.date);
        return (
          r
            ? "minute" === r.precision
              ? (e.minute += 1)
              : "day" === r.precision
                ? (e.day += 1)
                : "month" === r.precision
                  ? (e.month += 1)
                  : (e.year += 1)
            : (e.undated += 1),
          e
        );
      },
      { minute: 0, day: 0, month: 0, year: 0, undated: 0 },
    );
  }
  window.JIHANKI_TEMPORAL = {
    render: function () {
      const t = o(),
        r = [],
        a = [];
      t.forEach((e) => {
        const t = n(e.date);
        t ? r.push({ item: e, parsed: t }) : a.push(e);
      });
      const c = new Map();
      r.forEach((e) => {
        (c.has(e.parsed.year) || c.set(e.parsed.year, []),
          c.get(e.parsed.year).push(e));
      });
      const m = [...c.keys()].sort((e, t) => t - e),
        p = m[0] || null,
        d = l(t),
        u = m.length
          ? m
              .map((t) =>
                (function (t, r, a) {
                  const n = r.filter((e) => "year" !== e.parsed.precision),
                    o = s(
                      r
                        .filter((e) => "year" === e.parsed.precision)
                        .map((e) => e.item),
                    ),
                    l = new Map();
                  n.forEach((e) => {
                    const t = String(e.parsed.month).padStart(2, "0");
                    (l.has(t) || l.set(t, []), l.get(t).push(e));
                  });
                  let c = "";
                  return (
                    [...l.keys()]
                      .sort((e, t) => Number(t) - Number(e))
                      .forEach((t) => {
                        const r = l
                            .get(t)
                            .sort(
                              (e, t) =>
                                t.parsed.day - e.parsed.day ||
                                Number("minute" === t.parsed.precision) -
                                  Number("minute" === e.parsed.precision) ||
                                ("minute" === e.parsed.precision &&
                                "minute" === t.parsed.precision
                                  ? 60 * t.parsed.hour +
                                    t.parsed.minute -
                                    (60 * e.parsed.hour + e.parsed.minute)
                                  : 0) ||
                                String(e.item.title || "").localeCompare(
                                  String(t.item.title || ""),
                                ),
                            ),
                          a = e[Number(t) - 1];
                        c +=
                          '<section class="temporal-month"><header class="temporal-month-header"><h3>' +
                          a +
                          "</h3><small>" +
                          r.length +
                          (1 === r.length ? " record" : " records") +
                          '</small></header><div class="temporal-contact-sheet">' +
                          r.map((e) => i(e.item)).join("") +
                          "</div></section>";
                      }),
                    o.length &&
                      (c +=
                        '<section class="temporal-month temporal-year-only"><header class="temporal-month-header"><h3>Year only</h3><small>' +
                        o.length +
                        (1 === o.length ? " record" : " records") +
                        '</small></header><div class="temporal-contact-sheet">' +
                        o.map((e) => i(e)).join("") +
                        "</div></section>"),
                    '<details class="temporal-year" ' +
                      (t === a ? "open" : "") +
                      '><summary><span class="temporal-year-number">' +
                      t +
                      '</span><span class="temporal-year-meta"><strong>' +
                      r.length +
                      (1 === r.length
                        ? " record</strong>"
                        : " records</strong>") +
                      '</span></summary><div class="temporal-year-body"><div class="temporal-year-months">' +
                      (c ||
                        '<p class="temporal-empty">No records at this date precision.</p>') +
                      "</div></div></details>"
                  );
                })(t, c.get(t), p),
              )
              .join("")
          : '<p class="temporal-empty">No dated records yet.</p>',
        h = a.length
          ? '<details class="temporal-unplaced"><summary><span>Date not recorded</span><small>' +
            a.length +
            '</small></summary><div class="temporal-contact-sheet">' +
            s(a)
              .map((e) => i(e))
              .join("") +
            "</div></details>"
          : "";
      return (
        '<section class="temporal-archive" aria-label="Archive timeline"><div class="temporal-actions" role="group" aria-label="Chronicle actions"><button type="button" data-temporal-random>Random record</button></div>' +
        (d.year
          ? '<p class="temporal-precision-note">Year-only entries are separated because their order within a year is unknown.</p>'
          : "") +
        u +
        h +
        "</section>"
      );
    },
    parseDate: n,
    stats() {
      const e = o();
      return {
        total: e.length,
        ...l(e),
        images: e.filter((e) => !!a(e)).length,
        years: [...new Set(e.map((e) => n(e.date)?.year).filter(Boolean))].sort(
          (e, t) => e - t,
        ),
      };
    },
  };
})();
