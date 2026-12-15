!(function () {
  "use strict";
  const e = (e) => window.JIHANKI_MARKDOWN.escape(String(e ?? "")),
    t =
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.25v9.5L12.25 8 5 3.25Z" fill="currentColor"/></svg>',
    a =
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3.5v9L4.5 10H2V6Z" fill="currentColor"/><path d="M10 5.25a4 4 0 0 1 0 5.5M11.75 3.5a6.5 6.5 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>';
  function r(e) {
    const t = String(e?.type || e?.category || "").toLowerCase(),
      a = String(e?.file || "")
        .split(/[?#]/)[0]
        .split(".")
        .pop()
        .toLowerCase();
    return "video" === t || /^(mp4|webm|mov)$/.test(a)
      ? "video"
      : ["audio", "music", "sound"].includes(t) ||
          /^(mp3|wav|ogg|m4a|aac|flac|opus)$/.test(a)
        ? "audio"
        : "";
  }
  function i(e) {
    return (
      '<div class="media-record-controls media-record-controls--' +
      e +
      '" role="group" aria-label="' +
      ("video" === e ? "Video playback controls" : "Audio playback controls") +
      '"><button class="media-record-control media-record-control--play" type="button" data-media-play aria-label="Play" aria-pressed="false" title="Play">' +
      t +
      '</button><div class="media-record-time" aria-live="off"><output data-media-current>0:00</output><span aria-hidden="true">/</span><output data-media-total>--:--</output></div><input class="media-record-range media-record-range--seek" type="range" min="0" max="1000" step="1" value="0" data-media-seek aria-label="Playback position" aria-valuetext="0:00 of --:--" disabled><div class="media-record-volume"><button class="media-record-control media-record-control--mute" type="button" data-media-mute aria-label="Mute" title="Mute">' +
      a +
      '</button><input class="media-record-range media-record-range--volume" type="range" min="0" max="1" step="0.01" value="1" data-media-volume aria-label="Volume" aria-valuetext="100 percent"></div>' +
      ("video" === e
        ? '<button class="media-record-control media-record-control--fullscreen" type="button" data-media-fullscreen aria-label="Enter fullscreen" title="Fullscreen"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" fill="none" stroke="currentColor" stroke-width="1.15"/></svg></button>'
        : "") +
      "</div>"
    );
  }
  function d(e) {
    if (!Number.isFinite(e) || e < 0) return "--:--";
    const t = Math.floor(e),
      a = String(t % 60).padStart(2, "0"),
      r = Math.floor(t / 60);
    return r >= 60
      ? String(Math.floor(r / 60)) +
          ":" +
          String(r % 60).padStart(2, "0") +
          ":" +
          a
      : String(r) + ":" + a;
  }
  function n() {
    document.querySelectorAll(".media-record-stage--video").forEach((e) => {
      const t = e.querySelector("[data-media-fullscreen]");
      if (!t) return;
      const a = document.fullscreenElement === e;
      (t.setAttribute("aria-label", a ? "Exit fullscreen" : "Enter fullscreen"),
        (t.title = a ? "Exit fullscreen" : "Fullscreen"),
        t.classList.toggle("is-active", a));
    });
  }
  (document.addEventListener("fullscreenchange", n),
    (window.JIHANKI_MEDIA_RECORD = Object.freeze({
      render: function (t) {
        const a = r(t);
        if (!a || !t?.file) return "";
        const d = String(t.title || "UNTITLED"),
          n = (function (e, t) {
            const a =
              ("video" === t && window.JIHANKI_VIDEO?.description(e)) ||
              e?.description;
            return String(a || "").trim();
          })(t, a),
          o =
            "media-record-description-" +
            String(t.id || "item").replace(/[^a-z0-9_-]/gi, "-"),
          s =
            "video" === a && Array.isArray(t.voices)
              ? t.voices.map((e) => String(e || "").trim()).filter(Boolean)
              : [],
          l =
            "video" === a && Array.isArray(t.credits)
              ? t.credits
                  .map((e) => ({
                    role: String(e?.role || "").trim(),
                    name: String(e?.name || "").trim(),
                  }))
                  .filter((e) => e.role && e.name)
              : [],
          c =
            String(t.file).split(/[?#]/)[0].split(".").pop().toUpperCase() ||
            "FILE",
          u =
            "archive-record-" +
            String(t.id || "media").replace(/[^a-z0-9_-]/gi, "-"),
          m = n
            ? '<div class="media-record-description" id="' +
              e(o) +
              '"><span class="media-record-description-label">DESCRIPTION</span><p>' +
              e(n) +
              "</p></div>"
            : "",
          v = s.length
            ? '<div class="media-record-voices"><span class="media-record-voices-label">UTAU VOICES</span><span class="media-record-voices-value">' +
              e(s.join(" · ")) +
              "</span></div>"
            : "",
          p = l.length
            ? '<section class="media-record-credits" aria-label="Production credits"><span class="media-record-credits-label">PRODUCTION CREDITS</span><dl class="media-record-credits-list">' +
              l
                .map(
                  (t) =>
                    '<div class="media-record-credit"><dt>' +
                    e(t.role) +
                    "</dt><dd>" +
                    e(t.name) +
                    "</dd></div>",
                )
                .join("") +
              "</dl></section>"
            : "",
          A =
            "video" === a
              ? '<video class="media-record-player media-record-player--video" controls playsinline preload="metadata" aria-label="Video playback for ' +
                e(d) +
                '" ' +
                (n ? 'aria-describedby="' + e(o) + '" ' : "") +
                'src="' +
                e(t.file) +
                '"></video>'
              : '<audio class="media-record-player media-record-player--audio" controls preload="metadata" tabindex="-1" aria-hidden="true" data-audio-session-owner="' +
                e(u) +
                '" src="' +
                e(t.file) +
                '"></audio>',
          I =
            "video" === a
              ? A + i(a)
              : '<div class="media-record-audio-source">' + A + "</div>" + i(a);
        return (
          '<div class="media-record media-record--' +
          a +
          '"><div class="media-record-intro"><div class="media-record-kicker"><span>' +
          (function (e, t) {
            const a = String(
              e?.machineCategory || e?.category || e?.type || "",
            ).toLowerCase();
            return "video" === t
              ? "VIDEO / ARCHIVE"
              : "music" === a
                ? "MUSIC / ARCHIVE"
                : "sound" === a
                  ? "SOUND / ARCHIVE"
                  : "AUDIO / ARCHIVE";
          })(t, a) +
          '</span><i aria-hidden="true"></i></div>' +
          m +
          v +
          p +
          '</div><div class="media-record-stage media-record-stage--' +
          a +
          '">' +
          I +
          '</div><div class="media-record-footer"><div class="media-record-meta" aria-label="Media file information"><span><small>FORMAT</small><b>' +
          e(c) +
          '</b></span><span><small>DURATION</small><b data-media-duration>--:--</b></span></div><div class="media-load-status" role="status" aria-live="polite"></div></div></div>'
        );
      },
      bind: function (e) {
        if (!e) return;
        window.JIHANKI_AUDIO?.bindMedia?.(e);
        const r = e.querySelector(".media-record-player"),
          i = e?.querySelector(".media-record-controls");
        if (!r || !i || "1" === r.dataset.mediaRecordBound) return;
        r.dataset.mediaRecordBound = "1";
        const o = e.querySelector(".media-record-stage"),
          s = i.querySelector("[data-media-play]"),
          l = i.querySelector("[data-media-mute]"),
          c = i.querySelector("[data-media-fullscreen]"),
          u = i.querySelector("[data-media-seek]"),
          m = i.querySelector("[data-media-volume]"),
          v = i.querySelector("[data-media-current]"),
          p = i.querySelector("[data-media-total]"),
          A = e.querySelector("[data-media-duration]"),
          I = e.querySelector(".media-load-status");
        let f = r.volume > 0 ? r.volume : 0.7;
        function E(e) {
          I && (I.textContent = e || "");
        }
        function g() {
          const e = !r.paused && !r.ended;
          ((s.innerHTML = e
            ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3.25h3v9.5H4zM9 3.25h3v9.5H9z" fill="currentColor"/></svg>'
            : t),
            s.setAttribute("aria-label", e ? "Pause" : "Play"),
            s.setAttribute("aria-pressed", String(e)),
            (s.title = e ? "Pause" : "Play"),
            s.classList.toggle("is-active", e));
        }
        function b() {
          const e = Number(r.duration),
            t = Number.isFinite(r.currentTime) ? r.currentTime : 0,
            a = Number.isFinite(e) ? d(e) : e === 1 / 0 ? "LIVE" : "--:--",
            i = d(t);
          (v && (v.textContent = i),
            p && (p.textContent = a),
            A && (A.textContent = a));
          const n = Number.isFinite(e) && e > 0;
          if (u) {
            u.disabled = !n;
            const r = n ? Math.max(0, Math.min(1, t / e)) : 0;
            ((u.value = String(Math.round(1e3 * r))),
              u.style.setProperty("--media-progress", 100 * r + "%"),
              u.setAttribute("aria-valuetext", i + " of " + a));
          }
        }
        function y() {
          const e = r.muted ? 0 : r.volume;
          if (
            (m &&
              ((m.value = String(e)),
              m.style.setProperty("--media-progress", 100 * e + "%"),
              m.setAttribute(
                "aria-valuetext",
                Math.round(100 * e) + " percent",
              )),
            l)
          ) {
            const e = r.muted || 0 === r.volume;
            ((l.innerHTML = e
              ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3.5v9L4.5 10H2V6Z" fill="currentColor"/><path d="m10 6 4 4m0-4-4 4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'
              : a),
              l.setAttribute("aria-label", e ? "Unmute" : "Mute"),
              (l.title = e ? "Unmute" : "Mute"),
              l.classList.toggle("is-active", e));
          }
        }
        r.removeAttribute("controls");
        const M = r.dataset.audioSessionOwner || "archive-media";
        function O(e) {
          I
            ? (I.innerHTML =
                e + ' <button type="button" data-media-retry>RETRY</button>')
            : E(e);
        }
        function L() {
          const e = window.JIHANKI_AUDIO;
          e?.releaseMedia ? e.releaseMedia(r) : e?.release?.(M);
        }
        function N() {
          if (window.JIHANKI_AUDIO?.isMuted?.())
            return (
              E("SOUND IS OFF. ENABLE JIHANKI SOUND BEFORE PLAYBACK."),
              null
            );
          try {
            window.JIHANKI_AUDIO?.acquire?.({
              owner: M,
              element: r,
              mode: "foreground",
            });
            const e = r.play();
            return (
              e?.catch &&
                e.catch(() => {
                  (L(),
                    O(
                      "PLAYBACK COULD NOT START. CHECK THE MEDIA FILE AND TRY AGAIN.",
                    ));
                }),
              e
            );
          } catch (e) {
            return (
              L(),
              O(
                "PLAYBACK COULD NOT START. CHECK THE MEDIA FILE AND TRY AGAIN.",
              ),
              null
            );
          }
        }
        function S() {
          r.paused || r.ended ? N() : r.pause();
        }
        async function h() {
          try {
            (document.fullscreenElement === o
              ? await document.exitFullscreen()
              : o.requestFullscreen
                ? await o.requestFullscreen()
                : r.webkitEnterFullscreen && r.webkitEnterFullscreen(),
              n());
          } catch (e) {
            E("FULLSCREEN IS NOT AVAILABLE.");
          }
        }
        if (
          (s?.addEventListener("click", S),
          l?.addEventListener("click", () => {
            const e = !(r.muted || 0 === r.volume);
            if ((e && (f = r.volume), e))
              window.JIHANKI_AUDIO?.setMediaMuted?.(r, !0);
            else {
              if (window.JIHANKI_AUDIO?.isMuted?.())
                return void E(
                  "GLOBAL SOUND IS OFF. ENABLE IT FROM THE MACHINE HOME CONTROL.",
                );
              ((r.volume = f || 0.7),
                window.JIHANKI_AUDIO?.setMediaMuted?.(r, !1));
            }
            (window.JIHANKI_AUDIO?.setMediaMuted || (r.muted = e), y());
          }),
          m?.addEventListener("input", () => {
            const e = Math.max(0, Math.min(1, Number(m.value)));
            if (window.JIHANKI_AUDIO?.isMuted?.())
              return (
                E(
                  "GLOBAL SOUND IS OFF. ENABLE IT FROM THE MACHINE HOME CONTROL.",
                ),
                void y()
              );
            (window.JIHANKI_AUDIO?.setMediaVolume
              ? window.JIHANKI_AUDIO.setMediaVolume(r, e)
              : ((r.volume = e), (r.muted = 0 === e)),
              e > 0 && (f = e),
              y());
          }),
          u?.addEventListener("input", () => {
            const e = Number(r.duration);
            if (!Number.isFinite(e) || e <= 0) return;
            const t = Math.max(0, Math.min(1, Number(u.value) / 1e3));
            try {
              r.currentTime = t * e;
            } catch (e) {}
            (u.style.setProperty("--media-progress", 100 * t + "%"),
              v && (v.textContent = d(t * e)),
              u.setAttribute("aria-valuetext", d(t * e) + " of " + d(e)));
          }),
          c?.addEventListener("click", h),
          "VIDEO" === r.tagName)
        ) {
          (r.addEventListener("click", S), r.addEventListener("dblclick", h));
          const e = !(!o.requestFullscreen && !r.webkitEnterFullscreen);
          c && (c.hidden = !e);
        }
        ([
          "play",
          "pause",
          "ended",
          "loadedmetadata",
          "durationchange",
          "timeupdate",
          "seeking",
          "seeked",
        ].forEach((e) => {
          r.addEventListener(e, () => {
            (g(), b());
          });
        }),
          ["volumechange", "loadedmetadata"].forEach((e) =>
            r.addEventListener(e, y),
          ),
          r.addEventListener("loadeddata", () => E("")),
          r.addEventListener("canplay", () => E("")),
          r.addEventListener("playing", () => E("")),
          I?.addEventListener("click", (e) => {
            e.target?.closest?.("[data-media-retry]") &&
              (e.preventDefault?.(),
              (function () {
                if (window.JIHANKI_AUDIO?.isMuted?.())
                  E("SOUND IS OFF. ENABLE JIHANKI SOUND BEFORE PLAYBACK.");
                else {
                  E("RETRYING MEDIA LOAD...");
                  try {
                    r.load();
                  } catch (e) {}
                  N();
                }
              })());
          }),
          r.addEventListener("error", () => {
            (b(), O("MEDIA COULD NOT BE LOADED."));
          }),
          g(),
          b(),
          y(),
          n());
      },
      mediaKind: r,
      controlsMarkup: i,
    })));
})();
