/* Local-only bridge from validated archive edit previews into the existing cabinet reader. */
(function () {
  "use strict";

  const artifact = document.getElementById("artifact");
  const contentRoot = document.getElementById("artifact-content");
  const closeButton = document.getElementById("artifact-close");
  let generation = 0;

  function localRuntime() {
    const host = String(location.hostname || "").toLowerCase();
    return location.protocol === "file:" || host === "localhost" || host === "127.0.0.1" ||
      host === "::1" || host.endsWith(".localhost");
  }

  function escape(value) {
    return window.JIHANKI_SHARED.escapeHTML(String(value ?? ""));
  }

  function localAsset(value) {
    const raw = String(value || "").trim();
    if (!raw || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(raw)) return null;
    try {
      const base = new URL("./", location.href);
      const url = new URL(raw, base);
      if (url.protocol !== location.protocol || url.origin !== base.origin) return null;
      if (!url.pathname.startsWith(base.pathname)) return null;
      return raw;
    } catch {
      return null;
    }
  }

  function imageMarkup(record, source) {
    const asset = localAsset(source);
    if (!asset) return "";
    return '<figure class="project-cover-frame"><img class="project-cover artifact-media" src="' +
      escape(asset) + '" alt="' + escape(record.title || "Archive preview") +
      '" loading="eager" decoding="async"><figcaption class="artifact-media-status" aria-live="polite"></figcaption>' +
      (record.description ? '<figcaption class="artifact-caption">' + escape(record.description) + "</figcaption>" : "") +
      "</figure>";
  }

  async function renderRecord(record, body, token) {
    const kind = String(record.type || record.category || "").toLowerCase();
    const file = localAsset(record.file);
    const extension = String(record.file || "").split(/[?#]/)[0].split(".").pop().toLowerCase();

    if (record.documentId) {
      await (window.JIHANKI_DOCUMENTS_READY || Promise.resolve(false));
      const loaded = await window.JIHANKI_DOCUMENTS?.load?.(record.documentId);
      if (token !== generation || !artifact.classList.contains("open")) return;
      const html = loaded && window.JIHANKI_DOCUMENTS?.render(record.documentId);
      body.innerHTML = html
        ? '<div class="artifact-text markdown-rendered">' + html + "</div>"
        : '<div class="artifact-text"><strong>ARCHIVE DOCUMENT COULD NOT BE READ.</strong><br><br>' +
          escape(record.documentId) + "</div>";
      return;
    }

    const mediaRecord = file ? { ...record, file } : null;
    const mediaMarkup = mediaRecord && window.JIHANKI_MEDIA_RECORD?.render?.(mediaRecord);
    if (mediaMarkup) {
      body.innerHTML = imageMarkup(record, record.image) + mediaMarkup;
      window.JIHANKI_MEDIA_RECORD.bind(body);
      window.JIHANKI_AUDIO?.bindMedia?.(body);
      body.querySelectorAll(".project-cover-frame img").forEach((image) => {
        image.addEventListener("load", () => image.closest("figure")?.classList.add("is-loaded"), { once: true });
      });
      return;
    }

    if (record.image || (file && /^(png|jpe?g|webp|gif|svg)$/.test(extension)) ||
        ["image", "photo"].includes(kind)) {
      const source = file || localAsset(record.image);
      body.innerHTML = source
        ? imageMarkup(record, source)
        : '<div class="artifact-text"><strong>IMAGE PREVIEW UNAVAILABLE.</strong><br><br>Only local archive assets can be previewed.</div>';
      return;
    }

    if (file) {
      try {
        const response = await fetch(file, { cache: "no-cache" });
        if (!response.ok) throw new Error("HTTP " + response.status);
        const text = await response.text();
        if (token !== generation || !artifact.classList.contains("open")) return;
        const base = new URL("./", new URL(file, location.href)).href;
        body.innerHTML = '<div class="artifact-text markdown-rendered">' +
          window.JIHANKI_MARKDOWN.render(text, base) + "</div>";
        body.querySelectorAll("img").forEach((image) => {
          image.loading = "lazy";
          image.decoding = "async";
        });
        return;
      } catch (error) {
        if (token !== generation) return;
        body.innerHTML = '<div class="artifact-text"><strong>RECORD FILE COULD NOT BE READ.</strong><br><br>' +
          escape(file) + "<br>" + escape(error.message) + "</div>";
        return;
      }
    }

    const text = String(record.description || record.text || record.subtitle || "NO DATA");
    body.innerHTML = '<div class="artifact-text">' +
      (window.JIHANKI_MARKDOWN?.render
        ? window.JIHANKI_MARKDOWN.render(text, location.href)
        : escape(text)) + "</div>";
  }

  async function open(preview) {
    if (!localRuntime()) return { accepted: false, reason: "local-preview-only" };
    if (!preview || preview.status !== "ready-for-review" || preview.writesPerformed !== false ||
        !String(preview.canonicalSource || "").startsWith("data/archive/collections/") ||
        !Array.isArray(preview.changedFields) || !preview.previewRecord ||
        typeof preview.previewRecord !== "object") {
      return { accepted: false, reason: "invalid-transaction-preview" };
    }
    if (!artifact || !contentRoot || !window.JIHANKI_ARTIFACT_WINDOW) {
      return { accepted: false, reason: "cabinet-window-unavailable" };
    }
    if (window.JIHANKI_ARTIFACT_WINDOW.isOpen()) {
      return { accepted: false, reason: "cabinet-window-busy" };
    }

    const record = preview.previewRecord;
    if (typeof record.id !== "string" || !record.id.trim() ||
        typeof record.title !== "string" || !record.title.trim()) {
      return { accepted: false, reason: "preview-record-invalid" };
    }

    const token = ++generation;
    window.JIHANKI_ARTIFACT_WINDOW.captureReturnFocus(document.activeElement);
    window.JIHANKI_AUDIO?.suppressForPanel?.("artifact-panel", true);
    contentRoot.dataset.authoringPreview = "true";
    contentRoot.innerHTML =
      '<div class="archive-authoring-preview-banner" role="status"><strong>LOCAL AUTHORING PREVIEW</strong><span>NOT SAVED / CANONICAL ARCHIVE UNCHANGED</span></div>' +
      '<h1 class="artifact-title">' + escape(record.title) + '</h1>' +
      '<div class="artifact-meta">' + escape(record.author || "ARCHIVE") + " / " +
      escape(record.date || "UNDATED") + " / " +
      escape(record.machineCategory || record.category || record.type || "ARCHIVE") + '</div>' +
      '<div class="archive-authoring-preview-diff"><span>' + escape(preview.canonicalSource) +
      '</span><strong>CHANGED / ' + escape(preview.changedFields.join(" · ")) + '</strong></div>' +
      '<div id="artifact-body" class="archive-authoring-preview-body">LOADING PREVIEW…</div>';

    window.JIHANKI_ARTIFACT_WINDOW.open({ label: "Local archive authoring preview" });
    window.JIHANKI_ARTIFACT_WINDOW.focusInitial();

    const body = contentRoot.querySelector("#artifact-body");
    try {
      await renderRecord(record, body, token);
    } catch (error) {
      if (token === generation && body) {
        body.textContent = "PREVIEW RENDER FAILED / " + String(error?.message || error);
      }
    }
    return { accepted: true, recordId: record.id, canonicalSource: preview.canonicalSource };
  }

  closeButton?.addEventListener("click", () => {
    if (contentRoot?.dataset.authoringPreview === "true") {
      generation += 1;
      window.JIHANKI_AUDIO?.clearMedia?.(contentRoot);
      delete contentRoot.dataset.authoringPreview;
    }
  }, true);

  window.JIHANKI_ARCHIVE_PREVIEW = Object.freeze({ open });
})();
