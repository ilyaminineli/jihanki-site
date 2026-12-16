(function () {
  "use strict";

  const METHOD_NAMES = Object.freeze([
    "openItem",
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

  function create(operations = {}) {
    for (const name of METHOD_NAMES) {
      if (typeof operations[name] !== "function") {
        throw new TypeError("JIHANKI_MACHINE API requires " + name + "().");
      }
    }

    const api = {};
    for (const name of METHOD_NAMES) {
      Object.defineProperty(api, name, {
        configurable: false,
        enumerable: true,
        writable: false,
        value: operations[name],
      });
    }
    return Object.freeze(api);
  }

  window.JIHANKI_MACHINE_API = Object.freeze({ create, METHOD_NAMES });
})();
