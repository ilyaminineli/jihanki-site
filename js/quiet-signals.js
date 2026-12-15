!(function () {
  "use strict";
  const e = "jihanki.quiet-signals.v1",
    n = "satyam-1-then-visit-now";
  let i = (function () {
    try {
      const n = JSON.parse(localStorage.getItem(e) || "null");
      if (1 === n?.version)
        return {
          version: 1,
          pending: !0 === n.pending,
          delivered: !0 === n.delivered,
        };
    } catch (e) {}
    return { version: 1, pending: !1, delivered: !1 };
  })();
  function t() {
    try {
      localStorage.setItem(e, JSON.stringify(i));
    } catch (e) {}
  }
  (i.pending ||
    i.delivered ||
    !(window.JIHANKI_COLLECTION?.objects?.() || []).some(
      (e) =>
        "OBJ-TRACE-SATYAM-1-THEN-VISIT-NOW" === e.id ||
        e.archiveId === "memory-trace:" + n,
    ) ||
    ((i.pending = !0), t()),
    window.addEventListener("jihanki:event", (e) => {
      const d = e.detail || {};
      "memory-trace-completed" !== d.type ||
        d.detail?.impressionId !== n ||
        i.delivered ||
        i.pending ||
        ((i.pending = !0), t());
    }),
    (window.JIHANKI_QUIET_SIGNALS = {
      homeLine: function () {
        return !i.pending || i.delivered
          ? null
          : ((i.pending = !1),
            (i.delivered = !0),
            t(),
            window.JIHANKI_EVENTS?.record("quiet-signal-shown", { signal: n }),
            "THE CLEARING REMAINS / NO FURTHER DETAILS AVAILABLE");
      },
    }));
})();
