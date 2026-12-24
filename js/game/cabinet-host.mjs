import {
  CABINET_GAME_ACTIONS as e,
  normalizeCabinetSlotCategory as t,
  resolveCabinetGameAction as a,
  resolveCabinetSlotEvidence as n,
  resolveCabinetTraceActions as o,
  resolveCabinetTraceLabel as i,
  resolveCabinetTraceSymbol as s,
} from "./action-map.mjs";
const r = document.getElementById("screen-content"),
  c = document.getElementById("products"),
  l = document.getElementById("artifact"),
  d = document.getElementById("artifact-content"),
  p = document.getElementById("artifact-close"),
  u = document.getElementById("machine-announcer"),
  m = document.getElementById("home-button"),
  E = document.getElementById("memory-button"),
  g = document.getElementById("game-action-buttons"),
  I = Array.from(g?.querySelectorAll("[data-game-control]") || []);
let A = null,
  T = null,
  N = !1,
  h = !1,
  v = null,
  O = "",
  S = null,
  R = null,
  b = null,
  C = null,
  f = [],
  y = [],
  L = null,
  H = null,
  D = null;
const w = Object.freeze([".crt-game", ".crt-game-main"]),
  M = new Map();
let U = null;
const K = window.JIHANKI_SHARED.escapeHTML;
const k = Object.freeze({
    aperture:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 5.5h15v13h-15zM8 8.5h8v7H8zM11 5.5v-2M13 18.5v2"/></svg>',
    photograph:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="4.5" width="17" height="15" rx="1"/><circle cx="9" cy="9.5" r="1.6"/><path d="m5 17 5.1-5 3.3 3 2.4-2 3.2 4"/></svg>',
    soundWaves:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 10h3l4-3v10l-4-3H4zM14 9c2 2 2 4 0 6M17 6c4 3 4 9 0 12"/></svg>',
    threshold:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 3.5v17M17 3.5v17M7 12h4M17 12h-4M11 8v8M13 8v8"/></svg>',
    status:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="4.5" width="17" height="15" rx=".6"/><path d="M7 15v-3M11 15V9M15 15v-5M19 15v-2M6 17h12"/></svg>',
    pocket:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 9.5h18l-2 10H5zM5 9.5l1.3-5h11.4L19 9.5M9 9.5v3h6v-3"/></svg>',
    notebook:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 4.5h11.5L19 7v13H5zM16.5 4.5V7H19M8 10h8M8 13h8M8 16h6M12 4.5v15.5"/></svg>',
    relay:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 7h14M7 12h10M9 17h6"/></svg>',
    pipe: '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 19V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2h2M14 14c1.3-1.3 2.7-1.3 4 0M13 17c2.1-2.2 4.9-2.2 7 0"/></svg>',
    pulseCycle:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6h3v5H3zM9 6h3v5H9zM15 6h3v5h-3zM20 7v3M3 16h15M15 13l3 3-3 3"/></svg>',
    slip: '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 3.5h8l4 4v8H7zM15 3.5v4h4M10 11h6M10 14h4M3.5 19h17"/></svg>',
    coolingFan:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="1.7"/><path d="M11 10c-2.7-1.2-3.4-4-1.4-5.7 1.7-1.5 4.7.2 3.9 3.2L12 11M14 12c1.2-2.7 4-3.4 5.7-1.4 1.5 1.7-.2 4.7-3.2 3.9L13 13M12 14c2.7 1.2 3.4 4 1.4 5.7-1.7 1.5-4.7-.2-3.9-3.2L11 13M10 12c-1.2 2.7-4 3.4-5.7 1.4-1.5-1.7.2-4.7 3.2-3.9L11 11"/></svg>',
    compare:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16M7 5v4M12 10v4M17 15v4"/></svg>',
    map: '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m4 6 5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14"/></svg>',
    bookmark:
      '<svg class="game-action-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 4.5h12v15l-6-4-6 4z"/></svg>',
  }),
  P = new MutationObserver(() => {
    (N && r && ((h = Boolean(r.querySelector(".crt-game"))), h || Ae()),
      q(),
      Y());
  }),
  B = new MutationObserver(() => {
    (l?.classList.contains("open") ? Te() : (v = null), q(), Y());
  });
