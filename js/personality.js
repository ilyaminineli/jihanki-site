!(function () {
  "use strict";
  const e = "jihanki.personality.v1";
  let t = {
    version: 1,
    opened: 0,
    purchases: 0,
    categories: {},
    lastCategory: "",
  };
  function r() {
    try {
      localStorage.setItem(e, JSON.stringify(t));
    } catch (e) {}
  }
  (window.addEventListener("jihanki:event", (e) => {
    const o = e.detail || {},
      n = o.detail?.itemId;
    if ("memory-dispensed" === o.type) return ((t.purchases += 1), void r());
    if ("memory-opened" !== o.type) return;
    const a = (window.JIHANKI_ARCHIVE || []).find((e) => e.id === n);
    !(function (e, o) {
      if (!e) return;
      t.opened += 1;
      const n = String(o || "archive");
      ((t.categories[n] = Number(t.categories[n] || 0) + 1),
        (t.lastCategory = n),
        r());
    })(n, a?.machineCategory || a?.category);
  }),
    (function () {
      try {
        const r = JSON.parse(localStorage.getItem(e) || "null");
        if (1 === r?.version) {
          const e = {};
          (Object.entries(r.categories || {}).forEach(([t, r]) => {
            const o = Number(r);
            t &&
              Number.isFinite(o) &&
              o > 0 &&
              (e[String(t).slice(0, 80)] = Math.floor(o));
          }),
            (t = {
              version: 1,
              opened: Math.max(0, Math.floor(Number(r.opened) || 0)),
              purchases: Math.max(0, Math.floor(Number(r.purchases) || 0)),
              categories: e,
              lastCategory:
                "string" == typeof r.lastCategory
                  ? r.lastCategory.slice(0, 80)
                  : "",
            }));
        }
      } catch (e) {
        t = {
          version: 1,
          opened: 0,
          purchases: 0,
          categories: {},
          lastCategory: "",
        };
      }
    })(),
    (window.JIHANKI_PERSONALITY = {
      choose: function (e, r) {
        const o = (e || []).filter((e) => e && e.id !== r),
          n = o.length ? o : e || [];
        if (!n.length) return null;
        const a = n.map(
            (e) =>
              1 /
              (1 +
                0.18 *
                  Math.sqrt(
                    Number(
                      t.categories[
                        e.machineCategory || e.category || "archive"
                      ] || 0,
                    ),
                  )),
          ),
          s = a.reduce((e, t) => e + t, 0);
        let i = Math.random() * s;
        for (let e = 0; e < n.length; e++)
          if (((i -= a[e]), i <= 0)) return n[e];
        return n[n.length - 1];
      },
      homeLine: function () {
        return new Date().getHours() < 5
          ? "NIGHT CIRCUIT / MEMORY SIGNALS ACTIVE"
          : t.opened >= 16
            ? "YOU HAVE OPENED MANY RECORDS"
            : t.lastCategory && Number(t.categories[t.lastCategory] || 0) >= 6
              ? "RETURNING TO / " + t.lastCategory.toUpperCase()
              : t.opened >= 5
                ? "SOME RECORDS HAVE BEEN OPENED BEFORE"
                : "SELECT A MEMORY";
      },
      profile: function () {
        const e = Object.entries(t.categories).sort((e, t) => t[1] - e[1])[0];
        return {
          opened: t.opened,
          purchases: t.purchases,
          frequentCategory: e?.[0] || null,
        };
      },
      reset() {
        ((t = {
          version: 1,
          opened: 0,
          purchases: 0,
          categories: {},
          lastCategory: "",
        }),
          r());
      },
    }));
})();
