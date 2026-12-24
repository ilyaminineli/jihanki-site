!(function () {
  "use strict";
  window.JIHANKI_MACHINE_NAVIGATION_CONTROLLER = Object.freeze({
    create: function (t = {}) {
      const e = t.navigation;
      if (!e)
        throw new TypeError(
          "Machine navigation controller requires a state coordinator.",
        );
      function r(t, e) {
        return t?.closest?.(e) || null;
      }
      function a() {
        return "function" == typeof t.captureAtlasReturn
          ? t.captureAtlasReturn()
          : e.captureAtlasReturn();
      }
      function n(e) {
        t.notify?.(e);
      }
      function o(e, r) {
        t.renderAtlas?.(e, r);
      }
      function l(e) {
        e && t.openRecord?.(e);
      }
      return Object.freeze({
        handleClick: function (c) {
          if (r(c, "[data-return-experience-record]")) {
            const r = e.getExperienceReturn();
            if (!r) return !0;
            const o = t.resolveRecord?.(r.recordId);
            return (
              o
                ? a() &&
                  (l(o),
                  n("RETURNED TO SOURCE RECORD: " + (o.title || o.id) + "."))
                : (e.clearExperienceReturn(),
                  n("THE SOURCE RECORD IS NO LONGER AVAILABLE.")),
              !0
            );
          }
          if (r(c, "[data-return-atlas]")) {
            const r = e.consumeAtlasReturn();
            if (!r) return !0;
            const {
              previousAtlasState: a,
              mapSnapshot: l,
              windowScrollTop: c,
              contentScrollTop: s,
            } = r;
            return (
              o(a.view, a),
              t.windowScroller && (t.windowScroller.scrollTop = c),
              t.contentScroller && (t.contentScroller.scrollTop = s),
              "territory" === a.view && l && t.restoreMapSnapshot?.(l),
              t.signalAtlasReturn?.(a),
              n("BACK IN THE ATLAS. YOUR PREVIOUS VIEW HAS BEEN RESTORED."),
              !0
            );
          }
          const s = r(c, "[data-atlas-view]");
          if (s) {
            const t = e.getAtlasState();
            return (
              s.hasAttribute("data-atlas-clear-record") &&
                ((t.recordId = null), (t.focusRecordId = null)),
              s.hasAttribute("data-atlas-clear-place") && (t.place = null),
              s.hasAttribute("data-atlas-clear-trail") && (t.trailId = null),
              o(s.dataset.atlasView, t),
              !0
            );
          }
          const i = r(c, "[data-atlas-record]");
          if (i) {
            const t = i.dataset.atlasRecord;
            return (
              o("constellations", {
                ...e.getAtlasState(),
                recordId: t,
                focusRecordId: t,
              }),
              !0
            );
          }
          const u = r(c, "[data-atlas-place]");
          if (u)
            return (
              o("territory", {
                ...e.getAtlasState(),
                place: u.dataset.atlasPlace,
              }),
              !0
            );
          const d = r(c, "[data-atlas-trail]");
          if (d)
            return (
              o("trajectories", {
                ...e.getAtlasState(),
                trailId: d.dataset.atlasTrail,
              }),
              !0
            );
          const p = r(c, "[data-atlas-open-record]");
          if (p) {
            const e = t.resolveRecord?.(p.dataset.atlasOpenRecord);
            return (e && (a(), l(e)), !0);
          }
          const R = r(c, "[data-open-atlas]");
          if (R) return (o(R.dataset.openAtlas || "territory"), !0);
          if (r(c, "[data-return-map]")) return (t.returnMap?.(), !0);
          if (r(c, "[data-temporal-random]")) {
            const e = t.getArchiveRecords?.() || [],
              r = e.length ? e[Math.floor(Math.random() * e.length)] : null;
            return (r && ("atlas" === t.getMachineView?.() && a(), l(r)), !0);
          }
          const f = r(c, "[data-temporal-open]");
          if (f) {
            const e = t.resolveRecord?.(f.dataset.temporalOpen);
            return (e && ("atlas" === t.getMachineView?.() && a(), l(e)), !0);
          }
          return !1;
        },
      });
    },
  });
})();
