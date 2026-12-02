/* Action-aware CRT status line. Messages describe real local machine actions only. */
(function () {
  "use strict";

  const HOME_LINES = [
    "THE DISPLAY RETURNS TO STANDBY",
    "NO ROUTE IS FIXED / CHOOSE AGAIN",
    "THE ARCHIVE REMAINS OPEN",
    "THE NEXT SIGNAL IS YOURS",
    "A MACHINE FOR REMEMBERING",
    "LOCAL MEMORY / READY FOR ANOTHER VISIT",
    "PHOTOGRAPHS / VOICES / DOCUMENTS / SOUND",
    "THE CABINET HAS NOT FORGOTTEN",
    "A NEW ROUTE CAN BEGIN HERE",
    "SELECT A MEMORY / OR FOLLOW A TRACE",
  ];

  const BANKS = {
    boot: [
      "LOCAL MEMORY INDEX / READY",
      "ARCHIVE SIGNAL / RECEIVING",
      "CATALOGUE CHANNELS / STANDING BY",
      "THE MACHINE IS LISTENING",
      "A NEW VISIT BEGINS HERE",
      "IMAGE / SOUND / TEXT / MEMORY",
      "LOCAL ARCHIVE / AWAITS YOUR SELECTION",
      "ALL CHANNELS / READY FOR INPUT",
    ],
    category: [
      "{value} INDEX / OPEN",
      "BROWSING / {value} RECORDS",
      "THE {value} SHELF / READY",
      "{value} CHANNEL / AVAILABLE",
      "ARCHIVE FILTER / {value}",
    ],
    record: [
      "RECORD OPENED / VISIT TRAIL UPDATED",
      "SOURCE DETAILS / READY FOR INSPECTION",
      "A NEW FRAGMENT / ADDED TO YOUR VISIT TRAIL",
      "PROVENANCE / RELATIONS / DETAILS AVAILABLE",
      "{value} RECORD / OPEN FOR READING",
    ],
    dispense: [
      "ONE RECORD DISPENSED / RECEIPT FILED",
      "LOCAL COLLECTION / UPDATED",
      "PICK-UP COMPLETE / OBJECT RETAINED",
      "THE ITEM HAS LEFT THE MACHINE / RECORD RETAINED",
    ],
    credit: [
      "CREDIT ACCEPTED / BALANCE {value}",
      "CREDIT REGISTERED / NEXT ACTION AVAILABLE",
      "THE MACHINE HAS RECEIVED YOUR COIN",
      "{value} / READY FOR DISPENSING",
    ],
    map: [
      "MEMORY MAP / READY TO EXPLORE",
      "PLACE MEMORY / CONNECTED TO RECORDS",
      "GEOGRAPHY CHANNEL / OPEN",
      "ROUTES AND LOCATIONS / INDEXED",
      "THE ARCHIVE / HAS A GEOGRAPHY",
    ],
    location: [
      "PLACE INDEX / {value}",
      "{value} / ASSOCIATED RECORDS FOUND",
      "LOCATION OPEN / MEMORY LINKS AVAILABLE",
      "A PLACE / ENTERED IN THE ARCHIVE",
    ],
    search: [
      "ARCHIVE SEARCH / READY",
      "SEARCH QUERY / {value}",
      "QUERY RECEIVED / RESULTS INDEXED",
      "SEARCHING THE LOCAL ARCHIVE / {value}",
    ],
    collection: [
      "PERSONAL COLLECTION / {value}",
      "LOCAL MUSEUM / {value}",
      "VISIT TRAIL / STORED LOCALLY",
      "SHELVES / OBJECTS / RECORDS",
      "YOUR COLLECTED WORKS / REMAIN HERE",
    ],
    chronology: [
      "CHRONOLOGY / TIME INDEX OPEN",
      "DATES AND SEQUENCES / AVAILABLE",
      "ARCHIVE TIMELINE / READY",
      "THE RECORDS / IN THEIR OWN TIME",
    ],
    soundlab: [
      "SOUND LAB / FIELD SOURCES READY",
      "FIELD RECORDINGS / AVAILABLE",
      "LISTENING CHANNEL / OPEN",
      "SOUND SOURCES / INDEXED",
    ],
    media: [
      "NOW PLAYING / {value}",
      "ARCHIVE MEDIA / IN PLAYBACK",
      "A RECORD IS PLAYING / LISTEN CLOSELY",
      "IMAGE AND SOUND / IN TRANSMISSION",
    ],
    mediaPaused: [
      "PLAYBACK PAUSED / POSITION RETAINED",
      "LISTENING PAUSED / RETURN WHEN READY",
      "MEDIA CHANNEL / TEMPORARILY QUIET",
    ],
    mediaEnded: [
      "PLAYBACK COMPLETE / ARCHIVE REMAINS OPEN",
      "END OF RECORDING / SELECT ANOTHER SIGNAL",
      "THE LAST FRAME / HAS BEEN REACHED",
    ],
    fieldmix: [
      "FIELD MIX / CHANNELS ACTIVE",
      "SOUND SOURCES / RUNNING",
      "AMBIENT LAYERS / IN PROGRESS",
      "FIELD RECORDINGS / IN MOTION",
    ],
    fieldmixStopped: [
      "FIELD MIX / STOPPED",
      "FIELD SOURCES / RETURNED TO STANDBY",
      "LISTENING CHANNEL / QUIET",
    ],
    archaeology: [
      "RELATION MAP / OPEN",
      "ARCHIVE CONNECTIONS / VISIBLE",
      "RECORDS / CONNECTED BY THEIR SOURCES",
    ],
    gameScene: [
      "{value} / SCENE ACTIVE",
      "MACHINE STATE / UPDATED",
      "RETURN TRACE / CONNECTED",
      "THE MACHINE WORLD / REMAINS IN PLACE",
    ],
    gameAction: [
      "ACTION ACCEPTED / {value}",
      "MACHINE RESPONSE / {value}",
      "SCENE TRACE / UPDATED",
      "THE MACHINE HAS RESPONDED",
    ],
    gameHint: [
      "ACTION NOT READY / CHECK THE SCENE",
      "THE MACHINE IS WAITING FOR ANOTHER CONDITION",
      "TRACE INCOMPLETE / INSPECT THE OTHER SIGNALS",
    ],
    gamePanel: [
      "GAME PANEL / {value}",
      "GAME INVENTORY / {value}",
      "MACHINE NOTES / {value}",
    ],
    gameDialog: [
      "EXTENDED GAME RECORD / OPEN",
      "GAME DETAILS / MACHINE WINDOW ACTIVE",
      "THE CRT REMAINS / THE READING WINDOW EXPANDS",
    ],
    gameNote: [
      "FIELD NOTE / SAVED TO GAME RECORD",
      "OBSERVATION / ADDED TO NOTEBOOK",
      "YOUR INTERPRETATION / STORED LOCALLY",
    ],
    gameSave: [
      "GAME SAVE / {value}",
      "GAME PROGRESS / {value}",
      "LOCAL GAME DATA / UPDATED",
    ],
    gameExit: [
      "RETURN TRACE CLOSED / PROGRESS PRESERVED",
      "GAME SCENE STORED / BACK TO THE ARCHIVE",
      "THE MACHINE RETURNS / YOUR SAVE REMAINS",
    ],
    gameBlocked: [
      "GAME EXIT / TEMPORARILY UNAVAILABLE",
      "MACHINE TRANSITION / NOT ACCEPTED",
    ],
    maintenance: [
      "INTERNAL SERVICE / ACTIVE",
      "MACHINE / SERVICE MODE",
      "MAINTENANCE CHANNEL / OPEN",
    ],
    maintenanceClosed: [
      "SERVICE COMPLETE / RETURNED TO HOME",
      "INTERNAL SERVICE / FINISHED",
      "THE MACHINE / RETURNS TO STANDBY",
    ],
    soundMuted: [
      "AMBIENT SOUND / MUTED",
      "MACHINE SOUND / SWITCHED OFF",
      "QUIET MODE / ACTIVE",
    ],
    soundEnabled: [
      "AMBIENT SOUND / ENABLED",
      "MACHINE SOUND / RESTORED",
      "BACKGROUND SIGNAL / ACTIVE",
    ],
    receipt: [
      "RECEIPT / READY TO SAVE",
      "TRANSACTION RECORD / FILED",
      "PURCHASE TRACE / AVAILABLE",
    ],
    purchaseBlocked: [
      "DISPENSING / NOT AVAILABLE",
      "TRANSACTION STOPPED / NO ITEM RELEASED",
      "THE MACHINE / HAS KEPT YOUR CREDIT SAFE",
    ],
    fieldImpression: [
      "FIELD IMPRESSION / SAVED TO YOUR COLLECTION",
      "YOUR OBSERVATION / STORED LOCALLY",
      "A NEW FIELD NOTE / HAS BEEN ISSUED",
    ],
  };

  const cursors = new Map();
  const previous = new Map();
  let pending = null;

  function clean(value, fallback, limit) {
    const result = String(value == null ? "" : value)
      .replace(/[<>]/g, "")
      .replace(/[\r\n\t]+/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim()
      .toUpperCase()
      .slice(0, limit || 34);
    return result || fallback;
  }

  function choose(key, lines) {
    const pool = Array.isArray(lines) && lines.length ? lines : HOME_LINES;
    let index = Number(cursors.get(key) || 0) % pool.length;
    if (pool.length > 1 && pool[index] === previous.get(key))
      index = (index + 1) % pool.length;
    const line = pool[index];
    cursors.set(key, (index + 1) % pool.length);
    previous.set(key, line);
    return line;
  }

  function compose(context, detail) {
    const data = detail && typeof detail === "object" ? detail : {};
    const category = clean(data.category || data.label, "ARCHIVE", 22);
    const title = clean(data.title, "ARCHIVE MEDIA", 24);
    const place = clean(data.place, "UNKNOWN PLACE", 24);
    const query = clean(data.query, "LOCAL ARCHIVE", 22);
    const count = Math.max(0, Number(data.credits) || 0);
    const panel = clean(data.panel, "MACHINE", 18).replace(/-/g, " ");
    const scene =
      data.scene === "machine-interior"
        ? "MACHINE INTERIOR"
        : "CABINET FORECOURT";
    const action = clean(data.action, "SCENE UPDATED", 24);
    const value = {
      category,
      title,
      place,
      query,
      panel,
      scene,
      action,
      credits: String(count),
      tab: clean(data.tab, "OVERVIEW", 18),
      operation: clean(data.operation, "UPDATED", 18),
    }[
      context === "credit"
        ? "credits"
        : context === "location"
          ? "place"
          : context === "search"
            ? "query"
            : context === "media"
              ? "title"
              : context === "gameScene"
                ? "scene"
                : context === "gamePanel"
                  ? "panel"
                  : context === "gameAction"
                    ? "action"
                    : context === "collection"
                      ? "tab"
                      : context === "gameSave"
                        ? "operation"
                        : context === "category" || context === "record"
                          ? "category"
                          : "action"
    ];
    let pool = BANKS[context] || BANKS.boot;
    if (context === "collection") {
      pool = BANKS.collection.map((line) => line.replace("{value}", value));
    }
    if (
      context === "category" ||
      context === "record" ||
      context === "location" ||
      context === "search" ||
      context === "media" ||
      context === "credit" ||
      context === "gameScene" ||
      context === "gamePanel" ||
      context === "gameAction" ||
      context === "gameSave"
    ) {
      return choose(context, pool).replace(/\{value\}/g, value);
    }
    return choose(context, pool);
  }

  function homeNode() {
    if (document.querySelector("#artifact.open")) return null;
    return document.querySelector("#screen-content .home-boot .boot-loading");
  }

  function signal(context, detail) {
    const key = BANKS[context] ? context : "home";
    pending = {
      context: key,
      detail: detail && typeof detail === "object" ? detail : {},
      line: "",
    };
    pending.line = compose(pending.context, pending.detail);
    const line = pending.line;
    const node = homeNode();
    if (node) node.textContent = line;
    return line;
  }

  function flush() {
    if (!pending) return "";
    const node = homeNode();
    if (!node) return "";
    const line = pending.line || compose(pending.context, pending.detail);
    node.textContent = line;
    return line;
  }

  function homeLine(fallback) {
    if (pending) {
      const line = pending.line || compose(pending.context, pending.detail);
      pending = null;
      return line;
    }
    const pool = HOME_LINES.slice();
    const extra = clean(fallback, "", 68);
    if (extra && !pool.includes(extra)) pool.push(extra);
    return choose("home", pool);
  }

  function receiveEvent(event) {
    const entry = event.detail || {};
    const detail = entry.detail || {};
    switch (entry.type) {
      case "machine-booted":
        signal("boot", detail);
        break;
      case "category-opened":
        signal("category", { category: detail.category });
        break;
      case "memory-opened":
        signal(detail.receipt ? "dispense" : "record", {
          category: detail.category,
        });
        break;
      case "memory-dispensed":
        signal("dispense", detail);
        break;
      case "coin-accepted":
        signal("credit", detail);
        break;
      case "purchase-blocked":
      case "purchase-failed":
        signal("purchaseBlocked", detail);
        break;
      case "location-opened":
        signal("location", detail);
        break;
      case "museum-opened":
        signal("collection", { tab: detail.tab });
        break;
      case "museum-keep-changed":
        signal("collection", {
          tab: detail.kept ? "SAVED WORKS" : "WORK REMOVED",
        });
        break;
      case "museum-shelf-created":
        signal("collection", { tab: "NEW SHELF" });
        break;
      case "museum-shelf-item-added":
        signal("collection", { tab: "SHELF UPDATED" });
        break;
      case "ambient-muted":
        signal("soundMuted");
        break;
      case "ambient-unmuted":
        signal("soundEnabled");
        break;
      case "field-mix-started":
        signal("fieldmix");
        break;
      case "field-mix-stopped":
        signal("fieldmixStopped");
        break;
      case "game-dialog-opened":
        signal("gameDialog", detail);
        break;
      case "game-dialog-closed":
        signal("gameScene", { scene: "cabinet-forecourt" });
        break;
      case "receipt-download-started":
      case "receipt-print-dialog-opened":
        signal("receipt");
        break;
      case "maintenance-opened":
        signal("maintenance");
        break;
      case "maintenance-closed":
        signal("maintenanceClosed");
        break;
      case "field-impression-awarded":
        signal("fieldImpression");
        break;
    }
  }

  function mediaTitle(media) {
    const listening = media.closest?.(".listening-room");
    if (listening)
      return (
        listening.querySelector?.("[data-listening-title]")?.textContent ||
        "ARCHIVE LISTENING"
      );
    if (media.closest?.(".festival-audio")) return "FESTIVAL RECORDING";
    if (media.closest?.(".sound-installation")) return "FIELD MIX";
    return (
      document.querySelector(".artifact-title")?.textContent || "ARCHIVE MEDIA"
    );
  }

  document.addEventListener(
    "play",
    (event) => {
      const media = event.target;
      if (
        !media ||
        !["AUDIO", "VIDEO"].includes(String(media.tagName || "").toUpperCase())
      )
        return;
      const context =
        media.closest?.(".listening-room") || media.closest?.(".festival-audio")
          ? "listening"
          : media.closest?.(".sound-installation")
            ? "fieldmix"
            : "media";
      signal(context === "listening" ? "media" : context, {
        title: mediaTitle(media),
      });
    },
    true,
  );

  document.addEventListener(
    "pause",
    (event) => {
      const media = event.target;
      if (
        !media ||
        !["AUDIO", "VIDEO"].includes(String(media.tagName || "").toUpperCase())
      )
        return;
      signal("mediaPaused", {});
    },
    true,
  );

  document.addEventListener(
    "ended",
    (event) => {
      const media = event.target;
      if (
        !media ||
        !["AUDIO", "VIDEO"].includes(String(media.tagName || "").toUpperCase())
      )
        return;
      signal("mediaEnded", {});
    },
    true,
  );

  window.addEventListener("jihanki:event", receiveEvent);

  window.JIHANKI_BOOT_STATUS = Object.freeze({
    signal,
    flush,
    homeLine,
    getState() {
      return { pendingContext: pending?.context || null };
    },
  });
})();
