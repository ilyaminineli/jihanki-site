/* Shared audio/video record body for JIHANKI. */
(function () {
  "use strict";

  const esc = value => window.JIHANKI_MARKDOWN.escape(String(value ?? ""));

  function mediaKind(item) {
    const type = String(item?.type || item?.category || "").toLowerCase();
    const extension = String(item?.file || "").split(/[?#]/)[0].split(".").pop().toLowerCase();
    if (type === "video" || /^(mp4|webm|mov)$/.test(extension)) return "video";
    if (["audio", "music", "sound"].includes(type) || /^(mp3|wav|ogg|m4a|aac|flac|opus)$/.test(extension)) return "audio";
    return "";
  }

  function formatLabel(item, kind) {
    const category = String(item?.machineCategory || item?.category || item?.type || "").toLowerCase();
    if (kind === "video") return "VIDEO / ARCHIVE";
    if (category === "music") return "MUSIC / ARCHIVE";
    if (category === "sound") return "SOUND / ARCHIVE";
    return "AUDIO / ARCHIVE";
  }

  function descriptionFor(item, kind) {
    const value = kind === "video"
      ? (window.JIHANKI_VIDEO?.description(item) || item?.description)
      : item?.description;
    return String(value || "").trim();
  }

  function render(item) {
    const kind = mediaKind(item);
    if (!kind || !item?.file) return "";

    const title = String(item.title || "UNTITLED");
    const description = descriptionFor(item, kind);
    const descriptionId = "media-record-description-" + String(item.id || "item").replace(/[^a-z0-9_-]/gi, "-");
    const voices = kind === "video" && Array.isArray(item.voices)
      ? item.voices.map(value => String(value || "").trim()).filter(Boolean)
      : [];
    const extension = String(item.file).split(/[?#]/)[0].split(".").pop().toUpperCase() || "FILE";

    const descriptionMarkup = description
      ? '<div class="media-record-description" id="' + esc(descriptionId) + '">' +
        '<span class="media-record-description-label">DESCRIPTION</span>' +
        '<p>' + esc(description) + '</p></div>'
      : "";
    const voicesMarkup = voices.length
      ? '<div class="media-record-voices"><span class="media-record-voices-label">UTAU VOICES</span>' +
        '<span class="media-record-voices-value">' + esc(voices.join(" · ")) + '</span></div>'
      : "";
    const player = kind === "video"
      ? '<video class="media-record-player media-record-player--video" controls playsinline preload="metadata" aria-label="Video playback for ' + esc(title) + '" ' +
        (description ? 'aria-describedby="' + esc(descriptionId) + '" ' : "") +
        'src="' + esc(item.file) + '"></video>'
      : '<audio class="media-record-player media-record-player--audio" controls preload="metadata" aria-label="Audio playback for ' + esc(title) + '" ' +
        (description ? 'aria-describedby="' + esc(descriptionId) + '" ' : "") +
        'src="' + esc(item.file) + '"></audio>';

    return '<div class="media-record media-record--' + kind + '">' +
      '<div class="media-record-intro">' +
        '<div class="media-record-kicker"><span>' + formatLabel(item, kind) + '</span><i aria-hidden="true"></i></div>' +
        descriptionMarkup + voicesMarkup +
      '</div>' +
      '<div class="media-record-stage media-record-stage--' + kind + '">' + player + '</div>' +
      '<div class="media-record-footer">' +
        '<div class="media-record-meta" aria-label="Media file information">' +
          '<span><small>FORMAT</small><b>' + esc(extension) + '</b></span>' +
          '<span><small>DURATION</small><b data-media-duration>--:--</b></span>' +
        '</div>' +
        '<div class="media-load-status" role="status" aria-live="polite"></div>' +
      '</div>' +
    '</div>';
  }

  function bind(root) {
    const media = root?.querySelector(".media-record-player");
    if (!media || media.dataset.mediaRecordBound === "1") return;
    media.dataset.mediaRecordBound = "1";

    const durationTarget = root.querySelector("[data-media-duration]");
    const status = root.querySelector(".media-load-status");

    function updateDuration() {
      if (!durationTarget) return;
      const seconds = Number(media.duration);
      if (Number.isFinite(seconds)) {
        const whole = Math.floor(seconds);
        const minutes = Math.floor(whole / 60);
        const remainder = whole % 60;
        durationTarget.textContent = minutes + ":" + String(remainder).padStart(2, "0");
      } else if (media.duration === Infinity) {
        durationTarget.textContent = "LIVE / UNKNOWN";
      } else if (media.error) {
        durationTarget.textContent = "UNAVAILABLE";
      }
    }

    media.addEventListener("loadedmetadata", () => {
      updateDuration();
      if (status) status.textContent = "";
    });
    media.addEventListener("loadeddata", () => {
      if (status) status.textContent = "";
    });
    media.addEventListener("error", () => {
      updateDuration();
      if (status) {
        status.innerHTML = 'MEDIA COULD NOT BE LOADED. <button type="button" data-media-retry>RETRY</button>';
      }
    });

    if (media.readyState >= 1) updateDuration();
  }

  window.JIHANKI_MEDIA_RECORD = Object.freeze({ render, bind, mediaKind });
})();