function x() {
  const e = r?.querySelector(".crt-game-notice"),
    t = e?.querySelectorAll?.(".crt-game-notice-copy") || [];
  if (!e || t.length < 2) return;
  const a = Number(
      t[0].scrollWidth || t[0].getBoundingClientRect?.().width || 0,
    ),
    n = a > Number(e.clientWidth || 0) + 4;
  if ((e.classList.toggle("is-scrolling", n), n)) {
    const t = Math.max(12, Math.min(42, a / 22));
    e.style?.setProperty?.("--notice-duration", t + "s");
  } else e.style?.removeProperty?.("--notice-duration");
}
function _(e) {
  ((O = String(e || "")),
    u && (u.textContent = O),
    (function () {
      const e = r?.querySelector(".crt-game-notice"),
        t = e?.querySelectorAll?.(".crt-game-notice-copy") || [];
      e &&
        t.length &&
        (t.forEach((e) => {
          e.textContent = O;
        }),
        (e.title = O),
        x());
    })());
}
function V() {
  return ((C = A.getSnapshot()), C);
}
function J() {
  return Boolean(window.JIHANKI_MACHINE?.getState?.().maintenanceActive);
}
function G() {
  const e = V();
  return {
    sceneId: e.machineDisplay?.sceneId,
    currentPanel: b,
    panelReturnPanel: f.length ? f[f.length - 1] : null,
    focusedHotspotId: L,
    focusedRecordId: H,
    snapshot: e,
    world: T,
  };
}
function Y() {
  if (!g) return;
  const t = Boolean(A && N && h && !J() && !l?.classList.contains("open"));
  ((g.hidden = !t), g.setAttribute("aria-hidden", String(!t)));
  const n = t ? G() : null;
  I.forEach((o, i) => {
    const s = e[i],
      r = s && n ? a(s.id, n) : null,
      c = o.querySelector("[data-game-action-icon]"),
      l = o.querySelector("[data-game-action-label]"),
      d = g.querySelector(
        '[data-game-action-caption="' + o.dataset.gameControl + '"]',
      ),
      p = g.querySelector(
        '[data-game-action-description="' + o.dataset.gameControl + '"]',
      );
    (c && (c.innerHTML = (s && k[s.glyph]) || ""),
      l && (l.textContent = s ? s.label : ""),
      d && (d.textContent = s ? s.label : ""),
      p &&
        (p.textContent = s
          ? s.accessibleName.replace(s.label + " — ", "")
          : ""));
    const u = !t || !s || !r || "unavailable" === r.kind || "noop" === r.kind;
    ((o.disabled = u),
      s && d && p
        ? (o.setAttribute("aria-labelledby", d.id),
          o.setAttribute("aria-describedby", p.id),
          (o.title = r?.reason
            ? s.accessibleName + " / " + r.reason
            : s.accessibleName))
        : (o.removeAttribute("aria-labelledby"),
          o.removeAttribute("aria-describedby"),
          o.removeAttribute("title")));
  });
}
function F() {
  return Array.from(
    document.querySelectorAll?.("#products .product[data-category]") || [],
  );
}
function q() {
  const e = F(),
    t = Boolean(N && A && !J()),
    a = Boolean(t && h && !b);
  (c?.setAttribute("data-game-mode", String(t)),
    c?.setAttribute("data-game-active", String(a)));
  const n = a ? V().machineDisplay : null,
    r = n ? o(n) : [];
  e.forEach((e, n) => {
    const o = e.querySelector(".product-label"),
      c =
        e.dataset.originalProductLabel ||
        o?.textContent.trim() ||
        e.textContent.trim();
    e.dataset.originalProductLabel || (e.dataset.originalProductLabel = c);
    const l = e.dataset.originalAriaLabel || e.getAttribute("aria-label") || c;
    e.dataset.originalAriaLabel || (e.dataset.originalAriaLabel = l);
    const d =
      void 0 !== e.dataset.originalTitle
        ? e.dataset.originalTitle
        : e.title || "";
    if (
      (void 0 === e.dataset.originalTitle && (e.dataset.originalTitle = d),
      e.classList.toggle("is-game-trace-slot", a),
      e.classList.toggle("is-game-trace-return", t && !a),
      e.classList.remove("is-game-trace-empty"),
      e.classList.remove("is-game-trace-symbol"),
      e.removeAttribute("data-game-hotspot"),
      delete e.dataset.gameHotspot,
      !t)
    )
      return (
        o && (o.textContent = c),
        (e.disabled = !1),
        e.setAttribute("aria-label", l),
        void (e.title = d)
      );
    if (!a)
      return (
        o && (o.textContent = "RETURN TO YOUR TRACE"),
        (e.disabled = !1),
        e.setAttribute(
          "aria-label",
          "B" +
            (n + 1) +
            " / RETURN TO YOUR TRACE. Restore the same scene and keep your progress.",
        ),
        void (e.title = "RETURN TO YOUR TRACE")
      );
    const p = r[n] || null;
    if (!p)
      return (
        o && (o.textContent = "NO TRACE ACTION"),
        (e.disabled = !0),
        e.classList.add("is-game-trace-empty"),
        e.setAttribute(
          "aria-label",
          "B" + (n + 1) + " / No trace action is assigned in this scene.",
        ),
        void (e.title = "No trace action is available in this slot.")
      );
    const u = i(p),
      m = s(p);
    (o && (o.textContent = m || u),
      e.classList.toggle("is-game-trace-symbol", Boolean(m)),
      (e.dataset.gameHotspot = String(p.id)),
      (e.disabled = !1),
      e.setAttribute(
        "aria-label",
        (m ? m + " " + u : u) + " — B" + (n + 1) + " / " + String(p.label || u),
      ),
      (e.title = String(p.label || u)));
  });
}
function j() {
  if (!N || !D || h) return;
  const e = r?.querySelector(".archive");
  if (!e) return;
  const a = V(),
    o = F().find((e) => t(e.dataset.category) === D),
    i = o?.querySelector?.(".product-label")?.textContent || D.toUpperCase(),
    s = n(D, {
      archiveRecords: window.JIHANKI_ARCHIVE || [],
      snapshot: a,
      world: T,
      label: i,
    });
  let c = e.querySelector("[data-game-slot-evidence]");
  if (!c) {
    ((c = document.createElement("section")),
      (c.className = "crt-game-slot-evidence"),
      c.setAttribute("data-game-slot-evidence", ""),
      c.setAttribute("aria-label", "Archive slot investigation status"));
    const t = e.querySelector(".archive-group, .archive-item");
    t ? e.insertBefore(c, t) : e.append(c);
  }
  const l = s.sourceRecords
      .map(
        (e) =>
          '<li class="' +
          (e.read ? "is-read" : "is-unread") +
          '"><span>' +
          K(e.title) +
          "</span><strong>" +
          (e.read ? "READ" : "UNREAD") +
          "</strong></li>",
      )
      .join(""),
    d =
      '<div class="crt-game-slot-evidence__header"><span>SLOT / ' +
      K(s.label) +
      "</span><strong>" +
      (s.sourceCount ? "TRACE SOURCES" : "NO CURRENT GAME SOURCES") +
      "</strong></div><p>" +
      (s.sourceCount
        ? "Open a trace source below. Closing its record returns to this slot."
        : "This bay remains a normal archive selector; no current investigation uses its records.") +
      "</p>" +
      (l ? '<ul class="crt-game-slot-evidence__sources">' + l + "</ul>" : "");
  c.innerHTML !== d && (c.innerHTML = d);
  const p = new Map(s.sourceRecords.map((e) => [e.id, e]));
  (e.querySelectorAll(".archive-item[data-archive-id]").forEach((e) => {
    const t = p.get(String(e.dataset.archiveId)),
      a = e.querySelector("[data-game-evidence-status]");
    if (!t) return void a?.remove();
    const n = a || document.createElement("small");
    ((n.className = "archive-game-evidence"),
      n.setAttribute("data-game-evidence-status", ""));
    const o = t.read ? "TRACE SOURCE / READ" : "TRACE SOURCE / UNREAD";
    (n.textContent !== o && (n.textContent = o),
      a || e.append(n),
      e.classList.toggle("has-game-evidence", !0),
      e.classList.toggle("is-game-evidence-read", t.read));
  }),
    q());
}
function W(e) {
  return (
    (window.JIHANKI_ARCHIVE || []).find((t) => String(t.id) === String(e)) ||
    null
  );
}
function z() {
  return "machine-interior" === V().machineDisplay.sceneId ? "service" : "idle";
}
function X(e) {
  return {
    slip: (e.inventory || []).some((e) => "obj-carbon-slip" === e.id)
      ? e.flags?.["carbon-slip-seated"]
        ? "SEATED"
        : "IN POCKET / UNSEATED"
      : "NOT RETRIEVED",
    plate: (e.inspectedHotspotIds || []).includes("relay-plate")
      ? "MARKS INSPECTED"
      : "NOT INSPECTED",
    pipe: (e.heardHotspotIds || []).includes("return-pipe")
      ? "3 PULSES / PAUSE"
      : "NOT READ",
    relay: e.flags?.["cooling-relay-on"] ? "VIBRATING" : "IDLE",
    cycle: e.flags?.["three-pulse-cycle-selected"] ? "THREE / REST" : "STEADY",
  };
}
function Q(e, t, a, n) {
  const o = window.JIHANKI_MACHINE?.openGameDialog?.({
    id: e,
    title: t,
    content: a,
    returnFocus: n,
  });
  if (!o?.accepted) {
    const e = String(o?.reason || "dialog-unavailable"),
      t =
        "transaction-busy" === e
          ? "CAN'T OPEN THIS WINDOW WHILE AN ARCHIVE TRANSACTION IS PENDING. FINISH OR CANCEL IT FIRST."
          : "machine-in-service" === e
            ? "CAN'T OPEN THIS WINDOW WHILE THE MACHINE IS IN SERVICE."
            : "MACHINE WINDOW UNAVAILABLE / " +
              e.replace(/-/g, " ").toUpperCase();
    return ((O = t), _(t), !1);
  }
  return (Y(), !0);
}
function $(e) {
  const t = d?.querySelector("[data-game-dialog-status]");
  (t && (t.textContent = String(e || "")), _(e));
}
function Z(e) {
  const t = (V().inventory || []).find((t) => t.id === e);
  if (!t)
    return '<section class="game-dialog-panel game-pocket-detail"><p>THIS ITEM IS NO LONGER IN YOUR POCKET.</p></section>';
  const a = String(t.description || "No description available."),
    n = String(t.inspectText || ""),
    o = new Set(Array.isArray(t.useTargets) ? t.useTargets : []),
    i = (T?.scenes || []).flatMap((e) =>
      (e.spots || [])
        .filter((e) => o.has(e.id))
        .map((t) => ({ scene: e.title, label: t.label })),
    ),
    s = (Array.isArray(t.sourceRecordIds) ? t.sourceRecordIds : [])
      .map(W)
      .filter(Boolean),
    r = i.length
      ? '<section class="game-pocket-section"><h3>WHERE IT CAN BE USED</h3><ul>' +
        i
          .map(
            (e) =>
              "<li><strong>" +
              K(e.scene) +
              "</strong><span>" +
              K(e.label) +
              "</span></li>",
          )
          .join("") +
        "</ul></section>"
      : "",
    c = s.length
      ? '<section class="game-pocket-section"><h3>LINKED ARCHIVE RECORDS</h3><ul>' +
        s.map((e) => "<li>" + K(e.title || e.id) + "</li>").join("") +
        "</ul></section>"
      : "",
    l =
      n && n !== a
        ? '<section class="game-pocket-section"><h3>INSPECTION DETAILS</h3><p>' +
          K(n) +
          "</p></section>"
        : "";
  return (
    '<section class="game-dialog-panel game-pocket-detail" data-pocket-object="' +
    K(t.id) +
    '"><p class="game-pocket-kicker">GAME OBJECT / ' +
    K(String(t.truthLayer || "fictional").toUpperCase()) +
    '</p><h2 class="game-pocket-title">' +
    K(t.name) +
    '</h2><p class="game-pocket-description">' +
    K(a) +
    '</p><dl class="game-pocket-facts"><div><dt>TYPE</dt><dd>' +
    K(t.kind || "OBJECT") +
    "</dd></div><div><dt>STATUS</dt><dd>IN POCKET</dd></div></dl>" +
    l +
    r +
    c +
    '<p class="game-pocket-boundary">This item belongs to your game save. It does not alter canonical archive records, archive Collection or transaction receipts.</p></section>'
  );
}
function ee(e, t = !1) {
  const a = String(e.text || ""),
    n = t && a.length > 180 ? a.slice(0, 177).trimEnd() + "…" : a,
    o = Array.isArray(e.sourceRecordIds)
      ? [...new Set(e.sourceRecordIds.map(String))].map(W).filter(Boolean)
      : [],
    i = o.length
      ? '<div class="crt-game-notebook-sources"><span class="crt-game-notebook-sources-label">SOURCE RECORDS</span><div class="crt-game-notebook-source-list">' +
        o
          .map((e) => {
            const t = String(e.title || e.id);
            return (
              '<button type="button" class="crt-game-notebook-source" data-game-notebook-source="' +
              K(e.id) +
              '" title="' +
              K(e.id) +
              '" aria-label="Open canonical archive source: ' +
              K(t) +
              '">' +
              K(t) +
              "</button>"
            );
          })
          .join("") +
        "</div></div>"
      : "";
  return (
    '<li><div class="crt-game-list-heading"><strong>' +
    K(String(e.truthLayer || "INTERPRETIVE").toUpperCase()) +
    "</strong></div><p>" +
    K(n) +
    "</p>" +
    i +
    "</li>"
  );
}
function te() {
  const e = (V().notebookEntries || []).slice().reverse();
  return (
    '<section class="game-dialog-panel"><p>This notebook stores discoveries from the game and notes you add here. It does not change archive records or receipts. These entries stay in your game save and are never uploaded or added to canonical Notes.</p><ul class="crt-game-list">' +
    (e.length
      ? e.map((e) => ee(e, !1)).join("")
      : '<li class="crt-game-empty-item">NO ENTRIES YET.</li>') +
    "</ul></section>"
  );
}
function ae() {
  if (A)
    try {
      const e = A.exportSave(),
        t = new Blob([e], { type: "application/json" }),
        a = URL.createObjectURL(t),
        n = document.createElement("a");
      ((n.href = a),
        (n.download = "jihanki-game-save.json"),
        n.click(),
        URL.revokeObjectURL(a),
        $(
          "GAME SAVE EXPORTED. MACHINE CREDITS, PURCHASE RECEIPTS AND YOUR ARCHIVE COLLECTION ARE NOT INCLUDED.",
        ),
        window.JIHANKI_BOOT_STATUS?.signal("gameSave", {
          operation: "EXPORTED",
        }));
    } catch (e) {
      $("EXPORT FAILED / THE GAME SAVE COULD NOT BE CREATED.");
    }
}
function ne() {
  le(b || "status");
  const e = r?.querySelector('[data-game-dialog="save-tools"]');
  e?.focus?.();
}
function oe() {
  if (!A) return;
  if (
    !window.confirm(
      "Reset your Cabinet Yard progress only? Your archive collection, receipts and credits will remain unchanged.",
    )
  )
    return;
  const e = A.reset();
  if (!e.accepted)
    return void $(
      "RESET NOT AVAILABLE / " +
        String(e.reason || "UNKNOWN REASON").toUpperCase(),
    );
  ((S = null), (R = null));
  const t = window.JIHANKI_MACHINE?.closeGameDialog?.("game-save-tools");
  t?.accepted
    ? ((O =
        "GAME SAVE RESET. YOUR COLLECTION, RECEIPTS AND CREDITS ARE UNCHANGED."),
      window.JIHANKI_BOOT_STATUS?.signal("gameSave", { operation: "RESET" }),
      ne(),
      _(O))
    : $(
        "SAVE RESET, BUT THE WINDOW COULD NOT CLOSE. CLOSE IT TO RETURN TO THE GAME.",
      );
}
async function ie(e) {
  if (e && A)
    try {
      const t = await e.text(),
        a = A.importSave(t);
      if (!a.accepted)
        return void $(
          "IMPORT REJECTED / " +
            String(a.reason || "INVALID SAVE").toUpperCase(),
        );
      ((S = null), (R = null));
      const n = window.JIHANKI_MACHINE?.closeGameDialog?.("game-save-tools");
      if (!n?.accepted)
        return void $(
          "SAVE IMPORTED, BUT THE WINDOW COULD NOT CLOSE. CLOSE IT TO RETURN TO THE GAME.",
        );
      ((O = "GAME SAVE IMPORTED."),
        window.JIHANKI_BOOT_STATUS?.signal("gameSave", {
          operation: "IMPORTED",
        }),
        ne(),
        _(O));
    } catch (e) {
      $("IMPORT FAILED / FILE COULD NOT BE READ.");
    }
}
function se(e, t) {
  return (
    (e ? "panel:" + e : "scene") +
    ":" +
    String(t?.machineDisplay?.sceneId || "unknown")
  );
}
function re() {
  if (!r || !U) return;
  const e = {};
  for (const t of w) {
    const a = r.querySelector(t);
    a &&
      (e[t] = {
        top: Number(a.scrollTop) || 0,
        left: Number(a.scrollLeft) || 0,
      });
  }
  M.set(U, e);
}
function ce(e) {
  U = e;
  const t = M.get(e);
  if (r && t)
    for (const e of w) {
      const a = r.querySelector(e),
        n = t[e];
      a && n && ((a.scrollTop = n.top), (a.scrollLeft = n.left));
    }
}
function le(e) {
  if (!A || !r) return;
  re();
  const t = V();
  b = e || null;
  const n = se(b, t);
  let o;
  ((h = !0),
    (o =
      "pocket" === e
        ? (function () {
            const e = V().inventory || [];
            return (
              '<main class="crt-game crt-game-panel"><header class="crt-game-panel-header"><div><div class="crt-game-kicker">PERSONAL TOOLS</div><h2>POCKET</h2></div></header><p class="crt-game-panel-summary">Select an item to read its description and check where it can be used. Game items are separate from your archive collection and purchase receipts.</p><ul class="crt-game-list crt-game-pocket-list">' +
              (e.length
                ? e
                    .map((e) => {
                      const t = String(
                          e.description ||
                            e.inspectText ||
                            "No description available.",
                        ),
                        a =
                          t.length > 120 ? t.slice(0, 117).trimEnd() + "…" : t,
                        n = K(e.name);
                      return (
                        '<li class="crt-game-pocket-item"><div class="crt-game-list-heading"><strong>' +
                        n +
                        '</strong></div><p class="crt-game-item-preview">' +
                        K(a) +
                        '</p><button type="button" class="crt-game-dialog-open crt-game-pocket-examine" data-game-dialog="pocket-details" data-game-object="' +
                        K(e.id) +
                        '" aria-label="EXAMINE OBJECT: ' +
                        n +
                        '">EXAMINE OBJECT</button></li>'
                      );
                    })
                    .join("")
                : '<li class="crt-game-empty-item">YOUR POCKET IS EMPTY.</li>') +
              '</ul><button type="button" class="crt-game-back" data-game-return>BACK TO MACHINE DISPLAY</button></main>'
            );
          })()
        : "notebook" === e
          ? (function () {
              const e = V(),
                t = (e.notebookEntries || []).slice().reverse(),
                a = t.slice(0, 2),
                n = a.length
                  ? a.map((e) => ee(e, !0)).join("")
                  : '<li class="crt-game-empty-item">NO ENTRIES YET. GAME DISCOVERIES AND YOUR FIELD NOTES WILL APPEAR HERE.</li>',
                o = t.length
                  ? '<button type="button" class="crt-game-dialog-open" data-game-dialog="notebook-history">OPEN ALL FIELD NOTES</button>'
                  : "",
                i = !e.persistence?.readOnly,
                s = e.persistence?.available
                  ? "SAVED IN THIS BROWSER"
                  : "SESSION ONLY / CHANGES WILL NOT BE SAVED";
              return (
                '<main class="crt-game crt-game-panel"><header class="crt-game-panel-header"><div><div class="crt-game-kicker">PERSONAL TOOLS</div><h2>FIELD NOTEBOOK</h2></div></header><p class="crt-game-panel-summary">Recent game discoveries and notes you add. These entries stay in your game save and are not added to the archive.</p><ul class="crt-game-list">' +
                n +
                "</ul>" +
                o +
                (i
                  ? '<details class="crt-game-composer"><summary>ADD A FIELD IMPRESSION</summary><form class="crt-game-impression-form" data-game-impression-form><label for="crt-game-impression">FIELD IMPRESSION</label><p class="crt-game-impression-storage-status" id="crt-game-impression-storage">' +
                    s +
                    '</p><textarea id="crt-game-impression" name="impression" rows="3" maxlength="500" required aria-describedby="crt-game-impression-storage crt-game-impression-help" placeholder="What do you want to remember about this scene?"></textarea><p class="crt-game-impression-help" id="crt-game-impression-help">Up to 500 characters. This note stays in your game save; it is never uploaded or added to canonical Notes.</p><div class="crt-game-impression-actions"><button type="submit">SAVE FIELD IMPRESSION</button></div><p class="crt-game-impression-status" data-game-impression-status role="status" aria-live="polite"></p></form></details>'
                  : '<p class="crt-game-muted">THIS SAVE IS READ-ONLY. EXPORT IT BEFORE RESETTING TO KEEP A COPY.</p>') +
                '<button type="button" class="crt-game-back" data-game-notebook-return>' +
                (S ? "BACK TO NOTES ARCHIVE" : "BACK TO MACHINE DISPLAY") +
                "</button></main>"
              );
            })()
          : "status" === e
            ? (function () {
                const e = V(),
                  t = e.persistence?.readOnly
                    ? "READ-ONLY / SAVE FROM A NEWER VERSION"
                    : e.persistence?.available
                      ? "SAVED IN THIS BROWSER"
                      : "SESSION ONLY / CHANGES WILL NOT BE SAVED",
                  a =
                    "legacy-save-preserved" === e.persistence?.loadWarning
                      ? '<p class="crt-game-panel-summary" role="status">A previous game save was found, but it could not be safely imported. Its original browser data has been left unchanged; this session starts separately.</p>'
                      : "recovery-available" === e.persistence?.loadWarning
                        ? '<p class="crt-game-panel-summary" role="status">A previous game recovery copy is available. It has not been overwritten.</p>'
                        : String(e.persistence?.loadedFrom || "").startsWith(
                              "legacy-",
                            )
                          ? '<p class="crt-game-panel-summary" role="status">Previous game progress was imported. The original save has been retained as a local rollback copy.</p>'
                          : "";
                return (
                  '<main class="crt-game crt-game-panel"><header class="crt-game-panel-header"><div><div class="crt-game-kicker">PERSONAL TOOLS</div><h2>SAVE / STATUS</h2></div></header><p class="crt-game-panel-state" role="status">' +
                  K(t) +
                  '</p><p class="crt-game-panel-summary">Your game progress is saved in this browser. It is separate from archive records, your collection and purchase receipts.</p>' +
                  a +
                  '<button type="button" class="crt-game-dialog-open" data-game-dialog="save-tools">BACKUP / IMPORT / RESET</button><button type="button" class="crt-game-back" data-game-return>BACK TO MACHINE DISPLAY</button></main>'
                );
              })()
            : "context" === e
              ? (function () {
                  const e = V(),
                    t = e.machineDisplay?.sceneId,
                    n = a("context", {
                      sceneId: t,
                      currentPanel: null,
                      snapshot: e,
                      world: T,
                    }),
                    o = [
                      ["pocket", "POCKET", "Inspect carried objects"],
                      [
                        "notebook",
                        "FIELD NOTEBOOK",
                        "Record discoveries and impressions",
                      ],
                      [
                        "status",
                        "SAVE / STATUS",
                        "Manage and back up game progress",
                      ],
                    ]
                      .map(
                        ([e, t, a]) =>
                          '<button type="button" class="crt-game-context-card" data-game-panel="' +
                          e +
                          '"><strong>' +
                          t +
                          "</strong><span>" +
                          a +
                          "</span></button>",
                      )
                      .join(""),
                    i = (n.tools || [])
                      .map(
                        (e) =>
                          '<button type="button" class="crt-game-context-tool" data-game-hotspot="' +
                          K(e.target) +
                          '"' +
                          (e.disabled ? " disabled" : "") +
                          "><strong>" +
                          K(e.label) +
                          "</strong><span>" +
                          K(
                            e.reason ||
                              e.accessibleName ||
                              "Use this machine-world control",
                          ) +
                          "</span></button>",
                      )
                      .join(""),
                    s = i
                      ? '<section class="crt-game-context-section"><h3>RETURN CHANNEL / MACHINE TOOLS</h3><div class="crt-game-context-tools">' +
                        i +
                        "</div></section>"
                      : "";
                  return (
                    '<main class="crt-game crt-game-panel crt-game-context" aria-label="Cabinet context"><header class="crt-game-panel-header"><div><div class="crt-game-kicker">MACHINE / CONTEXT</div><h2>CONTEXT</h2></div><span class="crt-game-panel-state">' +
                    K(e.machineDisplay?.title || "CURRENT SCENE") +
                    '</span></header><p class="crt-game-panel-summary">Personal tools and machine operations for this scene.</p><section class="crt-game-context-section"><h3>PERSONAL TOOLS</h3><div class="crt-game-context-utilities">' +
                    o +
                    "</div></section>" +
                    s +
                    "</main>"
                  );
                })()
              : (function () {
                  const e = V(),
                    t = e.machineDisplay,
                    a = "machine-interior" === t.sceneId,
                    n = "memory-weave" === t.sceneId,
                    o = n
                      ? "crt-memory-weave"
                      : a
                        ? "crt-return-channel"
                        : "crt-yard",
                    i = String(t.truthLayer || "fictional").toUpperCase(),
                    s = String(t.description || "").trim(),
                    r = K(t.title || "CABINET YARD"),
                    c = K(t.subtitle || t.layer || "CRT TRACE"),
                    l = e.currentScene?.orientation || s,
                    d = n
                      ? (function (e) {
                          if ("memory-weave" !== e.machineDisplay?.sceneId)
                            return "";
                          const t = new Set(e.viewedArchiveRecordIds || []),
                            a = new Set(e.confirmedArchiveConnectionIds || []);
                          return (
                            '<section class="crt-game-thread-state" aria-label="Archive relationships"><div class="crt-game-thread-summary"><strong>UNO-MISAKI / RELATIONSHIPS</strong></div><ul>' +
                            (T?.archiveConnections || [])
                              .map((e) => {
                                const n = (e.endpointRecordIds || []).map(
                                    (e) => {
                                      const t = W(e);
                                      return {
                                        id: e,
                                        title: String(t?.title || e),
                                      };
                                    },
                                  ),
                                  o =
                                    n.length > 0 && n.every((e) => t.has(e.id)),
                                  i = a.has(e.id),
                                  s = i
                                    ? "PRESERVED IN NOTEBOOK"
                                    : o
                                      ? "READY TO PRESERVE"
                                      : "AVAILABLE TO EXPLORE",
                                  r = n
                                    .map(
                                      (e) =>
                                        '<span class="crt-game-thread-source" data-archive-source-id="' +
                                        K(e.id) +
                                        '">' +
                                        K(e.title) +
                                        "</span>",
                                    )
                                    .join(
                                      '<span class="crt-game-thread-source-separator" aria-hidden="true"> · </span>',
                                    );
                                return (
                                  '<li class="crt-game-thread-row' +
                                  (i ? " is-connected" : "") +
                                  '" data-connection-id="' +
                                  K(e.id) +
                                  '"><div class="crt-game-thread-row-heading"><strong>' +
                                  K(e.title || e.id) +
                                  '</strong><span class="crt-game-thread-status">' +
                                  K(s) +
                                  '</span></div><p class="crt-game-thread-claim"><strong>CLAIM</strong><span>' +
                                  K(e.claimText || e.title || e.id) +
                                  '</span></p><p class="crt-game-thread-sources"><strong>SOURCES</strong><span>' +
                                  r +
                                  '</span></p><p class="crt-game-thread-limitation"><strong>LIMIT</strong><span>' +
                                  K(e.limitationText || "") +
                                  "</span></p></li>"
                                );
                              })
                              .join("") +
                            "</ul><p>Choose either relationship first. Open its source records, then use COMPARE to preserve an evidence-linked Notebook note. The archive itself remains unchanged.</p></section>"
                          );
                        })(e)
                      : "";
                  return (
                    '<main class="crt-game crt-game-scene crt-game-shell' +
                    (n ? " crt-game-memory-weave" : "") +
                    '" aria-label="JIHANKI machine display / game-world state"><header class="crt-game-header"><span>JIHANKI / ' +
                    c +
                    '</span><span class="crt-game-system-status">' +
                    (n ? "ARCHIVE / DOCUMENTARY" : "MACHINE / FICTION") +
                    '</span></header><section class="crt-game-reader" aria-label="CRT reader / A2–A4"><section class="crt-game-main" aria-label="A2 and A3 / Expanded scene reader" tabindex="0"><div class="crt-game-heading"><span class="crt-game-kicker">' +
                    K(String(t.layer || "TRACE").toUpperCase()) +
                    " / " +
                    K(i) +
                    '</span><h1 title="' +
                    r +
                    '">' +
                    r +
                    '</h1></div><p class="crt-game-description crt-game-orientation-visible" title="' +
                    K(l || s) +
                    '">' +
                    K(l || s) +
                    '</p><section class="crt-game-stage ' +
                    o +
                    '" aria-label="Current scene"><div class="crt-game-stage-grid" aria-hidden="true"></div><span class="crt-game-stage-label" aria-hidden="true">' +
                    (n
                      ? "ARCHIVE / RELATIONSHIPS"
                      : a
                        ? "RETURN / INTERNAL"
                        : "SURFACE / YARD") +
                    '</span></section><section class="crt-game-preview-state" aria-label="Additional scene and relationship status"><p class="crt-game-preview-full-description">' +
                    K(s) +
                    "</p>" +
                    (function (e) {
                      if ("machine-interior" !== e.machineDisplay?.sceneId)
                        return "";
                      const t = X(e),
                        a = [
                          [
                            "SLIP",
                            t.slip,
                            "SEATED" === t.slip ? "complete" : "pending",
                          ],
                          [
                            "PLATE",
                            t.plate,
                            "MARKS INSPECTED" === t.plate
                              ? "complete"
                              : "pending",
                          ],
                          [
                            "PIPE",
                            t.pipe,
                            "3 PULSES / PAUSE" === t.pipe
                              ? "complete"
                              : "pending",
                          ],
                          [
                            "RELAY",
                            t.relay,
                            "VIBRATING" === t.relay ? "active" : "pending",
                          ],
                        ],
                        n = a.filter(
                          ([, , e]) => "complete" === e || "active" === e,
                        ).length,
                        o = "THREE / REST" === t.cycle;
                      return (
                        '<section class="crt-game-mechanism-state" aria-label="Return Channel mechanism state"><div class="crt-game-mechanism-heading"><span class="crt-game-mechanism-title">RETURN CHANNEL / STATUS</span><span class="crt-game-mechanism-progress">' +
                        n +
                        ' OF 4 READY</span></div><div class="crt-game-mechanism-list">' +
                        a
                          .map(
                            ([e, t, a], n) =>
                              '<div class="crt-game-mechanism-row is-' +
                              a +
                              '"><span class="crt-game-mechanism-index">0' +
                              (n + 1) +
                              '</span><span class="crt-game-mechanism-label">' +
                              K(e) +
                              '</span><span class="crt-game-mechanism-value">' +
                              K(t) +
                              '</span><span class="crt-game-mechanism-mark" aria-hidden="true">' +
                              ("complete" === a
                                ? "OK"
                                : "active" === a
                                  ? "ON"
                                  : "--") +
                              "</span></div>",
                          )
                          .join("") +
                        '</div><div class="crt-game-cycle-row"><span class="crt-game-cycle-label">CYCLE</span><span class="crt-game-cycle-option' +
                        (o ? "" : " is-selected") +
                        '">STEADY</span><span class="crt-game-cycle-divider">/</span><span class="crt-game-cycle-option' +
                        (o ? " is-selected" : "") +
                        '">THREE / REST</span></div></section>'
                      );
                    })(e) +
                    d +
                    '</section></section><footer class="crt-game-status" aria-label="Machine notice ticker"><p class="crt-game-notice" tabindex="0" role="status" aria-live="polite" title="' +
                    K(O || "SELECT A TRACE ACTION IN B1–B8.") +
                    '"><span class="crt-game-notice-track"><span class="crt-game-notice-copy">' +
                    K(O || "SELECT A TRACE ACTION IN B1–B8.") +
                    '</span><span class="crt-game-notice-copy" aria-hidden="true">' +
                    K(O || "SELECT A TRACE ACTION IN B1–B8.") +
                    "</span></span></p></footer></section></main>"
                  );
                })()),
    e && o.includes("</main>") && (o = o.replace("</main>", "</main>")),
    (r.innerHTML = o),
    x(),
    ce(n),
    e
      ? window.JIHANKI_BOOT_STATUS?.signal("gamePanel", { panel: e })
      : window.JIHANKI_BOOT_STATUS?.signal("gameScene", {
          scene: t.machineDisplay.sceneId,
        }),
    Y(),
    q(),
    window.JIHANKI_AUDIO &&
      ("pocket" === e || "notebook" === e || "status" === e
        ? window.JIHANKI_AUDIO.setState("collection")
        : window.JIHANKI_AUDIO.setState(z())));
}
function de(e) {
  ((D = null),
    (S = null),
    (R = null),
    (function () {
      if ("game" === window.JIHANKI_MACHINE?.getState?.().currentView)
        return !0;
      const e = window.JIHANKI_MACHINE?.enterGameMode?.();
      return (
        !!e?.accepted || (_("THE RETURN CHANNEL IS UNAVAILABLE RIGHT NOW."), !1)
      );
    })() && ((f = []), (y = []), e && (O = e), le()));
}
function pe() {
  const e = V().machineDisplay?.sceneId;
  return (
    {
      "cabinet-yard": "CABINET YARD",
      "machine-interior": "RETURN CHANNEL",
      "memory-weave": "MEMORY WEAVE",
    }[e] || "SAVED SCENE"
  );
}
function ue({
  kind: e,
  kicker: t,
  title: a,
  description: n,
  context: o,
  action: i,
  actionLabel: s,
  actionName: r,
}) {
  const c = document.createElement("section");
  ((c.className = "trace-navigation-panel"),
    (c.dataset.traceNavigation = e),
    c.setAttribute("aria-labelledby", "trace-navigation-title"));
  const l = document.createElement("div");
  l.className = "trace-navigation-panel__header";
  const d = document.createElement("span");
  ((d.className = "trace-navigation-panel__kicker"),
    (d.textContent = t),
    l.append(d));
  const p = document.createElement("span");
  ((p.className = "trace-navigation-panel__marker"),
    p.setAttribute("aria-hidden", "true"),
    (p.textContent = "JH / TRACE"),
    l.append(p));
  const u = document.createElement("h2");
  ((u.className = "trace-navigation-panel__title"),
    (u.id = "trace-navigation-title"),
    (u.textContent = a));
  const m = document.createElement("p");
  if (
    ((m.className = "trace-navigation-panel__copy"),
    (m.textContent = n),
    c.append(l, u, m),
    o)
  ) {
    const e = document.createElement("p");
    ((e.className = "trace-navigation-panel__context"),
      (e.textContent = o),
      c.append(e));
  }
  const E = document.createElement("div");
  E.className = "trace-navigation-panel__actions";
  const g = document.createElement("button");
  return (
    (g.type = "button"),
    (g.className = "trace-navigation-action"),
    (g.textContent = s),
    g.setAttribute("aria-label", r || s),
    "follow" === i || "back" === i || "notebook" === i || "slot" === i
      ? (g.dataset.gameTraceAction = i)
      : "back-to-trace" === i
        ? (g.dataset.backToTrace = "true")
        : "open-notebook" === i &&
          ((g.dataset.openGameNotebook = "true"),
          g.classList.add("trace-navigation-action--secondary")),
    E.append(g),
    c.append(E),
    c
  );
}
function me(e) {
  if (!e) return !1;
  let t = e.id ? document.getElementById(e.id) : null;
  if (!t && e.attribute && r?.querySelectorAll) {
    const a = r.querySelectorAll("[" + e.attribute + "]");
    t =
      Array.from(a).find((t) => {
        const a =
          t.getAttribute?.(e.attribute) ??
          ("data-game-panel" === e.attribute
            ? t.dataset?.gamePanel
            : t.dataset?.openGameNotebook);
        return String(a ?? "") === e.value;
      }) || null;
  }
  return (
    t || !1 === e.element?.isConnected || (t = e.element),
    !(
      !t ||
      t.disabled ||
      "function" != typeof t.focus ||
      (t.focus({ preventScroll: !0 }), 0)
    )
  );
}
function Ee(e) {
  function playOptionalInteractionCue(e) {
    const t = window.JIHANKI_AUDIO;
    t?.hasCue?.(e) && t.eventCue?.(e);
  }
  const t = V(),
    a = b,
    n = t.machineDisplay,
    o = (n.hotspots || []).find((t) => t.id === e);
  if (!o) return;
  if (((L = e), "pickup-tray" === o.id))
    return (
      _(
        "A PAPER SLIP IS WAITING AT PICKUP. PRESS MEMORY / PICK UP TO RETRIEVE IT.",
      ),
      window.JIHANKI_BOOT_STATUS?.signal("gameHint"),
      void E?.focus()
    );
  o.archiveRecordId && (H = String(o.archiveRecordId));
  const i = A.performAction(e);
  if (!i.accepted)
    return (
      (O =
        "connection-evidence-not-reviewed" === i.reason
          ? o.incompleteText ||
            "OPEN THE REQUIRED SOURCE RECORDS BEFORE CONNECTING THIS THREAD."
          : "quest-conditions-not-met" === i.reason &&
              "three-cut-marks" === o.id
            ? (function (e) {
                const t = X(e),
                  a = [];
                return (
                  "NOT RETRIEVED" === t.slip
                    ? a.push("retrieve the Carbon Slip with MEMORY / PICK UP")
                    : "SEATED" !== t.slip &&
                      a.push("seat the Carbon Slip in the slot"),
                  "MARKS INSPECTED" !== t.plate &&
                    a.push("inspect the relay plate"),
                  "3 PULSES / PAUSE" !== t.pipe &&
                    a.push(
                      "read the pipe's three-pulse / pause clue with LISTEN",
                    ),
                  "VIBRATING" !== t.relay &&
                    a.push("operate the cooling relay until it is vibrating"),
                  a.length
                    ? "NOT READY TO COMPARE / " + a.join(" · ") + "."
                    : "READY TO COMPARE / SELECT THE CYCLE: STEADY OR THREE / REST."
                );
              })(t)
            : "quest-conditions-not-met" === i.reason
              ? o.incompleteText ||
                "THE THREE-MARK COMPARISON IS NOT READY YET."
              : o.missingObjectText ||
                "ACTION NOT COMPLETED. CHECK THE OBJECT OR SCENE."),
      le(a),
      void window.JIHANKI_BOOT_STATUS?.signal("gameHint")
    );
  if ("connect" === o.action && i.result?.alreadyConnected !== true) {
    const cue = {
      "uno-misaki-two-views": "memoryResonance",
      "uno-misaki-field-to-work": "metallicBellCluster",
    }[String(i.result?.connectionId || "")];
    cue && playOptionalInteractionCue(cue);
  }
  if ("archive-record" === o.action) {
    const e = W(o.archiveRecordId || i.result?.recordId);
    if (e && window.JIHANKI_MACHINE?.openItem)
      return (
        (O =
          "OPENING ARCHIVE RECORD / " + String(e.title || e.id).toUpperCase()),
        void window.JIHANKI_MACHINE.openItem(e)
      );
  }
  if ("operate" === o.action && o.flagId) {
    const acceptedFlagValue = Boolean(V().flags?.[o.flagId]);
    O = acceptedFlagValue
      ? o.onText || o.response || "RELAY OPERATED."
      : o.offText || o.response || "RELAY RETURNED TO IDLE.";
    window.JIHANKI_AUDIO?.sfx?.("button");
    "cooling-switch" === o.id &&
      acceptedFlagValue &&
      playOptionalInteractionCue("electricalHum");
  } else O = i.result?.response || o.response || "MACHINE RESPONSE RECORDED.";
  const s = V().machineDisplay?.sceneId,
    r = s !== n.sceneId;
  (r && ((f = []), (y = [])),
    le(r ? null : a),
    window.JIHANKI_BOOT_STATUS?.signal("gameAction", {
      action: o.shortLabel || o.label || o.id,
    }));
}
function ge(e, t) {
  return !(
    !e ||
    e === b ||
    (f.push(b),
    y.push(
      (function (e) {
        if (!e) return null;
        const t = { element: e };
        e.id && (t.id = String(e.id));
        const a = e.getAttribute?.("data-game-panel") ?? e.dataset?.gamePanel;
        if (null != a)
          ((t.attribute = "data-game-panel"), (t.value = String(a)));
        else {
          const a =
            e.getAttribute?.("data-open-game-notebook") ??
            e.dataset?.openGameNotebook;
          null != a &&
            ((t.attribute = "data-open-game-notebook"), (t.value = String(a)));
        }
        return t;
      })(t),
    ),
    le(e),
    (function () {
      const e = r?.querySelector?.(".crt-game-panel-header h2");
      e && (e.setAttribute("tabindex", "-1"), e.focus({ preventScroll: !0 }));
    })(),
    0)
  );
}
function Ie() {
  const e = f.length ? f.pop() : null,
    t = y.length ? y.pop() : null;
  return ("notebook" === b && ((S = null), (R = null)), le(e), me(t), !0);
}
function Ae() {
  if (r.querySelector(".crt-game")) return ((h = !0), (D = null), void q());
  ((h = !1), (b = null));
  const e = window.JIHANKI_MACHINE?.getState?.();
  ((D = N && e?.activeCategory ? t(e.activeCategory) : null),
    (function () {
      if (!N || !r || h || J()) return;
      if (r.querySelector("[data-back-to-trace]")) return;
      const e = pe(),
        t = ue({
          kind: "archive-list-return",
          kicker: "MACHINE / ACTIVE TRACE",
          title: "RETURN TO YOUR TRACE",
          description:
            "Archive browsing is temporary. Your saved scene remains open in the machine.",
          context: "CURRENT SCENE / " + e,
          action: "back-to-trace",
          actionLabel: "BACK TO TRACE",
          actionName: "Back to the active game trace at " + e,
        }),
        a = window.JIHANKI_MACHINE?.getState?.();
      if ("text-index" === a?.activeCategory || "notes" === a?.activeCategory) {
        const e = document.createElement("button");
        ((e.type = "button"),
          (e.className =
            "trace-navigation-action trace-navigation-action--secondary"),
          (e.dataset.openGameNotebook = "true"),
          (e.textContent = "GAME FIELD NOTEBOOK"),
          e.setAttribute("aria-label", "Open the game Field Notebook"),
          t.querySelector(".trace-navigation-panel__actions")?.append(e));
      }
      const n = r.querySelector(".archive");
      if (n) {
        const e = n.querySelector(".archive-group, .archive-item");
        e ? n.insertBefore(t, e) : n.append(t);
      } else r.append(t);
    })(),
    j());
}
function Te() {
  if (!l || !l.classList.contains("open") || !v) return;
  const e = d?.querySelector(".artifact-actions");
  if (!e || d.querySelector("[data-trace-navigation]")) return;
  if (!N && "photo-02" !== v) return;
  const t = N && "notebook" === b,
    a = pe(),
    n = ue(
      N
        ? t
          ? {
              kind: "notebook-return",
              kicker: "FIELD NOTEBOOK / SOURCE RETURN",
              title: "RETURN TO THE FIELD NOTEBOOK",
              description:
                "You opened this source from a saved discovery. Return to the same Notebook entry and its source list.",
              context: "RETURN TARGET / FIELD NOTEBOOK",
              action: "notebook",
              actionLabel: "BACK TO FIELD NOTEBOOK",
              actionName:
                "Back to the Field Notebook and restore the saved entry context",
            }
          : {
              kind: "archive-return",
              kicker: "GAME / TEMPORARY ARCHIVE VIEW",
              title: "RETURN TO YOUR TRACE",
              description:
                "This archive record is open temporarily. Your current scene remains saved; return without losing your place.",
              context: "SAVED POSITION / " + a,
              action: "back",
              actionLabel: "BACK TO TRACE",
              actionName: "Return to your saved game scene, " + a,
            }
        : {
            kind: "entry",
            kicker: "ARCHIVE / FICTIONAL TRACE",
            title: "RETURN CHANNEL",
            description:
              "This documentary photograph remains part of the archive. Follow its associated fictional trace into the machine's interior.",
            context: "SOURCE RECORD / PHOTO-02",
            action: "follow",
            actionLabel: "FOLLOW RETURN TRACE",
            actionName:
              "Follow the fictional Return Channel trace from archive record photo-02",
          },
    ),
    o = d.querySelector(".artifact-meta");
  o?.parentNode
    ? o.insertAdjacentElement("afterend", n)
    : e.parentNode.insertBefore(n, e);
}
function Ne(e) {
  const t = W(e?.dataset.gameNotebookSource || "");
  return t
    ? !N || "notebook" !== b || J()
      ? (_("THE FIELD NOTEBOOK SOURCE CANNOT BE OPENED RIGHT NOW."), !1)
      : (_("OPENING NOTEBOOK SOURCE / " + String(t.title || t.id) + "."),
        window.JIHANKI_MACHINE?.openItem?.(t),
        !0)
    : (_("THIS NOTEBOOK SOURCE IS NO LONGER AVAILABLE IN THE ARCHIVE."), !1);
}
function he(e) {
  (window.JIHANKI_BOOT_STATUS?.signal("gameExit"), re());
  const t = {
    gameMode: N,
    gameViewDisplayed: h,
    currentArchiveSlotCategory: D,
    currentRecordId: v,
    currentPanel: b,
    panelHistory: f,
    panelFocusHistory: y,
    focusedHotspotId: L,
    notebookReturnMarkup: S,
    notebookReturnPanel: R,
    activeGameScrollKey: U,
  };
  ((N = !1),
    (h = !1),
    (D = null),
    (v = null),
    (b = null),
    (f = []),
    (y = []),
    (L = null),
    (S = null),
    (R = null),
    (U = null));
  const a = window.JIHANKI_MACHINE?.exitGameMode?.();
  if (!a?.accepted) {
    ((N = t.gameMode),
      (h = t.gameViewDisplayed),
      (D = t.currentArchiveSlotCategory),
      (v = t.currentRecordId),
      (b = t.currentPanel),
      (f = t.panelHistory),
      (y = t.panelFocusHistory),
      (L = t.focusedHotspotId),
      (S = t.notebookReturnMarkup),
      (R = t.notebookReturnPanel),
      (U = t.activeGameScrollKey));
    const n = String(a?.reason || "machine-transition-unavailable");
    return (
      window.JIHANKI_BOOT_STATUS?.signal("gameBlocked"),
      _(
        "transaction-busy" === n
          ? e +
              " TEMPORARILY UNAVAILABLE / FINISH OR CANCEL THE PENDING ARCHIVE TRANSACTION FIRST."
          : e + " EXIT FAILED / " + n.replace(/-/g, " ").toUpperCase(),
      ),
      !1
    );
  }
  (window.JIHANKI_AUDIO &&
    (window.JIHANKI_AUDIO.sfx("home"), window.JIHANKI_AUDIO.setState("idle")),
    q(),
    Y());
  const n = V().persistence || {};
  return (
    _(
      n.readOnly
        ? "GAME CLOSED / BACK AT JIHANKI HOME. SAVE IS READ-ONLY — EXISTING DATA WAS PRESERVED."
        : !0 === n.available
          ? "GAME CLOSED / BACK AT JIHANKI HOME. PROGRESS SAVED."
          : "GAME CLOSED / BACK AT JIHANKI HOME. SAVE UNAVAILABLE — PROGRESS MAY NOT SURVIVE RELOAD.",
    ),
    !0
  );
}
(window.addEventListener("jihanki:machine-notice", (e) => {
  const t = String(e.detail?.message || "").trim();
  t && _(t);
}),
  window.addEventListener("jihanki:event", (e) => {
    const t = e.detail;
    if ("memory-opened" === t?.type) {
      if (((v = String(t.detail?.itemId || "")), v && (H = v), N && A && v)) {
        const e = A.viewArchiveRecord(v);
        if (e.accepted && !e.result?.alreadyViewed) {
          const e = W(v);
          O = "EVIDENCE OPENED / " + String(e?.title || v).toUpperCase();
        }
        (Y(), q(), j());
      }
      queueMicrotask(Te);
    }
  }),
  d && B.observe(d, { childList: !0, subtree: !0 }),
  l &&
    (B.observe(l, { attributes: !0, attributeFilter: ["class"] }),
    l.addEventListener("transitionend", () => {
      l.classList.contains("open") || (v = null);
    })),
  g &&
    g.addEventListener(
      "click",
      (t) => {
        const n = t.target.closest("[data-game-control]");
        if (
          !n ||
          n.disabled ||
          !N ||
          !h ||
          J() ||
          l?.classList.contains("open")
        )
          return;
        (t.preventDefault(),
          t.stopImmediatePropagation(),
          window.JIHANKI_AUDIO &&
            (window.JIHANKI_AUDIO.start(), window.JIHANKI_AUDIO.sfx("button")));
        const o =
            Number(String(n.dataset.gameControl || "").replace("button_", "")) -
            1,
          i = e[o];
        i &&
          (function (e, t) {
            const n = a(e, G());
            if ("unavailable" === n.kind)
              return ((O = n.reason), _(O), Y(), !1);
            if ("noop" === n.kind) return !0;
            if ("hotspot" === n.kind) return (Ee(n.target), !0);
            if ("archive-record" === n.kind) {
              const e = W(n.recordId);
              return e && window.JIHANKI_MACHINE?.openItem
                ? ((H = String(e.id)),
                  _(
                    "FOLLOWING ARCHIVE RECORD / " +
                      String(e.title || e.id).toUpperCase() +
                      ".",
                  ),
                  window.JIHANKI_MACHINE.openItem(e),
                  !0)
                : (_("THE LINKED ARCHIVE RECORD IS NOT AVAILABLE."), !1);
            }
            if ("panel" === n.kind) return (ge(n.panel, t), !0);
            if ("return-panel" === n.kind || "return-scene" === n.kind)
              return (Ie(), !0);
            if ("locate" === n.kind) {
              const e = window.JIHANKI_MAP;
              if (!e?.render || !e?.bind)
                return (_("THE MEMORY MAP IS NOT AVAILABLE RIGHT NOW."), !1);
              const a = Q(
                "cabinet-locate-map",
                "MEMORY MAP / PLACES",
                e.render(n.mode || "geography"),
                t || I[4],
              );
              return (a && e.bind(d), a);
            }
            if ("preserve" === n.kind) {
              const e = window.JIHANKI_MUSEUM,
                t = W(n.recordId);
              if (!t || !e?.isKept || !e?.toggleKeep)
                return (
                  _("THE PERSONAL MUSEUM IS NOT AVAILABLE FOR THIS RECORD."),
                  !1
                );
              if (e.isKept(t.id))
                O =
                  "ALREADY PRESERVED / " +
                  String(t.title || t.id).toUpperCase();
              else {
                const a = e.toggleKeep(t.id);
                O = a
                  ? "PRESERVED IN YOUR MUSEUM / " +
                    String(t.title || t.id).toUpperCase()
                  : "THIS RECORD COULD NOT BE PRESERVED.";
              }
              return (_(O), le(b), !0);
            }
            _("THIS CABINET ACTION IS NOT AVAILABLE.");
          })(i.id, n);
      },
      !0,
    ),
  c &&
    c.addEventListener(
      "click",
      (e) => {
        const t = e.target.closest(".product[data-category]");
        if (!t || !N || !A || J()) return;
        if (l?.classList.contains("open")) return;
        if ((e.preventDefault(), e.stopImmediatePropagation(), !h || b))
          return void de("RETURN TO YOUR TRACE.");
        const a = String(t.dataset.gameHotspot || "");
        a
          ? (window.JIHANKI_AUDIO && window.JIHANKI_AUDIO.start(), Ee(a))
          : _("NO TRACE ACTION IS AVAILABLE IN THIS BAY.");
      },
      !0,
    ),
  r &&
    (P.observe(r, { childList: !0, subtree: !0 }),
    r.addEventListener(
      "click",
      (e) => {
        const t = e.target.closest("[data-game-notebook-source]"),
          a = e.target.closest("[data-game-hotspot]"),
          n = e.target.closest("[data-game-dialog]"),
          o = e.target.closest("[data-back-to-trace]"),
          i = e.target.closest("[data-open-game-notebook]"),
          s = e.target.closest("[data-game-panel]"),
          c = e.target.closest("[data-game-return]"),
          l = e.target.closest("[data-game-notebook-return]");
        if (t)
          return (e.preventDefault(), e.stopImmediatePropagation(), void Ne(t));
        if (n) {
          (e.preventDefault(), e.stopImmediatePropagation());
          const t = n.dataset.gameDialog;
          let a = {
            "notebook-history": [
              "field-notebook-history",
              "FIELD NOTEBOOK / FULL HISTORY",
              te(),
            ],
            "save-tools": [
              "game-save-tools",
              "GAME SAVE / BACKUP AND RECOVERY",
              '<section class="game-dialog-panel"><p>' +
                K(
                  "A game save contains game scenes, inventory, quest progress and Field Notebook entries. It does not include machine credits, purchase receipts or your archive collection.",
                ) +
                '</p><div class="crt-game-data-actions"><button type="button" data-game-export>EXPORT GAME SAVE</button><label class="crt-game-file-label">IMPORT GAME SAVE<input type="file" data-game-import accept="application/json,.json"></label><button type="button" data-game-reset>RESET GAME SAVE</button></div><p class="game-dialog-status" data-game-dialog-status role="status" aria-live="polite"></p></section>',
            ],
          }[t];
          if ("pocket-details" === t) {
            const e = String(n.dataset.gameObject || ""),
              t = (V().inventory || []).find((t) => t.id === e);
            if (!t) return void _("THAT ITEM IS NO LONGER IN YOUR POCKET.");
            a = [
              "pocket-object-details",
              "POCKET / " + String(t.name || "OBJECT").toUpperCase(),
              Z(e),
            ];
          }
          return void (a && Q(a[0], a[1], a[2], n));
        }
        if (a)
          return (
            e.preventDefault(),
            e.stopImmediatePropagation(),
            window.JIHANKI_AUDIO && window.JIHANKI_AUDIO.start(),
            void Ee(a.dataset.gameHotspot)
          );
        if (o)
          return (
            e.preventDefault(),
            e.stopImmediatePropagation(),
            void de("BACK IN THE SAME MACHINE SCENE.")
          );
        if (i)
          return (
            e.preventDefault(),
            e.stopImmediatePropagation(),
            (S = r.innerHTML),
            (R = b),
            void ge("notebook", i)
          );
        if (s)
          return (
            e.preventDefault(),
            e.stopImmediatePropagation(),
            (S = null),
            (R = null),
            void ge(s.dataset.gamePanel, s)
          );
        if (c)
          return (e.preventDefault(), e.stopImmediatePropagation(), void Ie());
        if (!l)
          return e.target.closest("[data-game-export]")
            ? (e.preventDefault(), e.stopImmediatePropagation(), void ae())
            : e.target.closest("[data-game-reset]")
              ? (e.preventDefault(), e.stopImmediatePropagation(), void oe())
              : void 0;
        if ((e.preventDefault(), e.stopImmediatePropagation(), S)) {
          const e = S,
            t = R,
            a = y.length ? y.pop() : null;
          (f.length && f.pop(), (S = null), (R = null), re());
          const n = se(t, V());
          ((r.innerHTML = e),
            Ae(),
            (h = Boolean(r.querySelector(".crt-game"))),
            (b = h ? t : null),
            ce(n),
            window.JIHANKI_AUDIO &&
              window.JIHANKI_AUDIO.setState(h ? z() : "browsing"),
            me(a));
        } else Ie();
      },
      !0,
    ),
    r.addEventListener(
      "submit",
      (e) => {
        if (!N || !h) return;
        const t = e.target.closest("[data-game-impression-form]");
        if (!t) return;
        (e.preventDefault(), e.stopImmediatePropagation());
        const a = t.querySelector('[name="impression"]'),
          n = A.recordImpression(a?.value || "");
        if (!n.accepted) {
          const e =
              "empty-impression" === n.reason
                ? "WRITE A SHORT OBSERVATION FIRST."
                : "impression-too-long" === n.reason
                  ? "KEEP THE FIELD IMPRESSION UNDER 500 CHARACTERS."
                  : "save-from-newer-version-read-only" === n.reason
                    ? "THIS SAVE IS READ-ONLY."
                    : "THE FIELD IMPRESSION COULD NOT BE RECORDED.",
            o = t.querySelector("[data-game-impression-status]");
          return (o && (o.textContent = e), _(e), void a?.focus());
        }
        ((O = n.result?.message || "FIELD IMPRESSION RECORDED."),
          le("notebook"),
          window.JIHANKI_BOOT_STATUS?.signal("gameNote"));
      },
      !0,
    ),
    r.addEventListener(
      "change",
      (e) => {
        if (!N) return;
        const t = e.target.closest("[data-game-import]");
        t && t.files?.[0] && (ie(t.files[0]), (t.value = ""));
      },
      !0,
    )),
  d &&
    (d.addEventListener(
      "click",
      (e) => {
        const t = e.target.closest("[data-game-notebook-source]"),
          a = e.target.closest("[data-game-trace-action]"),
          n = e.target.closest("[data-game-export]"),
          o = e.target.closest("[data-game-reset]");
        return t
          ? (e.preventDefault(), e.stopImmediatePropagation(), void Ne(t))
          : n
            ? (e.preventDefault(), e.stopImmediatePropagation(), void ae())
            : o
              ? (e.preventDefault(), e.stopImmediatePropagation(), void oe())
              : void (
                  a &&
                  (e.preventDefault(),
                  e.stopImmediatePropagation(),
                  (function (e) {
                    const t = D;
                    (l?.classList.contains("open") && p?.click(),
                      "follow" === e
                        ? (function () {
                            if (!A) return !1;
                            const e = window.JIHANKI_MACHINE?.enterGameMode?.();
                            e?.accepted
                              ? ((N = !0),
                                (D = null),
                                (f = []),
                                (y = []),
                                (L = null),
                                (H = "photo-02"),
                                (S = null),
                                (R = null),
                                (O = "SELECT A TRACE ACTION IN B1–B8."),
                                le())
                              : _("OPEN PHOTO AND SELECT FOLLOW RETURN TRACE.");
                          })()
                        : "notebook" === e
                          ? _("BACK IN THE FIELD NOTEBOOK.")
                          : "slot" === e && t
                            ? (window.JIHANKI_MACHINE?.showCategory?.(t),
                              _("BACK IN THE " + t.toUpperCase() + " SLOT."))
                            : de("BACK TO THE SAME MACHINE SCENE."));
                  })(a.dataset.gameTraceAction))
                );
      },
      !0,
    ),
    d.addEventListener(
      "change",
      (e) => {
        const t = e.target.closest("[data-game-import]");
        t &&
          t.files?.[0] &&
          (e.preventDefault(),
          e.stopImmediatePropagation(),
          ie(t.files[0]),
          (t.value = ""));
      },
      !0,
    )),
  m &&
    m.addEventListener(
      "click",
      (e) => {
        N &&
          !J() &&
          (e.preventDefault(), e.stopImmediatePropagation(), he("HOME"));
      },
      !0,
    ),
  E &&
    E.addEventListener(
      "click",
      (e) => {
        if (!N || !h || J()) return;
        const t = window.JIHANKI_MACHINE?.getState?.();
        if (t?.purchasePending || "pending" === t?.transaction?.status) return;
        const a = V(),
          n = a.machineDisplay.sceneId,
          o = (a.inventory || []).some((e) => "obj-carbon-slip" === e.id);
        if ("machine-interior" === n)
          return (
            e.preventDefault(),
            e.stopImmediatePropagation(),
            window.JIHANKI_AUDIO && window.JIHANKI_AUDIO.sfx("button"),
            void ge("pocket", E)
          );
        if ("cabinet-yard" !== n) return;
        if (o)
          return (
            e.preventDefault(),
            e.stopImmediatePropagation(),
            window.JIHANKI_AUDIO && window.JIHANKI_AUDIO.sfx("button"),
            void _("THE CARBON SLIP IS ALREADY IN YOUR POCKET.")
          );
        const i = (a.machineDisplay.hotspots || []).find(
          (e) => "pickup-tray" === e.id,
        );
        if (
          !i ||
          !(function (e = V()) {
            return (
              "cabinet-yard" === e.machineDisplay?.sceneId &&
              !(e.inventory || []).some((e) => "obj-carbon-slip" === e.id) &&
              (e.machineDisplay.hotspots || []).some(
                (e) => "pickup-tray" === e.id,
              )
            );
          })(a)
        )
          return;
        (e.preventDefault(),
          e.stopImmediatePropagation(),
          window.JIHANKI_AUDIO && window.JIHANKI_AUDIO.sfx("button"));
        const s = A.performAction("pickup-tray");
        s.accepted && !s.result?.alreadyCollected
          ? ((O = i.response || "CARBON SLIP RETRIEVED."),
            window.JIHANKI_AUDIO &&
              window.JIHANKI_AUDIO.eventSequence(["takeOff", "pickupClose"]),
            le())
          : ((O = "THE SLIP COULD NOT BE RETRIEVED. CHECK YOUR POCKET."), le());
      },
      !0,
    ),
  document.addEventListener(
    "keydown",
    (e) => {
      if (!N || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (
        ("ArrowLeft" !== e.key && "ArrowRight" !== e.key) ||
        J() ||
        t?.isContentEditable ||
        t?.closest?.('input, textarea, select, [contenteditable="true"]') ||
        !(function (e) {
          const t = e.target?.closest?.("#products .product[data-category]"),
            a = F().filter((e) => !e.disabled),
            n = a.indexOf(t);
          if (n < 0 || a.length < 2) return !1;
          const o =
            (n + ("ArrowRight" === e.key ? 1 : -1) + a.length) % a.length;
          return (
            e.preventDefault(),
            e.stopImmediatePropagation(),
            a[o].focus(),
            !0
          );
        })(e)
      ) {
        if (
          !l?.classList.contains("open") &&
          !J() &&
          !t?.isContentEditable &&
          !t?.closest?.('input, textarea, select, [contenteditable="true"]') &&
          /^[1-8]$/.test(e.key)
        ) {
          const t = I[Number(e.key) - 1];
          if (t && !t.disabled)
            return (
              e.preventDefault(),
              e.stopImmediatePropagation(),
              void t.click()
            );
        }
        if ("Escape" === e.key && h && !l?.classList.contains("open") && !J()) {
          if (
            (e.preventDefault(), e.stopImmediatePropagation(), b && f.length)
          ) {
            const e = f[f.length - 1],
              t = {
                pocket: "THE POCKET",
                notebook: "THE FIELD NOTEBOOK",
                status: "SAVE / STATUS",
                context: "MACHINE / CONTEXT",
              };
            return (
              Ie(),
              void _(
                b
                  ? "RETURNED TO " + (t[e] || "THE PREVIOUS PANEL") + "."
                  : "RETURNED TO THE GAME SCENE.",
              )
            );
          }
          he("ESCAPE");
        }
      }
    },
    !0,
  ),
  (async function () {
    if (r && window.JIHANKI_GAME_ENGINE)
      try {
        const e = await fetch(
          new URL("../../data/game/world.json", import.meta.url),
          { cache: "no-cache" },
        );
        if (!e.ok) throw new Error("world-definition-fetch-failed");
        ((T = await e.json()),
          (A = window.JIHANKI_GAME_ENGINE.create({
            world: T,
            objects: T.objects,
            quests: T.quests,
          })),
          (C = A.getSnapshot()),
          A.subscribe((e) => {
            C = e;
            const t = window.JIHANKI_MACHINE?.getState?.();
            h && !t?.activeGameDialogId && le(b);
          }));
      } catch (e) {
        _("THE RETURN CHANNEL COULD NOT BE OPENED. RETURN HOME AND TRY AGAIN.");
      }
  })());
