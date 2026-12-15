(function (root) {
  "use strict";

  const patterns = root.JIHANKI_REGEX;
  if (!patterns) {
    throw new Error("JIHANKI_REGEX must load before shared text utilities.");
  }

  const htmlEntities = Object.freeze({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  });

  function escapeHTML(value) {
    return String(value ?? "").replace(
      patterns.htmlSpecialCharacters,
      (character) => htmlEntities[character],
    );
  }

  root.JIHANKI_SHARED = Object.freeze({
    escapeHTML,
  });
})(window);
