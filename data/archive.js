/* JIHANKI ARCHIVE COMPATIBILITY ENTRYPOINT
 * Canonical catalogue data is maintained in data/archive/collections/.
 * Load each collection script before this file. Public globals remain stable.
 */
(function () {
  "use strict";
  const groups = window.JIHANKI_ARCHIVE_GROUPS || {};
  const required = [
    "videos",
    "photos",
    "utau",
    "music",
    "sound",
    "fieldSound",
    "notes",
    "text",
    "performance",
  ];
  const missing = required.filter((key) => !Array.isArray(groups[key]));
  if (missing.length)
    throw new Error(
      "JIHANKI archive collections missing: " + missing.join(", "),
    );
  const ARCHIVE = {};
  required.forEach((key) => {
    ARCHIVE[key] = groups[key];
  });
  const JIHANKI_ARCHIVE = required.flatMap((key) => ARCHIVE[key]);
  window.ARCHIVE = ARCHIVE;
  window.JIHANKI_ARCHIVE = JIHANKI_ARCHIVE;
})();
