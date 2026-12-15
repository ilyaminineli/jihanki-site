import {
  validateWorld as e,
  createInitialState as t,
  applySpotAction as n,
  returnToCabinet as o,
  inspectInventoryObject as r,
  recordImpression as i,
  setGameSetting as a,
  getQuestProgress as s,
} from "./core.mjs";
import {
  loadSave as c,
  saveState as d,
  exportSave as l,
  importSave as p,
  resetSave as u,
  RECOVERY_KEY as h,
} from "./save.mjs";
const v = (e) => document.querySelector(e),
  g = new URL("../../data/game/world.json", import.meta.url),
  m = {
    start: v("#start-screen"),
    begin: v("#begin-game"),
    game: v("#game-interface"),
    stage: v("#scene-stage"),
    art: v("#scene-art"),
    hotspots: v("#hotspot-layer"),
    title: v("#scene-title"),
    subtitle: v("#scene-subtitle"),
    description: v("#scene-description"),
    layer: v("#scene-layer-label"),
    message: v("#interaction-message"),
    quest: v("#quest-status"),
    return: v("#return-cabinet"),
    wait: v("#wait-action"),
    mute: v("#mute-toggle"),
    motion: v("#motion-toggle"),
    inventoryToggle: v("#inventory-toggle"),
    notebookToggle: v("#notebook-toggle"),
    inventoryPanel: v("#inventory-panel"),
    notebookPanel: v("#notebook-panel"),
    inventoryList: v("#inventory-list"),
    notebookList: v("#notebook-list"),
    inventoryCount: v("#inventory-count"),
    notebookCount: v("#notebook-count"),
    noteForm: v("#field-note-form"),
    note: v("#field-note"),
    export: v("#export-save"),
    import: v("#import-save"),
    importFile: v("#import-file"),
    reset: v("#reset-save"),
    recordOverlay: v("#record-overlay"),
    recordBody: v("#record-panel-body"),
    recordClose: v("#record-close"),
  };
let f,
  b,
  y,
  w = [],
  I = !1,
  k = null,
  S = -1,
  A = !1,
  C = !0;
