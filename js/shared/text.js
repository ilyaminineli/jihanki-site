!(function (e) {
  "use strict";
  const t = e.JIHANKI_REGEX;
  if (!t)
    throw new Error("JIHANKI_REGEX must load before shared text utilities.");
  const r = Object.freeze({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  });
  e.JIHANKI_SHARED = Object.freeze({
    escapeHTML: function (e) {
      return String(e ?? "").replace(t.htmlSpecialCharacters, (e) => r[e]);
    },
  });
})(window);
