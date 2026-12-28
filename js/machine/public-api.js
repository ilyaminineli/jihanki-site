!(function () {
  "use strict";
  const e = Object.freeze([
    "openItem",
    "previewItem",
    "purchase",
    "dispense",
    "showCategory",
    "showLocation",
    "showCollection",
    "enterGameMode",
    "exitGameMode",
    "openGameDialog",
    "closeGameDialog",
    "canOpenAtlasFromRecord",
    "openAtlasFromRecord",
    "openSearch",
    "openMap",
    "openArchaeology",
    "openSoundscape",
    "openMuseum",
    "getState",
  ]);
  window.JIHANKI_MACHINE_API = Object.freeze({
    create: function (o = {}) {
      for (const n of e)
        if ("function" != typeof o[n])
          throw new TypeError("JIHANKI_MACHINE API requires " + n + "().");
      const n = {};
      for (const t of e)
        Object.defineProperty(n, t, {
          configurable: !1,
          enumerable: !0,
          writable: !1,
          value: o[t],
        });
      return Object.freeze(n);
    },
    METHOD_NAMES: e,
  });
})();