function E() {
  const e = new Map();
  return {
    getItem: (t) => (e.has(t) ? e.get(t) : null),
    setItem(t, n) {
      e.set(t, String(n));
    },
    removeItem(t) {
      e.delete(t);
    },
  };
}
function O(e) {
  m.message.textContent = String(e || "");
}
function T() {
  if (A)
    O(
      "A save from a newer version is preserved. This session is read-only; export it or explicitly reset this game before saving new progress.",
    );
  else
    try {
      b = d(y, b);
    } catch (e) {
      O(
        "This browser could not save the game. You can still explore, but progress may not survive a reload.",
      );
    }
}
function L(e, t, n) {
  const o = document.createElement(e);
  return (
    t && (o.className = t),
    void 0 !== n && (o.textContent = String(n)),
    o
  );
}
function x() {
  if (
    (m.inventoryList.replaceChildren(),
    (m.inventoryCount.textContent = String(b.inventoryObjectIds.length)),
    b.inventoryObjectIds.length)
  )
    for (const e of b.inventoryObjectIds) {
      const t = f.objects.find((t) => t.id === e);
      if (!t) continue;
      const n = L("article", "object-row");
      (n.append(L("strong", "", t.name)), n.append(L("p", "", t.description)));
      const o = L(
        "button",
        "",
        b.inspectedObjectIds.includes(e) ? "INSPECT AGAIN" : "INSPECT OBJECT",
      );
      ((o.type = "button"),
        o.addEventListener("click", () => {
          const t = r(b, e, f);
          ((b = t.state), T(), O(t.message), x());
        }),
        n.append(o),
        m.inventoryList.append(n));
    }
  else
    m.inventoryList.append(L("p", "empty-note", "Nothing is being carried."));
}
function N() {
  if (
    (m.notebookList.replaceChildren(),
    (m.notebookCount.textContent = String(b.notebookEntries.length)),
    b.notebookEntries.length)
  )
    for (const e of [...b.notebookEntries].reverse()) {
      const t = L("article", "notebook-entry");
      (t.append(
        L(
          "span",
          "entry-meta",
          e.type.toUpperCase() + " / " + e.truthLayer.toUpperCase(),
        ),
      ),
        t.append(L("p", "", e.text)),
        m.notebookList.append(t));
    }
  else
    m.notebookList.append(
      L(
        "p",
        "empty-note",
        "No field notes yet. Discoveries and short impressions will appear here.",
      ),
    );
}
function U() {
  const e = Boolean(window.JIHANKI_AUDIO?.isMuted?.());
  (m.mute.setAttribute("aria-pressed", String(e)),
    (m.mute.textContent = e ? "SOUND / OFF" : "SOUND / ON"),
    m.motion.setAttribute("aria-pressed", String(b.settings.reducedMotion)),
    (m.motion.textContent = b.settings.reducedMotion
      ? "MOTION / REDUCED"
      : "MOTION / ON"),
    document.body.classList.toggle("reduce-motion", b.settings.reducedMotion));
}
function j() {
  const e = f.scenes.find((e) => e.id === b.currentSceneId) || f.scenes[0];
  ((m.stage.dataset.scene = e.id),
    (m.title.textContent = e.title),
    (m.subtitle.textContent = e.subtitle || e.layer.toUpperCase()),
    (m.description.textContent = e.description),
    (m.layer.textContent =
      e.layer.toUpperCase() + " / " + e.truthLayer.toUpperCase()),
    (function (e) {
      if (
        (m.art.replaceChildren(),
        (m.art.dataset.environment = e.environment),
        "cabinet-forecourt" === e.environment)
      ) {
        const e = L("img", "cabinet-world-art");
        return (
          (e.src = "./assets/jihanki_main.png"),
          (e.alt =
            "The JIHANKI vending machine cabinet, forming the centre of the forecourt."),
          (e.draggable = !1),
          void m.art.append(e)
        );
      }
      const t = L("div", "channel-architecture");
      (t.append(
        L("div", "channel-relay"),
        L("div", "channel-pipe"),
        L("div", "channel-slot"),
      ),
        m.art.append(t));
    })(e),
    (function (e) {
      (m.hotspots.replaceChildren(),
        e.spots.forEach((e, t) => {
          const n = L("button", "game-hotspot");
          ((n.type = "button"),
            (n.style.left = e.position.x + "%"),
            (n.style.top = e.position.y + "%"),
            n.setAttribute("aria-label", e.label),
            (n.dataset.spotId = e.id),
            n.append(
              L("span", "hotspot-dot", "·"),
              L("span", "hotspot-label", e.label),
            ),
            n.addEventListener("click", () => P(e)),
            m.hotspots.append(n),
            t === S && (n.dataset.lastFocus = "true"));
        }),
        I &&
          S >= 0 &&
          m.hotspots.querySelectorAll("button.game-hotspot")[S]?.focus());
    })(e),
    (function () {
      const e = f.quests[0],
        t = s(f, b, e.id);
      t && "locked" !== t.status
        ? "complete" !== t.status
          ? (m.quest.textContent =
              "The Three Marks — " +
              t.completed +
              " of " +
              t.total +
              " traces noticed. Compare them when they make sense.")
          : (m.quest.textContent =
              "The Three Marks — recorded. A small rubbing is now in your pocket.")
        : (m.quest.textContent =
            "No task is required here. The internal channel can be explored at your own pace.");
    })(),
    x(),
    N(),
    U());
}
function D(e) {
  ((k = k === e ? null : e),
    (m.inventoryPanel.hidden = "inventory" !== k),
    (m.notebookPanel.hidden = "notebook" !== k),
    "inventory" === k && x(),
    "notebook" === k && N());
}
function R() {
  m.recordOverlay.hidden = !0;
  const e = [...m.hotspots.querySelectorAll("button.game-hotspot")];
  S >= 0 && e[S] ? e[S].focus() : m.return.focus();
}
function P(e) {
  const t = b.currentSceneId,
    o = "collect" === e.action && b.inventoryObjectIds.includes(e.objectId),
    r = n(b, e.id, f, w);
  b = r.state;
  const i = t !== b.currentSceneId;
  S = i
    ? 0
    : (f.scenes
        .find((e) => e.id === b.currentSceneId)
        ?.spots.findIndex((t) => t.id === e.id) ?? -1);
  const a = window.JIHANKI_AUDIO;
  (r.accepted && "operate" === e.action && a?.sfx?.("button"),
    r.accepted &&
      "pickup-tray" === e.id &&
      "collect" === e.action &&
      !o &&
      a?.eventSequence?.(["takeOff", "pickupClose"]),
    i &&
      a?.setState?.(
        "machine-interior" === b.currentSceneId ? "service" : "idle",
      ),
    T(),
    O(r.message),
    j(),
    r.effect?.archiveRecordId &&
      (function (e) {
        const t = w.find((t) => String(t.id) === String(e));
        if (!t)
          return void O(
            "The source record is not available in the current archive catalogue.",
          );
        (m.recordBody.replaceChildren(),
          m.recordBody.append(
            L("p", "record-meta", "DOCUMENTARY SOURCE / " + t.id),
          ));
        const n = L("h2", "", t.title || "Untitled archive record");
        if (
          ((n.id = "record-title"), m.recordBody.append(n), t.file || t.image)
        ) {
          const e = L("img");
          ((e.src = "./" + String(t.file || t.image).replace(/^\.?\//, "")),
            (e.alt = t.title || "Archive source image"),
            (e.loading = "lazy"),
            m.recordBody.append(e));
        }
        (m.recordBody.append(
          L(
            "p",
            "",
            t.description ||
              "No additional description is supplied in the catalogue.",
          ),
        ),
          m.recordBody.append(
            L(
              "p",
              "record-meta",
              "SOURCE ID RETAINED / ARCHIVE DATA IS NOT COPIED INTO GAME STATE",
            ),
          ),
          (m.recordOverlay.hidden = !1),
          m.recordClose.focus());
      })(r.effect.archiveRecordId),
    r.accepted &&
      "enter" === e.action &&
      (O(
        r.message +
          " " +
          (f.scenes.find((e) => e.id === b.currentSceneId)?.orientation || ""),
      ),
      j()));
}
function q() {
  const e = window.JIHANKI_AUDIO;
  if (!e?.toggleMute)
    return void O("The shared machine audio control is unavailable.");
  const t = e.toggleMute();
  (U(), O(t ? "Shared machine sound muted." : "Shared machine sound enabled."));
}
function H() {
  const e = a(b, "reducedMotion", !b.settings.reducedMotion);
  ((b = e.state),
    T(),
    U(),
    O(
      b.settings.reducedMotion
        ? "Reduced motion enabled."
        : "Standard motion enabled.",
    ));
}
function M() {
  const e = o(b, f);
  ((b = e.state),
    (S = 0),
    window.JIHANKI_AUDIO?.setState?.("idle"),
    T(),
    j(),
    O("Returned to the cabinet. The internal channel remains available."));
}
function J() {
  try {
    let e = l(b);
    if (A)
      try {
        const t = JSON.parse(y.getItem(h) || "null");
        "string" == typeof t?.raw && (e = t.raw);
      } catch (e) {}
    const t = new Blob([e], { type: "application/json;charset=utf-8" }),
      n = URL.createObjectURL(t),
      o = L("a");
    ((o.href = n),
      (o.download = A
        ? "jihanki-cabinet-forecourt-recovery-save.json"
        : "jihanki-cabinet-forecourt-save.json"),
      document.body.append(o),
      o.click(),
      o.remove(),
      URL.revokeObjectURL(n),
      O("A local save file was prepared for export."));
  } catch (e) {
    O("The save file could not be exported in this browser.");
  }
}
function B() {
  if (
    !window.confirm(
      "Reset only Cabinet Forecourt progress stored in this browser? Existing archive collection, receipts and archive preferences will not be changed.",
    )
  )
    return;
  const e = u(y, f);
  ((b = e.state),
    (A = !1),
    window.JIHANKI_AUDIO?.stop?.(),
    window.JIHANKI_AUDIO?.setState?.("idle"),
    (I = !1),
    (m.start.hidden = !1),
    (m.game.hidden = !0),
    R(),
    (k = null),
    (m.inventoryPanel.hidden = !0),
    (m.notebookPanel.hidden = !0),
    O(
      "This game's local progress has been reset. Archive data was not changed.",
    ),
    j());
}
function K(e) {
  const t = [...m.hotspots.querySelectorAll("button.game-hotspot")];
  if (!t.length) return;
  const n = t.indexOf(document.activeElement),
    o = n < 0 ? (e > 0 ? 0 : t.length - 1) : (n + e + t.length) % t.length;
  (t[o].focus(), (S = o));
}
(window.addEventListener("pagehide", () => window.JIHANKI_AUDIO?.stop?.(), {
  once: !0,
}),
  (async function () {
    try {
      const e = await fetch(g);
      if (!e.ok) throw new Error("World data request failed: " + e.status);
      f = await e.json();
    } catch (e) {
      return (
        m.start.replaceChildren(
          L("h1", "", "The forecourt could not be opened."),
        ),
        void m.start.append(
          L(
            "p",
            "start-copy",
            "World data could not be loaded. Check that this project is being served over HTTP.",
          ),
        )
      );
    }
    ((w = Array.isArray(window.JIHANKI_ARCHIVE) ? window.JIHANKI_ARCHIVE : []),
      window.JIHANKI_AUDIO?.setState?.("idle"));
    const t = e(f, w);
    if (t.length)
      return (
        m.start.replaceChildren(
          L("h1", "", "The world definition needs attention."),
        ),
        void m.start.append(L("p", "start-copy", t.join("; ")))
      );
    try {
      y = window.localStorage;
    } catch (e) {
      ((y = E()), (C = !1));
    }
    y || ((y = E()), (C = !1));
    let n = c(y, f);
    ("storage-unavailable" === n.warning &&
      ((y = E()), (C = !1), (n = { ...n, readOnly: !1 })),
      (b = n.state),
      (A = Boolean(n.readOnly)),
      m.begin.addEventListener("click", () => {
        ((I = !0),
          (m.start.hidden = !0),
          (m.game.hidden = !1),
          j(),
          (function () {
            const e = window.JIHANKI_AUDIO;
            e
              ? (e.setState?.(
                  "machine-interior" === b.currentSceneId ? "service" : "idle",
                ),
                e.start?.())
              : O(
                  "Ambient sound is unavailable. The exploration remains complete without it.",
                );
          })(),
          O("The cabinet is quiet. Select a detail, or simply wait."));
        const e = m.hotspots.querySelector("button.game-hotspot");
        e && e.focus();
      }),
      m.return.addEventListener("click", M),
      m.wait.addEventListener("click", () => {
        const e = f.scenes
          .find((e) => e.id === b.currentSceneId)
          .spots.find((e) => "wait" === e.action);
        e && P(e);
      }),
      m.mute.addEventListener("click", q),
      m.motion.addEventListener("click", H),
      m.inventoryToggle.addEventListener("click", () => D("inventory")),
      m.notebookToggle.addEventListener("click", () => D("notebook")),
      document.querySelectorAll("[data-close-panel]").forEach((e) =>
        e.addEventListener("click", () => {
          ((k = null),
            (m.inventoryPanel.hidden = !0),
            (m.notebookPanel.hidden = !0));
        }),
      ),
      m.noteForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const t = i(b, m.note.value);
        ((b = t.state),
          t.accepted && (m.note.value = ""),
          T(),
          N(),
          O(t.message));
      }),
      m.export.addEventListener("click", J),
      m.import.addEventListener("click", () => m.importFile.click()),
      m.importFile.addEventListener("change", async () => {
        try {
          await (async function (e) {
            if (!e) return;
            if (A)
              return void O(
                "A newer-version save is preserved. Reset this game explicitly before importing another save.",
              );
            const t = p(await e.text(), y, f);
            t.ok
              ? ((b = t.state),
                (A = !1),
                j(),
                O(
                  t.migrated
                    ? "Save imported and migrated to the current version."
                    : "Save imported.",
                ))
              : O(
                  "Save import was not accepted: " +
                    t.reason +
                    ". Your current game was left unchanged.",
                );
          })(m.importFile.files?.[0]);
        } catch (e) {
          O("The selected save file could not be read.");
        }
        m.importFile.value = "";
      }),
      m.reset.addEventListener("click", B),
      m.recordClose.addEventListener("click", R),
      m.recordOverlay.addEventListener("click", (e) => {
        e.target === m.recordOverlay && R();
      }),
      document.addEventListener("keydown", (e) => {
        if ("Escape" === e.key) {
          if (!m.recordOverlay.hidden) return void R();
          if (k)
            return (
              (k = null),
              (m.inventoryPanel.hidden = !0),
              void (m.notebookPanel.hidden = !0)
            );
          if (b.currentSceneId !== f.startingSceneId) return void M();
        }
        m.recordOverlay.hidden
          ? !I ||
            k ||
            /INPUT|TEXTAREA|SELECT/.test(
              document.activeElement?.tagName || "",
            ) ||
            (["arrowright", "arrowdown", "d", "s"].includes(e.key.toLowerCase())
              ? (e.preventDefault(), K(1))
              : ["arrowleft", "arrowup", "a", "w"].includes(
                  e.key.toLowerCase(),
                ) && (e.preventDefault(), K(-1)))
          : "Tab" === e.key && (e.preventDefault(), m.recordClose.focus());
      }),
      j(),
      "future-version" === n.warning
        ? O(
            "A save from a newer version has been preserved. This session is read-only until you export it or explicitly reset this game.",
          )
        : n.warning
          ? O(
              n.recovered
                ? "A damaged save was preserved; a usable backup or fresh game has been loaded."
                : "Browser storage is unavailable; progress may not persist.",
            )
          : "backup" === n.source && O("Recovered a previous local save."),
      C ||
        O(
          "Browser storage is unavailable. Progress in this session is temporary.",
        ));
  })());
