!(function () {
  "use strict";
  const o = window.JIHANKI_ARCHIVE_GROUPS || {},
    n = [
      "videos",
      "photos",
      "utau",
      "music",
      "sound",
      "fieldSound",
      "notes",
      "text",
      "performance",
    ],
    i = n.filter((n) => !Array.isArray(o[n]));
  if (i.length)
    throw new Error("JIHANKI archive collections missing: " + i.join(", "));
  const t = {};
  n.forEach((n) => {
    t[n] = o[n];
  });
  const r = n.flatMap((o) => t[o]);
  ((window.ARCHIVE = t), (window.JIHANKI_ARCHIVE = r));
})();
