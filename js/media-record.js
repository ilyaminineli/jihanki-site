/* Shared audio/video record body and CRT playback controls for JIHANKI. */
(function () {
  "use strict";

  const esc = (value) => window.JIHANKI_MARKDOWN.escape(String(value ?? ""));

  const ICON_PLAY =
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.25v9.5L12.25 8 5 3.25Z" fill="currentColor"/></svg>';
  const ICON_PAUSE =
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3.25h3v9.5H4zM9 3.25h3v9.5H9z" fill="currentColor"/></svg>';
  const ICON_VOLUME =
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3.5v9L4.5 10H2V6Z" fill="currentColor"/><path d="M10 5.25a4 4 0 0 1 0 5.5M11.75 3.5a6.5 6.5 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>';
  const ICON_MUTED =
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3.5v9L4.5 10H2V6Z" fill="currentColor"/><path d="m10 6 4 4m0-4-4 4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
  const ICON_FULLSCREEN =
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" fill="none" stroke="currentColor" stroke-width="1.15"/></svg>';

  function mediaKind(item) {
    const type = String(item?.type || item?.category || "").toLowerCase();
    const extension = String(item?.file || "")
      .split(/[?#]/)[0]
      .split(".")
      .pop()
      .toLowerCase();
    if (type === "video" || /^(mp4|webm|mov)$/.test(extension)) return "video";
    if (
      ["audio", "music", "sound"].includes(type) ||
      /^(mp3|wav|ogg|m4a|aac|flac|opus)$/.test(extension)
    )
      return "audio";
    return "";
  }

  function formatLabel(item, kind) {
    const category = String(
      item?.machineCategory || item?.category || item?.type || "",
    ).toLowerCase();
    if (kind === "video") return "VIDEO / ARCHIVE";
    if (category === "music") return "MUSIC / ARCHIVE";
    if (category === "sound") return "SOUND / ARCHIVE";
    return "AUDIO / ARCHIVE";
  }

  function descriptionFor(item, kind) {
    const value =
      kind === "video"
        ? window.JIHANKI_VIDEO?.description(item) || item?.description
        : item?.description;
    return String(value || "").trim();
  }

  function controlsMarkup(kind) {
    const fullScreen =
      kind === "video"
        ? '<button class="media-record-control media-record-control--fullscreen" type="button" data-media-fullscreen aria-label="Enter fullscreen" title="Fullscreen">' +
          ICON_FULLSCREEN +
          "</button>"
        : "";
    return (
      '<div class="media-record-controls media-record-controls--' +
      kind +
      '" role="group" aria-label="' +
      (kind === "video"
        ? "Video playback controls"
        : "Audio playback controls") +
      '">' +
      '<button class="media-record-control media-record-control--play" type="button" data-media-play aria-label="Play" aria-pressed="false" title="Play">' +
      ICON_PLAY +
      "</button>" +
      '<div class="media-record-time" aria-live="off"><output data-media-current>0:00</output><span aria-hidden="true">/</span><output data-media-total>--:--</output></div>' +
      '<input class="media-record-range media-record-range--seek" type="range" min="0" max="1000" step="1" value="0" data-media-seek aria-label="Playback position" aria-valuetext="0:00 of --:--" disabled>' +
      '<div class="media-record-volume">' +
      '<button class="media-record-control media-record-control--mute" type="button" data-media-mute aria-label="Mute" title="Mute">' +
      ICON_VOLUME +
      "</button>" +
      '<input class="media-record-range media-record-range--volume" type="range" min="0" max="1" step="0.01" value="1" data-media-volume aria-label="Volume" aria-valuetext="100 percent">' +
      "</div>" +
      fullScreen +
      "</div>"
    );
  }

  function render(item) {
    const kind = mediaKind(item);
    if (!kind || !item?.file) return "";

    const title = String(item.title || "UNTITLED");
    const description = descriptionFor(item, kind);
    const descriptionId =
      "media-record-description-" +
      String(item.id || "item").replace(/[^a-z0-9_-]/gi, "-");
    const voices =
      kind === "video" && Array.isArray(item.voices)
        ? item.voices.map((value) => String(value || "").trim()).filter(Boolean)
        : [];
    const credits =
      kind === "video" && Array.isArray(item.credits)
        ? item.credits
            .map((credit) => ({
              role: String(credit?.role || "").trim(),
              name: String(credit?.name || "").trim(),
            }))
            .filter((credit) => credit.role && credit.name)
        : [];
    const extension =
      String(item.file).split(/[?#]/)[0].split(".").pop().toUpperCase() ||
      "FILE";
    const sessionOwner =
      "archive-record-" +
      String(item.id || "media").replace(/[^a-z0-9_-]/gi, "-");

    const descriptionMarkup = description
      ? '<div class="media-record-description" id="' +
        esc(descriptionId) +
        '">' +
        '<span class="media-record-description-label">DESCRIPTION</span>' +
        "<p>" +
        esc(description) +
        "</p></div>"
      : "";
    const voicesMarkup = voices.length
      ? '<div class="media-record-voices"><span class="media-record-voices-label">UTAU VOICES</span>' +
        '<span class="media-record-voices-value">' +
        esc(voices.join(" · ")) +
        "</span></div>"
      : "";
    const creditsMarkup = credits.length
      ? '<section class="media-record-credits" aria-label="Production credits">' +
        '<span class="media-record-credits-label">PRODUCTION CREDITS</span>' +
        '<dl class="media-record-credits-list">' +
        credits
          .map(
            (credit) =>
              '<div class="media-record-credit"><dt>' +
              esc(credit.role) +
              "</dt><dd>" +
              esc(credit.name) +
              "</dd></div>",
          )
          .join("") +
        "</dl></section>"
      : "";
    const player =
      kind === "video"
        ? '<video class="media-record-player media-record-player--video" controls playsinline preload="metadata" aria-label="Video playback for ' +
          esc(title) +
          '" ' +
          (description
            ? 'aria-describedby="' + esc(descriptionId) + '" '
            : "") +
          'src="' +
          esc(item.file) +
          '"></video>'
        : '<audio class="media-record-player media-record-player--audio" controls preload="metadata" tabindex="-1" aria-hidden="true" data-audio-session-owner="' +
          esc(sessionOwner) +
          '" src="' +
          esc(item.file) +
          '"></audio>';

    const stage =
      kind === "video"
        ? player + controlsMarkup(kind)
        : '<div class="media-record-audio-source">' +
          player +
          "</div>" +
          controlsMarkup(kind);

    return (
      '<div class="media-record media-record--' +
      kind +
      '">' +
      '<div class="media-record-intro">' +
      '<div class="media-record-kicker"><span>' +
      formatLabel(item, kind) +
      '</span><i aria-hidden="true"></i></div>' +
      descriptionMarkup +
      voicesMarkup +
      creditsMarkup +
      "</div>" +
      '<div class="media-record-stage media-record-stage--' +
      kind +
      '">' +
      stage +
      "</div>" +
      '<div class="media-record-footer">' +
      '<div class="media-record-meta" aria-label="Media file information">' +
      "<span><small>FORMAT</small><b>" +
      esc(extension) +
      "</b></span>" +
      "<span><small>DURATION</small><b data-media-duration>--:--</b></span>" +
      "</div>" +
      '<div class="media-load-status" role="status" aria-live="polite"></div>' +
      "</div>" +
      "</div>"
    );
  }

  function formatTime(value) {
    if (!Number.isFinite(value) || value < 0) return "--:--";
    const whole = Math.floor(value);
    const seconds = String(whole % 60).padStart(2, "0");
    const minutes = Math.floor(whole / 60);
    if (minutes >= 60) {
      return (
        String(Math.floor(minutes / 60)) +
        ":" +
        String(minutes % 60).padStart(2, "0") +
        ":" +
        seconds
      );
    }
    return String(minutes) + ":" + seconds;
  }

  function syncFullscreenButtons() {
    document.querySelectorAll(".media-record-stage--video").forEach((stage) => {
      const button = stage.querySelector("[data-media-fullscreen]");
      if (!button) return;
      const active = document.fullscreenElement === stage;
      button.setAttribute(
        "aria-label",
        active ? "Exit fullscreen" : "Enter fullscreen",
      );
      button.title = active ? "Exit fullscreen" : "Fullscreen";
      button.classList.toggle("is-active", active);
    });
  }

  document.addEventListener("fullscreenchange", syncFullscreenButtons);

  function bind(root) {
    if (!root) return;
    window.JIHANKI_AUDIO?.bindMedia?.(root);
    const media = root.querySelector(".media-record-player");
    const controls = root?.querySelector(".media-record-controls");
    if (!media || !controls || media.dataset.mediaRecordBound === "1") return;
    media.dataset.mediaRecordBound = "1";

    const stage = root.querySelector(".media-record-stage");
    const playButton = controls.querySelector("[data-media-play]");
    const muteButton = controls.querySelector("[data-media-mute]");
    const fullscreenButton = controls.querySelector("[data-media-fullscreen]");
    const seek = controls.querySelector("[data-media-seek]");
    const volume = controls.querySelector("[data-media-volume]");
    const currentTarget = controls.querySelector("[data-media-current]");
    const totalTarget = controls.querySelector("[data-media-total]");
    const durationTarget = root.querySelector("[data-media-duration]");
    const status = root.querySelector(".media-load-status");
    let lastVolume = media.volume > 0 ? media.volume : 0.7;

    // Drop the browser-owned bar only after the custom controls are ready.
    media.removeAttribute("controls");

    function setStatus(message) {
      if (status) status.textContent = message || "";
    }

    function updatePlaybackState() {
      const playing = !media.paused && !media.ended;
      playButton.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
      playButton.setAttribute("aria-label", playing ? "Pause" : "Play");
      playButton.setAttribute("aria-pressed", String(playing));
      playButton.title = playing ? "Pause" : "Play";
      playButton.classList.toggle("is-active", playing);
    }

    function updatePosition() {
      const duration = Number(media.duration);
      const current = Number.isFinite(media.currentTime)
        ? media.currentTime
        : 0;
      const durationText = Number.isFinite(duration)
        ? formatTime(duration)
        : duration === Infinity
          ? "LIVE"
          : "--:--";
      const currentText = formatTime(current);
      if (currentTarget) currentTarget.textContent = currentText;
      if (totalTarget) totalTarget.textContent = durationText;
      if (durationTarget) durationTarget.textContent = durationText;

      const canSeek = Number.isFinite(duration) && duration > 0;
      if (seek) {
        seek.disabled = !canSeek;
        const ratio = canSeek
          ? Math.max(0, Math.min(1, current / duration))
          : 0;
        seek.value = String(Math.round(ratio * 1000));
        seek.style.setProperty("--media-progress", ratio * 100 + "%");
        seek.setAttribute(
          "aria-valuetext",
          currentText + " of " + durationText,
        );
      }
    }

    function updateVolume() {
      const level = media.muted ? 0 : media.volume;
      if (volume) {
        volume.value = String(level);
        volume.style.setProperty("--media-progress", level * 100 + "%");
        volume.setAttribute(
          "aria-valuetext",
          Math.round(level * 100) + " percent",
        );
      }
      if (muteButton) {
        const muted = media.muted || media.volume === 0;
        muteButton.innerHTML = muted ? ICON_MUTED : ICON_VOLUME;
        muteButton.setAttribute("aria-label", muted ? "Unmute" : "Mute");
        muteButton.title = muted ? "Unmute" : "Mute";
        muteButton.classList.toggle("is-active", muted);
      }
    }

    const owner = media.dataset.audioSessionOwner || "archive-media";

    function showRetry(message) {
      if (!status) {
        setStatus(message);
        return;
      }
      status.innerHTML =
        message + ' <button type="button" data-media-retry>RETRY</button>';
    }

    function releaseFailedPlayback() {
      const audio = window.JIHANKI_AUDIO;
      if (audio?.releaseMedia) audio.releaseMedia(media);
      else audio?.release?.(owner);
    }

    function beginPlayback() {
      if (window.JIHANKI_AUDIO?.isMuted?.()) {
        setStatus("SOUND IS OFF. ENABLE JIHANKI SOUND BEFORE PLAYBACK.");
        return null;
      }
      try {
        window.JIHANKI_AUDIO?.acquire?.({
          owner,
          element: media,
          mode: "foreground",
        });
        const result = media.play();
        if (result?.catch)
          result.catch(() => {
            releaseFailedPlayback();
            showRetry(
              "PLAYBACK COULD NOT START. CHECK THE MEDIA FILE AND TRY AGAIN.",
            );
          });
        return result;
      } catch (_) {
        releaseFailedPlayback();
        showRetry(
          "PLAYBACK COULD NOT START. CHECK THE MEDIA FILE AND TRY AGAIN.",
        );
        return null;
      }
    }

    function togglePlayback() {
      if (media.paused || media.ended) beginPlayback();
      else media.pause();
    }

    function retryPlayback() {
      if (window.JIHANKI_AUDIO?.isMuted?.()) {
        setStatus("SOUND IS OFF. ENABLE JIHANKI SOUND BEFORE PLAYBACK.");
        return;
      }
      setStatus("RETRYING MEDIA LOAD...");
      try {
        media.load();
      } catch (_) {}
      beginPlayback();
    }

    async function toggleFullscreen() {
      try {
        if (document.fullscreenElement === stage) {
          await document.exitFullscreen();
        } else if (stage.requestFullscreen) {
          await stage.requestFullscreen();
        } else if (media.webkitEnterFullscreen) {
          media.webkitEnterFullscreen();
        }
        syncFullscreenButtons();
      } catch (_) {
        setStatus("FULLSCREEN IS NOT AVAILABLE.");
      }
    }

    playButton?.addEventListener("click", togglePlayback);
    muteButton?.addEventListener("click", () => {
      const shouldMute = !(media.muted || media.volume === 0);
      if (shouldMute) lastVolume = media.volume;
      if (shouldMute) window.JIHANKI_AUDIO?.setMediaMuted?.(media, true);
      else {
        if (window.JIHANKI_AUDIO?.isMuted?.()) {
          setStatus(
            "GLOBAL SOUND IS OFF. ENABLE IT FROM THE MACHINE HOME CONTROL.",
          );
          return;
        }
        media.volume = lastVolume || 0.7;
        window.JIHANKI_AUDIO?.setMediaMuted?.(media, false);
      }
      if (!window.JIHANKI_AUDIO?.setMediaMuted) media.muted = shouldMute;
      updateVolume();
    });
    volume?.addEventListener("input", () => {
      const next = Math.max(0, Math.min(1, Number(volume.value)));
      if (window.JIHANKI_AUDIO?.isMuted?.()) {
        setStatus(
          "GLOBAL SOUND IS OFF. ENABLE IT FROM THE MACHINE HOME CONTROL.",
        );
        updateVolume();
        return;
      }
      if (window.JIHANKI_AUDIO?.setMediaVolume)
        window.JIHANKI_AUDIO.setMediaVolume(media, next);
      else {
        media.volume = next;
        media.muted = next === 0;
      }
      if (next > 0) lastVolume = next;
      updateVolume();
    });
    seek?.addEventListener("input", () => {
      const duration = Number(media.duration);
      if (!Number.isFinite(duration) || duration <= 0) return;
      const ratio = Math.max(0, Math.min(1, Number(seek.value) / 1000));
      try {
        media.currentTime = ratio * duration;
      } catch (_) {
        /* Media may not be seekable yet. */
      }
      seek.style.setProperty("--media-progress", ratio * 100 + "%");
      if (currentTarget)
        currentTarget.textContent = formatTime(ratio * duration);
      seek.setAttribute(
        "aria-valuetext",
        formatTime(ratio * duration) + " of " + formatTime(duration),
      );
    });
    fullscreenButton?.addEventListener("click", toggleFullscreen);

    if (media.tagName === "VIDEO") {
      media.addEventListener("click", togglePlayback);
      media.addEventListener("dblclick", toggleFullscreen);
      const canFullscreen = !!(
        stage.requestFullscreen || media.webkitEnterFullscreen
      );
      if (fullscreenButton) fullscreenButton.hidden = !canFullscreen;
    }

    [
      "play",
      "pause",
      "ended",
      "loadedmetadata",
      "durationchange",
      "timeupdate",
      "seeking",
      "seeked",
    ].forEach((name) => {
      media.addEventListener(name, () => {
        updatePlaybackState();
        updatePosition();
      });
    });
    ["volumechange", "loadedmetadata"].forEach((name) =>
      media.addEventListener(name, updateVolume),
    );
    media.addEventListener("loadeddata", () => setStatus(""));
    media.addEventListener("canplay", () => setStatus(""));
    media.addEventListener("playing", () => setStatus(""));
    status?.addEventListener("click", (event) => {
      if (event.target?.closest?.("[data-media-retry]")) {
        event.preventDefault?.();
        retryPlayback();
      }
    });
    media.addEventListener("error", () => {
      updatePosition();
      showRetry("MEDIA COULD NOT BE LOADED.");
    });

    updatePlaybackState();
    updatePosition();
    updateVolume();
    syncFullscreenButtons();
  }

  window.JIHANKI_MEDIA_RECORD = Object.freeze({
    render,
    bind,
    mediaKind,
    controlsMarkup,
  });
})();
