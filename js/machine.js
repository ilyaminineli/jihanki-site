!(function () {
  "use strict";
  const e = document.getElementById("screen-content"),
    t = document.getElementById("artifact"),
    a = document.getElementById("artifact-content"),
    n = document.getElementById("artifact-close"),
    o = t?.querySelector(".artifact-window"),
    i = document.getElementById("credit-display"),
    r = document.getElementById("machine-announcer"),
    s = (e) => window.JIHANKI_MARKDOWN.escape(e),
    c = () => window.JIHANKI_ARCHIVE_CATALOGUE,
    d = () => c()?.all?.() || window.JIHANKI_ARCHIVE || [],
    l = (e) => {
      const t = c()?.get?.(e) || d().find((t) => String(t.id) === String(e));
      if (t) return t;
      const a = window.JIHANKI_COLLECTION?.all().find(
        (t) => String(t.id) === String(e),
      );
      return a ? window.JIHANKI_COLLECTION.resolve(a) || a : null;
    },
    u = window.JIHANKI_INTERACTION;
  let I = u.createState(),
    p = I.credits,
    m = I.selectedId,
    A = null,
    w = null,
    E = I.view,
    N = null;
  function v() {
    document
      .querySelectorAll("#products .product[data-category]")
      .forEach((e) => {
        const t =
          "text-index" === e.dataset.category ? "notes" : e.dataset.category;
        e.setAttribute("aria-pressed", String(A === t));
      });
  }
  let g = 0,
    f = "overview",
    T = null,
    h = null,
    O = null;
  const S = window.JIHANKI_MACHINE_NAVIGATION.create({
      atlas: window.JIHANKI_ATLAS,
      getMachineView: () => E,
      isArtifactOpen: () => window.JIHANKI_ARTIFACT_WINDOW.isOpen(),
      captureMapSnapshot: () => window.JIHANKI_MAP?.snapshot?.(a) || null,
      getMachineScrollTop: () => o?.scrollTop || 0,
      getContentScrollTop: () => a.scrollTop || 0,
    }),
    b = window.JIHANKI_MACHINE_NAVIGATION_CONTROLLER.create({
      navigation: S,
      captureAtlasReturn: Y,
      resolveRecord: l,
      openRecord: ie,
      renderAtlas: B,
      notify: y,
      getMachineView: () => E,
      getArchiveRecords: () => window.JIHANKI_ARCHIVE || [],
      returnMap: Q,
      windowScroller: o,
      contentScroller: a,
      restoreMapSnapshot: (e) => window.JIHANKI_MAP?.restore?.(a, e),
      signalAtlasReturn: (e) =>
        window.JIHANKI_BOOT_STATUS?.signal("atlas", {
          view: e.view,
          returned: !0,
        }),
    }),
    C = window.JIHANKI_MACHINE_TRANSACTION_CONTROLLER.create({
      getLiveRecords: d,
      getInventory: () => window.JIHANKI_INVENTORY,
      transition: _,
      getCredits: () => p,
      isArtifactOpen: () => window.JIHANKI_ARTIFACT_WINDOW.isOpen(),
      refreshCredits: D,
      setLastDispensedId: (e) => {
        w = e;
      },
      createReceipt: (e) => window.JIHANKI_RECEIPTS.create(e),
      addToCollection: (e, t) => window.JIHANKI_COLLECTION.add(e, t),
      playDispenseSequence: () =>
        window.JIHANKI_AUDIO?.eventSequence?.([
          "ticket",
          "takeOff",
          "pickupClose",
        ]),
      recordEvent: (e, t) => window.JIHANKI_EVENTS.record(e, t),
      openItem: ie,
      feedbackBlocked: ({
        reason: e,
        item: t,
        stockStatus: a,
        artifactOpen: n,
      }) =>
        "no-credit" === e
          ? n
            ? (U("NO CREDIT — INSERT A COIN BEFORE DISPENSING"), M())
            : V("NO CREDIT", "INSERT A COIN FIRST", "ONE COIN / ONE ITEM")
          : "transaction-busy" === e
            ? k(
                "TRANSACTION IN PROGRESS",
                "PLEASE WAIT FOR THE CURRENT TRANSACTION",
                "NO CREDIT WAS TAKEN",
              )
            : "not-in-live-catalogue" === e
              ? k(
                  "ARCHIVED RECORD",
                  "NOT AVAILABLE FOR DISPENSING",
                  "TRANSACTION CANCELLED",
                )
              : k(
                  window.JIHANKI_INVENTORY.label(t),
                  window.JIHANKI_INVENTORY.message(t),
                  "ITEM NOT DISPENSED",
                ),
      feedbackFailure: () =>
        k(
          "TRANSACTION COULD NOT COMPLETE",
          "YOUR CREDIT HAS BEEN RETURNED",
          "PLEASE TRY AGAIN",
        ),
    }),
    R = window.JIHANKI_MACHINE_MAINTENANCE_CONTROLLER.create({
      now: () => Date.now(),
      setTimer: (e, t) => setTimeout(e, t),
      clearTimer: (e) => clearTimeout(e),
      isServiceActive: () => "service" === I.view,
      onSequenceArmed: () => {
        (V("SERVICE SEQUENCE READY", "HOLD / PICK UP", "INTERNAL SERVICE"),
          window.JIHANKI_EVENTS.record("service-sequence-armed", {}));
      },
      enterService: () => {
        ae();
        return (
          !!_("ENTER_SERVICE").accepted &&
          (window.JIHANKI_EVENTS.record("maintenance-opened", {}),
          window.JIHANKI_AUDIO.setState("service"),
          window.JIHANKI_AUDIO.sfx("home"),
          window.JIHANKI_MAINTENANCE.render("overview"),
          y("Internal service terminal."),
          !0)
        );
      },
      exitService: () =>
        !!_("EXIT_SERVICE").accepted &&
        ((A = null),
        x(),
        window.JIHANKI_EVENTS.record("maintenance-closed", {}),
        !0),
    });
  function H(e) {
    document.body.classList.toggle("sound-lab-open", Boolean(e));
  }
  function y(e) {
    r && (r.textContent = String(e || ""));
  }
  function _(e, t = {}) {
    const a = u.transition(I, e, t);
    return (
      (I = a.state),
      (p = I.credits),
      (m = I.selectedId),
      (E = I.view),
      a.accepted ||
        window.JIHANKI_EVENTS?.record("machine-transition-rejected", {
          event: e,
          reason: a.reason,
          view: E,
          overlay: I.overlay,
        }),
      a
    );
  }
  function K() {
    const e = a.querySelector("[data-transaction-confirmation]");
    if (!e) return;
    const t = I.transaction;
    e.textContent =
      ("receipt-download-started" === t.status
        ? "RECEIPT DOWNLOAD STARTED"
        : "print-dialog-opened" === t.status
          ? "PRINT DIALOG OPENED"
          : "ITEM DISPENSED / RECEIPT CREATED") +
      " / " +
      t.receiptCode;
  }
  function D() {
    const t = Math.max(0, Math.min(u.LIMITS.credits, Number(I.credits) || 0));
    if (((p = t), i)) {
      const e = Array.from(
        { length: t },
        () =>
          '<i class="credit-token" data-credit-token aria-hidden="true"></i>',
      ).join("");
      ((i.innerHTML =
        '<span class="credit-token-stack" aria-hidden="true">' +
        e +
        '</span><span class="credit-count">CREDITS / ' +
        t +
        "</span>"),
        i.setAttribute("aria-label", "Credits / " + t));
    }
    const n = a.querySelector(".artifact-credit-status");
    (n && (n.textContent = "CREDIT BALANCE / " + t),
      (function (t) {
        const a = e.querySelector(".boot[data-credit-feedback]");
        if (!a) return;
        const n = a.querySelector("[data-credit-feedback-title]"),
          o = a.querySelector("[data-credit-feedback-subtitle]"),
          i = a.querySelector("[data-credit-feedback-footer]");
        if (!n || !o || !i) return;
        const r = u.LIMITS.credits,
          s = I.transaction || {},
          c =
            "accepted" === a.dataset.creditFeedback &&
            "credit-accepted" === s.status &&
            t > 0,
          d =
            "limit" === a.dataset.creditFeedback &&
            "credit-limit" === s.reason &&
            t >= r;
        c
          ? ((n.textContent = "COIN ACCEPTED"),
            (o.textContent = t + " CREDIT" + (1 === t ? "" : "S")),
            (i.textContent = "PICK UP YOUR ITEM"))
          : d
            ? ((n.textContent = "CREDIT LIMIT"),
              (o.textContent = t + " / " + r + " CREDITS"),
              (i.textContent = "DISPENSE AN ITEM FIRST"))
            : ((n.textContent = "CREDIT BALANCE"),
              (o.textContent = t + " / " + r + " CREDITS"),
              (i.textContent =
                t > 0 ? "PICK UP YOUR ITEM" : "INSERT A COIN TO CONTINUE"));
      })(t));
  }
  function J() {
    return R.isActive() || "service" === E
      ? "service"
      : {
          category: "browsing",
          location: "browsing",
          collection: "collection",
          museum: "collection",
          exploration: "browsing",
          temporal: "idle",
        }[E] || "idle";
  }
  function L(e) {
    window.JIHANKI_AUDIO?.sfx?.("button", e);
  }
  function M() {
    const e = a.querySelector(".artifact-actions");
    if (!e || !N) return;
    const t = N.item,
      n = N.receipt,
      o = d().some((e) => String(e.id) === String(t.id)),
      i = !window.JIHANKI_INVENTORY.isAvailable(t);
    let r = "";
    !o ||
      i ||
      n ||
      (r =
        '<button type="button" data-action="' +
        (p > 0 ? "purchase-current" : "insert-credit-current") +
        '">' +
        (p > 0 ? "DISPENSE THIS ITEM · 1 CREDIT" : "INSERT 1 CREDIT") +
        "</button>");
    const c = t.projectPath
        ? '<a class="markdown-link" href="' +
          s(t.projectPath) +
          '" target="_blank" rel="noopener noreferrer">OPEN PROJECT PAGE</a>'
        : "",
      l = window.JIHANKI_MUSEUM?.isKept(t.id) || !1,
      u = window.JIHANKI_MUSEUM?.shelves() || [],
      I = window.JIHANKI_MUSEUM
        ? '<div class="museum-artifact-tools" aria-label="Personal collection actions"><button type="button" data-museum-keep>' +
          (l ? "REMOVE FROM KEPT WORKS" : "SAVE TO KEPT WORKS") +
          '</button><label class="museum-shelf-picker"><span>ADD THIS WORK TO A SHELF</span><select data-museum-shelf aria-label="Choose a personal shelf"><option value="">CHOOSE A SHELF</option>' +
          u
            .map(
              (e) =>
                '<option value="' + s(e.id) + '">' + s(e.name) + "</option>",
            )
            .join("") +
          '</select></label><button type="button" data-museum-add-shelf aria-label="Add this work to the selected shelf" ' +
          (u.length ? "" : "disabled") +
          '>ADD TO SHELF</button><p class="museum-shelf-help">' +
          (u.length
            ? "KEPT WORKS ARE BOOKMARKS. SHELVES YOU CURATE YOURSELF. ADDING A WORK TO A SHELF DOESN'T SPEND CREDITS."
            : "KEPT WORKS ARE BOOKMARKS. TO CREATE A NAMED GROUP, OPEN MY COLLECTION / SHELVES FIRST. SHELVES DO NOT SPEND CREDITS.") +
          "</p></div>"
        : "",
      m =
        "museum" === E
          ? '<button type="button" data-return-museum>Return to my collection</button>'
          : "";
    e.innerHTML =
      '<span class="artifact-credit-status">CREDIT BALANCE / ' +
      p +
      "</span>" +
      r +
      c +
      I +
      m;
  }
  function U(e) {
    let t = a.querySelector(".artifact-feedback");
    (!t &&
      window.JIHANKI_ARTIFACT_WINDOW.isOpen() &&
      ((t = document.createElement("div")),
      (t.className = "artifact-feedback"),
      t.setAttribute("role", "status"),
      t.setAttribute("aria-live", "polite"),
      a.appendChild(t)),
      t && (t.textContent = String(e || "")),
      e && y(e));
  }
  function k(e, t, a) {
    if (window.JIHANKI_ARTIFACT_WINDOW.isOpen())
      return (U([e, t, a].filter(Boolean).join(". ")), void M());
    V(e, t, a);
  }
  function P(e) {
    window.JIHANKI_AUDIO.start();
    const t = "artifact" === e || window.JIHANKI_ARTIFACT_WINDOW.isOpen();
    return p >= u.LIMITS.credits
      ? (_("INSERT_CREDIT", { source: e || "physical" }),
        t
          ? U("CREDIT LIMIT REACHED. DISPENSE AN ITEM FIRST")
          : V("CREDIT LIMIT", "MAXIMUM 9 CREDITS", "DISPENSE AN ITEM FIRST"),
        M(),
        window.JIHANKI_EVENTS.record("coin-rejected", {
          credits: p,
          reason: "credit-limit",
          source: e || "physical",
        }),
        !1)
      : (R.recordPhysicalInput("COIN"),
        !(
          !_("INSERT_CREDIT", { source: e || "physical" }).accepted ||
          (window.JIHANKI_AUDIO?.eventCue?.("coinDrop"),
          D(),
          window.JIHANKI_AUDIO.setState("dispensing", 850),
          R.isAuthorized()
            ? t
              ? U("SERVICE SEQUENCE READY. HOLD / PICK UP")
              : V(
                  "SERVICE SEQUENCE READY",
                  "HOLD / PICK UP",
                  "INTERNAL SERVICE",
                )
            : t
              ? (U(
                  "COIN ACCEPTED / " +
                    p +
                    " CREDIT" +
                    (1 === p ? "" : "S") +
                    " AVAILABLE",
                ),
                M())
              : V(
                  "COIN ACCEPTED",
                  p + " CREDIT" + (1 === p ? "" : "S"),
                  "PICK UP YOUR ITEM",
                ),
          window.JIHANKI_EVENTS.record("coin-accepted", {
            credits: p,
            source: e || "physical",
          }),
          t || "artifact" === e || !window.JIHANKI_ANOMALIES.maybe("coin"))
        ));
  }
  function x() {
    (S.reset(),
      (T = null),
      (A = null),
      v(),
      _("NAVIGATE_HOME"),
      window.JIHANKI_AUDIO.setState("idle"),
      D());
    const t = window.JIHANKI_COLLECTION.count(),
      a = window.JIHANKI_AUDIO.isMuted(),
      n = a ? "SOUND / OFF" : "SOUND / ON",
      o = window.JIHANKI_PERSONALITY?.homeLine() || "SELECT A MEMORY",
      i =
        window.JIHANKI_QUIET_SIGNALS?.homeLine() ||
        window.JIHANKI_BOOT_STATUS?.homeLine(o) ||
        o;
    ((e.innerHTML =
      '<div class="boot home-boot"><div class="home-wordmark-stack"><div class="boot-japanese">自販機</div><div class="boot-title">JIHANKI</div></div><div class="boot-loading">' +
      s(i) +
      '</div><div class="home-primary"><button type="button" data-home-action="map">TRACE ATLAS</button></div><div class="home-actions"><button type="button" data-home-action="collection">COLLECTION / ' +
      t +
      '</button><button type="button" data-home-action="search">SEARCH</button><button type="button" class="home-audio" data-home-action="audio" data-muted="' +
      a +
      '" aria-label="' +
      n +
      " — " +
      (a ? "Enable" : "Mute") +
      ' background ambience and vending-machine sounds" aria-pressed="' +
      !a +
      '" title="' +
      (a ? "Sound off. Activate to enable." : "Sound on. Activate to mute.") +
      '"><svg class="home-audio-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="home-audio-speaker" d="M4 9h3l5-4v14l-5-4H4z"></path><path class="home-audio-wave" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"></path><path class="home-audio-muted-mark" d="m16 9 5 6m0-6-5 6"></path></svg><span class="sr-only">' +
      n +
      "</span></button></div></div>"),
      y(
        "JIHANKI home. Atlas of Traces, collection, search and archive sound through the SOUND slot. " +
          t +
          " collected works. " +
          i,
      ));
  }
  function V(t, a, n) {
    const o = [t, a, n].filter(Boolean).join(". ");
    if (e?.querySelector(".crt-game-scene"))
      return (
        y(o),
        window.dispatchEvent(
          new window.CustomEvent("jihanki:machine-notice", {
            detail: { message: o },
          }),
        ),
        void D()
      );
    const i =
        "COIN ACCEPTED" === t
          ? "accepted"
          : "CREDIT LIMIT" === t
            ? "limit"
            : null,
      r = i ? ' data-credit-feedback="' + i + '"' : "",
      c = i ? " data-credit-feedback-title" : "",
      d = i ? " data-credit-feedback-subtitle" : "",
      l = i ? " data-credit-feedback-footer" : "";
    ((e.innerHTML =
      '<div class="boot"' +
      r +
      '><div class="boot-title"' +
      c +
      ">" +
      s(t) +
      '</div><div class="boot-subtitle"' +
      d +
      ">" +
      s(a || "") +
      '</div><div class="boot-loading"' +
      l +
      ">" +
      s(n || "") +
      "</div></div>"),
      y([t, a, n].filter(Boolean).join(". ")),
      D());
  }
  function F(e, t, n, i, r = {}) {
    (window.JIHANKI_ARTIFACT_WINDOW.isOpen() &&
      ae({ preserveExperienceReturn: !0 === r.preserveExperienceReturn }),
      _("OPEN_PANEL", { view: i || "exploration" }),
      (A = null),
      window.JIHANKI_AUDIO.setState(n || "browsing"),
      window.JIHANKI_AUDIO.suppressForPanel("artifact-panel", !0),
      (g += 1),
      (N = null),
      window.JIHANKI_ARTIFACT_WINDOW.captureReturnFocus(document.activeElement),
      (a.innerHTML = '<div class="exploration-panel">' + t + "</div>"),
      void 0 !== o && o && (o.scrollTop = 0),
      a && (a.scrollTop = 0),
      a.querySelectorAll("img").forEach(ne),
      window.JIHANKI_ARTIFACT_WINDOW.open({ label: e }),
      window.JIHANKI_ARTIFACT_WINDOW.focusInitial(),
      y(e + " opened."));
  }
  async function W(e) {
    await (window.JIHANKI_DOCUMENTS_READY || Promise.resolve(!1));
    const t = String(e || "");
    (await window.JIHANKI_DOCUMENTS?.prepareQuery?.(t),
      F(
        "ARCHIVE SEARCH",
        '<label class="archive-search-label" for="archive-search-input">SEARCH THE ARCHIVE</label><input id="archive-search-input" type="search" autocomplete="off" placeholder="A place, voice, sound, title…" aria-label="Search full archive text, citations, places and contributors" value="' +
          s(t) +
          '"><div id="archive-search-results" class="archive-search-results">' +
          window.JIHANKI_DISCOVERY.renderSearchResults(t) +
          '</div><p class="exploration-footnote">Search includes full document text, creative work, source citations, dates, contributors and known locations.</p>',
      ),
      window.JIHANKI_BOOT_STATUS?.signal("search", { query: t }));
    const n = a.querySelector("#archive-search-input"),
      o = !!(
        window.matchMedia?.("(pointer: coarse)").matches ||
        navigator.maxTouchPoints > 0
      );
    n && !o && (n.focus(), n.setSelectionRange(n.value.length, n.value.length));
  }
  function j(e, t) {
    t || (T = null);
    const n = e || "geography";
    (F("記憶の地図", window.JIHANKI_MAP.render(n)),
      window.JIHANKI_BOOT_STATUS?.signal("map", { mode: n }),
      window.JIHANKI_MAP.bind(a),
      t && window.JIHANKI_MAP.restore(a, t));
  }
  async function B(e = "territory", t, n = {}) {
    const o = (window.JIHANKI_ATLAS?.views?.() || []).map((e) => e.id),
      i = o.includes(e) ? e : "territory",
      r = "atlas" === E && window.JIHANKI_ARTIFACT_WINDOW.isOpen(),
      c = S.getAtlasState(),
      d =
        r && "territory" === c.view
          ? window.JIHANKI_MAP?.snapshot?.(a) || c.mapSnapshot || null
          : c.mapSnapshot || null,
      l = {
        ...(r ? c : {}),
        ...(t && "object" == typeof t ? t : {}),
        ...(d ? { mapSnapshot: d } : {}),
      },
      u = S.setAtlasState(i, l),
      I = S.getExperienceReturn(),
      p = !0 === n.preserveExperienceReturn || (r && Boolean(I)),
      m =
        p && I
          ? '<div class="experience-source-return"><button type="button" data-return-experience-record>← BACK TO SOURCE RECORD / ' +
            s(I.title || I.recordId) +
            "</button></div>"
          : "";
    ("constellations" === i &&
      u.query &&
      (await window.JIHANKI_DOCUMENTS?.prepareQuery?.(u.query)),
      F(
        "TRACE ATLAS",
        m + window.JIHANKI_ATLAS.render(i, u),
        "reading",
        "atlas",
        { preserveExperienceReturn: p },
      ),
      "territory" === i &&
        (window.JIHANKI_MAP?.bind?.(a),
        u.mapSnapshot && window.JIHANKI_MAP?.restore?.(a, u.mapSnapshot)),
      window.JIHANKI_BOOT_STATUS?.signal("atlas", {
        view: i,
        focusRecordId: u.focusRecordId || null,
      }));
  }
  function q(e, t, a = {}) {
    const n = String(t || "").trim(),
      o = l(n);
    if (!o || String(N?.item?.id || "") !== n)
      return { available: !1, reason: "source-record-not-open" };
    if (R.isActive()) return { available: !1, reason: "machine-in-service" };
    if (I.purchasePending || "pending" === I.transaction.status)
      return { available: !1, reason: "transaction-busy" };
    if (!(window.JIHANKI_ATLAS?.views?.().map((e) => e.id) || []).includes(e))
      return { available: !1, reason: "unsupported-atlas-view" };
    const i = String(a?.place || "").trim();
    if (i) {
      if ("territory" !== e)
        return { available: !1, reason: "place-requires-territory-view" };
      if (
        !(window.JIHANKI_GEOGRAPHY?.locations?.(o) || []).some(
          (e) => String(e || "").trim() === i,
        )
      )
        return { available: !1, reason: "place-not-linked-to-source-record" };
      if (
        !(window.JIHANKI_GEOGRAPHY?.places?.() || []).some(
          (e) => String(e?.name || "").trim() === i,
        )
      )
        return { available: !1, reason: "place-not-in-geography-index" };
    }
    return { available: !0, reason: null };
  }
  function Y() {
    return S.captureAtlasReturn();
  }
  function G() {
    const e = window.JIHANKI_MAP?.snapshot(a);
    return (e && (T = e), !!e);
  }
  function X(e) {
    (G(), ie(e));
  }
  function z() {
    return T
      ? '<div class="map-expedition-return"><button type="button" data-return-map>BACK TO MAP / EXPEDITION</button></div>'
      : "";
  }
  function Q() {
    const e = T;
    e && ((T = null), j(e.mode, e));
  }
  function $(e) {
    e &&
      (F(
        "MEMORY ARCHAEOLOGY",
        '<div class="exploration-return"><button type="button" data-panel-back="' +
          s(e.id) +
          '">RETURN TO RECORD</button></div>' +
          window.JIHANKI_DISCOVERY.renderGraph(e.id),
      ),
      window.JIHANKI_BOOT_STATUS?.signal("archaeology"),
      a.querySelectorAll(".relation-media img").forEach(ne));
  }
  function Z() {
    (F("ACOUSTIC FIELD", window.JIHANKI_SOUNDSCAPE.render(), "reading"),
      H(!0),
      (A = "sound"),
      v(),
      window.JIHANKI_BOOT_STATUS?.signal("soundlab"),
      window.JIHANKI_SOUNDSCAPE.bind(a),
      window.JIHANKI_AUDIO.bindMedia(a));
  }
  function ee(e) {
    const t = window.JIHANKI_INVENTORY.status(e);
    return (
      '<span class="archive-stock status-' +
      s(t) +
      '">' +
      s(window.JIHANKI_INVENTORY.label(e)) +
      "</span>"
    );
  }
  function te(t) {
    (h && window.JIHANKI_ARTIFACT_WINDOW.isOpen() && ae(),
      _("BROWSE_CATEGORY"),
      window.JIHANKI_AUDIO.setState("browsing"),
      (A = "text-index" === t ? "notes" : t),
      v());
    const a = window.JIHANKI_CATEGORIES.items(A),
      n = new Map();
    a.forEach((e) => {
      const t = e.group || "ARCHIVE";
      (n.has(t) || n.set(t, []), n.get(t).push(e));
    });
    const o = [...n.entries()]
        .map(
          ([e, t]) =>
            '<div class="archive-group">' +
            s(e) +
            "</div>" +
            t
              .map(
                (e, t) =>
                  '<button class="archive-item" data-archive-id="' +
                  s(e.id) +
                  '" type="button"><span>' +
                  String(t + 1).padStart(2, "0") +
                  "&nbsp;&nbsp;" +
                  s(e.title || "UNTITLED") +
                  ee(e) +
                  "</span>" +
                  (e.date ? "<small>" + s(e.date) + "</small>" : "") +
                  (e.description
                    ? '<div class="archive-description">' +
                      s(e.description) +
                      "</div>"
                    : "") +
                  "</button>",
              )
              .join(""),
        )
        .join(""),
      i = window.JIHANKI_CATEGORIES.config[A]?.label || String(A).toUpperCase(),
      r = window.JIHANKI_INVENTORY.available(a).length;
    ((e.innerHTML =
      '<div class="archive"><div class="archive-header"><span class="archive-title">' +
      s(i) +
      '</span><span class="archive-status">' +
      r +
      " / " +
      a.length +
      " AVAILABLE</span></div>" +
      (a.length ? o : '<div class="archive-item">NO RECORDS HERE</div>') +
      "</div>"),
      window.JIHANKI_EVENTS.record("category-opened", {
        category: A,
        count: a.length,
      }),
      y(i + " archive. " + a.length + " records, " + r + " available."),
      D());
  }
  function ae({
    preserveMapReturn: e = !1,
    preserveExperienceReturn: t = !1,
  } = {}) {
    const n = window.JIHANKI_ARTIFACT_WINDOW.isOpen(),
      o = n ? h : null,
      i = n && "game" === E ? O : null;
    (o && (h = null), n && (O = null), (g += 1));
    const r = window.JIHANKI_ARTIFACT_WINDOW.close();
    (window.JIHANKI_BOOT_STATUS?.flush?.(),
      a.querySelector(".sound-installation") &&
        (H(!1), window.JIHANKI_SOUNDSCAPE.dispose(a)),
      a.querySelectorAll("audio,video").forEach((e) => {
        try {
          e.pause();
        } catch (e) {}
      }),
      window.JIHANKI_AUDIO.clearMedia(a),
      window.JIHANKI_AUDIO.suppressForPanel("artifact-panel", !1),
      (N = null),
      n &&
        (!e && a.querySelector(".memory-map-panel") && (T = null),
        S.clearReturnContexts({ preserveExperienceReturn: t }),
        _("CLOSE_OVERLAY")),
      window.JIHANKI_AUDIO.setState(i || J()),
      n && window.JIHANKI_AUDIO?.start?.(),
      n &&
        r.returnFocus &&
        window.JIHANKI_ARTIFACT_WINDOW.restoreFocus(r.returnFocus),
      n && y("Closed record. Returned to " + E + "."),
      o &&
        window.JIHANKI_EVENTS?.record("game-dialog-closed", { dialogId: o }));
  }
  function ne(e) {
    if (!e || "1" === e.dataset.imageFallbackBound) return;
    e.dataset.imageFallbackBound = "1";
    const t = e.dataset.originalSrc || e.getAttribute("src") || "";
    e.dataset.originalSrc = t;
    const a = e.closest(
      "figure, .markdown-image-frame, .temporal-record-media, .relation-media",
    );
    let n = a?.querySelector(".artifact-media-status");
    (!n &&
      a &&
      ((n = document.createElement("span")),
      (n.className = "artifact-media-status"),
      n.setAttribute("role", "status"),
      n.setAttribute("aria-live", "polite"),
      a.append(n)),
      n &&
        a?.classList.contains("temporal-record-media") &&
        n.classList.add("temporal-image-status"),
      e.addEventListener("error", () => {
        if (
          e.dataset.placeholderTried ||
          /\/assets\/placeholder\.png(?:[?#]|$)/.test(t)
        ) {
          if (
            n &&
            ((n.textContent = "IMAGE AND PLACEHOLDER UNAVAILABLE"),
            !e.closest("button") && !n.querySelector("[data-media-retry]"))
          ) {
            const e = document.createElement("button");
            ((e.type = "button"),
              (e.dataset.mediaRetry = ""),
              (e.textContent = "RETRY ORIGINAL"),
              n.append(" ", e));
          }
        } else
          ((e.dataset.placeholderTried = "1"),
            n &&
              (n.textContent =
                "IMAGE UNAVAILABLE / SHOWING ARCHIVE PLACEHOLDER"),
            (e.src = new URL("assets/placeholder.png", document.baseURI).href));
      }),
      e.addEventListener("load", () => {
        n && !e.dataset.placeholderTried && (n.textContent = "");
      }));
  }
  const oe = document.getElementById("machine-image");
  async function ie(e, t) {
    if (!e) return;
    const n = S.getExperienceReturn();
    if (
      (n && String(n.recordId) !== String(e.id) && S.clearExperienceReturn(),
      !_("OPEN_RECORD", { itemId: e.id }).accepted)
    )
      return;
    if (h) {
      const e = h;
      ((h = null),
        window.JIHANKI_EVENTS?.record("game-dialog-closed", {
          dialogId: e,
          reason: "replaced-by-record",
        }));
    }
    (window.JIHANKI_AUDIO.suppressForPanel("artifact-panel", !0),
      window.JIHANKI_ARTIFACT_WINDOW.isOpen()
        ? (a.querySelectorAll("audio,video").forEach((e) => {
            try {
              e.pause();
            } catch (e) {}
          }),
          window.JIHANKI_AUDIO.clearMedia(a))
        : window.JIHANKI_ARTIFACT_WINDOW.captureReturnFocus(
            document.activeElement,
          ),
      (N = { item: e, receipt: t || null }));
    const i = ++g;
    (window.JIHANKI_AUDIO.start(),
      t
        ? (window.JIHANKI_AUDIO.setState("reading"),
          window.JIHANKI_AUDIO.setState("dispensing", 1350))
        : window.JIHANKI_AUDIO.setState("reading"),
      window.JIHANKI_AUDIO.sfx("button"),
      window.JIHANKI_EVENTS.record("memory-opened", {
        itemId: e.id,
        receipt: Boolean(t),
        category: e.machineCategory || e.category || e.type || "archive",
      }),
      window.JIHANKI_INVENTORY.status(e));
    const r = !window.JIHANKI_INVENTORY.isAvailable(e),
      c = e.date || "Undated",
      d = e.author || "ARCHIVE",
      l = S.getAtlasReturn();
    ((a.innerHTML =
      z() +
      (l
        ? '<div class="atlas-record-return"><button type="button" data-return-atlas>← BACK TO ATLAS / ' +
          s(String(l.previousAtlasState.view || "territory").toUpperCase()) +
          "</button></div>"
        : "") +
      (t ? window.JIHANKI_RECEIPTS.markup(t) : "") +
      (t
        ? (function () {
            const e = I.transaction;
            return e?.receiptCode &&
              [
                "dispensed",
                "receipt-download-started",
                "print-dialog-opened",
              ].includes(e.status)
              ? '<div class="transaction-confirmation" role="status" aria-live="polite" data-transaction-confirmation>' +
                  ("receipt-download-started" === e.status
                    ? "RECEIPT DOWNLOAD STARTED"
                    : "print-dialog-opened" === e.status
                      ? "PRINT DIALOG OPENED"
                      : "ITEM DISPENSED / RECEIPT CREATED") +
                  " / " +
                  s(e.receiptCode) +
                  "</div>"
              : "";
          })()
        : "") +
      (window.JIHANKI_COLLECTION?.objectMarkup(e.id, t?.code) || "") +
      '<h1 class="artifact-title">' +
      s(e.title || "UNTITLED") +
      '</h1><div class="artifact-meta">' +
      s(d) +
      " / " +
      s(c) +
      " / " +
      s(e.machineCategory || e.category || e.type || "ARCHIVE") +
      "</div>" +
      (window.JIHANKI_EXPERIENCE?.renderForRecord?.(e.id) || "") +
      '<div id="artifact-body">LOADING RECORD...</div>' +
      (r
        ? '<div class="artifact-unavailable"><strong>' +
          s(window.JIHANKI_INVENTORY.label(e)) +
          "</strong><br>" +
          s(window.JIHANKI_INVENTORY.message(e)) +
          "</div>"
        : "") +
      (function (e) {
        const t = window.JIHANKI_DISCOVERY.links(e),
          a = window.JIHANKI_GEOGRAPHY.locations(e);
        let n =
          '<section class="artifact-relations"><span class="artifact-section-label">RELATED RECORDS</span><button type="button" class="relation-link archaeology-open" data-explore-id="' +
          s(e.id) +
          '">OPEN CONNECTION MAP / ' +
          t.length +
          " LINKS</button>";
        (t.length
          ? (n += t
              .slice(0, 8)
              .map((e) => {
                const t = e.item,
                  a =
                    (("photo" === t.category || "image" === t.type) &&
                      (t.image || t.file)) ||
                    "",
                  n = a
                    ? '<span class="relation-card-preview"><span class="relation-media"><img src="' +
                      s(a) +
                      '" alt="" loading="lazy" decoding="async"></span></span>'
                    : "",
                  o = String(
                    t.machineCategory || t.category || t.type || "ARCHIVE",
                  ).toUpperCase();
                return (
                  '<button type="button" class="relation-link relation-card ' +
                  ((i = e.kind),
                  "relation-kind-" +
                    String(i || "related-record").replace(
                      /[^a-z0-9-]/gi,
                      "-",
                    )) +
                  (a ? "" : " relation-card--text-only") +
                  '" data-related-id="' +
                  s(t.id) +
                  '" aria-label="Open related archive record: ' +
                  s(t.title) +
                  '">' +
                  n +
                  '<span class="relation-copy"><small>' +
                  s(e.label || e.kind) +
                  "</small><strong>" +
                  s(t.title) +
                  "</strong><em>" +
                  s(o) +
                  " / " +
                  s(t.date || "UNDATED") +
                  '</em></span><span class="relation-arrow" aria-hidden="true"></span></button>'
                );
                var i;
              })
              .join(""))
          : (n += '<span class="relation-empty">NO RELATED RECORDS YET</span>'),
          (n += "</section>"));
        const o = window.JIHANKI_RELATIONSHIPS?.placeLinksFor(e) || [];
        return (
          o.length &&
            (n +=
              '<section class="artifact-relations artifact-geographic-relations"><span class="artifact-section-label">GEOGRAPHIC RELATIONS</span>' +
              o
                .slice(0, 8)
                .map(
                  (e) =>
                    '<div class="relation-place-edge"><small>' +
                    s(e.label || e.kind) +
                    " / " +
                    s(e.kind) +
                    "</small><strong>" +
                    s(e.from) +
                    "</strong><span>—</span><strong>" +
                    s(e.to) +
                    "</strong></div>",
                )
                .join("") +
              '<button type="button" class="location-link location-map-link" data-open-atlas="territory">OPEN ATLAS / TERRITORY</button></section>'),
          a.length &&
            (n +=
              '<section class="artifact-locations"><span class="artifact-section-label">LOCATION INDEX</span>' +
              a
                .map(
                  (e) =>
                    '<button type="button" class="location-link" data-place="' +
                    s(e) +
                    '">' +
                    s(e) +
                    "</button>",
                )
                .join("") +
              '<button type="button" class="location-link location-map-link" data-open-atlas="territory">OPEN ATLAS / TERRITORY</button></section>'),
          n
        );
      })(e) +
      '<div class="artifact-feedback" role="status" aria-live="polite"></div><div class="artifact-actions"></div>'),
      void 0 !== o && o && (o.scrollTop = 0),
      a && (a.scrollTop = 0),
      window.JIHANKI_ARTIFACT_WINDOW.open(),
      M(),
      window.JIHANKI_ARTIFACT_WINDOW.focusInitial(),
      y(
        "Opened record: " +
          (e.title || "Untitled") +
          ". " +
          (r ? window.JIHANKI_INVENTORY.label(e) : "Credit balance " + p) +
          ".",
      ),
      a.querySelectorAll(".relation-media img").forEach(ne),
      await (async function (e, t) {
        const a = document.getElementById("artifact-body");
        if (!a) return;
        const n = String(e.type || e.category || "").toLowerCase(),
          o = e.file || "",
          i = o.split("?")[0].split(".").pop().toLowerCase(),
          r = s(e.title || "UNTITLED");
        if (
          "voicebank" === e.type ||
          ("utau" === e.machineCategory && e.image)
        ) {
          const t = e.image
              ? '<figure class="voicebank-image"><img class="artifact-media" src="' +
                s(e.image) +
                '" alt="' +
                r +
                '" loading="eager" decoding="async"><figcaption class="artifact-media-status" aria-live="polite"></figcaption></figure>'
              : "",
            n = e.url
              ? '<p><a class="markdown-link" href="' +
                s(e.url) +
                '" target="_blank" rel="noopener noreferrer">OPEN VOICEBANK RELEASE</a></p>'
              : "";
          return (
            (a.innerHTML =
              t +
              '<p class="voicebank-subtitle">' +
              s(e.subtitle || "") +
              '</p><p class="voicebank-context">' +
              s(e.context || "") +
              '</p><div class="artifact-text">' +
              s(e.description || "") +
              "</div>" +
              n),
            void ne(a.querySelector(".voicebank-image img"))
          );
        }
        const c =
          !e.image || ("project" !== n && "audio" !== n)
            ? ""
            : '<figure class="project-cover-frame"><img class="project-cover artifact-media" src="' +
              s(e.image) +
              '" alt="' +
              r +
              '" loading="lazy" decoding="async"><figcaption class="artifact-media-status" aria-live="polite"></figcaption></figure>';
        if (e.documentId) {
          await (window.JIHANKI_DOCUMENTS_READY || Promise.resolve(!1));
          const n = await window.JIHANKI_DOCUMENTS?.load?.(e.documentId);
          if (t !== g || !window.JIHANKI_ARTIFACT_WINDOW.isOpen()) return;
          const o = (n && window.JIHANKI_DOCUMENTS?.render(e.documentId)) || "";
          return o
            ? ((a.innerHTML =
                c +
                '<div class="artifact-text markdown-rendered">' +
                o +
                "</div>"),
              a.querySelectorAll("img").forEach(ne),
              void window.JIHANKI_AUDIO.bindMedia(a))
            : void (a.innerHTML =
                '<div class="artifact-text"><strong>ARCHIVE DOCUMENT COULD NOT BE READ.</strong><br><br>' +
                s(e.documentId) +
                "</div>");
        }
        if (
          "video" === n ||
          /^(mp4|webm|mov)$/.test(i) ||
          "audio" === n ||
          "music" === n ||
          "sound" === n ||
          window.JIHANKI_REGEX.audioExtension.test(i)
        ) {
          const t = window.JIHANKI_MEDIA_RECORD?.render(e) || "";
          return t
            ? ((a.innerHTML = t),
              window.JIHANKI_MEDIA_RECORD.bind(a),
              void window.JIHANKI_AUDIO.bindMedia(a))
            : void (a.textContent = "MEDIA PLAYER COULD NOT BE INITIALISED.");
        }
        if ("image" === n || "photo" === n || /^(png|jpe?g|webp|gif)$/.test(i))
          return (
            (a.innerHTML =
              '<figure class="artifact-photo"><img class="artifact-media" src="' +
              s(o) +
              '" alt="' +
              r +
              '" loading="eager" decoding="async">' +
              (e.description
                ? '<figcaption class="artifact-caption">' +
                  s(e.description) +
                  "</figcaption>"
                : "") +
              '<figcaption class="artifact-media-status" aria-live="polite"></figcaption></figure>'),
            void ne(a.querySelector("img"))
          );
        if (o)
          try {
            const e = await fetch(o, { cache: "no-cache" });
            if (!e.ok) throw new Error("HTTP " + e.status);
            const n = await e.text();
            if (t !== g || !window.JIHANKI_ARTIFACT_WINDOW.isOpen()) return;
            const i = new URL("./", new URL(o, location.href)).href;
            return (
              (a.innerHTML =
                c +
                '<div class="artifact-text markdown-rendered">' +
                window.JIHANKI_MARKDOWN.render(n, i) +
                "</div>"),
              a.querySelectorAll("img").forEach(ne),
              void window.JIHANKI_AUDIO.bindMedia(a)
            );
          } catch (e) {
            if (t !== g || !window.JIHANKI_ARTIFACT_WINDOW.isOpen()) return;
            return void (a.innerHTML =
              '<div class="artifact-text"><strong>RECORD COULD NOT BE READ.</strong><br><br>' +
              s(o) +
              "<br>" +
              s(e.message) +
              "</div>");
          }
        a.textContent = e.description || e.text || "NO DATA";
      })(e, i));
  }
  function re(e) {
    return C.purchase(e);
  }
  function se() {
    if (m && "idle" !== E && N?.item?.id === m) {
      const e = d().find((e) => String(e.id) === String(m));
      if (e) return void re(e);
    }
    let e = A ? window.JIHANKI_CATEGORIES.items(A) : d();
    if (((e = window.JIHANKI_INVENTORY.available(e)), e.length > 1 && w)) {
      const t = e.filter((e) => e.id !== w);
      t.length && (e = t);
    }
    if (!e.length) {
      const e = (A ? window.JIHANKI_CATEGORIES.items(A) : d()).find(
        (e) => !window.JIHANKI_INVENTORY.isAvailable(e),
      );
      return void (e
        ? k(
            window.JIHANKI_INVENTORY.label(e),
            window.JIHANKI_INVENTORY.message(e),
            "SELECT ANOTHER ITEM",
          )
        : k("SOLD OUT", "NO ITEMS IN STOCK", "PLEASE RETURN LATER"));
    }
    re(
      window.JIHANKI_PERSONALITY?.choose(e, w) ||
        e[Math.floor(Math.random() * e.length)],
    );
  }
  function ce(t) {
    (ae({ preserveMapReturn: !0 }),
      _("SHOW_LOCATION"),
      (A = null),
      window.JIHANKI_AUDIO.setState("browsing"));
    const a = window.JIHANKI_GEOGRAPHY.entries(t),
      n = a
        .map((e, t) => {
          const a =
              ("photo" === e.category || "image" === e.type) && Boolean(e.file),
            n = a
              ? '<img class="map-location-thumb" src="' +
                s(e.file) +
                '" alt="' +
                s(e.title) +
                '" loading="lazy" decoding="async">'
              : "";
          return (
            '<button class="archive-item map-location-record' +
            (a ? " has-photo" : "") +
            '" type="button" data-archive-id="' +
            s(e.id) +
            '">' +
            n +
            '<span class="map-location-copy"><strong>' +
            String(t + 1).padStart(2, "0") +
            "&nbsp;&nbsp;" +
            s(e.title) +
            ee(e) +
            "</strong><small>" +
            s(e.date || "UNDATED") +
            "</small></span></button>"
          );
        })
        .join("");
    ((e.innerHTML =
      '<div class="archive location-archive"><div class="archive-header"><span class="archive-title">' +
      s(t.toUpperCase()) +
      '</span><span class="archive-status">' +
      a.length +
      " RECORDS</span></div>" +
      z() +
      (a.length
        ? n
        : '<div class="archive-item">NO RECORDS FOR THIS LOCATION</div>') +
      "</div>"),
      window.JIHANKI_EVENTS.record("location-opened", {
        place: t,
        count: a.length,
      }),
      y(t + ". " + a.length + " associated records."),
      D());
  }
  function de(e, t, a) {
    const n = String(e || "")
      .trim()
      .toLowerCase();
    let o = window.JIHANKI_COLLECTION.all().map((e) => ({
      record: e,
      item: window.JIHANKI_COLLECTION.resolve(e) || e,
    }));
    return (
      t &&
        "all" !== t &&
        (o = o.filter(
          (e) =>
            String(
              e.item.machineCategory ||
                e.item.category ||
                e.item.type ||
                "archive",
            ).toLowerCase() === t,
        )),
      n &&
        (o = o.filter((e) =>
          [
            e.item.title,
            e.item.author,
            e.item.date,
            e.item.group,
            e.item.category,
          ]
            .join(" ")
            .toLowerCase()
            .includes(n),
        )),
      "title" === a
        ? o.sort((e, t) =>
            String(e.item.title).localeCompare(String(t.item.title)),
          )
        : "oldest" === a
          ? o.sort((e, t) =>
              String(e.record.firstCollectedAt || "").localeCompare(
                String(t.record.firstCollectedAt || ""),
              ),
            )
          : "most" === a &&
            o.sort(
              (e, t) =>
                Number(t.record.purchaseCount || 0) -
                Number(e.record.purchaseCount || 0),
            ),
      o
        .map((e, t) => {
          const a = window.JIHANKI_COLLECTION.objectFor(e.record.id),
            n = e.item;
          return (
            '<button class="archive-item museum-record" type="button" data-museum-open="' +
            s(n.id) +
            '"><span class="museum-record-number">' +
            String(t + 1).padStart(2, "0") +
            '</span><span class="museum-record-title">' +
            s(n.title || "UNTITLED") +
            '</span><span class="collection-count">x' +
            Number(e.record.purchaseCount || 1) +
            "</span><small>" +
            s(n.date || "UNDATED") +
            " / " +
            s(n.machineCategory || n.category || n.type || "ARCHIVE") +
            (a ? " / OBJECT " + s(a.serial) : "") +
            "</small></button>"
          );
        })
        .join("") ||
        '<div class="collection-empty museum-empty">NO WORKS MATCH THIS VIEW.</div>'
    );
  }
  function le(e) {
    ((f = [
      "overview",
      "works",
      "objects",
      "shelves",
      "more",
      "kept",
      "trail",
      "care",
    ].includes(e)
      ? e
      : "overview"),
      F(
        "My collection",
        (function (e) {
          const t = window.JIHANKI_MUSEUM,
            a = window.JIHANKI_COLLECTION.all(),
            n = window.JIHANKI_COLLECTION.objects(),
            o = t.stats(),
            i = t.storageAvailable
              ? "Saved in this browser."
              : "Browser storage unavailable; changes last for this session.";
          let r = "";
          if ("overview" === e) {
            const e = t.trail().length;
            r =
              '<div class="museum-intro"><span>My collection</span><p>Collected works, saved entries and objects.</p></div><div class="museum-stats"><span><strong>' +
              a.length +
              "</strong> Works</span><span><strong>" +
              n.length +
              "</strong> Objects</span><span><strong>" +
              o.kept +
              "</strong> Saved</span><span><strong>" +
              o.visits +
              '</strong> Visits</span></div><section class="museum-trail-preview"><div><span>Visit trail</span><strong>' +
              e +
              ' entries</strong></div><button type="button" data-museum-tab="trail">View trail</button></section><div class="museum-storage-note">' +
              i +
              "</div>";
          } else if ("works" === e) {
            const e = t.preferences();
            r =
              '<div class="museum-toolbar"><label>Find a work<input id="museum-search" type="search" placeholder="Title, artist, year…" autocomplete="off"></label><label>Category<select id="museum-category"><option value="all">All categories</option>' +
              [
                ...new Set(
                  a.map((e) => String(e.category || "archive").toLowerCase()),
                ),
              ]
                .sort()
                .map(
                  (t) =>
                    '<option value="' +
                    s(t) +
                    '" ' +
                    (e.category === t ? "selected" : "") +
                    ">" +
                    s(t.toUpperCase()) +
                    "</option>",
                )
                .join("") +
              '</select></label><label>Order<select id="museum-sort"><option value="recent" ' +
              ("recent" === e.sort ? "selected" : "") +
              '>Recent</option><option value="title" ' +
              ("title" === e.sort ? "selected" : "") +
              '>Title</option><option value="oldest" ' +
              ("oldest" === e.sort ? "selected" : "") +
              '>First acquired</option><option value="most" ' +
              ("most" === e.sort ? "selected" : "") +
              '>Most acquired</option></select></label></div><div id="museum-work-list" class="museum-list">' +
              de("", e.category, e.sort) +
              "</div>";
          } else if ("more" === e)
            r =
              '<div class="museum-more-list">' +
              [
                [
                  "kept",
                  "Saved works",
                  "Entries you saved without purchasing.",
                ],
                ["trail", "Visit trail", "Records you have opened."],
                [
                  "care",
                  "Backup and storage",
                  "Export, restore or clear local data.",
                ],
              ]
                .map(
                  ([e, t, a]) =>
                    '<button type="button" data-museum-tab="' +
                    e +
                    '" class="museum-more-item"><strong>' +
                    t +
                    "</strong><span>" +
                    a +
                    "</span></button>",
                )
                .join("") +
              "</div>";
          else if ("objects" === e) {
            const e = n.filter((e) => "field-impression" === e.kind),
              t = n.filter((e) => "memory-trace" === e.kind),
              a = n.filter(
                (e) => !["field-impression", "memory-trace"].includes(e.kind),
              ),
              o = (e) =>
                e
                  .map(
                    (e) =>
                      '<button type="button" class="museum-object-row" data-museum-object="' +
                      s(e.id) +
                      '"><span class="museum-object-stamp">' +
                      s(e.stamp) +
                      "</span><strong>" +
                      s(e.title) +
                      "</strong><small>" +
                      s(e.serial) +
                      " / " +
                      s(e.archiveDate) +
                      "</small></button>",
                  )
                  .join("");
            r =
              (a.length
                ? '<div class="museum-section-heading">Collectible objects / ' +
                  a.length +
                  "</div>" +
                  o(a)
                : "") +
              (e.length
                ? '<div class="museum-section-heading">Field impressions / ' +
                  e.length +
                  "</div>" +
                  o(e)
                : "") +
              (t.length
                ? '<div class="museum-section-heading">Memory traces / ' +
                  t.length +
                  "</div>" +
                  o(t)
                : "") +
              (n.length
                ? '<div class="museum-storage-note">Objects are saved in this browser and included in collection backups.</div>'
                : '<div class="collection-empty">No objects collected yet.</div>');
          } else if ("kept" === e) {
            const e = t
              .keptIds()
              .map((e) => l(e))
              .filter(Boolean);
            r =
              '<div class="museum-section-heading">Saved works / ' +
              e.length +
              "</div>" +
              (e.length
                ? e
                    .map(
                      (e, t) =>
                        '<button type="button" class="museum-row" data-museum-open="' +
                        s(e.id) +
                        '"><span>' +
                        String(t + 1).padStart(2, "0") +
                        " / " +
                        s(e.title) +
                        "</span><small>" +
                        s(e.date || "UNDATED") +
                        "</small></button>",
                    )
                    .join("") +
                  '<div class="museum-storage-note">Saved works are separate from purchases.</div>'
                : '<div class="collection-empty">Save a work while viewing its record to add it here.</div>');
          } else if ("trail" === e) {
            const e = t.trail().slice(-100).reverse();
            r =
              '<div class="museum-section-heading">Recent visits / ' +
              e.length +
              "</div>" +
              (e.length
                ? e
                    .map(
                      (e, t) =>
                        '<button type="button" class="museum-row" data-museum-open="' +
                        s(e.id) +
                        '"><span>' +
                        String(t + 1).padStart(2, "0") +
                        " / " +
                        s(e.title) +
                        "</span><small>" +
                        s(e.category || "ARCHIVE") +
                        " / " +
                        s(
                          (function (e) {
                            const t = new Date(e);
                            if (!Number.isFinite(t.getTime()))
                              return "DATE UNAVAILABLE";
                            const a = new Intl.DateTimeFormat("en-GB", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                                hourCycle: "h23",
                              }).formatToParts(t),
                              n = (e) =>
                                a.find((t) => t.type === e)?.value || "";
                            return (
                              n("day") +
                              " " +
                              n("month") +
                              " " +
                              n("year") +
                              " / " +
                              n("hour") +
                              ":" +
                              n("minute")
                            );
                          })(e.visitedAt),
                        ) +
                        "</small></button>",
                    )
                    .join("")
                : '<div class="collection-empty">No visits recorded yet.</div>') +
              '<div class="museum-actions"><button type="button" data-museum-care="clear-trail">Clear visit trail</button></div>';
          } else if ("shelves" === e) {
            const e = t.shelves();
            r =
              '<div class="museum-shelf-guide"><strong>Your shelves</strong><p>Create named groups here, then add a work from its record view. A work can belong to more than one shelf. Shelves are local and do not change the catalogue or purchases.</p><p></p></div><div class="museum-create-shelf"><label for="museum-shelf-name">New shelf</label><div><input id="museum-shelf-name" maxlength="36" placeholder="e.g. Night journeys"><button type="button" data-museum-create-shelf>Create</button></div></div>' +
              (e.length
                ? e
                    .map((e) => {
                      const t = e.itemIds.map((e) => l(e)).filter(Boolean);
                      return (
                        '<section class="museum-shelf"><header><div><strong>' +
                        s(e.name) +
                        "</strong><small>" +
                        t.length +
                        ' WORKS</small></div><button type="button" data-museum-delete-shelf="' +
                        s(e.id) +
                        '" aria-label="Delete shelf ' +
                        s(e.name) +
                        '">Remove</button></header>' +
                        (t.length
                          ? t
                              .map(
                                (t) =>
                                  '<div class="museum-shelf-item"><button type="button" data-museum-open="' +
                                  s(t.id) +
                                  '">' +
                                  s(t.title) +
                                  '</button><button type="button" data-museum-remove-shelf-item="' +
                                  s(e.id) +
                                  '" data-museum-remove-id="' +
                                  s(t.id) +
                                  '" aria-label="Remove ' +
                                  s(t.title) +
                                  ' from shelf">−</button></div>',
                              )
                              .join("")
                          : '<p class="museum-shelf-empty">Empty shelf. Add works from their record views.</p>') +
                        '<button type="button" class="museum-shelf-card-export" data-museum-export-shelf="' +
                        s(e.id) +
                        '">Export exhibition card</button></section>'
                      );
                    })
                    .join("")
                : '<div class="collection-empty">No shelves yet. Name one above, then add works from their record pages.</div>');
          } else
            r =
              '<div class="museum-care-section"><h2>Backup and restore</h2><p>Export the private museum data separately from purchase records. Import merges the backup without deleting current data.</p><button type="button" data-museum-care="export">Export museum</button><button type="button" data-museum-care="import">Import museum</button><input id="museum-import-file" type="file" accept="application/json,.json" hidden></div><div class="museum-care-section"><h2>Collection data</h2><p>Works and objects are backed up separately from purchase receipts.</p><button type="button" data-museum-care="export-collection">Export works and objects</button><button type="button" data-museum-care="import-collection">Import works and objects</button><input id="collection-import-file" type="file" accept="application/json,.json" hidden></div><div class="museum-care-section"><h2>Reset and clear</h2><p>Each action affects only its named local data. Receipts and the public archive remain.</p><button type="button" data-museum-care="clear-kept">Clear saved works</button><button type="button" data-museum-care="clear-shelves">Clear shelves</button><button type="button" data-museum-care="clear-trail">Clear visit trail</button><button type="button" data-museum-care="clear-collection">Clear works and objects</button><button type="button" data-museum-care="reset-personality">Reset machine personality</button><button type="button" data-museum-care="reset-preferences">Reset museum view</button></div><div class="museum-storage-note">Preferences, receipts, personality and collection data are stored separately in this browser.</div>';
          return (
            (function (e) {
              const t = ["more", "kept", "trail", "care"].includes(e);
              return (
                '<nav class="museum-tabs" aria-label="Personal collection sections">' +
                [
                  ["overview", "Overview"],
                  ["works", "Works"],
                  ["objects", "Objects"],
                  ["shelves", "Shelves"],
                ]
                  .map(
                    ([t, a]) =>
                      '<button type="button" data-museum-tab="' +
                      t +
                      '" aria-pressed="' +
                      (e === t ? "true" : "false") +
                      '">' +
                      a +
                      "</button>",
                  )
                  .join("") +
                '</nav><div class="museum-more-nav"><button type="button" data-museum-tab="more" aria-pressed="' +
                t +
                '">More views</button></div>'
              );
            })(e) +
            '<div class="museum-content">' +
            r +
            "</div>"
          );
        })(f),
        "collection",
        "museum",
      ),
      window.JIHANKI_MUSEUM.setView(f),
      window.JIHANKI_EVENTS.record("museum-opened", { tab: f }));
  }
  function ue() {
    le("overview");
  }
  function Ie(e) {
    if (!e) return;
    const t = "field-impression" === e.kind,
      a = "memory-trace" === e.kind,
      n = t || a,
      o = n ? (e.sourceIds || []).map((e) => l(e)).filter(Boolean) : [],
      i = n
        ? '<section class="museum-care-section"><h2>Archive fragments</h2>' +
          o
            .map(
              (e) =>
                '<div class="museum-row"><span>' +
                s(e.title || e.id) +
                "</span><small>" +
                s(e.date || "UNDATED") +
                " / " +
                s(e.id) +
                "</small></div>",
            )
            .join("") +
          (t
            ? "<p>These are archive fragments, not proof of a physical visit.</p>"
            : "<p>These records are connected by the archive’s curated Satyam 1 relationships.</p>") +
          "</section>"
        : '<button type="button" data-object-source="' +
          s(e.archiveId) +
          '">OPEN SOURCE RECORD</button>';
    F(
      a ? "Memory trace" : t ? "Field impression" : "Collectible object",
      window.JIHANKI_COLLECTION.objectMarkup(e.archiveId, e.receiptCode) +
        '<div class="exploration-return">' +
        i +
        '<button type="button" data-return-museum>Return to my collection</button></div>',
      "collection",
      "museum",
    );
  }
  (oe && ne(oe),
    window.addEventListener("jihanki:event", (e) => {
      "field-impression-awarded" === e.detail?.type &&
        y("A field impression has been placed in your Museum.");
    }),
    document.querySelectorAll(".product").forEach((e) => {
      e.addEventListener("click", () => {
        (window.JIHANKI_AUDIO.start(),
          window.JIHANKI_AUDIO.sfx("button"),
          R.isActive() && R.exit());
        const t = e.dataset.category;
        "sound" === t ? Z() : te(t);
      });
    }),
    document.getElementById("coin-button").addEventListener("click", () => {
      P("physical");
    }),
    document.getElementById("home-button").addEventListener("click", () => {
      (window.JIHANKI_AUDIO.start(),
        window.JIHANKI_AUDIO.sfx("home"),
        R.recordPhysicalInput("HOME"),
        R.isActive()
          ? R.exit()
          : (ae(),
            (A = null),
            x(),
            window.JIHANKI_EVENTS.record("home-pressed", {}),
            window.JIHANKI_ANOMALIES.maybe("home")));
    }));
  const pe = document.getElementById("memory-button");
  (pe.addEventListener("pointerdown", () => {
    R.startHold();
  }),
    window.addEventListener("pointerup", () => R.cancelHold()),
    window.addEventListener("pointercancel", () => R.cancelHold()),
    pe.addEventListener("click", () => {
      R.handleMemoryClick() ||
        (window.JIHANKI_AUDIO.start(),
        window.JIHANKI_AUDIO.sfx("button"),
        se(),
        window.JIHANKI_ARTIFACT_WINDOW.isOpen() ||
          window.JIHANKI_ANOMALIES.maybe("pickup"));
    }),
    n?.addEventListener("click", L),
    document.getElementById("artifact-close").addEventListener("click", ae),
    t.addEventListener("click", (e) => {
      e.target === t && L();
    }),
    t.addEventListener("click", (e) => {
      e.target === t && ae();
    }),
    a.addEventListener(
      "click",
      (e) => {
        const t = e.target.closest(
          ".atlas-shell button, .atlas-record-return button, .archive-experience-actions button, .experience-source-return button",
        );
        t && L(t);
      },
      !0,
    ),
    a.addEventListener("click", (e) => {
      if (b.handleClick(e.target)) return;
      const t = e.target.closest("[data-experience-action]");
      if (t) {
        const e = window.JIHANKI_EXPERIENCE?.execute?.(
          t.dataset.experienceProfile,
          t.dataset.experienceAffordance,
          N?.item?.id,
        );
        return void y(
          e?.accepted
            ? "OPENED SOURCE CONNECTIONS IN ATLAS."
            : e?.message || "THIS CONTEXTUAL ACTION IS NOT AVAILABLE.",
        );
      }
      const n = e.target.closest("[data-museum-tab]");
      if (n) return void le(n.dataset.museumTab);
      const o = e.target.closest("[data-museum-open]");
      if (o) {
        const e = l(o.dataset.museumOpen);
        return void (e && ie(e));
      }
      const i = e.target.closest("[data-museum-object]");
      if (i) {
        const e = window.JIHANKI_COLLECTION.objects().find(
          (e) => e.id === i.dataset.museumObject,
        );
        return void (e && Ie(e));
      }
      if (e.target.closest("[data-museum-keep]") && N?.item)
        return (
          window.JIHANKI_MUSEUM.toggleKeep(N.item.id),
          M(),
          void U(
            window.JIHANKI_MUSEUM.isKept(N.item.id)
              ? "WORK KEPT IN YOUR MUSEUM."
              : "WORK REMOVED FROM YOUR MUSEUM.",
          )
        );
      if (e.target.closest("[data-museum-add-shelf]") && N?.item) {
        const t = a.querySelector("[data-museum-shelf]")?.value;
        if (!t) return void U("SELECT A SHELF FIRST.");
        try {
          (window.JIHANKI_MUSEUM.addToShelf(t, N.item.id),
            U("WORK ADDED TO YOUR SHELF."));
        } catch (e) {
          U(e.message);
        }
        return;
      }
      if (e.target.closest("[data-return-museum]")) return void le(f);
      if (e.target.closest("[data-museum-create-shelf]")) {
        try {
          (window.JIHANKI_MUSEUM.createShelf(
            a.querySelector("#museum-shelf-name")?.value || "",
          ),
            le("shelves"));
        } catch (e) {
          y(e.message);
        }
        return;
      }
      const r = e.target.closest("[data-museum-export-shelf]");
      if (r)
        return void window.JIHANKI_MUSEUM.exportShelfCard(
          r.dataset.museumExportShelf,
        );
      const s = e.target.closest("[data-museum-delete-shelf]");
      if (s)
        return void (
          window.confirm(
            "Delete this shelf? Works and souvenirs remain unchanged.",
          ) &&
          (window.JIHANKI_MUSEUM.deleteShelf(s.dataset.museumDeleteShelf),
          le("shelves"))
        );
      const c = e.target.closest("[data-museum-remove-shelf-item]");
      if (c)
        return (
          window.JIHANKI_MUSEUM.removeFromShelf(
            c.dataset.museumRemoveShelfItem,
            c.dataset.museumRemoveId,
          ),
          void le("shelves")
        );
      const d = e.target.closest("[data-museum-care]");
      if (d)
        return void (function (e) {
          const t = window.JIHANKI_MUSEUM;
          if ("export" === e)
            return (t.exportFile(), void y("Personal museum backup exported."));
          if ("import" === e)
            return void a.querySelector("#museum-import-file")?.click();
          if ("export-collection" === e)
            return void window.JIHANKI_COLLECTION.exportFile();
          if ("import-collection" === e)
            return void a.querySelector("#collection-import-file")?.click();
          if ("reset-preferences" === e)
            return void (
              window.confirm("Reset museum view preference only?") &&
              (t.resetPreferences(),
              le("overview"),
              y("Museum view preference reset."))
            );
          const n = {
            "clear-kept": [
              "Clear saved works from this browser's museum?",
              () => t.clearKept(),
            ],
            "clear-shelves": [
              "Delete all personal shelves? Works and souvenirs remain.",
              () => t.clearShelves(),
            ],
            "clear-trail": [
              "Clear the local visit trail? Saved works and shelves remain.",
              () => t.clearTrail(),
            ],
            "clear-collection": [
              "Clear collected works and souvenir objects? Receipts, shelves, saved works and visit trail remain.",
              () => window.JIHANKI_COLLECTION.clear(),
            ],
            "reset-personality": [
              "Reset machine personality only? Museum, collection and receipts remain.",
              () => window.JIHANKI_PERSONALITY.reset(),
            ],
          }[e];
          n &&
            window.confirm(n[0]) &&
            (n[1](), le(f), y("Selected local data cleared."));
        })(d.dataset.museumCare);
      const u = e.target.closest("[data-search-open]");
      if (u) {
        const e = l(u.dataset.searchOpen);
        return void (e && ie(e));
      }
      const I = e.target.closest("[data-explore-id]");
      if (I) {
        const e = l(I.dataset.exploreId);
        return void (e && $(e));
      }
      const p = e.target.closest("[data-panel-back]");
      if (p) {
        const e = l(p.dataset.panelBack);
        return void (e && ie(e));
      }
      const A = e.target.closest("[data-map-pin-note]");
      if (A) {
        const e = l(A.dataset.mapPinNote);
        return void (e && ("atlas" === E ? (Y(), ie(e)) : X(e)));
      }
      const w = e.target.closest("[data-map-trail-note]");
      if (w) {
        const e = l(w.dataset.mapTrailNote);
        return void (e && ("atlas" === E ? (Y(), ie(e)) : X(e)));
      }
      const v = e.target.closest("[data-map-photo]");
      if (v) {
        const e = l(v.dataset.mapPhoto);
        return void (e && ("atlas" === E ? (Y(), ie(e)) : X(e)));
      }
      const g = e.target.closest("[data-map-place]");
      if (g)
        return void ("atlas" === E
          ? B("territory", { ...S.getAtlasState(), place: g.dataset.mapPlace })
          : ((T = g.dataset.mapPlace), G(), ce(T)));
      var T;
      const h = e.target.closest("[data-map-mode]");
      if (h) return void j(h.dataset.mapMode);
      const O = e.target.closest("[data-open-map]");
      if (O) return void j(O.dataset.openMap);
      const C = e.target.closest("[data-collectible-download]");
      if (C)
        return void window.JIHANKI_COLLECTION.downloadObject(
          C.dataset.collectibleDownload,
        );
      const R = e.target.closest("[data-media-retry]");
      if (R) {
        const e = R.closest(
            "figure, .markdown-image-frame, .temporal-record-media",
          ),
          t = e?.querySelector("img") || a.querySelector("#artifact-body img"),
          n = a.querySelector("#artifact-body audio, #artifact-body video");
        if (t) {
          const a =
              t.dataset.originalSrc || t.getAttribute("src").split(/[?#]/)[0],
            n = new URL(a, document.baseURI);
          (n.searchParams.set("retry", String(Date.now())),
            delete t.dataset.placeholderTried,
            (t.src = n.href));
          const o =
            e?.querySelector(".artifact-media-status") ||
            R.closest(".artifact-media-status");
          o && (o.textContent = "RETRYING IMAGE LOAD…");
        } else if (n) {
          n.load();
          const e = a.querySelector(".media-load-status");
          e && (e.textContent = "RETRYING MEDIA LOAD…");
        }
        return;
      }
      const H = e.target.closest("button,a");
      if (H) {
        if ("insert-credit-current" === H.dataset.action)
          return (P("artifact"), void M());
        if ("purchase-current" !== H.dataset.action) {
          if (H.dataset.objectSource) {
            const e = l(H.dataset.objectSource);
            return void (e && ie(e));
          }
          if (H.dataset.relatedId) {
            const e = l(H.dataset.relatedId);
            return void (e && ie(e));
          }
          H.dataset.place
            ? ce(H.dataset.place)
            : "print" !== H.dataset.receiptAction
              ? "download" !== H.dataset.receiptAction ||
                window.JIHANKI_RECEIPTS.download(H.dataset.receiptId)
              : window.JIHANKI_RECEIPTS.print(H.dataset.receiptId);
        } else re(l(m));
      }
    }),
    a.addEventListener("submit", (e) => {
      if (!e.target.closest("[data-atlas-search-form]")) return;
      e.preventDefault();
      const t = a.querySelector("#atlas-record-search")?.value || "";
      B("constellations", {
        ...S.getAtlasState(),
        query: t,
        recordId: null,
        focusRecordId: null,
      });
    }),
    a.addEventListener("input", (e) => {
      if ("archive-search-input" === e.target.id) {
        const t = e.target,
          n = a.querySelector("#archive-search-results"),
          o = t.value,
          i = String((Number(t.dataset.searchRequest) || 0) + 1);
        ((t.dataset.searchRequest = i),
          n &&
            (n.innerHTML =
              '<div class="exploration-empty">SEARCHING THE ARCHIVE…</div>'),
          window.JIHANKI_BOOT_STATUS?.signal("search", { query: o }),
          window.JIHANKI_DOCUMENTS?.prepareQuery?.(o).then(() => {
            n &&
              t.isConnected &&
              t.value === o &&
              t.dataset.searchRequest === i &&
              (n.innerHTML = window.JIHANKI_DISCOVERY.renderSearchResults(o));
          }));
      }
      if ("museum-search" === e.target.id) {
        const t = a.querySelector("#museum-category")?.value || "all",
          n = a.querySelector("#museum-sort")?.value || "recent",
          o = a.querySelector("#museum-work-list");
        o && (o.innerHTML = de(e.target.value, t, n));
      }
    }),
    a.addEventListener("change", async (e) => {
      if ("museum-category" === e.target.id || "museum-sort" === e.target.id) {
        const e = a.querySelector("#museum-search")?.value || "",
          t = a.querySelector("#museum-category")?.value || "all",
          n = a.querySelector("#museum-sort")?.value || "recent",
          o = a.querySelector("#museum-work-list");
        return (
          o && (o.innerHTML = de(e, t, n)),
          void window.JIHANKI_MUSEUM.setView(f, n, t)
        );
      }
      if ("museum-import-file" === e.target.id && e.target.files?.[0])
        try {
          const t = await window.JIHANKI_MUSEUM.importFile(e.target.files[0]);
          (le("care"),
            y(
              "Museum backup imported. " +
                t.kept +
                " saved works, " +
                t.shelves +
                " shelves.",
            ));
        } catch (e) {
          window.alert("Museum import failed: " + e.message);
        } finally {
          e.target.value = "";
        }
      else if ("collection-import-file" === e.target.id && e.target.files?.[0])
        try {
          const t = await window.JIHANKI_COLLECTION.importFile(
            e.target.files[0],
          );
          (le("care"),
            y(
              "Collection imported. " +
                t.records +
                " works and " +
                t.objects +
                " objects.",
            ));
        } catch (e) {
          window.alert("Collection import failed: " + e.message);
        } finally {
          e.target.value = "";
        }
    }),
    e.addEventListener("change", async (e) => {
      if ("collection-import-file" === e.target.id && e.target.files?.[0])
        try {
          const t = await window.JIHANKI_COLLECTION.importFile(
            e.target.files[0],
          );
          (ue(),
            y(
              "Collection imported. " +
                t.records +
                " records and " +
                t.objects +
                " objects read.",
            ));
        } catch (e) {
          (y("Collection import failed. " + e.message),
            window.alert("JIHANKI import failed: " + e.message));
        } finally {
          e.target.value = "";
        }
    }),
    e.addEventListener("click", (t) => {
      if (t.target.closest("[data-return-map]")) return void Q();
      const a = t.target.closest("[data-home-action]");
      if (a) {
        const e = a.dataset.homeAction;
        if ("collection" === e) return void ue();
        if ("map" === e) return (L(), void B("territory"));
        if ("search" === e) return void W();
        if ("installation" === e) return void Z();
        if ("audio" === e) {
          const e = window.JIHANKI_AUDIO.toggleMute();
          return (
            window.JIHANKI_EVENTS.record("ambient-control", { muted: e }),
            (a.dataset.muted = String(e)),
            a.setAttribute("aria-pressed", String(!e)),
            a.setAttribute(
              "aria-label",
              (e ? "Enable" : "Mute") +
                " background ambience and vending-machine sounds",
            ),
            (a.title = e
              ? "Sound off. Activate to enable."
              : "Sound on. Activate to mute."),
            void (a.textContent = e ? "SOUND / OFF" : "SOUND / ON")
          );
        }
      }
      const n = t.target.closest("[data-collectible-open]");
      if (n) {
        const e = window.JIHANKI_COLLECTION.objects().find(
          (e) => e.id === n.dataset.collectibleOpen,
        );
        return void (e && Ie(e));
      }
      const o = t.target.closest("[data-collection-action]");
      if (o)
        return void ("export" === o.dataset.collectionAction
          ? (window.JIHANKI_COLLECTION.exportFile(), ue())
          : "import" === o.dataset.collectionAction
            ? e.querySelector("#collection-import-file")?.click()
            : "clear" === o.dataset.collectionAction &&
              window.confirm(
                "Clear this browser's collection and collectible objects? Receipts and event history will remain unchanged.",
              ) &&
              (window.JIHANKI_COLLECTION.clear(), ue()));
      if (t.target.closest("[data-audio-toggle]")) {
        const e = window.JIHANKI_AUDIO.toggleMute();
        return (
          window.JIHANKI_EVENTS.record("ambient-control", { muted: e }),
          void window.JIHANKI_MAINTENANCE.render("ambient")
        );
      }
      const i = t.target.closest("[data-maint-collection-action]");
      if (i && R.isActive())
        return (
          "export" === i.dataset.maintCollectionAction
            ? window.JIHANKI_COLLECTION.exportFile()
            : "clear" === i.dataset.maintCollectionAction &&
              window.confirm(
                "Clear this browser's JIHANKI collection? Receipts will remain unchanged.",
              ) &&
              window.JIHANKI_COLLECTION.clear(),
          void window.JIHANKI_MAINTENANCE.render("collection")
        );
      const r = t.target.closest("[data-maint-section]");
      if (r && R.isActive())
        return void window.JIHANKI_MAINTENANCE.render(r.dataset.maintSection);
      if (t.target.closest("[data-maint-exit]")) return void R.exit();
      const s = t.target.closest("[data-service-item]");
      if (s && R.isActive()) {
        const e = l(s.dataset.serviceItem);
        return void (e && ie(e));
      }
      const c = t.target.closest("[data-maint-place]");
      if (c && R.isActive()) return void ce(c.dataset.maintPlace);
      const d = t.target.closest(".archive-item[data-archive-id]");
      if (!d) return;
      const u = l(d.dataset.archiveId);
      u && ie(u);
    }),
    window.addEventListener("jihanki:receipt-download-started", (e) => {
      const t = e.detail?.receiptCode;
      _("RECEIPT_DOWNLOAD_STARTED", { receiptCode: t }).accepted &&
        (window.JIHANKI_EVENTS.record("receipt-download-started", { code: t }),
        K(),
        y("Receipt download started: " + t + "."));
    }),
    window.addEventListener("jihanki:receipt-printed", (e) => {
      const t = e.detail?.receiptCode;
      _("RECEIPT_PRINT_DIALOG_OPENED", { receiptCode: t }).accepted &&
        (window.JIHANKI_EVENTS.record("receipt-print-dialog-opened", {
          code: t,
        }),
        K(),
        y("Receipt print dialog opened: " + t + "."));
    }),
    document.addEventListener("keydown", (e) => {
      if (
        !window.JIHANKI_ARTIFACT_WINDOW.handleKeydown(e, ae) &&
        !(
          "m" !== e.key.toLowerCase() ||
          e.ctrlKey ||
          e.metaKey ||
          e.altKey ||
          window.JIHANKI_ARTIFACT_WINDOW.isOpen() ||
          ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)
        )
      ) {
        const e = window.JIHANKI_AUDIO.toggleMute();
        (window.JIHANKI_EVENTS.record("ambient-control", {
          muted: e,
          source: "keyboard",
        }),
          R.isActive()
            ? window.JIHANKI_MAINTENANCE.render("ambient")
            : A || x());
      }
    }),
    (window.JIHANKI_MACHINE = window.JIHANKI_MACHINE_API.create({
      openItem: ie,
      purchase: re,
      dispense: se,
      showCategory: te,
      showLocation: ce,
      showCollection: ue,
      enterGameMode: function () {
        if (R.isActive()) return { accepted: !1, reason: "machine-in-service" };
        if (I.purchasePending || "pending" === I.transaction.status)
          return { accepted: !1, reason: "transaction-busy" };
        window.JIHANKI_ARTIFACT_WINDOW.isOpen() && ae();
        const e = _("ENTER_GAME_MODE");
        return (
          e.accepted &&
            ((A = null), (T = null), window.JIHANKI_AUDIO.setState("idle")),
          e
        );
      },
      exitGameMode: function () {
        const e = _("EXIT_GAME_MODE");
        return e.accepted
          ? (window.JIHANKI_ARTIFACT_WINDOW.isOpen() && ae(),
            (A = null),
            (T = null),
            x(),
            e)
          : e;
      },
      openGameDialog: function (e = {}) {
        const t = e && "object" == typeof e ? e : {},
          a = String(t.id || "").trim(),
          n = String(t.title || "").trim(),
          o = t.content;
        if (!/^[a-z0-9][a-z0-9._:-]{0,79}$/i.test(a))
          return { accepted: !1, reason: "invalid-dialog-id" };
        if (!n || "string" != typeof o || !o.trim())
          return { accepted: !1, reason: "invalid-dialog-content" };
        if (R.isActive()) return { accepted: !1, reason: "machine-in-service" };
        if (I.purchasePending || "pending" === I.transaction.status)
          return { accepted: !1, reason: "transaction-busy" };
        if ("game" !== E) return { accepted: !1, reason: "not-in-game-mode" };
        if ("none" !== I.overlay || window.JIHANKI_ARTIFACT_WINDOW.isOpen())
          return { accepted: !1, reason: "overlay-open" };
        const i = t.returnFocus,
          r =
            i && i.isConnected && "function" == typeof i.focus
              ? i
              : document.activeElement,
          s = window.JIHANKI_AUDIO.getState?.().state || J();
        return (
          F(n, o, "browsing", "game"),
          window.JIHANKI_ARTIFACT_WINDOW.isOpen() &&
          "game" === E &&
          "panel" === I.overlay
            ? ((h = a),
              (O = s),
              window.JIHANKI_ARTIFACT_WINDOW.setReturnFocus(r),
              window.JIHANKI_EVENTS?.record("game-dialog-opened", {
                dialogId: a,
              }),
              { accepted: !0, reason: null, dialogId: a })
            : { accepted: !1, reason: "dialog-open-failed" }
        );
      },
      closeGameDialog: function (e) {
        const t = String(e || "").trim();
        return h &&
          t &&
          t === h &&
          window.JIHANKI_ARTIFACT_WINDOW.isOpen() &&
          "game" === E &&
          "panel" === I.overlay
          ? (ae(), { accepted: !0, reason: null, dialogId: t })
          : { accepted: !1, reason: "game-dialog-not-open" };
      },
      canOpenAtlasFromRecord: q,
      openAtlasFromRecord: function (e, t, a) {
        const n = String(a || "").trim(),
          o = t && "object" == typeof t ? t : {},
          i = q(e, n, o);
        if (!i.available) return { accepted: !1, reason: i.reason };
        const r = l(n);
        return (
          S.setExperienceReturn({ recordId: n, title: r.title || n }),
          B(
            e,
            { ...o, recordId: n, focusRecordId: n },
            { preserveExperienceReturn: !0 },
          ),
          window.JIHANKI_ARTIFACT_WINDOW.isOpen() && "atlas" === E
            ? { accepted: !0, reason: null }
            : (S.clearExperienceReturn(),
              { accepted: !1, reason: "atlas-open-failed" })
        );
      },
      openSearch: W,
      openMap: j,
      openArchaeology: $,
      openSoundscape: Z,
      openMuseum: le,
      getState: () => ({
        credits: p,
        selectedId: m,
        activeCategory: A,
        currentView: E,
        overlay: I.overlay,
        transaction: { ...I.transaction },
        purchasePending: I.purchasePending,
        interactionRevision: I.revision,
        maintenanceActive: R.isActive(),
        activeGameDialogId: h,
        navigation: S.snapshot(),
        ambient: window.JIHANKI_AUDIO.getState(),
      }),
    })),
    window.JIHANKI_EVENTS.record("machine-booted", { items: d().length }),
    D(),
    x());
})();
