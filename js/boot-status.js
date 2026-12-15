!(function () {
  "use strict";
  const e = [
      "DISPLAY / STANDBY",
      "MACHINE READY",
      "ARCHIVE READY",
      "SELECT A SLOT OR OPEN THE MAP",
      "PHOTOGRAPHS / SOUND / NOTES",
      "YOUR COLLECTION IS SAVED IN THIS BROWSER",
      "PHOTOGRAPHS / VOICES / DOCUMENTS / SOUND",
      "CABINET READY",
      "START WITH A SLOT, MAP OR SEARCH",
      "SELECT A RECORD OR FOLLOW A CONNECTION",
    ],
    E = {
      boot: [
        "LOCAL ARCHIVE INDEX / READY",
        "ARCHIVE INDEX / LOADED",
        "ARCHIVE CATEGORIES / READY",
        "SELECT A SLOT TO BROWSE THE ARCHIVE",
        "CHOOSE A RECORD TO OPEN",
        "IMAGE / SOUND / TEXT",
        "ARCHIVE READY / SELECT A CATEGORY",
        "PHOTO / VIDEO / SOUND / TEXT / MUSIC",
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
        "VISIT HISTORY / UPDATED",
        "SOURCES / CONNECTIONS / DETAILS AVAILABLE",
        "{value} RECORD / OPEN FOR READING",
      ],
      dispense: [
        "ITEM DISPENSED / RECEIPT CREATED",
        "COLLECTION / UPDATED",
        "ITEM SAVED IN THIS BROWSER",
        "ITEM DISPENSED / ARCHIVE RECORD RETAINED",
      ],
      credit: [
        "CREDIT ACCEPTED / BALANCE {value}",
        "CREDIT ADDED / YOU CAN NOW DISPENSE AN ITEM",
        "COIN ACCEPTED",
        "{value} CREDITS / AVAILABLE",
      ],
      map: [
        "MEMORY MAP / OPEN",
        "PLACES / LINKED TO ARCHIVE RECORDS",
        "MAP / OPEN",
        "LOCATIONS / INDEXED",
        "PLACES / IN THE ARCHIVE",
      ],
      location: [
        "PLACE INDEX / {value}",
        "{value} / ASSOCIATED RECORDS FOUND",
        "LOCATION / RELATED RECORDS",
        "PLACE / IN ARCHIVE",
      ],
      search: [
        "ARCHIVE SEARCH / READY",
        "SEARCH QUERY / {value}",
        "SEARCH / RESULTS UPDATED",
        "SEARCH / {value}",
      ],
      collection: [
        "PERSONAL COLLECTION / {value}",
        "COLLECTION / {value}",
        "VISIT HISTORY / SAVED IN THIS BROWSER",
        "SHELVES / SAVED WORKS / OBJECTS",
        "YOUR SAVED WORKS / REMAIN IN THIS BROWSER",
      ],
      chronology: [
        "CHRONOLOGY / TIME INDEX OPEN",
        "DATES AND SEQUENCES / AVAILABLE",
        "ARCHIVE TIMELINE / READY",
        "RECORDS / BY DATE",
      ],
      soundlab: [
        "SOUND LAB / ACOUSTIC FIELD READY",
        "FIELD RECORDINGS / INDEXED",
        "SOURCE RELATIONS / AVAILABLE",
        "SOUND SOURCES / READY TO EXPLORE",
      ],
      soundField: [
        "ACOUSTIC FIELD / SOURCE SELECTED",
        "ARCHIVE RECORD / IN FOCUS",
        "FIELD RELATION / OPEN",
      ],
      soundInstrument: [
        "INSTRUMENT / SOURCES WEAVING",
        "ACOUSTIC LAYERS / PLAYING",
        "FIELD SOURCES / IN CONCERT",
      ],
      soundTrace: [
        "ACOUSTIC TRACE / PRESERVED",
        "SOURCE ARRANGEMENT / SAVED",
        "TRACE / KEPT IN THIS BROWSER",
      ],
      media: [
        "NOW PLAYING / {value}",
        "ARCHIVE MEDIA / IN PLAYBACK",
        "PLAYBACK / IN PROGRESS",
        "MEDIA / PLAYING",
      ],
      mediaPaused: [
        "PLAYBACK PAUSED / POSITION RETAINED",
        "LISTENING / PAUSED",
        "MEDIA / PAUSED",
      ],
      mediaEnded: [
        "PLAYBACK COMPLETE",
        "END OF RECORDING / CHOOSE ANOTHER TRACK",
        "VIDEO / ENDED",
      ],
      archaeology: [
        "CONNECTION MAP / OPEN",
        "ARCHIVE CONNECTIONS / SHOWN",
        "RELATED RECORDS / SHOWN TOGETHER",
      ],
      gameScene: [
        "{value} / SCENE ACTIVE",
        "SCENE / UPDATED",
        "BACK TO TRACE / AVAILABLE",
        "SCENE / READY",
      ],
      gameAction: [
        "{value} / DONE",
        "{value} / DONE",
        "SCENE / UPDATED",
        "ACTION / COMPLETE",
      ],
      gameHint: [
        "ACTION UNAVAILABLE / CHECK SCENE",
        "NOT READY / INSPECT THE SCENE",
        "NOT ALL CLUES HAVE BEEN FOUND",
      ],
      gamePanel: [
        "GAME PANEL / {value}",
        "GAME INVENTORY / {value}",
        "MACHINE NOTES / {value}",
      ],
      gameDialog: [
        "GAME DETAILS / OPEN",
        "GAME DETAILS / OPEN IN MACHINE WINDOW",
        "READING WINDOW / OPEN",
      ],
      gameNote: [
        "FIELD NOTE / SAVED TO GAME RECORD",
        "NOTE / ADDED TO NOTEBOOK",
        "NOTE / SAVED IN THIS BROWSER",
      ],
      gameSave: [
        "GAME SAVE / {value}",
        "SAVE / {value}",
        "GAME SAVE / UPDATED",
      ],
      gameExit: [
        "GAME CLOSED / PROGRESS SAVED",
        "BACK TO JIHANKI HOME / SAVE PRESERVED",
        "JIHANKI HOME / GAME SAVE PRESERVED",
      ],
      gameBlocked: [
        "CANNOT EXIT DURING THIS ACTION",
        "PLEASE FINISH THE CURRENT ACTION FIRST",
      ],
      maintenance: [
        "INTERNAL SERVICE / ACTIVE",
        "SERVICE MODE / ACTIVE",
        "MAINTENANCE / OPEN",
      ],
      maintenanceClosed: [
        "SERVICE COMPLETE / HOME",
        "SERVICE / FINISHED",
        "MACHINE / STANDBY",
      ],
      soundMuted: [
        "AMBIENT SOUND / MUTED",
        "MACHINE SOUND / OFF",
        "QUIET MODE / ACTIVE",
      ],
      soundEnabled: [
        "AMBIENT SOUND / ENABLED",
        "MACHINE SOUND / RESTORED",
        "AMBIENT SOUND / ON",
      ],
      receipt: [
        "RECEIPT / READY TO SAVE",
        "RECEIPT / SAVED",
        "RECEIPT / AVAILABLE",
      ],
      purchaseBlocked: [
        "DISPENSING / NOT AVAILABLE",
        "ITEM NOT DISPENSED",
        "CREDITS / NOT DEDUCTED",
      ],
      fieldImpression: [
        "FIELD IMPRESSION / ADDED TO COLLECTION",
        "FIELD NOTE / SAVED HERE",
        "FIELD NOTE / ADDED",
      ],
    },
    t = new Map(),
    a = new Map();
  let A = null;
  function n(e, E, t) {
    return (
      String(null == e ? "" : e)
        .replace(/[<>]/g, "")
        .replace(/[\r\n\t]+/g, " ")
        .replace(/\s{2,}/g, " ")
        .trim()
        .toUpperCase()
        .slice(0, t || 34) || E
    );
  }
  function I(E, A) {
    const n = Array.isArray(A) && A.length ? A : e;
    let I = Number(t.get(E) || 0) % n.length;
    n.length > 1 && n[I] === a.get(E) && (I = (I + 1) % n.length);
    const O = n[I];
    return (t.set(E, (I + 1) % n.length), a.set(E, O), O);
  }
  function O(e, t) {
    const a = t && "object" == typeof t ? t : {},
      A = n(a.category || a.label, "ARCHIVE", 22),
      O = n(a.title, "ARCHIVE MEDIA", 24),
      S = n(a.place, "UNKNOWN PLACE", 24),
      N = n(a.query, "LOCAL ARCHIVE", 22),
      o = Math.max(0, Number(a.credits) || 0),
      c = {
        category: A,
        title: O,
        place: S,
        query: N,
        panel: n(a.panel, "MACHINE", 18).replace(/-/g, " "),
        scene:
          "machine-interior" === a.scene
            ? "MACHINE INTERIOR"
            : "CABINET FORECOURT",
        action: n(a.action, "SCENE UPDATED", 24),
        credits: String(o),
        tab: n(a.tab, "OVERVIEW", 18),
        operation: n(a.operation, "UPDATED", 18),
      }[
        "credit" === e
          ? "credits"
          : "location" === e
            ? "place"
            : "search" === e
              ? "query"
              : "media" === e
                ? "title"
                : "gameScene" === e
                  ? "scene"
                  : "gamePanel" === e
                    ? "panel"
                    : "gameAction" === e
                      ? "action"
                      : "collection" === e
                        ? "tab"
                        : "gameSave" === e
                          ? "operation"
                          : "category" === e || "record" === e
                            ? "category"
                            : "action"
      ];
    let C = E[e] || E.boot;
    return (
      "collection" === e &&
        (C = E.collection.map((e) => e.replace("{value}", c))),
      "category" === e ||
      "record" === e ||
      "location" === e ||
      "search" === e ||
      "media" === e ||
      "credit" === e ||
      "gameScene" === e ||
      "gamePanel" === e ||
      "gameAction" === e ||
      "gameSave" === e
        ? I(e, C).replace(/\{value\}/g, c)
        : I(e, C)
    );
  }
  function S() {
    return document.querySelector("#artifact.open")
      ? null
      : document.querySelector("#screen-content .home-boot .boot-loading");
  }
  function N(e, t) {
    const a = E[e] ? e : "home";
    ((A = { context: a, detail: t && "object" == typeof t ? t : {}, line: "" }),
      (A.line = O(A.context, A.detail)));
    const n = A.line,
      I = S();
    return (I && (I.textContent = n), n);
  }
  function o(e) {
    if (e.closest?.(".sound-installation")) {
      const e = document.querySelector(".sound-detail-title")?.textContent;
      return e || "ACOUSTIC SOURCE";
    }
    return (
      document.querySelector(".artifact-title")?.textContent || "ARCHIVE MEDIA"
    );
  }
  (document.addEventListener(
    "play",
    (e) => {
      const E = e.target;
      E &&
        ["AUDIO", "VIDEO"].includes(String(E.tagName || "").toUpperCase()) &&
        N(
          E.closest?.(".sound-installation")
            ? E.matches?.("[data-sound-preview]")
              ? "soundField"
              : "soundInstrument"
            : "media",
          { title: o(E) },
        );
    },
    !0,
  ),
    document.addEventListener(
      "pause",
      (e) => {
        const E = e.target;
        E &&
          ["AUDIO", "VIDEO"].includes(String(E.tagName || "").toUpperCase()) &&
          N("mediaPaused", {});
      },
      !0,
    ),
    document.addEventListener(
      "ended",
      (e) => {
        const E = e.target;
        E &&
          ["AUDIO", "VIDEO"].includes(String(E.tagName || "").toUpperCase()) &&
          N("mediaEnded", {});
      },
      !0,
    ),
    window.addEventListener("jihanki:event", function (e) {
      const E = e.detail || {},
        t = E.detail || {};
      switch (E.type) {
        case "machine-booted":
          N("boot", t);
          break;
        case "category-opened":
          N("category", { category: t.category });
          break;
        case "memory-opened":
          N(t.receipt ? "dispense" : "record", { category: t.category });
          break;
        case "memory-dispensed":
          N("dispense", t);
          break;
        case "coin-accepted":
          N("credit", t);
          break;
        case "purchase-blocked":
        case "purchase-failed":
          N("purchaseBlocked", t);
          break;
        case "location-opened":
          N("location", t);
          break;
        case "museum-opened":
          N("collection", { tab: t.tab });
          break;
        case "museum-keep-changed":
          N("collection", { tab: t.kept ? "SAVED WORKS" : "WORK REMOVED" });
          break;
        case "museum-shelf-created":
          N("collection", { tab: "NEW SHELF" });
          break;
        case "museum-shelf-item-added":
          N("collection", { tab: "SHELF UPDATED" });
          break;
        case "ambient-muted":
          N("soundMuted");
          break;
        case "ambient-unmuted":
          N("soundEnabled");
          break;
        case "sound-source-selected":
          N("soundField", t);
          break;
        case "sound-weave-started":
          N("soundInstrument", t);
          break;
        case "sound-trace-saved":
          N("soundTrace", t);
          break;
        case "game-dialog-opened":
          N("gameDialog", t);
          break;
        case "game-dialog-closed":
          N("gameScene", { scene: "cabinet-forecourt" });
          break;
        case "receipt-download-started":
        case "receipt-print-dialog-opened":
          N("receipt");
          break;
        case "maintenance-opened":
          N("maintenance");
          break;
        case "maintenance-closed":
          N("maintenanceClosed");
          break;
        case "field-impression-awarded":
          N("fieldImpression");
      }
    }),
    (window.JIHANKI_BOOT_STATUS = Object.freeze({
      signal: N,
      flush: function () {
        if (!A) return "";
        const e = S();
        if (!e) return "";
        const E = A.line || O(A.context, A.detail);
        return ((e.textContent = E), E);
      },
      homeLine: function (E) {
        if (A) {
          const e = A.line || O(A.context, A.detail);
          return ((A = null), e);
        }
        const t = e.slice(),
          a = n(E, "", 68);
        return (a && !t.includes(a) && t.push(a), I("home", t));
      },
      getState: () => ({ pendingContext: A?.context || null }),
    })));
})();
