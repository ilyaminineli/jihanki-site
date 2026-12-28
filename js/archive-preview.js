/* Public bridge for local contributor previews; rendering remains machine-owned. */
(function () {
  "use strict";

  async function open(preview) {
    const machine = window.JIHANKI_MACHINE;
    if (typeof machine?.previewItem !== "function")
      return { accepted: false, reason: "machine-api-unavailable" };
    return machine.previewItem(preview);
  }

  window.JIHANKI_ARCHIVE_PREVIEW = Object.freeze({ open });
})();
