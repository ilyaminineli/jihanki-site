!(function () {
  "use strict";
  function t(e) {
    if (Array.isArray(e)) return e.map(t);
    if (!e || "object" != typeof e) return e;
    const n = {};
    for (const [r, u] of Object.entries(e)) n[r] = t(u);
    return n;
  }
  window.JIHANKI_MACHINE_NAVIGATION = Object.freeze({
    create: function (e = {}) {
      const n = e.atlas || window.JIHANKI_ATLAS;
      let r = { view: "territory" },
        u = null,
        o = null;
      function c(e, r = {}) {
        const u = r && "object" == typeof r ? r : {};
        return t(n?.normalizeState?.(e, u) || { ...u, view: e });
      }
      function i() {
        return t(r);
      }
      function l() {
        return t(u);
      }
      function a() {
        u = null;
      }
      function s() {
        return t(o);
      }
      function f() {
        o = null;
      }
      function p({ preserveExperienceReturn: t = !1 } = {}) {
        (a(), t || f());
      }
      return Object.freeze({
        setAtlasState: function (t, e = {}) {
          return ((r = c(t, e)), i());
        },
        getAtlasState: i,
        captureAtlasReturn: function () {
          return "atlas" !== e.getMachineView?.() || !0 !== e.isArtifactOpen?.()
            ? null
            : ((u = {
                previousAtlasState: i(),
                mapSnapshot: t(
                  e.captureMapSnapshot?.() || r.mapSnapshot || null,
                ),
                windowScrollTop: Number(e.getMachineScrollTop?.() || 0),
                contentScrollTop: Number(e.getContentScrollTop?.() || 0),
              }),
              l());
        },
        getAtlasReturn: l,
        consumeAtlasReturn: function () {
          const t = l();
          return ((u = null), t);
        },
        clearAtlasReturn: a,
        setExperienceReturn: function (t) {
          const e = String(t?.recordId || "").trim();
          return e
            ? ((o = { recordId: e, title: String(t?.title || e) }), s())
            : ((o = null), null);
        },
        getExperienceReturn: s,
        clearExperienceReturn: f,
        clearReturnContexts: p,
        reset: function () {
          ((r = c("territory", {})), p());
        },
        snapshot: function () {
          return { atlasState: i(), atlasReturn: l(), experienceReturn: s() };
        },
      });
    },
  });
})();
