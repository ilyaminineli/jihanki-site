/* Curated player for the archive's musical works. */
(function () {
  "use strict";

  const AUDIO_EXT = /\.(mp3|wav|ogg|m4a|aac|flac|opus)$/i;
  const PENTALOGY_GROUP = "AOKIGAHARA / PENTALOGY";
  const PENTALOGY_ID = "aokigahara-pentalogy";
  const PENDING_RENDER = {
    title: "05 — SHRINE / RITUAL",
    note: "This part is still in progress. There is no public audio render to play yet.",
  };
  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#039;",
        })[char],
    );

  function catalogue() {
    return (window.JIHANKI_ARCHIVE || []).filter(
      (item) =>
        item &&
        item.type === "audio" &&
        item.category === "music" &&
        typeof item.file === "string" &&
        AUDIO_EXT.test(item.file),
    );
  }

  function projectRecord() {
    return (
      (window.JIHANKI_ARCHIVE || []).find((item) => item.id === PENTALOGY_ID) ||
      null
    );
  }

  function works() {
    const tracks = catalogue();
    const pentalogy = tracks.filter((item) => item.group === PENTALOGY_GROUP);
    const standalone = tracks.filter((item) => item.group !== PENTALOGY_GROUP);
    const result = [];
    if (pentalogy.length)
      result.push({
        id: PENTALOGY_ID,
        title: PENTALOGY_GROUP,
        tracks: pentalogy,
        kind: "album",
      });
    standalone.forEach((item) =>
      result.push({
        id: "work-" + item.id,
        title: item.title,
        tracks: [item],
        kind: "session",
      }),
    );
    return result;
  }

  function renderTrack(item, index, workId) {
    return (
      '<li><button type="button" data-listening-play-track="' +
      esc(item.id) +
      '" data-listening-work-id="' +
      esc(workId) +
      '" aria-pressed="false">' +
      '<span class="archive-track-number">' +
      String(index + 1).padStart(2, "0") +
      "</span>" +
      '<span class="archive-track-copy"><strong>' +
      esc(item.title || "UNTITLED WORK") +
      "</strong>" +
      "<small>" +
      esc(item.description || "") +
      '</small></span><span class="archive-track-action">PLAY</span>' +
      "</button></li>"
    );
  }

  function renderAlbum(project, albumTracks) {
    const cover = project?.image
      ? '<img class="listening-room-cover" src="' +
        esc(project.image) +
        '" alt="FUJI SONIC PI — AOKIGAHARA PENTALOGY cover" loading="lazy">'
      : "";
    const title = project?.title || "FUJI SONIC PI — AOKIGAHARA PENTALOGY";
    return (
      '<article class="archive-work archive-work--album" data-listening-work="' +
      PENTALOGY_ID +
      '">' +
      '<header class="archive-work-header">' +
      cover +
      '<div class="archive-work-copy"><span class="archive-work-kind">ALBUM / 2026</span><h3>' +
      esc(title) +
      "</h3>" +
      "<p>" +
      esc(
        project?.description ||
          "Four released environments from the Aokigahara / Fuji Sonic Pi project.",
      ) +
      "</p>" +
      (project?.projectPath
        ? '<a href="' +
          esc(project.projectPath) +
          '" target="_blank" rel="noopener noreferrer">OPEN PROJECT NOTES</a>'
        : "") +
      "</div></header>" +
      '<div class="archive-work-actions"><button type="button" data-listening-play-work="' +
      PENTALOGY_ID +
      '">PLAY ALBUM</button>' +
      "<span>" +
      albumTracks.length +
      " RELEASED PARTS</span></div>" +
      '<ol class="archive-track-list">' +
      albumTracks
        .map((item, index) => renderTrack(item, index, PENTALOGY_ID))
        .join("") +
      "</ol>" +
      '<div class="listening-pending"><span>' +
      esc(PENDING_RENDER.title) +
      "</span><small>" +
      esc(PENDING_RENDER.note) +
      "</small></div>" +
      "</article>"
    );
  }

  function renderSession(item) {
    const workId = "work-" + item.id;
    return (
      '<article class="archive-work archive-work--session" data-listening-work="' +
      esc(workId) +
      '">' +
      '<div class="archive-session-copy"><span class="archive-work-kind">SESSION / STANDALONE</span>' +
      "<h3>" +
      esc(item.title || "UNTITLED SESSION") +
      "</h3><p>" +
      esc(item.description || "") +
      "</p></div>" +
      '<button type="button" data-listening-play-work="' +
      esc(workId) +
      '">PLAY SESSION</button>' +
      "</article>"
    );
  }

  function render() {
    const tracks = catalogue();
    const albumTracks = tracks.filter((item) => item.group === PENTALOGY_GROUP);
    const sessions = tracks.filter((item) => item.group !== PENTALOGY_GROUP);
    const project = projectRecord();
    return (
      '<section class="listening-room" aria-labelledby="archive-listening-heading">' +
      '<header class="listening-room-heading">' +
      '<span class="listening-room-kicker">ARCHIVE / MUSICAL WORKS</span>' +
      '<h2 id="archive-listening-heading">Archive listening</h2>' +
      '<p class="listening-room-intro">Released pieces and sessions, kept in the order they were made.</p>' +
      "</header>" +
      '<section class="archive-player" aria-label="Audio player">' +
      '<div class="archive-player-copy"><span>NOW PLAYING</span>' +
      "<strong data-listening-title>Choose a work below</strong>" +
      "<small data-listening-description>The player will stay here while you move through the archive.</small></div>" +
      '<div class="media-record-audio-source"><audio class="media-record-player media-record-player--audio" data-listening-audio preload="none" tabindex="-1" aria-hidden="true"></audio></div>' +
      '<div class="archive-player-controls">' +
      (window.JIHANKI_MEDIA_RECORD?.controlsMarkup?.("audio") ||
        "<p>Custom audio controls are unavailable.</p>") +
      "</div>" +
      '<div class="archive-player-footer"><span data-listening-position>NO SELECTION</span>' +
      '<div><button type="button" data-listening-action="previous" disabled>PREVIOUS</button>' +
      '<button type="button" data-listening-action="next" disabled>NEXT</button>' +
      '<button type="button" data-listening-action="stop" disabled>STOP</button></div></div>' +
      '<p class="archive-player-status" data-listening-status role="status" aria-live="polite">Select a piece to begin.</p>' +
      "</section>" +
      (albumTracks.length
        ? renderAlbum(project, albumTracks)
        : '<p class="listening-empty">No released album tracks are catalogued yet.</p>') +
      (sessions.length
        ? '<section class="archive-session-list" aria-label="Standalone sessions"><h3>Other sessions</h3>' +
          sessions.map(renderSession).join("") +
          "</section>"
        : "") +
      "</section>"
    );
  }

  const bound = new WeakSet();
  const instances = new WeakMap();

  function bind(root) {
    const scope = root?.matches?.(".listening-room")
      ? root
      : root?.querySelector?.(".listening-room");
    if (!scope || bound.has(scope)) return false;
    bound.add(scope);

    const audio = scope.querySelector("[data-listening-audio]");
    const title = scope.querySelector("[data-listening-title]");
    const description = scope.querySelector("[data-listening-description]");
    const position = scope.querySelector("[data-listening-position]");
    const status = scope.querySelector("[data-listening-status]");
    const previous = scope.querySelector('[data-listening-action="previous"]');
    const next = scope.querySelector('[data-listening-action="next"]');
    const stopButton = scope.querySelector('[data-listening-action="stop"]');
    window.JIHANKI_MEDIA_RECORD?.bind(scope);
    window.JIHANKI_AUDIO?.bindMedia(scope);
    let queue = [];
    let index = -1;
    let generation = 0;

    function announce(message) {
      if (status) status.textContent = message;
    }

    function setButtons() {
      const current = index >= 0 ? queue[index]?.id : null;
      scope
        .querySelectorAll("[data-listening-play-track]")
        .forEach((button) => {
          button.setAttribute(
            "aria-pressed",
            String(button.dataset.listeningPlayTrack === current),
          );
        });
      if (previous) previous.disabled = index < 0;
      if (next) next.disabled = index < 0 || index >= queue.length - 1;
      if (stopButton) stopButton.disabled = index < 0;
      if (position)
        position.textContent =
          index < 0
            ? "NO SELECTION"
            : String(index + 1).padStart(2, "0") +
              " / " +
              String(queue.length).padStart(2, "0");
    }

    function loadCurrent(autoplay) {
      const item = queue[index];
      if (!item || !audio) return false;
      generation += 1;
      const token = generation;
      try {
        audio.pause();
      } catch (_) {}
      audio.src = item.file;
      audio.dataset.listeningTrack = item.id;
      if (title) title.textContent = item.title || "UNTITLED WORK";
      if (description)
        description.textContent = [item.group, item.description]
          .filter(Boolean)
          .join(" / ");
      announce("Loading " + (item.title || item.id) + ".");
      setButtons();
      audio.load();
      if (autoplay) {
        const promise = audio.play();
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => {
            if (generation === token)
              announce(
                "Playback could not start. Use the player controls to try again.",
              );
          });
        }
      }
      return true;
    }

    function startWork(workId, trackId) {
      const work = works().find((entry) => entry.id === workId);
      if (!work || !work.tracks.length) return false;
      window.JIHANKI_SOUNDSCAPE?.stop?.(document, true);
      queue = work.tracks.slice();
      const selected = trackId
        ? queue.findIndex((item) => item.id === trackId)
        : 0;
      index = selected >= 0 ? selected : 0;
      return loadCurrent(true);
    }

    function move(delta) {
      if (index < 0) return;
      const target = index + delta;
      if (target < 0 || target >= queue.length) return;
      index = target;
      loadCurrent(true);
    }

    function stopPlayback(quiet) {
      generation += 1;
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (_) {}
      audio.removeAttribute("src");
      audio.load();
      queue = [];
      index = -1;
      if (title) title.textContent = "Choose a work below";
      if (description)
        description.textContent =
          "The player will stay here while you move through the archive.";
      announce(quiet ? "Select a piece to begin." : "Playback stopped.");
      setButtons();
    }

    instances.set(scope, { stopPlayback });
    audio.addEventListener("play", () => {
      const item = queue[index];
      announce(item ? "Playing " + item.title + "." : "Playing.");
    });
    audio.addEventListener("pause", () => {
      if (!audio.ended && index >= 0 && audio.currentTime > 0) {
        announce("Paused " + (queue[index]?.title || "the current work") + ".");
      }
    });
    audio.addEventListener("ended", () => {
      if (index >= 0 && index < queue.length - 1) {
        index += 1;
        loadCurrent(true);
      } else if (index >= 0) {
        announce("End of " + (queue[index]?.title || "the selection") + ".");
      }
    });
    audio.addEventListener("error", () => {
      if (index >= 0) announce("This audio file could not be loaded.");
    });

    scope.addEventListener("click", (event) => {
      const workButton = event.target.closest?.("[data-listening-play-work]");
      if (workButton && scope.contains(workButton)) {
        startWork(workButton.dataset.listeningPlayWork);
        return;
      }
      const trackButton = event.target.closest?.("[data-listening-play-track]");
      if (trackButton && scope.contains(trackButton)) {
        startWork(
          trackButton.dataset.listeningWorkId,
          trackButton.dataset.listeningPlayTrack,
        );
        return;
      }
      const action = event.target.closest?.("[data-listening-action]");
      if (!action || !scope.contains(action)) return;
      if (action.dataset.listeningAction === "previous") move(-1);
      else if (action.dataset.listeningAction === "next") move(1);
      else if (action.dataset.listeningAction === "stop") stopPlayback(false);
    });

    setButtons();
    return true;
  }

  function resolveScope(root) {
    if (!root) return null;
    if (root.matches?.(".listening-room")) return root;
    return (
      root.querySelector?.(".listening-room") ||
      root.closest?.(".listening-room") ||
      null
    );
  }

  function stop(root, quiet) {
    const scope = resolveScope(root);
    const instance = scope && instances.get(scope);
    if (instance) instance.stopPlayback(quiet !== false);
  }

  function dispose(root) {
    stop(root, true);
  }

  window.JIHANKI_LISTENING_ROOM = {
    catalogue,
    works,
    render,
    bind,
    stop,
    dispose,
    sourceCount() {
      return catalogue().length;
    },
  };
})();
