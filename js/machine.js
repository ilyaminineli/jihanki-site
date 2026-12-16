!(function () {
  "use strict";
  const e = document.getElementById("screen-content"),
    t = document.getElementById("artifact"),
    a = document.getElementById("artifact-content"),
    o = document.getElementById("artifact-close"),
    n = t?.querySelector(".artifact-window"),
    i = document.getElementById("credit-display"),
    r = document.getElementById("machine-announcer"),
    s = (e) => window.JIHANKI_MARKDOWN.escape(e),
    c = () => window.JIHANKI_ARCHIVE_CATALOGUE,
    l = () => c()?.all?.() || window.JIHANKI_ARCHIVE || [],
    d = (e) => {
      const t = c()?.get?.(e) || l().find((t) => String(t.id) === String(e));
      if (t) return t;
      const a = window.JIHANKI_COLLECTION?.all().find(
        (t) => String(t.id) === String(e),
      );
      return a ? window.JIHANKI_COLLECTION.resolve(a) || a : null;
    },
    u = window.JIHANKI_INTERACTION;
  let m = u.createState(),
    p = m.credits,
    I = m.selectedId,
    E = null,
    w = null,
    A = !1,
    v = 0,
    f = null,
    N = !1,
    g = [],
    h = m.view,
    b = null;
  function S() {
    document
      .querySelectorAll("#products .product[data-category]")
      .forEach((e) => {
        const t =
          "text-index" === e.dataset.category ? "notes" : e.dataset.category;
        e.setAttribute("aria-pressed", String(E === t));
      });
  }
  let O = 0,
    C = "overview",
    y = null,
    K = null,
    _ = null;
  const navigation = window.JIHANKI_MACHINE_NAVIGATION.create({
    atlas: window.JIHANKI_ATLAS,
    getMachineView: () => h,
    isArtifactOpen: () => window.JIHANKI_ARTIFACT_WINDOW.isOpen(),
    captureMapSnapshot: () => window.JIHANKI_MAP?.snapshot?.(a) || null,
    getMachineScrollTop: () => n?.scrollTop || 0,
    getContentScrollTop: () => a.scrollTop || 0,
  });
  function D(e) {
    document.body.classList.toggle("sound-lab-open", Boolean(e));
  }
  function J(e) {
    r && (r.textContent = String(e || ""));
  }
  function M(e, t = {}) {
    const a = u.transition(m, e, t);
    return (
      (m = a.state),
      (p = m.credits),
      (I = m.selectedId),
      (h = m.view),
      a.accepted ||
        window.JIHANKI_EVENTS?.record("machine-transition-rejected", {
          event: e,
          reason: a.reason,
          view: h,
          overlay: m.overlay,
        }),
      a
    );
  }
  function U() {
    const e = a.querySelector("[data-transaction-confirmation]");
    if (!e) return;
    const t = m.transaction;
    e.textContent =
      ("receipt-download-started" === t.status
        ? "RECEIPT DOWNLOAD STARTED"
        : "print-dialog-opened" === t.status
          ? "PRINT DIALOG OPENED"
          : "ITEM DISPENSED / RECEIPT CREATED") +
      " / " +
      t.receiptCode;
  }
  function k() {
    const t = Math.max(0, Math.min(u.LIMITS.credits, Number(m.credits) || 0));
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
    const o = a.querySelector(".artifact-credit-status");
    (o && (o.textContent = "CREDIT BALANCE / " + t),
      (function (t) {
        const a = e.querySelector(".boot[data-credit-feedback]");
        if (!a) return;
        const o = a.querySelector("[data-credit-feedback-title]"),
          n = a.querySelector("[data-credit-feedback-subtitle]"),
          i = a.querySelector("[data-credit-feedback-footer]");
        if (!o || !n || !i) return;
        const r = u.LIMITS.credits,
          s = m.transaction || {},
          c =
            "accepted" === a.dataset.creditFeedback &&
            "credit-accepted" === s.status &&
            t > 0,
          l =
            "limit" === a.dataset.creditFeedback &&
            "credit-limit" === s.reason &&
            t >= r;
        c
          ? ((o.textContent = "COIN ACCEPTED"),
            (n.textContent = t + " CREDIT" + (1 === t ? "" : "S")),
            (i.textContent = "PICK UP YOUR ITEM"))
          : l
            ? ((o.textContent = "CREDIT LIMIT"),
              (n.textContent = t + " / " + r + " CREDITS"),
              (i.textContent = "DISPENSE AN ITEM FIRST"))
            : ((o.textContent = "CREDIT BALANCE"),
              (n.textContent = t + " / " + r + " CREDITS"),
              (i.textContent =
                t > 0 ? "PICK UP YOUR ITEM" : "INSERT A COIN TO CONTINUE"));
      })(t));
  }
  function P() {
    return A || "service" === h
      ? "service"
      : {
          category: "browsing",
          location: "browsing",
          collection: "collection",
          museum: "collection",
          exploration: "browsing",
          temporal: "idle",
        }[h] || "idle";
  }
  function x(e) {
    window.JIHANKI_AUDIO?.sfx?.("button", e);
  }
  function V() {
    const e = a.querySelector(".artifact-actions");
    if (!e || !b) return;
    const t = b.item,
      o = b.receipt,
      n = l().some((e) => String(e.id) === String(t.id)),
      i = !window.JIHANKI_INVENTORY.isAvailable(t);
    let r = "";
    !n ||
      i ||
      o ||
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
      d = window.JIHANKI_MUSEUM?.isKept(t.id) || !1,
      u = window.JIHANKI_MUSEUM?.shelves() || [],
      m = window.JIHANKI_MUSEUM
        ? '<div class="museum-artifact-tools" aria-label="Personal collection actions"><button type="button" data-museum-keep>' +
          (d ? "REMOVE FROM KEPT WORKS" : "SAVE TO KEPT WORKS") +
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
      I =
        "museum" === h
          ? '<button type="button" data-return-museum>Return to my collection</button>'
          : "";
    e.innerHTML =
      '<span class="artifact-credit-status">CREDIT BALANCE / ' +
      p +
      "</span>" +
      r +
      c +
      m +
      I;
  }
  function j(e) {
    let o = a.querySelector(".artifact-feedback");
    (!o &&
      window.JIHANKI_ARTIFACT_WINDOW.isOpen() &&
      ((o = document.createElement("div")),
      (o.className = "artifact-feedback"),
      o.setAttribute("role", "status"),
      o.setAttribute("aria-live", "polite"),
      a.appendChild(o)),
      o && (o.textContent = String(e || "")),
      e && J(e));
  }
  function B(e, a, o) {
    if (window.JIHANKI_ARTIFACT_WINDOW.isOpen())
      return (j([e, a, o].filter(Boolean).join(". ")), void V());
    F(e, a, o);
  }
  function Y(e) {
    window.JIHANKI_AUDIO.start();
    const a = "artifact" === e || window.JIHANKI_ARTIFACT_WINDOW.isOpen();
    return p >= u.LIMITS.credits
      ? (M("INSERT_CREDIT", { source: e || "physical" }),
        a
          ? j("CREDIT LIMIT REACHED. DISPENSE AN ITEM FIRST")
          : F("CREDIT LIMIT", "MAXIMUM 9 CREDITS", "DISPENSE AN ITEM FIRST"),
        V(),
        window.JIHANKI_EVENTS.record("coin-rejected", {
          credits: p,
          reason: "credit-limit",
          source: e || "physical",
        }),
        !1)
      : (ve("COIN"),
        !(
          !M("INSERT_CREDIT", { source: e || "physical" }).accepted ||
          (window.JIHANKI_AUDIO?.eventCue?.("coinDrop"),
          k(),
          window.JIHANKI_AUDIO.setState("dispensing", 850),
          Date.now() < v
            ? a
              ? j("SERVICE SEQUENCE READY. HOLD / PICK UP")
              : F(
                  "SERVICE SEQUENCE READY",
                  "HOLD / PICK UP",
                  "INTERNAL SERVICE",
                )
            : a
              ? (j(
                  "COIN ACCEPTED / " +
                    p +
                    " CREDIT" +
                    (1 === p ? "" : "S") +
                    " AVAILABLE",
                ),
                V())
              : F(
                  "COIN ACCEPTED",
                  p + " CREDIT" + (1 === p ? "" : "S"),
                  "PICK UP YOUR ITEM",
                ),
          window.JIHANKI_EVENTS.record("coin-accepted", {
            credits: p,
            source: e || "physical",
          }),
          a || "artifact" === e || !window.JIHANKI_ANOMALIES.maybe("coin"))
        ));
  }
  function q() {
    (navigation.reset(),
      (y = null),
      (E = null),
      S(),
      M("NAVIGATE_HOME"),
      window.JIHANKI_AUDIO.setState("idle"),
      k());
    const t = window.JIHANKI_COLLECTION.count(),
      a = window.JIHANKI_AUDIO.isMuted(),
      o = a ? "SOUND / OFF" : "SOUND / ON",
      n = window.JIHANKI_PERSONALITY?.homeLine() || "SELECT A MEMORY",
      i =
        window.JIHANKI_QUIET_SIGNALS?.homeLine() ||
        window.JIHANKI_BOOT_STATUS?.homeLine(n) ||
        n;
    ((e.innerHTML =
      '<div class="boot home-boot"><div class="home-wordmark-stack"><div class="boot-japanese">自販機</div><div class="boot-title">JIHANKI</div></div><div class="boot-loading">' +
      s(i) +
      '</div><div class="home-primary"><button type="button" data-home-action="map">ATLAS OF TRACES</button></div><div class="home-actions"><button type="button" data-home-action="collection">COLLECTION / ' +
      t +
      '</button><button type="button" data-home-action="search">SEARCH</button><button type="button" class="home-audio" data-home-action="audio" data-muted="' +
      a +
      '" aria-label="' +
      o +
      " — " +
      (a ? "Enable" : "Mute") +
      ' background ambience and vending-machine sounds" aria-pressed="' +
      !a +
      '" title="' +
      (a ? "Sound off. Activate to enable." : "Sound on. Activate to mute.") +
      '"><svg class="home-audio-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="home-audio-speaker" d="M4 9h3l5-4v14l-5-4H4z"></path><path class="home-audio-wave" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"></path><path class="home-audio-muted-mark" d="m16 9 5 6m0-6-5 6"></path></svg><span class="sr-only">' +
      o +
      "</span></button></div></div>"),
      J(
        "JIHANKI home. Atlas of Traces, collection, search and archive sound through the SOUND slot. " +
          t +
          " collected works. " +
          i,
      ));
  }
  function F(t, a, o) {
    const n = [t, a, o].filter(Boolean).join(". ");
    if (e?.querySelector(".crt-game-scene"))
      return (
        J(n),
        window.dispatchEvent(
          new window.CustomEvent("jihanki:machine-notice", {
            detail: { message: n },
          }),
        ),
        void k()
      );
    const i =
        "COIN ACCEPTED" === t
          ? "accepted"
          : "CREDIT LIMIT" === t
            ? "limit"
            : null,
      r = i ? ' data-credit-feedback="' + i + '"' : "",
      c = i ? " data-credit-feedback-title" : "",
      l = i ? " data-credit-feedback-subtitle" : "",
      d = i ? " data-credit-feedback-footer" : "";
    ((e.innerHTML =
      '<div class="boot"' +
      r +
      '><div class="boot-title"' +
      c +
      ">" +
      s(t) +
      '</div><div class="boot-subtitle"' +
      l +
      ">" +
      s(a || "") +
      '</div><div class="boot-loading"' +
      d +
      ">" +
      s(o || "") +
      "</div></div>"),
      J([t, a, o].filter(Boolean).join(". ")),
      k());
  }
  function G(e, i, r, s, c = {}) {
    (window.JIHANKI_ARTIFACT_WINDOW.isOpen() &&
      se({ preserveExperienceReturn: !0 === c.preserveExperienceReturn }),
      M("OPEN_PANEL", { view: s || "exploration" }),
      (E = null),
      window.JIHANKI_AUDIO.setState(r || "browsing"),
      window.JIHANKI_AUDIO.suppressForPanel("artifact-panel", !0),
      (O += 1),
      (b = null),
      window.JIHANKI_ARTIFACT_WINDOW.captureReturnFocus(document.activeElement),
      (a.innerHTML = '<div class="exploration-panel">' + i + "</div>"),
      void 0 !== n && n && (n.scrollTop = 0),
      a && (a.scrollTop = 0),
      a.querySelectorAll("img").forEach(ce),
      window.JIHANKI_ARTIFACT_WINDOW.open({ label: e }));
    window.JIHANKI_ARTIFACT_WINDOW.focusInitial();
    J(e + " opened.");
  }
  async function W(e) {
    await (window.JIHANKI_DOCUMENTS_READY || Promise.resolve(!1));
    const t = String(e || "");
    (G(
      "ARCHIVE SEARCH",
      '<label class="archive-search-label" for="archive-search-input">SEARCH THE ARCHIVE</label><input id="archive-search-input" type="search" autocomplete="off" placeholder="A place, voice, sound, title…" aria-label="Search full archive text, citations, places and contributors" value="' +
        s(t) +
        '"><div id="archive-search-results" class="archive-search-results">' +
        window.JIHANKI_DISCOVERY.renderSearchResults(t) +
        '</div><p class="exploration-footnote">Search includes full document text, creative work, source citations, dates, contributors and known locations.</p>',
    ),
      window.JIHANKI_BOOT_STATUS?.signal("search", { query: t }));
    const o = a.querySelector("#archive-search-input"),
      n = !!(
        window.matchMedia?.("(pointer: coarse)").matches ||
        navigator.maxTouchPoints > 0
      );
    o && !n && (o.focus(), o.setSelectionRange(o.value.length, o.value.length));
  }
  function X(e, t) {
    t || (y = null);
    const o = e || "geography";
    (G("記憶の地図", window.JIHANKI_MAP.render(o)),
      window.JIHANKI_BOOT_STATUS?.signal("map", { mode: o }),
      window.JIHANKI_MAP.bind(a),
      t && window.JIHANKI_MAP.restore(a, t));
  }
  function z(e = "territory", o, n = {}) {
    const availableViews = (window.JIHANKI_ATLAS?.views?.() || []).map(
        (view) => view.id,
      ),
      view = availableViews.includes(e) ? e : "territory",
      replacingAtlas =
        "atlas" === h && window.JIHANKI_ARTIFACT_WINDOW.isOpen(),
      currentState = navigation.getAtlasState(),
      capturedMapSnapshot =
        replacingAtlas && currentState.view === "territory"
          ? window.JIHANKI_MAP?.snapshot?.(a) ||
            currentState.mapSnapshot ||
            null
          : currentState.mapSnapshot || null,
      requestedState = {
        ...(replacingAtlas ? currentState : {}),
        ...(o && typeof o === "object" ? o : {}),
        ...(capturedMapSnapshot ? { mapSnapshot: capturedMapSnapshot } : {}),
      },
      atlasState = navigation.setAtlasState(view, requestedState),
      experienceReturn = navigation.getExperienceReturn(),
      preserveExperienceReturn =
        n.preserveExperienceReturn === true ||
        (replacingAtlas && Boolean(experienceReturn)),
      returnMarkup =
        preserveExperienceReturn && experienceReturn
          ? '<div class="experience-source-return"><button type="button" data-return-experience-record>← BACK TO SOURCE RECORD / ' +
            s(experienceReturn.title || experienceReturn.recordId) +
            "</button></div>"
          : "";

    G(
      "ATLAS OF TRACES",
      returnMarkup + window.JIHANKI_ATLAS.render(view, atlasState),
      "reading",
      "atlas",
      { preserveExperienceReturn },
    );
    if ("territory" === view) {
      window.JIHANKI_MAP?.bind?.(a);
      if (atlasState.mapSnapshot) {
        window.JIHANKI_MAP?.restore?.(a, atlasState.mapSnapshot);
      }
    }
    window.JIHANKI_BOOT_STATUS?.signal("atlas", {
      view,
      focusRecordId: atlasState.focusRecordId || null,
    });
  }
  function $(e, t, a = {}) {
    const o = String(t || "").trim(),
      n = d(o);
    if (!n || String(b?.item?.id || "") !== o)
      return { available: !1, reason: "source-record-not-open" };
    if (A) return { available: !1, reason: "machine-in-service" };
    if (m.purchasePending || "pending" === m.transaction.status)
      return { available: !1, reason: "transaction-busy" };
    if (!(window.JIHANKI_ATLAS?.views?.().map((e) => e.id) || []).includes(e))
      return { available: !1, reason: "unsupported-atlas-view" };
    const i = String(a?.place || "").trim();
    if (i) {
      if ("territory" !== e)
        return { available: !1, reason: "place-requires-territory-view" };
      if (
        !(window.JIHANKI_GEOGRAPHY?.locations?.(n) || []).some(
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
  function Q() {
    return navigation.captureAtlasReturn();
  }
  function Z() {
    const e = window.JIHANKI_MAP?.snapshot(a);
    return (e && (y = e), !!e);
  }
  function ee(e) {
    (Z(), de(e));
  }
  function te() {
    return y
      ? '<div class="map-expedition-return"><button type="button" data-return-map>BACK TO MAP / EXPEDITION</button></div>'
      : "";
  }
  function ae() {
    const e = y;
    e && ((y = null), X(e.mode, e));
  }
  function oe(e) {
    e &&
      (G(
        "MEMORY ARCHAEOLOGY",
        '<div class="exploration-return"><button type="button" data-panel-back="' +
          s(e.id) +
          '">RETURN TO RECORD</button></div>' +
          window.JIHANKI_DISCOVERY.renderGraph(e.id),
      ),
      window.JIHANKI_BOOT_STATUS?.signal("archaeology"),
      a.querySelectorAll(".relation-media img").forEach(ce));
  }
  function ne() {
    (G("ACOUSTIC FIELD", window.JIHANKI_SOUNDSCAPE.render(), "reading"),
      D(!0),
      window.JIHANKI_AUDIO.suppressForPanel("artifact-panel", !1),
      (E = "sound"),
      S(),
      window.JIHANKI_BOOT_STATUS?.signal("soundlab"),
      window.JIHANKI_SOUNDSCAPE.bind(a),
      window.JIHANKI_AUDIO.bindMedia(a));
  }
  function ie(e) {
    const t = window.JIHANKI_INVENTORY.status(e);
    return (
      '<span class="archive-stock status-' +
      s(t) +
      '">' +
      s(window.JIHANKI_INVENTORY.label(e)) +
      "</span>"
    );
  }
  function re(a) {
    (K && window.JIHANKI_ARTIFACT_WINDOW.isOpen() && se(),
      M("BROWSE_CATEGORY"),
      window.JIHANKI_AUDIO.setState("browsing"),
      (E = "text-index" === a ? "notes" : a),
      S());
    const o = window.JIHANKI_CATEGORIES.items(E),
      n = new Map();
    o.forEach((e) => {
      const t = e.group || "ARCHIVE";
      (n.has(t) || n.set(t, []), n.get(t).push(e));
    });
    const i = [...n.entries()]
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
                  ie(e) +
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
      r = window.JIHANKI_CATEGORIES.config[E]?.label || String(E).toUpperCase(),
      c = window.JIHANKI_INVENTORY.available(o).length;
    ((e.innerHTML =
      '<div class="archive"><div class="archive-header"><span class="archive-title">' +
      s(r) +
      '</span><span class="archive-status">' +
      c +
      " / " +
      o.length +
      " AVAILABLE</span></div>" +
      (o.length ? i : '<div class="archive-item">NO RECORDS HERE</div>') +
      "</div>"),
      window.JIHANKI_EVENTS.record("category-opened", {
        category: E,
        count: o.length,
      }),
      J(r + " archive. " + o.length + " records, " + c + " available."),
      k());
  }
  function se({
    preserveMapReturn: e = !1,
    preserveExperienceReturn: o = !1,
  } = {}) {
    const n = window.JIHANKI_ARTIFACT_WINDOW.isOpen(),
      i = n ? K : null,
      r = n && "game" === h ? _ : null;
    if (i) K = null;
    if (n) _ = null;
    O += 1;
    const focusReturn = window.JIHANKI_ARTIFACT_WINDOW.close();
    window.JIHANKI_BOOT_STATUS?.flush?.();
    if (a.querySelector(".sound-installation")) {
      D(!1);
      window.JIHANKI_SOUNDSCAPE.dispose(a);
    }
    a.querySelectorAll("audio,video").forEach((e) => {
      try { e.pause(); } catch (e) {}
    });
    window.JIHANKI_AUDIO.clearMedia(a);
    window.JIHANKI_AUDIO.suppressForPanel("artifact-panel", !1);
    b = null;
    if (n) {
      if (!e && a.querySelector(".memory-map-panel")) y = null;
      navigation.clearReturnContexts({ preserveExperienceReturn: o });
      M("CLOSE_OVERLAY");
    }
    window.JIHANKI_AUDIO.setState(r || P());
    if (n) window.JIHANKI_AUDIO?.start?.();
    if (n && focusReturn.returnFocus) {
      window.JIHANKI_ARTIFACT_WINDOW.restoreFocus(focusReturn.returnFocus);
    }
    if (n) J("Closed record. Returned to " + h + ".");
    if (i) window.JIHANKI_EVENTS?.record("game-dialog-closed", { dialogId: i });
  }
  function ce(e) {
    if (!e || "1" === e.dataset.imageFallbackBound) return;
    e.dataset.imageFallbackBound = "1";
    const t = e.dataset.originalSrc || e.getAttribute("src") || "";
    e.dataset.originalSrc = t;
    const a = e.closest(
      "figure, .markdown-image-frame, .temporal-record-media, .relation-media",
    );
    let o = a?.querySelector(".artifact-media-status");
    (!o &&
      a &&
      ((o = document.createElement("span")),
      (o.className = "artifact-media-status"),
      o.setAttribute("role", "status"),
      o.setAttribute("aria-live", "polite"),
      a.append(o)),
      o &&
        a?.classList.contains("temporal-record-media") &&
        o.classList.add("temporal-image-status"),
      e.addEventListener("error", () => {
        if (
          e.dataset.placeholderTried ||
          /\/assets\/placeholder\.png(?:[?#]|$)/.test(t)
        ) {
          if (
            o &&
            ((o.textContent = "IMAGE AND PLACEHOLDER UNAVAILABLE"),
            !e.closest("button") && !o.querySelector("[data-media-retry]"))
          ) {
            const e = document.createElement("button");
            ((e.type = "button"),
              (e.dataset.mediaRetry = ""),
              (e.textContent = "RETRY ORIGINAL"),
              o.append(" ", e));
          }
        } else
          ((e.dataset.placeholderTried = "1"),
            o &&
              (o.textContent =
                "IMAGE UNAVAILABLE / SHOWING ARCHIVE PLACEHOLDER"),
            (e.src = new URL("assets/placeholder.png", document.baseURI).href));
      }),
      e.addEventListener("load", () => {
        o && !e.dataset.placeholderTried && (o.textContent = "");
      }));
  }
  const le = document.getElementById("machine-image");
  async function de(e, i) {
    if (!e) return;
    const experienceReturn = navigation.getExperienceReturn();
    if (
      experienceReturn &&
      String(experienceReturn.recordId) !== String(e.id)
    ) {
      navigation.clearExperienceReturn();
    }
    if (!M("OPEN_RECORD", { itemId: e.id }).accepted) return;
    if (K) {
      const e = K;
      ((K = null),
        window.JIHANKI_EVENTS?.record("game-dialog-closed", {
          dialogId: e,
          reason: "replaced-by-record",
        }));
    }
    (window.JIHANKI_ARTIFACT_WINDOW.isOpen()
      ? (a.querySelectorAll("audio,video").forEach((e) => {
          try {
            e.pause();
          } catch (e) {}
        }),
        window.JIHANKI_AUDIO.clearMedia(a),
        window.JIHANKI_AUDIO.suppressForPanel(
          "artifact-panel",
          !(function (e) {
            const t = String(e?.type || e?.category || "").toLowerCase(),
              a = String(e?.file || "")
                .split(/[?#]/)[0]
                .split(".")
                .pop()
                .toLowerCase();
            return (
              ["audio", "music", "sound", "video"].includes(t) ||
              /^(mp3|wav|ogg|m4a|aac|flac|opus|mp4|webm|mov)$/.test(a)
            );
          })(e),
        ))
      : window.JIHANKI_ARTIFACT_WINDOW.captureReturnFocus(document.activeElement),
      (b = { item: e, receipt: i || null }));
    const r = ++O;
    (window.JIHANKI_AUDIO.start(),
      i
        ? (window.JIHANKI_AUDIO.setState("reading"),
          window.JIHANKI_AUDIO.setState("dispensing", 1350))
        : window.JIHANKI_AUDIO.setState("reading"),
      window.JIHANKI_AUDIO.sfx("button"),
      window.JIHANKI_EVENTS.record("memory-opened", {
        itemId: e.id,
        receipt: Boolean(i),
        category: e.machineCategory || e.category || e.type || "archive",
      }),
      window.JIHANKI_INVENTORY.status(e));
    const c = !window.JIHANKI_INVENTORY.isAvailable(e),
      l = e.date || "Undated",
      d = e.author || "ARCHIVE",
      atlasReturn = navigation.getAtlasReturn();
    ((a.innerHTML =
      te() +
      (atlasReturn
        ? '<div class="atlas-record-return"><button type="button" data-return-atlas>← BACK TO ATLAS / ' +
          s(String(atlasReturn.previousAtlasState.view || "territory").toUpperCase()) +
          "</button></div>"
        : "") +
      (i ? window.JIHANKI_RECEIPTS.markup(i) : "") +
      (i
        ? (function () {
            const e = m.transaction;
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
      (window.JIHANKI_COLLECTION?.objectMarkup(e.id, i?.code) || "") +
      '<h1 class="artifact-title">' +
      s(e.title || "UNTITLED") +
      '</h1><div class="artifact-meta">' +
      s(d) +
      " / " +
      s(l) +
      " / " +
      s(e.machineCategory || e.category || e.type || "ARCHIVE") +
      "</div>" +
      (window.JIHANKI_EXPERIENCE?.renderForRecord?.(e.id) || "") +
      '<div id="artifact-body">LOADING RECORD...</div>' +
      (c
        ? '<div class="artifact-unavailable"><strong>' +
          s(window.JIHANKI_INVENTORY.label(e)) +
          "</strong><br>" +
          s(window.JIHANKI_INVENTORY.message(e)) +
          "</div>"
        : "") +
      (function (e) {
        const t = window.JIHANKI_DISCOVERY.links(e),
          a = window.JIHANKI_GEOGRAPHY.locations(e);
        let o =
          '<section class="artifact-relations"><span class="artifact-section-label">RELATED RECORDS</span><button type="button" class="relation-link archaeology-open" data-explore-id="' +
          s(e.id) +
          '">OPEN CONNECTION MAP / ' +
          t.length +
          " LINKS</button>";
        (t.length
          ? (o += t
              .slice(0, 8)
              .map((e) => {
                const t = e.item,
                  a =
                    (("photo" === t.category || "image" === t.type) &&
                      (t.image || t.file)) ||
                    "",
                  o = a
                    ? '<span class="relation-card-preview"><span class="relation-media"><img src="' +
                      s(a) +
                      '" alt="" loading="lazy" decoding="async"></span></span>'
                    : "",
                  n = String(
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
                  o +
                  '<span class="relation-copy"><small>' +
                  s(e.label || e.kind) +
                  "</small><strong>" +
                  s(t.title) +
                  "</strong><em>" +
                  s(n) +
                  " / " +
                  s(t.date || "UNDATED") +
                  '</em></span><span class="relation-arrow" aria-hidden="true"></span></button>'
                );
                var i;
              })
              .join(""))
          : (o += '<span class="relation-empty">NO RELATED RECORDS YET</span>'),
          (o += "</section>"));
        const n = window.JIHANKI_RELATIONSHIPS?.placeLinksFor(e) || [];
        return (
          n.length &&
            (o +=
              '<section class="artifact-relations artifact-geographic-relations"><span class="artifact-section-label">GEOGRAPHIC RELATIONS</span>' +
              n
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
            (o +=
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
          o
        );
      })(e) +
      '<div class="artifact-feedback" role="status" aria-live="polite"></div><div class="artifact-actions"></div>'),
      void 0 !== n && n && (n.scrollTop = 0),
      a && (a.scrollTop = 0),
      window.JIHANKI_ARTIFACT_WINDOW.open(),
      V());
    window.JIHANKI_ARTIFACT_WINDOW.focusInitial();
    (J(
      "Opened record: " +
        (e.title || "Untitled") +
        ". " +
        (c ? window.JIHANKI_INVENTORY.label(e) : "Credit balance " + p) +
        ".",
    ),
      a.querySelectorAll(".relation-media img").forEach(ce),
      await (async function (e, a) {
        const o = document.getElementById("artifact-body");
        if (!o) return;
        const n = String(e.type || e.category || "").toLowerCase(),
          i = e.file || "",
          r = i.split("?")[0].split(".").pop().toLowerCase(),
          c = s(e.title || "UNTITLED");
        if (
          "voicebank" === e.type ||
          ("utau" === e.machineCategory && e.image)
        ) {
          const t = e.image
              ? '<figure class="voicebank-image"><img class="artifact-media" src="' +
                s(e.image) +
                '" alt="' +
                c +
                '" loading="eager" decoding="async"><figcaption class="artifact-media-status" aria-live="polite"></figcaption></figure>'
              : "",
            a = e.url
              ? '<p><a class="markdown-link" href="' +
                s(e.url) +
                '" target="_blank" rel="noopener noreferrer">OPEN VOICEBANK RELEASE</a></p>'
              : "";
          return (
            (o.innerHTML =
              t +
              '<p class="voicebank-subtitle">' +
              s(e.subtitle || "") +
              '</p><p class="voicebank-context">' +
              s(e.context || "") +
              '</p><div class="artifact-text">' +
              s(e.description || "") +
              "</div>" +
              a),
            void ce(o.querySelector(".voicebank-image img"))
          );
        }
        const l =
          !e.image || ("project" !== n && "audio" !== n)
            ? ""
            : '<figure class="project-cover-frame"><img class="project-cover artifact-media" src="' +
              s(e.image) +
              '" alt="' +
              c +
              '" loading="lazy" decoding="async"><figcaption class="artifact-media-status" aria-live="polite"></figcaption></figure>';
        if (e.documentId) {
          await (window.JIHANKI_DOCUMENTS_READY || Promise.resolve(!1));
          const n = await window.JIHANKI_DOCUMENTS?.load?.(e.documentId);
          if (a !== O || !window.JIHANKI_ARTIFACT_WINDOW.isOpen()) return;
          const i = (n && window.JIHANKI_DOCUMENTS?.render(e.documentId)) || "";
          return i
            ? ((o.innerHTML =
                l +
                '<div class="artifact-text markdown-rendered">' +
                i +
                "</div>"),
              o.querySelectorAll("img").forEach(ce),
              void window.JIHANKI_AUDIO.bindMedia(o))
            : void (o.innerHTML =
                '<div class="artifact-text"><strong>ARCHIVE DOCUMENT COULD NOT BE READ.</strong><br><br>' +
                s(e.documentId) +
                "</div>");
        }
        if (
          "video" === n ||
          /^(mp4|webm|mov)$/.test(r) ||
          "audio" === n ||
          "music" === n ||
          "sound" === n ||
          window.JIHANKI_REGEX.audioExtension.test(r)
        ) {
          const t = window.JIHANKI_MEDIA_RECORD?.render(e) || "";
          return t
            ? ((o.innerHTML = t),
              window.JIHANKI_MEDIA_RECORD.bind(o),
              void window.JIHANKI_AUDIO.bindMedia(o))
            : void (o.textContent = "MEDIA PLAYER COULD NOT BE INITIALISED.");
        }
        if ("image" === n || "photo" === n || /^(png|jpe?g|webp|gif)$/.test(r))
          return (
            (o.innerHTML =
              '<figure class="artifact-photo"><img class="artifact-media" src="' +
              s(i) +
              '" alt="' +
              c +
              '" loading="eager" decoding="async">' +
              (e.description
                ? '<figcaption class="artifact-caption">' +
                  s(e.description) +
                  "</figcaption>"
                : "") +
              '<figcaption class="artifact-media-status" aria-live="polite"></figcaption></figure>'),
            void ce(o.querySelector("img"))
          );
        if (i)
          try {
            const e = await fetch(i, { cache: "no-cache" });
            if (!e.ok) throw new Error("HTTP " + e.status);
            const n = await e.text();
            if (a !== O || !window.JIHANKI_ARTIFACT_WINDOW.isOpen()) return;
            const r = new URL("./", new URL(i, location.href)).href;
            return (
              (o.innerHTML =
                l +
                '<div class="artifact-text markdown-rendered">' +
                window.JIHANKI_MARKDOWN.render(n, r) +
                "</div>"),
              o.querySelectorAll("img").forEach(ce),
              void window.JIHANKI_AUDIO.bindMedia(o)
            );
          } catch (e) {
            if (a !== O || !window.JIHANKI_ARTIFACT_WINDOW.isOpen()) return;
            return void (o.innerHTML =
              '<div class="artifact-text"><strong>RECORD COULD NOT BE READ.</strong><br><br>' +
              s(i) +
              "<br>" +
              s(e.message) +
              "</div>");
          }
        o.textContent = e.description || e.text || "NO DATA";
      })(e, r));
  }
  function ue(e) {
    if (!e) return !1;
    const a = l().some((t) => String(t.id) === String(e.id)),
      o = window.JIHANKI_INVENTORY.status(e),
      n = a && window.JIHANKI_INVENTORY.isAvailable(e),
      i = M("PURCHASE_ATTEMPT", {
        itemId: e.id,
        live: a,
        available: n,
        stockStatus: o,
        source: "purchase",
      });
    if (!i.accepted)
      return (
        "no-credit" === i.reason
          ? window.JIHANKI_ARTIFACT_WINDOW.isOpen()
            ? (j("NO CREDIT — INSERT A COIN BEFORE DISPENSING"), V())
            : F("NO CREDIT", "INSERT A COIN FIRST", "ONE COIN / ONE ITEM")
          : "transaction-busy" === i.reason
            ? B(
                "TRANSACTION IN PROGRESS",
                "PLEASE WAIT FOR THE CURRENT TRANSACTION",
                "NO CREDIT WAS TAKEN",
              )
            : "not-in-live-catalogue" === i.reason
              ? B(
                  "ARCHIVED RECORD",
                  "NOT AVAILABLE FOR DISPENSING",
                  "TRANSACTION CANCELLED",
                )
              : B(
                  window.JIHANKI_INVENTORY.label(e),
                  window.JIHANKI_INVENTORY.message(e),
                  "ITEM NOT DISPENSED",
                ),
        window.JIHANKI_EVENTS.record("purchase-blocked", {
          itemId: e.id,
          reason: i.reason,
          status: o,
          creditsRemaining: p,
        }),
        !1
      );
    (k(), (w = e.id));
    try {
      const t = window.JIHANKI_RECEIPTS.create(e);
      window.JIHANKI_COLLECTION.add(e, t);
      const a = M("PURCHASE_COMPLETE", { itemId: e.id, receiptCode: t.code });
      if (!a.accepted)
        throw new Error(
          "Transaction state could not be completed: " + a.reason,
        );
      return (
        window.JIHANKI_AUDIO?.eventSequence?.([
          "ticket",
          "takeOff",
          "pickupClose",
        ]),
        window.JIHANKI_EVENTS.record("memory-dispensed", {
          itemId: e.id,
          receipt: t.code,
          creditsRemaining: p,
        }),
        de(e, t),
        !0
      );
    } catch (t) {
      const a = M("PURCHASE_ABORT", {
        itemId: e.id,
        reason: "purchase-commit-failed",
      });
      return (
        a.accepted && k(),
        window.JIHANKI_EVENTS.record("purchase-failed", {
          itemId: e.id,
          reason: String(t?.message || t),
          creditsRemaining: p,
          refunded: a.accepted,
        }),
        B(
          "TRANSACTION COULD NOT COMPLETE",
          "YOUR CREDIT HAS BEEN RETURNED",
          "PLEASE TRY AGAIN",
        ),
        !1
      );
    }
  }
  function me() {
    if (I && "idle" !== h && b?.item?.id === I) {
      const e = l().find((e) => String(e.id) === String(I));
      if (e) return void ue(e);
    }
    let e = E ? window.JIHANKI_CATEGORIES.items(E) : l();
    if (((e = window.JIHANKI_INVENTORY.available(e)), e.length > 1 && w)) {
      const t = e.filter((e) => e.id !== w);
      t.length && (e = t);
    }
    if (!e.length) {
      const e = (E ? window.JIHANKI_CATEGORIES.items(E) : l()).find(
        (e) => !window.JIHANKI_INVENTORY.isAvailable(e),
      );
      return void (e
        ? B(
            window.JIHANKI_INVENTORY.label(e),
            window.JIHANKI_INVENTORY.message(e),
            "SELECT ANOTHER ITEM",
          )
        : B("SOLD OUT", "NO ITEMS IN STOCK", "PLEASE RETURN LATER"));
    }
    ue(
      window.JIHANKI_PERSONALITY?.choose(e, w) ||
        e[Math.floor(Math.random() * e.length)],
    );
  }
  function pe(t) {
    (se({ preserveMapReturn: !0 }),
      M("SHOW_LOCATION"),
      (E = null),
      window.JIHANKI_AUDIO.setState("browsing"));
    const a = window.JIHANKI_GEOGRAPHY.entries(t),
      o = a
        .map((e, t) => {
          const a =
              ("photo" === e.category || "image" === e.type) && Boolean(e.file),
            o = a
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
            o +
            '<span class="map-location-copy"><strong>' +
            String(t + 1).padStart(2, "0") +
            "&nbsp;&nbsp;" +
            s(e.title) +
            ie(e) +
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
      te() +
      (a.length
        ? o
        : '<div class="archive-item">NO RECORDS FOR THIS LOCATION</div>') +
      "</div>"),
      window.JIHANKI_EVENTS.record("location-opened", {
        place: t,
        count: a.length,
      }),
      J(t + ". " + a.length + " associated records."),
      k());
  }
  function Ie(e, t, a) {
    const o = String(e || "")
      .trim()
      .toLowerCase();
    let n = window.JIHANKI_COLLECTION.all().map((e) => ({
      record: e,
      item: window.JIHANKI_COLLECTION.resolve(e) || e,
    }));
    return (
      t &&
        "all" !== t &&
        (n = n.filter(
          (e) =>
            String(
              e.item.machineCategory ||
                e.item.category ||
                e.item.type ||
                "archive",
            ).toLowerCase() === t,
        )),
      o &&
        (n = n.filter((e) =>
          [
            e.item.title,
            e.item.author,
            e.item.date,
            e.item.group,
            e.item.category,
          ]
            .join(" ")
            .toLowerCase()
            .includes(o),
        )),
      "title" === a
        ? n.sort((e, t) =>
            String(e.item.title).localeCompare(String(t.item.title)),
          )
        : "oldest" === a
          ? n.sort((e, t) =>
              String(e.record.firstCollectedAt || "").localeCompare(
                String(t.record.firstCollectedAt || ""),
              ),
            )
          : "most" === a &&
            n.sort(
              (e, t) =>
                Number(t.record.purchaseCount || 0) -
                Number(e.record.purchaseCount || 0),
            ),
      n
        .map((e, t) => {
          const a = window.JIHANKI_COLLECTION.objectFor(e.record.id),
            o = e.item;
          return (
            '<button class="archive-item museum-record" type="button" data-museum-open="' +
            s(o.id) +
            '"><span class="museum-record-number">' +
            String(t + 1).padStart(2, "0") +
            '</span><span class="museum-record-title">' +
            s(o.title || "UNTITLED") +
            '</span><span class="collection-count">x' +
            Number(e.record.purchaseCount || 1) +
            "</span><small>" +
            s(o.date || "UNDATED") +
            " / " +
            s(o.machineCategory || o.category || o.type || "ARCHIVE") +
            (a ? " / OBJECT " + s(a.serial) : "") +
            "</small></button>"
          );
        })
        .join("") ||
        '<div class="collection-empty museum-empty">NO WORKS MATCH THIS VIEW.</div>'
    );
  }
  function Ee(e) {
    ((C = [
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
      G(
        "My collection",
        (function (e) {
          const t = window.JIHANKI_MUSEUM,
            a = window.JIHANKI_COLLECTION.all(),
            o = window.JIHANKI_COLLECTION.objects(),
            n = t.stats(),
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
              o.length +
              "</strong> Objects</span><span><strong>" +
              n.kept +
              "</strong> Saved</span><span><strong>" +
              n.visits +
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
              Ie("", e.category, e.sort) +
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
            const e = o.filter((e) => "field-impression" === e.kind),
              t = o.filter((e) => "memory-trace" === e.kind),
              a = o.filter(
                (e) => !["field-impression", "memory-trace"].includes(e.kind),
              ),
              n = (e) =>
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
                  n(a)
                : "") +
              (e.length
                ? '<div class="museum-section-heading">Field impressions / ' +
                  e.length +
                  "</div>" +
                  n(e)
                : "") +
              (t.length
                ? '<div class="museum-section-heading">Memory traces / ' +
                  t.length +
                  "</div>" +
                  n(t)
                : "") +
              (o.length
                ? '<div class="museum-storage-note">Objects are saved in this browser and included in collection backups.</div>'
                : '<div class="collection-empty">No objects collected yet.</div>');
          } else if ("kept" === e) {
            const e = t
              .keptIds()
              .map((e) => d(e))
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
                              o = (e) =>
                                a.find((t) => t.type === e)?.value || "";
                            return (
                              o("day") +
                              " " +
                              o("month") +
                              " " +
                              o("year") +
                              " / " +
                              o("hour") +
                              ":" +
                              o("minute")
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
                      const t = e.itemIds.map((e) => d(e)).filter(Boolean);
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
        })(C),
        "collection",
        "museum",
      ),
      window.JIHANKI_MUSEUM.setView(C),
      window.JIHANKI_EVENTS.record("museum-opened", { tab: C }));
  }
  function we() {
    Ee("overview");
  }
  function Ae(e) {
    if (!e) return;
    const t = "field-impression" === e.kind,
      a = "memory-trace" === e.kind,
      o = t || a,
      n = o ? (e.sourceIds || []).map((e) => d(e)).filter(Boolean) : [],
      i = o
        ? '<section class="museum-care-section"><h2>Archive fragments</h2>' +
          n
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
    G(
      a ? "Memory trace" : t ? "Field impression" : "Collectible object",
      window.JIHANKI_COLLECTION.objectMarkup(e.archiveId, e.receiptCode) +
        '<div class="exploration-return">' +
        i +
        '<button type="button" data-return-museum>Return to my collection</button></div>',
      "collection",
      "museum",
    );
  }
  function ve(e) {
    const t = Date.now();
    ((g = g.filter((e) => t - e.at < 7e3)),
      g.push({ key: e, at: t }),
      (g = g.slice(-5)),
      "HOME,HOME,HOME,COIN,COIN" === g.map((e) => e.key).join(",") &&
        ((v = t + 8e3),
        F("SERVICE SEQUENCE READY", "HOLD / PICK UP", "INTERNAL SERVICE"),
        window.JIHANKI_EVENTS.record("service-sequence-armed", {})));
  }
  function fe() {
    ((v = 0),
      (A = !0),
      (N = !0),
      se(),
      M("ENTER_SERVICE"),
      window.JIHANKI_EVENTS.record("maintenance-opened", {}),
      window.JIHANKI_AUDIO.setState("service"),
      window.JIHANKI_AUDIO.sfx("home"),
      window.JIHANKI_MAINTENANCE.render("overview"),
      J("Internal service terminal."));
  }
  function Ne() {
    ((A = !1),
      M("EXIT_SERVICE"),
      (E = null),
      q(),
      window.JIHANKI_EVENTS.record("maintenance-closed", {}));
  }
  (le && ce(le),
    window.addEventListener("jihanki:event", (e) => {
      "field-impression-awarded" === e.detail?.type &&
        J("A field impression has been placed in your Museum.");
    }),
    document.querySelectorAll(".product").forEach((e) => {
      e.addEventListener("click", () => {
        (window.JIHANKI_AUDIO.start(),
          window.JIHANKI_AUDIO.sfx("button"),
          A && Ne());
        const t = e.dataset.category;
        "sound" === t ? ne() : re(t);
      });
    }),
    document.getElementById("coin-button").addEventListener("click", () => {
      Y("physical");
    }),
    document.getElementById("home-button").addEventListener("click", () => {
      (window.JIHANKI_AUDIO.start(),
        window.JIHANKI_AUDIO.sfx("home"),
        ve("HOME"),
        A
          ? Ne()
          : (se(),
            (E = null),
            q(),
            window.JIHANKI_EVENTS.record("home-pressed", {}),
            window.JIHANKI_ANOMALIES.maybe("home")));
    }));
  const ge = document.getElementById("memory-button");
  (ge.addEventListener("pointerdown", () => {
    Date.now() >= v || (clearTimeout(f), (f = setTimeout(fe, 2600)));
  }),
    window.addEventListener("pointerup", () => clearTimeout(f)),
    window.addEventListener("pointercancel", () => clearTimeout(f)),
    ge.addEventListener("click", () => {
      N
        ? (N = !1)
        : A
          ? Ne()
          : (window.JIHANKI_AUDIO.start(),
            window.JIHANKI_AUDIO.sfx("button"),
            me(),
            window.JIHANKI_ARTIFACT_WINDOW.isOpen() ||
              window.JIHANKI_ANOMALIES.maybe("pickup"));
    }),
    o?.addEventListener("click", x),
    document.getElementById("artifact-close").addEventListener("click", se),
    t.addEventListener("click", (e) => {
      e.target === t && x();
    }),
    t.addEventListener("click", (e) => {
      e.target === t && se();
    }),
    a.addEventListener(
      "click",
      (e) => {
        const t = e.target.closest(
          ".atlas-shell button, .atlas-record-return button, .archive-experience-actions button, .experience-source-return button",
        );
        t && x(t);
      },
      !0,
    ),
    a.addEventListener("click", (e) => {
      if (e.target.closest("[data-return-experience-record]"))
        return void (function () {
          const sourceReturn = navigation.getExperienceReturn();
          if (!sourceReturn) return !1;
          const e = d(sourceReturn.recordId);
          e
            ? Q() &&
              (de(e),
              J("RETURNED TO SOURCE RECORD: " + (e.title || e.id) + "."))
            : (navigation.clearExperienceReturn(),
              J("THE SOURCE RECORD IS NO LONGER AVAILABLE."));
        })();
      const t = e.target.closest("[data-experience-action]");
      if (t) {
        const e = window.JIHANKI_EXPERIENCE?.execute?.(
          t.dataset.experienceProfile,
          t.dataset.experienceAffordance,
          b?.item?.id,
        );
        return void J(
          e?.accepted
            ? "OPENED SOURCE CONNECTIONS IN ATLAS."
            : e?.message || "THIS CONTEXTUAL ACTION IS NOT AVAILABLE.",
        );
      }
      if (e.target.closest("[data-return-atlas]")) {
        const atlasReturn = navigation.consumeAtlasReturn();
        if (!atlasReturn) return;
        const { previousAtlasState, mapSnapshot, windowScrollTop, contentScrollTop } =
          atlasReturn;
        z(previousAtlasState.view, previousAtlasState);
        if (n) n.scrollTop = windowScrollTop;
        a.scrollTop = contentScrollTop;
        if (previousAtlasState.view === "territory" && mapSnapshot) {
          window.JIHANKI_MAP?.restore?.(a, mapSnapshot);
        }
        window.JIHANKI_BOOT_STATUS?.signal("atlas", {
          view: previousAtlasState.view,
          returned: !0,
        });
        J("BACK IN THE ATLAS. YOUR PREVIOUS VIEW HAS BEEN RESTORED.");
        return;
      }
      const o = e.target.closest("[data-atlas-view]");
      if (o) {
        const e = navigation.getAtlasState();
        return (
          o.hasAttribute("data-atlas-clear-record") &&
            ((e.recordId = null), (e.focusRecordId = null)),
          o.hasAttribute("data-atlas-clear-place") && (e.place = null),
          o.hasAttribute("data-atlas-clear-trail") && (e.trailId = null),
          void z(o.dataset.atlasView, e)
        );
      }
      const i = e.target.closest("[data-atlas-record]");
      if (i) {
        const e = i.dataset.atlasRecord;
        return void z("constellations", {
          ...navigation.getAtlasState(),
          recordId: e,
          focusRecordId: e,
        });
      }
      const r = e.target.closest("[data-atlas-place]");
      if (r) return void z("territory", { ...navigation.getAtlasState(), place: r.dataset.atlasPlace });
      const s = e.target.closest("[data-atlas-trail]");
      if (s)
        return void z("trajectories", { ...navigation.getAtlasState(), trailId: s.dataset.atlasTrail });
      const c = e.target.closest("[data-atlas-open-record]");
      if (c) {
        const e = d(c.dataset.atlasOpenRecord);
        return void (e && (Q(), de(e)));
      }
      const l = e.target.closest("[data-open-atlas]");
      if (l) return void z(l.dataset.openAtlas || "territory");
      if (e.target.closest("[data-return-map]")) return void ae();
      if (e.target.closest("[data-temporal-random]")) {
        const e = window.JIHANKI_ARCHIVE || [],
          t = e.length ? e[Math.floor(Math.random() * e.length)] : null;
        return void (t && ("atlas" === h && Q(), de(t)));
      }
      const u = e.target.closest("[data-temporal-open]");
      if (u) {
        const e = d(u.dataset.temporalOpen);
        return void (e && ("atlas" === h && Q(), de(e)));
      }
      const m = e.target.closest("[data-museum-tab]");
      if (m) return void Ee(m.dataset.museumTab);
      const p = e.target.closest("[data-museum-open]");
      if (p) {
        const e = d(p.dataset.museumOpen);
        return void (e && de(e));
      }
      const E = e.target.closest("[data-museum-object]");
      if (E) {
        const e = window.JIHANKI_COLLECTION.objects().find(
          (e) => e.id === E.dataset.museumObject,
        );
        return void (e && Ae(e));
      }
      if (e.target.closest("[data-museum-keep]") && b?.item)
        return (
          window.JIHANKI_MUSEUM.toggleKeep(b.item.id),
          V(),
          void j(
            window.JIHANKI_MUSEUM.isKept(b.item.id)
              ? "WORK KEPT IN YOUR MUSEUM."
              : "WORK REMOVED FROM YOUR MUSEUM.",
          )
        );
      if (e.target.closest("[data-museum-add-shelf]") && b?.item) {
        const t = a.querySelector("[data-museum-shelf]")?.value;
        if (!t) return void j("SELECT A SHELF FIRST.");
        try {
          (window.JIHANKI_MUSEUM.addToShelf(t, b.item.id),
            j("WORK ADDED TO YOUR SHELF."));
        } catch (e) {
          j(e.message);
        }
        return;
      }
      if (e.target.closest("[data-return-museum]")) return void Ee(C);
      if (e.target.closest("[data-museum-create-shelf]")) {
        try {
          (window.JIHANKI_MUSEUM.createShelf(
            a.querySelector("#museum-shelf-name")?.value || "",
          ),
            Ee("shelves"));
        } catch (e) {
          J(e.message);
        }
        return;
      }
      const w = e.target.closest("[data-museum-export-shelf]");
      if (w)
        return void window.JIHANKI_MUSEUM.exportShelfCard(
          w.dataset.museumExportShelf,
        );
      const A = e.target.closest("[data-museum-delete-shelf]");
      if (A)
        return void (
          window.confirm(
            "Delete this shelf? Works and souvenirs remain unchanged.",
          ) &&
          (window.JIHANKI_MUSEUM.deleteShelf(A.dataset.museumDeleteShelf),
          Ee("shelves"))
        );
      const v = e.target.closest("[data-museum-remove-shelf-item]");
      if (v)
        return (
          window.JIHANKI_MUSEUM.removeFromShelf(
            v.dataset.museumRemoveShelfItem,
            v.dataset.museumRemoveId,
          ),
          void Ee("shelves")
        );
      const f = e.target.closest("[data-museum-care]");
      if (f)
        return void (function (e) {
          const t = window.JIHANKI_MUSEUM;
          if ("export" === e)
            return (t.exportFile(), void J("Personal museum backup exported."));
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
              Ee("overview"),
              J("Museum view preference reset."))
            );
          const o = {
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
          o &&
            window.confirm(o[0]) &&
            (o[1](), Ee(C), J("Selected local data cleared."));
        })(f.dataset.museumCare);
      const N = e.target.closest("[data-search-open]");
      if (N) {
        const e = d(N.dataset.searchOpen);
        return void (e && de(e));
      }
      const g = e.target.closest("[data-explore-id]");
      if (g) {
        const e = d(g.dataset.exploreId);
        return void (e && oe(e));
      }
      const S = e.target.closest("[data-panel-back]");
      if (S) {
        const e = d(S.dataset.panelBack);
        return void (e && de(e));
      }
      const T = e.target.closest("[data-map-pin-note]");
      if (T) {
        const e = d(T.dataset.mapPinNote);
        return void (e && ("atlas" === h ? (Q(), de(e)) : ee(e)));
      }
      const O = e.target.closest("[data-map-trail-note]");
      if (O) {
        const e = d(O.dataset.mapTrailNote);
        return void (e && ("atlas" === h ? (Q(), de(e)) : ee(e)));
      }
      const y = e.target.closest("[data-map-photo]");
      if (y) {
        const e = d(y.dataset.mapPhoto);
        return void (e && ("atlas" === h ? (Q(), de(e)) : ee(e)));
      }
      const K = e.target.closest("[data-map-place]");
      if (K)
        return void ("atlas" === h
          ? z("territory", { ...navigation.getAtlasState(), place: K.dataset.mapPlace })
          : ((_ = K.dataset.mapPlace), Z(), pe(_)));
      var _;
      const D = e.target.closest("[data-map-mode]");
      if (D) return void X(D.dataset.mapMode);
      const M = e.target.closest("[data-open-map]");
      if (M) return void X(M.dataset.openMap);
      const U = e.target.closest("[data-collectible-download]");
      if (U)
        return void window.JIHANKI_COLLECTION.downloadObject(
          U.dataset.collectibleDownload,
        );
      const k = e.target.closest("[data-media-retry]");
      if (k) {
        const e = k.closest(
            "figure, .markdown-image-frame, .temporal-record-media",
          ),
          t = e?.querySelector("img") || a.querySelector("#artifact-body img"),
          o = a.querySelector("#artifact-body audio, #artifact-body video");
        if (t) {
          const a =
              t.dataset.originalSrc || t.getAttribute("src").split(/[?#]/)[0],
            o = new URL(a, document.baseURI);
          (o.searchParams.set("retry", String(Date.now())),
            delete t.dataset.placeholderTried,
            (t.src = o.href));
          const n =
            e?.querySelector(".artifact-media-status") ||
            k.closest(".artifact-media-status");
          n && (n.textContent = "RETRYING IMAGE LOAD…");
        } else if (o) {
          o.load();
          const e = a.querySelector(".media-load-status");
          e && (e.textContent = "RETRYING MEDIA LOAD…");
        }
        return;
      }
      const P = e.target.closest("button,a");
      if (P) {
        if ("insert-credit-current" === P.dataset.action)
          return (Y("artifact"), void V());
        if ("purchase-current" !== P.dataset.action) {
          if (P.dataset.objectSource) {
            const e = d(P.dataset.objectSource);
            return void (e && de(e));
          }
          if (P.dataset.relatedId) {
            const e = d(P.dataset.relatedId);
            return void (e && de(e));
          }
          P.dataset.place
            ? pe(P.dataset.place)
            : "print" !== P.dataset.receiptAction
              ? "download" !== P.dataset.receiptAction ||
                window.JIHANKI_RECEIPTS.download(P.dataset.receiptId)
              : window.JIHANKI_RECEIPTS.print(P.dataset.receiptId);
        } else ue(d(I));
      }
    }),
    a.addEventListener("submit", (e) => {
      if (!e.target.closest("[data-atlas-search-form]")) return;
      e.preventDefault();
      const t = a.querySelector("#atlas-record-search")?.value || "";
      z("constellations", {
        ...navigation.getAtlasState(),
        query: t,
        recordId: null,
        focusRecordId: null,
      });
    }),
    a.addEventListener("input", (e) => {
      if ("archive-search-input" === e.target.id) {
        const t = a.querySelector("#archive-search-results");
        (t &&
          (t.innerHTML = window.JIHANKI_DISCOVERY.renderSearchResults(
            e.target.value,
          )),
          window.JIHANKI_BOOT_STATUS?.signal("search", {
            query: e.target.value,
          }));
      }
      if ("museum-search" === e.target.id) {
        const t = a.querySelector("#museum-category")?.value || "all",
          o = a.querySelector("#museum-sort")?.value || "recent",
          n = a.querySelector("#museum-work-list");
        n && (n.innerHTML = Ie(e.target.value, t, o));
      }
    }),
    a.addEventListener("change", async (e) => {
      if ("museum-category" === e.target.id || "museum-sort" === e.target.id) {
        const e = a.querySelector("#museum-search")?.value || "",
          t = a.querySelector("#museum-category")?.value || "all",
          o = a.querySelector("#museum-sort")?.value || "recent",
          n = a.querySelector("#museum-work-list");
        return (
          n && (n.innerHTML = Ie(e, t, o)),
          void window.JIHANKI_MUSEUM.setView(C, o, t)
        );
      }
      if ("museum-import-file" === e.target.id && e.target.files?.[0])
        try {
          const t = await window.JIHANKI_MUSEUM.importFile(e.target.files[0]);
          (Ee("care"),
            J(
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
          (Ee("care"),
            J(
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
          (we(),
            J(
              "Collection imported. " +
                t.records +
                " records and " +
                t.objects +
                " objects read.",
            ));
        } catch (e) {
          (J("Collection import failed. " + e.message),
            window.alert("JIHANKI import failed: " + e.message));
        } finally {
          e.target.value = "";
        }
    }),
    e.addEventListener("click", (t) => {
      if (t.target.closest("[data-return-map]")) return void ae();
      const a = t.target.closest("[data-home-action]");
      if (a) {
        const e = a.dataset.homeAction;
        if ("collection" === e) return void we();
        if ("map" === e) return (x(), void z("territory"));
        if ("search" === e) return void W();
        if ("installation" === e) return void ne();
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
      const o = t.target.closest("[data-collectible-open]");
      if (o) {
        const e = window.JIHANKI_COLLECTION.objects().find(
          (e) => e.id === o.dataset.collectibleOpen,
        );
        return void (e && Ae(e));
      }
      const n = t.target.closest("[data-collection-action]");
      if (n)
        return void ("export" === n.dataset.collectionAction
          ? (window.JIHANKI_COLLECTION.exportFile(), we())
          : "import" === n.dataset.collectionAction
            ? e.querySelector("#collection-import-file")?.click()
            : "clear" === n.dataset.collectionAction &&
              window.confirm(
                "Clear this browser's collection and collectible objects? Receipts and event history will remain unchanged.",
              ) &&
              (window.JIHANKI_COLLECTION.clear(), we()));
      if (t.target.closest("[data-audio-toggle]")) {
        const e = window.JIHANKI_AUDIO.toggleMute();
        return (
          window.JIHANKI_EVENTS.record("ambient-control", { muted: e }),
          void window.JIHANKI_MAINTENANCE.render("ambient")
        );
      }
      const i = t.target.closest("[data-maint-collection-action]");
      if (i && A)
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
      if (r && A)
        return void window.JIHANKI_MAINTENANCE.render(r.dataset.maintSection);
      if (t.target.closest("[data-maint-exit]")) return void Ne();
      const s = t.target.closest("[data-service-item]");
      if (s && A) {
        const e = d(s.dataset.serviceItem);
        return void (e && de(e));
      }
      const c = t.target.closest("[data-maint-place]");
      if (c && A) return void pe(c.dataset.maintPlace);
      const l = t.target.closest(".archive-item[data-archive-id]");
      if (!l) return;
      const u = d(l.dataset.archiveId);
      u && de(u);
    }),
    window.addEventListener("jihanki:receipt-download-started", (e) => {
      const t = e.detail?.receiptCode;
      M("RECEIPT_DOWNLOAD_STARTED", { receiptCode: t }).accepted &&
        (window.JIHANKI_EVENTS.record("receipt-download-started", { code: t }),
        U(),
        J("Receipt download started: " + t + "."));
    }),
    window.addEventListener("jihanki:receipt-printed", (e) => {
      const t = e.detail?.receiptCode;
      M("RECEIPT_PRINT_DIALOG_OPENED", { receiptCode: t }).accepted &&
        (window.JIHANKI_EVENTS.record("receipt-print-dialog-opened", {
          code: t,
        }),
        U(),
        J("Receipt print dialog opened: " + t + "."));
    }),
    document.addEventListener("keydown", (e) => {
      if (window.JIHANKI_ARTIFACT_WINDOW.handleKeydown(e, se)) return;
      if (!(
        "m" !== e.key.toLowerCase() ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        window.JIHANKI_ARTIFACT_WINDOW.isOpen() ||
        ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)
      )) {
        const muted = window.JIHANKI_AUDIO.toggleMute();
        (window.JIHANKI_EVENTS.record("ambient-control", {
          muted,
          source: "keyboard",
        }),
          A ? window.JIHANKI_MAINTENANCE.render("ambient") : E || q());
      }
    }),
    (window.JIHANKI_MACHINE = {
      openItem: de,
      purchase: ue,
      dispense: me,
      showCategory: re,
      showLocation: pe,
      showCollection: we,
      enterGameMode: function () {
        if (A) return { accepted: !1, reason: "machine-in-service" };
        if (m.purchasePending || "pending" === m.transaction.status)
          return { accepted: !1, reason: "transaction-busy" };
        window.JIHANKI_ARTIFACT_WINDOW.isOpen() && se();
        const e = M("ENTER_GAME_MODE");
        return (
          e.accepted &&
            ((E = null), (y = null), window.JIHANKI_AUDIO.setState("idle")),
          e
        );
      },
      exitGameMode: function () {
        const e = M("EXIT_GAME_MODE");
        return e.accepted
          ? (window.JIHANKI_ARTIFACT_WINDOW.isOpen() && se(),
            (E = null),
            (y = null),
            q(),
            e)
          : e;
      },
      openGameDialog: function (e = {}) {
        const a = e && "object" == typeof e ? e : {},
          o = String(a.id || "").trim(),
          n = String(a.title || "").trim(),
          i = a.content;
        if (!/^[a-z0-9][a-z0-9._:-]{0,79}$/i.test(o))
          return { accepted: !1, reason: "invalid-dialog-id" };
        if (!n || "string" != typeof i || !i.trim())
          return { accepted: !1, reason: "invalid-dialog-content" };
        if (A) return { accepted: !1, reason: "machine-in-service" };
        if (m.purchasePending || "pending" === m.transaction.status)
          return { accepted: !1, reason: "transaction-busy" };
        if ("game" !== h) return { accepted: !1, reason: "not-in-game-mode" };
        if ("none" !== m.overlay || window.JIHANKI_ARTIFACT_WINDOW.isOpen())
          return { accepted: !1, reason: "overlay-open" };
        const r = a.returnFocus,
          s =
            r && r.isConnected && "function" == typeof r.focus
              ? r
              : document.activeElement,
          c = window.JIHANKI_AUDIO.getState?.().state || P();
        return (
          G(n, i, "browsing", "game"),
          window.JIHANKI_ARTIFACT_WINDOW.isOpen() && "game" === h && "panel" === m.overlay
            ? ((K = o),
              (_ = c),
              window.JIHANKI_ARTIFACT_WINDOW.setReturnFocus(s),
              window.JIHANKI_EVENTS?.record("game-dialog-opened", {
                dialogId: o,
              }),
              { accepted: !0, reason: null, dialogId: o })
            : { accepted: !1, reason: "dialog-open-failed" }
        );
      },
      closeGameDialog: function (e) {
        const a = String(e || "").trim();
        return K &&
          a &&
          a === K &&
          window.JIHANKI_ARTIFACT_WINDOW.isOpen() &&
          "game" === h &&
          "panel" === m.overlay
          ? (se(), { accepted: !0, reason: null, dialogId: a })
          : { accepted: !1, reason: "game-dialog-not-open" };
      },
      canOpenAtlasFromRecord: $,
      openAtlasFromRecord: function (e, a, o) {
        const n = String(o || "").trim(),
          i = a && "object" == typeof a ? a : {},
          r = $(e, n, i);
        if (!r.available) return { accepted: !1, reason: r.reason };
        const s = d(n);
        return (
          navigation.setExperienceReturn({
            recordId: n,
            title: s.title || n,
          }),
          z(
            e,
            { ...i, recordId: n, focusRecordId: n },
            { preserveExperienceReturn: !0 },
          ),
          window.JIHANKI_ARTIFACT_WINDOW.isOpen() && "atlas" === h
            ? { accepted: !0, reason: null }
            : (navigation.clearExperienceReturn(),
              { accepted: !1, reason: "atlas-open-failed" })
        );
      },
      openSearch: W,
      openMap: X,
      openArchaeology: oe,
      openSoundscape: ne,
      openMuseum: Ee,
      getState: () => ({
        credits: p,
        selectedId: I,
        activeCategory: E,
        currentView: h,
        overlay: m.overlay,
        transaction: { ...m.transaction },
        purchasePending: m.purchasePending,
        interactionRevision: m.revision,
        maintenanceActive: A,
        activeGameDialogId: K,
        navigation: navigation.snapshot(),
        ambient: window.JIHANKI_AUDIO.getState(),
      }),
    }),
    window.JIHANKI_EVENTS.record("machine-booted", { items: l().length }),
    k(),
    q());
})();
