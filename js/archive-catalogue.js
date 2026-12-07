/* Read-only archive catalogue access API.
 * Canonical record data is assembled by data/archive.js before this file loads.
 * Legacy window.ARCHIVE and window.JIHANKI_ARCHIVE remain compatibility surfaces.
 */
(function () {
  "use strict";

  const GROUPS = Object.freeze([
    "videos",
    "photos",
    "utau",
    "music",
    "sound",
    "fieldSound",
    "notes",
    "text",
    "performance",
  ]);
  const sourceGroups = window.ARCHIVE;
  const records = window.JIHANKI_ARCHIVE;

  if (!sourceGroups || !Array.isArray(records)) {
    throw new Error(
      "JIHANKI archive catalogue requires data/archive.js to load first",
    );
  }

  const byId = new Map();
  GROUPS.forEach((groupName) => {
    const groupRecords = sourceGroups[groupName];
    if (!Array.isArray(groupRecords)) {
      throw new Error(
        "JIHANKI archive catalogue group is missing: " + groupName,
      );
    }
    groupRecords.forEach((record) => {
      if (!record || typeof record.id !== "string" || !record.id.trim()) {
        throw new Error(
          "JIHANKI archive catalogue contains a record without a stable ID",
        );
      }
      if (byId.has(record.id)) {
        throw new Error(
          "JIHANKI archive catalogue contains duplicate ID: " + record.id,
        );
      }
      byId.set(record.id, record);
    });
  });

  function all() {
    return records.slice();
  }

  function get(id) {
    return byId.get(String(id ?? "")) || null;
  }

  function group(name) {
    return GROUPS.includes(name) ? sourceGroups[name].slice() : [];
  }

  function byCategory(category) {
    const needle = String(category ?? "")
      .trim()
      .toLowerCase();
    if (!needle) return [];
    return records.filter(
      (record) =>
        String(record.category || "")
          .trim()
          .toLowerCase() === needle,
    );
  }

  window.JIHANKI_ARCHIVE_CATALOGUE = Object.freeze({
    groups: GROUPS,
    all,
    get,
    group,
    byCategory,
    count: () => byId.size,
  });
})();
