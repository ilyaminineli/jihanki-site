/* Cabinet and archive viewer controller. */
(function () {
  "use strict";
  const screen = document.getElementById("screen-content");
  const artifact = document.getElementById("artifact");
  const artifactContent = document.getElementById("artifact-content");
  const artifactClose = document.getElementById("artifact-close");
  const artifactWindow = artifact?.querySelector(".artifact-window");
  const creditDisplay = document.getElementById("credit-display");
  const announcer = document.getElementById("machine-announcer");
  const esc = (value) => window.JIHANKI_MARKDOWN.escape(value);
  const catalogue = () => window.JIHANKI_ARCHIVE_CATALOGUE;
  const allItems = () => catalogue()?.all?.() || window.JIHANKI_ARCHIVE || [];
  const byId = (id) => {
    const live =
      catalogue()?.get?.(id) ||
      allItems().find((item) => String(item.id) === String(id));
    if (live) return live;
    const collected = window.JIHANKI_COLLECTION?.all().find(
      (record) => String(record.id) === String(id),
    );
    return collected
      ? window.JIHANKI_COLLECTION.resolve(collected) || collected
      : null;
  };
  const interactionModel = window.JIHANKI_INTERACTION;
  let interactionState = interactionModel.createState();
  let credits = interactionState.credits,
    selectedId = interactionState.selectedId,
    activeCategory = null,
    lastDispensed = null;
  let maintenanceActive = false,
    serviceArmedUntil = 0,
    serviceHoldTimer = null,
    serviceActivated = false;
  let controlSequence = [];
  let currentView = interactionState.view;
  let activeArtifact = null;

  function syncArchiveSlotState() {
    document
      .querySelectorAll("#products .product[data-category]")
      .forEach((button) => {
        const category =
          button.dataset.category === "text-index"
            ? "notes"
            : button.dataset.category;
        button.setAttribute(
          "aria-pressed",
          String(activeCategory === category),
        );
      });
  }
  let lastFocusedElement = null;
  let artifactRenderToken = 0;
  let museumTab = "overview";
  let mapReturnContext = null;
  let atlasReturnContext = null;
  let experienceReturnContext = null;
  let atlasState = { view: "territory" };
  let activeGameDialogId = null;
  let gameModeOverlayAudioState = null;
  let soundLabIsolationSnapshot = null;
  let soundLabHomeControlSnapshot = null;

  function setSoundLabBackgroundIsolation(enabled) {
    if (enabled) {
      if (soundLabIsolationSnapshot || soundLabHomeControlSnapshot) return;

      // Move the existing HOME control into the sticky panel toolbar while the
      // Sound Lab occupies the cabinet. This keeps the real control and its
      // original event listener, without reserving the lower third of the view.
      const home = document.getElementById("home-button");
      const toolbar = artifact.querySelector(".artifact-window-tools");
      if (home?.parentNode && toolbar) {
        const placeholder = document.createComment("JIHANKI HOME control position");
        const originalParent = home.parentNode;
        const originalNextSibling = home.nextSibling;
        originalParent.insertBefore(placeholder, home);
        soundLabHomeControlSnapshot = {
          home,
          placeholder,
          originalParent,
          originalNextSibling,
          className: home.className,
          styleAttribute: home.getAttribute("style"),
          inert: home.inert,
        };
        toolbar.insertBefore(home, artifactClose || null);
        home.classList.add("sound-lab-home-action");
        home.inert = false;
        home.style.pointerEvents = "auto";
      }

      const viewport = document.getElementById("viewport");
      const nodes = viewport
        ? [viewport, ...viewport.querySelectorAll("*")].filter(
            (node) => node !== home,
          )
        : [];
      soundLabIsolationSnapshot = nodes.map((node) => ({
        node,
        inert: node.inert,
        pointerEvents: node.style.pointerEvents,
      }));
      nodes.forEach((node) => {
        node.inert = true;
        node.style.pointerEvents = "none";
      });
      document.body.classList.add("sound-lab-open");
      return;
    }

    document.body.classList.remove("sound-lab-open");
    if (soundLabHomeControlSnapshot) {
      const saved = soundLabHomeControlSnapshot;
      if (saved.placeholder?.isConnected) {
        saved.placeholder.parentNode.insertBefore(saved.home, saved.placeholder);
        saved.placeholder.remove();
      } else if (saved.originalParent?.isConnected) {
        saved.originalParent.insertBefore(
          saved.home,
          saved.originalNextSibling?.parentNode === saved.originalParent
            ? saved.originalNextSibling
            : null,
        );
      }
      saved.home.className = saved.className;
      if (saved.styleAttribute === null) saved.home.removeAttribute("style");
      else saved.home.setAttribute("style", saved.styleAttribute);
      saved.home.inert = saved.inert;
      soundLabHomeControlSnapshot = null;
    }
    if (!soundLabIsolationSnapshot) return;
    soundLabIsolationSnapshot.forEach(({ node, inert, pointerEvents }) => {
      if (!node?.isConnected) return;
      node.inert = inert;
      node.style.pointerEvents = pointerEvents;
    });
    soundLabIsolationSnapshot = null;
  }

  function announce(message) {
    if (announcer) announcer.textContent = String(message || "");
  }

  function applyTransition(eventName, payload = {}) {
    const outcome = interactionModel.transition(
      interactionState,
      eventName,
      payload,
    );
    interactionState = outcome.state;
    credits = interactionState.credits;
    selectedId = interactionState.selectedId;
    currentView = interactionState.view;
    if (!outcome.accepted) {
      window.JIHANKI_EVENTS?.record("machine-transition-rejected", {
        event: eventName,
        reason: outcome.reason,
        view: currentView,
        overlay: interactionState.overlay,
      });
    }
    return outcome;
  }
  function transactionConfirmationMarkup() {
    const transaction = interactionState.transaction;
    if (
      !transaction?.receiptCode ||
      ![
        "dispensed",
        "receipt-download-started",
        "print-dialog-opened",
      ].includes(transaction.status)
    )
      return "";
    const label =
      transaction.status === "receipt-download-started"
        ? "RECEIPT DOWNLOAD STARTED"
        : transaction.status === "print-dialog-opened"
          ? "PRINT DIALOG OPENED"
          : "ITEM DISPENSED / RECEIPT CREATED";
    return (
      '<div class="transaction-confirmation" role="status" aria-live="polite" data-transaction-confirmation>' +
      label +
      " / " +
      esc(transaction.receiptCode) +
      "</div>"
    );
  }
  function refreshTransactionConfirmation() {
    const target = artifactContent.querySelector(
      "[data-transaction-confirmation]",
    );
    if (!target) return;
    const transaction = interactionState.transaction;
    target.textContent =
      (transaction.status === "receipt-download-started"
        ? "RECEIPT DOWNLOAD STARTED"
        : transaction.status === "print-dialog-opened"
          ? "PRINT DIALOG OPENED"
          : "ITEM DISPENSED / RECEIPT CREATED") +
      " / " +
      transaction.receiptCode;
  }
  function updateCreditDisplay() {
    const displayedCredits = Math.max(
      0,
      Math.min(
        interactionModel.LIMITS.credits,
        Number(interactionState.credits) || 0,
      ),
    );
    credits = displayedCredits;
    if (creditDisplay) {
      const tokens = Array.from(
        { length: displayedCredits },
        () =>
          '<i class="credit-token" data-credit-token aria-hidden="true"></i>',
      ).join("");
      creditDisplay.innerHTML =
        '<span class="credit-token-stack" aria-hidden="true">' +
        tokens +
        "</span>" +
        '<span class="credit-count">CREDITS / ' +
        displayedCredits +
        "</span>";
      creditDisplay.setAttribute("aria-label", "Credits / " + displayedCredits);
    }
    const balance = artifactContent.querySelector(".artifact-credit-status");
    if (balance) balance.textContent = "CREDIT BALANCE / " + displayedCredits;
    updateCreditFeedback(displayedCredits);
  }

  function updateCreditFeedback(displayedCredits) {
    const feedback = screen.querySelector(".boot[data-credit-feedback]");
    if (!feedback) return;
    const title = feedback.querySelector("[data-credit-feedback-title]");
    const subtitle = feedback.querySelector("[data-credit-feedback-subtitle]");
    const footer = feedback.querySelector("[data-credit-feedback-footer]");
    if (!title || !subtitle || !footer) return;

    const limit = interactionModel.LIMITS.credits;
    const transaction = interactionState.transaction || {};
    const accepted =
      feedback.dataset.creditFeedback === "accepted" &&
      transaction.status === "credit-accepted" &&
      displayedCredits > 0;
    const atLimit =
      feedback.dataset.creditFeedback === "limit" &&
      transaction.reason === "credit-limit" &&
      displayedCredits >= limit;

    if (accepted) {
      title.textContent = "COIN ACCEPTED";
      subtitle.textContent =
        displayedCredits + " CREDIT" + (displayedCredits === 1 ? "" : "S");
      footer.textContent = "PICK UP YOUR ITEM";
      return;
    }
    if (atLimit) {
      title.textContent = "CREDIT LIMIT";
      subtitle.textContent = displayedCredits + " / " + limit + " CREDITS";
      footer.textContent = "DISPENSE AN ITEM FIRST";
      return;
    }

    // Keep the credit message synchronized with the current transaction state.
    title.textContent = "CREDIT BALANCE";
    subtitle.textContent = displayedCredits + " / " + limit + " CREDITS";
    footer.textContent =
      displayedCredits > 0 ? "PICK UP YOUR ITEM" : "INSERT A COIN TO CONTINUE";
  }
  function isMediaArtifact(item) {
    const type = String(item?.type || item?.category || "").toLowerCase();
    const extension = String(item?.file || "")
      .split(/[?#]/)[0]
      .split(".")
      .pop()
      .toLowerCase();
    return (
      ["audio", "music", "sound", "video"].includes(type) ||
      /^(mp3|wav|ogg|m4a|aac|flac|opus|mp4|webm|mov)$/.test(extension)
    );
  }

  function audioStateForView() {
    if (maintenanceActive || currentView === "service") return "service";
    return (
      {
        category: "browsing",
        location: "browsing",
        collection: "collection",
        museum: "collection",
        exploration: "browsing",
        temporal: "idle",
      }[currentView] || "idle"
    );
  }

  function playCabinetPressCue(sourceControl) {
    window.JIHANKI_AUDIO?.sfx?.("button", sourceControl);
  }
  function updateArtifactActions() {
    const actions = artifactContent.querySelector(".artifact-actions");
    if (!actions || !activeArtifact) return;
    const item = activeArtifact.item,
      receipt = activeArtifact.receipt;
    const live = allItems().some(
      (record) => String(record.id) === String(item.id),
    );
    const unavailable = !window.JIHANKI_INVENTORY.isAvailable(item);
    let transaction = "";
    if (live && !unavailable && !receipt) {
      const action = credits > 0 ? "purchase-current" : "insert-credit-current";
      const label =
        credits > 0 ? "DISPENSE THIS ITEM · 1 CREDIT" : "INSERT 1 CREDIT";
      transaction =
        '<button type="button" data-action="' +
        action +
        '">' +
        label +
        "</button>";
    }
    const dossier = item.projectPath
      ? '<a class="markdown-link" href="' +
        esc(item.projectPath) +
        '" target="_blank" rel="noopener noreferrer">OPEN PROJECT PAGE</a>'
      : "";
    const kept = window.JIHANKI_MUSEUM?.isKept(item.id) || false;
    const shelves = window.JIHANKI_MUSEUM?.shelves() || [];
    const museumTools = window.JIHANKI_MUSEUM
      ? '<div class="museum-artifact-tools" aria-label="Personal collection actions"><button type="button" data-museum-keep>' +
        (kept ? "REMOVE FROM KEPT WORKS" : "SAVE TO KEPT WORKS") +
        "</button>" +
        '<label class="museum-shelf-picker"><span>ADD THIS WORK TO A SHELF</span><select data-museum-shelf aria-label="Choose a personal shelf">' +
        '<option value="">CHOOSE A SHELF</option>' +
        shelves
          .map(
            (shelf) =>
              '<option value="' +
              esc(shelf.id) +
              '">' +
              esc(shelf.name) +
              "</option>",
          )
          .join("") +
        '</select></label><button type="button" data-museum-add-shelf aria-label="Add this work to the selected shelf" ' +
        (shelves.length ? "" : "disabled") +
        '>ADD TO SHELF</button><p class="museum-shelf-help">' +
        (shelves.length
          ? "KEPT WORKS ARE BOOKMARKS. SHELVES YOU CURATE YOURSELF. ADDING A WORK TO A SHELF DOESN'T SPEND CREDITS."
          : "KEPT WORKS ARE BOOKMARKS. TO CREATE A NAMED GROUP, OPEN MY COLLECTION / SHELVES FIRST. SHELVES DO NOT SPEND CREDITS.") +
        "</p></div>"
      : "";
    const returnToMuseum =
      currentView === "museum"
        ? '<button type="button" data-return-museum>Return to my collection</button>'
        : "";
    actions.innerHTML =
      '<span class="artifact-credit-status">CREDIT BALANCE / ' +
      credits +
      "</span>" +
      transaction +
      dossier +
      museumTools +
      returnToMuseum;
  }
  function artifactFeedback(message) {
    let feedback = artifactContent.querySelector(".artifact-feedback");
    if (!feedback && artifact.classList.contains("open")) {
      feedback = document.createElement("div");
      feedback.className = "artifact-feedback";
      feedback.setAttribute("role", "status");
      feedback.setAttribute("aria-live", "polite");
      artifactContent.appendChild(feedback);
    }
    if (feedback) feedback.textContent = String(message || "");
    if (message) announce(message);
  }
  function showInteractionFeedback(title, subtitle, footer) {
    if (artifact.classList.contains("open")) {
      artifactFeedback([title, subtitle, footer].filter(Boolean).join(". "));
      updateArtifactActions();
      return;
    }
    showMessage(title, subtitle, footer);
  }
  function acceptCoin(source) {
    window.JIHANKI_AUDIO.start();
    const feedbackInArtifact =
      source === "artifact" || artifact.classList.contains("open");
    if (credits >= interactionModel.LIMITS.credits) {
      applyTransition("INSERT_CREDIT", { source: source || "physical" });
      if (feedbackInArtifact)
        artifactFeedback("CREDIT LIMIT REACHED. DISPENSE AN ITEM FIRST");
      else
        showMessage(
          "CREDIT LIMIT",
          "MAXIMUM 9 CREDITS",
          "DISPENSE AN ITEM FIRST",
        );
      updateArtifactActions();
      window.JIHANKI_EVENTS.record("coin-rejected", {
        credits,
        reason: "credit-limit",
        source: source || "physical",
      });
      return false;
    }
    recordSequence("COIN");
    const credit = applyTransition("INSERT_CREDIT", {
      source: source || "physical",
    });
    if (!credit.accepted) return false;
    window.JIHANKI_AUDIO?.eventCue?.("coinDrop");
    updateCreditDisplay();
    window.JIHANKI_AUDIO.setState("dispensing", 850);
    if (Date.now() < serviceArmedUntil) {
      if (feedbackInArtifact)
        artifactFeedback("SERVICE SEQUENCE READY. HOLD / PICK UP");
      else
        showMessage(
          "SERVICE SEQUENCE READY",
          "HOLD / PICK UP",
          "INTERNAL SERVICE",
        );
    } else if (feedbackInArtifact) {
      artifactFeedback(
        "COIN ACCEPTED / " +
          credits +
          " CREDIT" +
          (credits === 1 ? "" : "S") +
          " AVAILABLE",
      );
      updateArtifactActions();
    } else {
      showMessage(
        "COIN ACCEPTED",
        credits + " CREDIT" + (credits === 1 ? "" : "S"),
        "PICK UP YOUR ITEM",
      );
    }
    window.JIHANKI_EVENTS.record("coin-accepted", {
      credits,
      source: source || "physical",
    });
    if (
      !feedbackInArtifact &&
      source !== "artifact" &&
      window.JIHANKI_ANOMALIES.maybe("coin")
    )
      return true;
    return false;
  }

  function showHome() {
    mapReturnContext = null;
    activeCategory = null;
    syncArchiveSlotState();
    applyTransition("NAVIGATE_HOME");
    window.JIHANKI_AUDIO.setState("idle");
    updateCreditDisplay();
    const collectionCount = window.JIHANKI_COLLECTION.count();
    const soundMuted = window.JIHANKI_AUDIO.isMuted();
    const soundLabel = soundMuted ? "SOUND / OFF" : "SOUND / ON";
    const personalityLine =
      window.JIHANKI_PERSONALITY?.homeLine() || "SELECT A MEMORY";
    const machineLine =
      window.JIHANKI_QUIET_SIGNALS?.homeLine() ||
      window.JIHANKI_BOOT_STATUS?.homeLine(personalityLine) ||
      personalityLine;
    screen.innerHTML =
      '<div class="boot home-boot"><div class="home-wordmark-stack"><div class="boot-japanese">自販機</div><div class="boot-title">JIHANKI</div></div><div class="boot-loading">' +
      esc(machineLine) +
      "</div>" +
      '<div class="home-primary"><button type="button" data-home-action="map">ATLAS OF TRACES</button></div>' +
      '<div class="home-actions">' +
      '<button type="button" data-home-action="collection">COLLECTION / ' +
      collectionCount +
      "</button>" +
      '<button type="button" data-home-action="search">SEARCH</button>' +
      '<button type="button" class="home-audio" data-home-action="audio" data-muted="' +
      soundMuted +
      '" aria-label="' +
      soundLabel +
      " — " +
      (soundMuted ? "Enable" : "Mute") +
      ' background ambience and vending-machine sounds" aria-pressed="' +
      !soundMuted +
      '" title="' +
      (soundMuted
        ? "Sound off. Activate to enable."
        : "Sound on. Activate to mute.") +
      '"><svg class="home-audio-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path class="home-audio-speaker" d="M4 9h3l5-4v14l-5-4H4z"></path>' +
      '<path class="home-audio-wave" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"></path>' +
      '<path class="home-audio-muted-mark" d="m16 9 5 6m0-6-5 6"></path>' +
      '</svg><span class="sr-only">' +
      soundLabel +
      "</span></button></div>" +
      "</div>";
    announce(
      "JIHANKI home. Atlas of Traces, collection, search and archive sound through the SOUND slot. " +
        collectionCount +
        " collected works. " +
        machineLine,
    );
  }
  function showMessage(title, subtitle, footer) {
    const message = [title, subtitle, footer].filter(Boolean).join(". ");
    if (screen?.querySelector(".crt-game-scene")) {
      // Machine feedback must not replace the active game DOM. The game host
      // owns the CRT scene and routes this message into its A4 running ticker.
      announce(message);
      window.dispatchEvent(
        new window.CustomEvent("jihanki:machine-notice", {
          detail: { message },
        }),
      );
      updateCreditDisplay();
      return;
    }
    const creditFeedback =
      title === "COIN ACCEPTED"
        ? "accepted"
        : title === "CREDIT LIMIT"
          ? "limit"
          : null;
    const feedbackAttribute = creditFeedback
      ? ' data-credit-feedback="' + creditFeedback + '"'
      : "";
    const titleAttribute = creditFeedback ? " data-credit-feedback-title" : "";
    const subtitleAttribute = creditFeedback
      ? " data-credit-feedback-subtitle"
      : "";
    const footerAttribute = creditFeedback
      ? " data-credit-feedback-footer"
      : "";
    screen.innerHTML =
      '<div class="boot"' +
      feedbackAttribute +
      '><div class="boot-title"' +
      titleAttribute +
      ">" +
      esc(title) +
      '</div><div class="boot-subtitle"' +
      subtitleAttribute +
      ">" +
      esc(subtitle || "") +
      '</div><div class="boot-loading"' +
      footerAttribute +
      ">" +
      esc(footer || "") +
      "</div></div>";
    announce([title, subtitle, footer].filter(Boolean).join(". "));
    updateCreditDisplay();
  }
  function openSystemPanel(title, content, state, view, options = {}) {
    if (artifact.classList.contains("open"))
      closeArtifact({
        preserveExperienceReturn: options.preserveExperienceReturn === true,
      });
    applyTransition("OPEN_PANEL", { view: view || "exploration" });
    activeCategory = null;
    window.JIHANKI_AUDIO.setState(state || "browsing");
    window.JIHANKI_AUDIO.suppressForPanel("artifact-panel", true);
    artifactRenderToken += 1;
    activeArtifact = null;
    lastFocusedElement = document.activeElement;
    artifactContent.innerHTML =
      '<div class="exploration-panel">' + content + "</div>";
    if (typeof artifactWindow !== "undefined" && artifactWindow)
      artifactWindow.scrollTop = 0;
    if (artifactContent) artifactContent.scrollTop = 0;
    artifactContent.querySelectorAll("img").forEach(bindImageFallback);
    artifact.classList.add("open");
    artifact.setAttribute("aria-hidden", "false");
    artifact.removeAttribute("aria-labelledby");
    artifact.setAttribute(
      "aria-label",
      String(title || "JIHANKI machine window"),
    );
    try {
      artifactClose?.focus({ preventScroll: true });
    } catch (_) {
      artifactClose?.focus();
    }
    announce(title + " opened.");
  }

  function openGameDialog(options = {}) {
    const settings = options && typeof options === "object" ? options : {};
    const dialogId = String(settings.id || "").trim();
    const title = String(settings.title || "").trim();
    const content = settings.content;
    if (!/^[a-z0-9][a-z0-9._:-]{0,79}$/i.test(dialogId)) {
      return { accepted: false, reason: "invalid-dialog-id" };
    }
    if (!title || typeof content !== "string" || !content.trim()) {
      return { accepted: false, reason: "invalid-dialog-content" };
    }
    if (maintenanceActive) {
      return { accepted: false, reason: "machine-in-service" };
    }
    if (
      interactionState.purchasePending ||
      interactionState.transaction.status === "pending"
    ) {
      return { accepted: false, reason: "transaction-busy" };
    }
    if (currentView !== "game") {
      return { accepted: false, reason: "not-in-game-mode" };
    }
    if (
      interactionState.overlay !== "none" ||
      artifact.classList.contains("open")
    ) {
      return { accepted: false, reason: "overlay-open" };
    }

    const requestedFocus = settings.returnFocus;
    const returnFocus =
      requestedFocus &&
      requestedFocus.isConnected &&
      typeof requestedFocus.focus === "function"
        ? requestedFocus
        : document.activeElement;
    const previousAudioState =
      window.JIHANKI_AUDIO.getState?.().state || audioStateForView();
    openSystemPanel(title, content, "browsing", "game");
    if (
      !artifact.classList.contains("open") ||
      currentView !== "game" ||
      interactionState.overlay !== "panel"
    ) {
      return { accepted: false, reason: "dialog-open-failed" };
    }

    activeGameDialogId = dialogId;
    gameModeOverlayAudioState = previousAudioState;
    lastFocusedElement = returnFocus;
    window.JIHANKI_EVENTS?.record("game-dialog-opened", { dialogId });
    return { accepted: true, reason: null, dialogId };
  }

  function closeGameDialog(dialogId) {
    const requestedId = String(dialogId || "").trim();
    if (
      !activeGameDialogId ||
      !requestedId ||
      requestedId !== activeGameDialogId
    ) {
      return { accepted: false, reason: "game-dialog-not-open" };
    }
    if (
      !artifact.classList.contains("open") ||
      currentView !== "game" ||
      interactionState.overlay !== "panel"
    ) {
      return { accepted: false, reason: "game-dialog-not-open" };
    }
    closeArtifact();
    return { accepted: true, reason: null, dialogId: requestedId };
  }
  async function openSearch(query) {
    await (window.JIHANKI_DOCUMENTS_READY || Promise.resolve(false));
    const value = String(query || "");
    const content =
      '<label class="archive-search-label" for="archive-search-input">SEARCH THE ARCHIVE</label>' +
      '<input id="archive-search-input" type="search" autocomplete="off" placeholder="A place, voice, sound, title…" aria-label="Search full archive text, citations, places and contributors" value="' +
      esc(value) +
      '">' +
      '<div id="archive-search-results" class="archive-search-results">' +
      window.JIHANKI_DISCOVERY.renderSearchResults(value) +
      "</div>" +
      '<p class="exploration-footnote">Search includes full document text, creative work, source citations, dates, contributors and known locations.</p>';
    openSystemPanel("ARCHIVE SEARCH", content);
    window.JIHANKI_BOOT_STATUS?.signal("search", { query: value });
    const input = artifactContent.querySelector("#archive-search-input");
    const touchFirst = !!(
      window.matchMedia?.("(pointer: coarse)").matches ||
      navigator.maxTouchPoints > 0
    );
    if (input && !touchFirst) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }
  function openMap(mode, snapshot) {
    if (!snapshot) mapReturnContext = null;
    const selectedMode = mode || "geography";
    openSystemPanel("記憶の地図", window.JIHANKI_MAP.render(selectedMode));
    window.JIHANKI_BOOT_STATUS?.signal("map", { mode: selectedMode });
    window.JIHANKI_MAP.bind(artifactContent);
    if (snapshot) window.JIHANKI_MAP.restore(artifactContent, snapshot);
  }

  function experienceReturnMarkup() {
    if (!experienceReturnContext) return "";
    return (
      '<div class="experience-source-return"><button type="button" data-return-experience-record>← BACK TO SOURCE RECORD / ' +
      esc(experienceReturnContext.title || experienceReturnContext.recordId) +
      "</button></div>"
    );
  }

  function openAtlas(view = "territory", state, options = {}) {
    const allowed =
      window.JIHANKI_ATLAS?.views?.().map((entry) => entry.id) || [];
    const selectedView = allowed.includes(view) ? view : "territory";
    const insideAtlas =
      currentView === "atlas" && artifact.classList.contains("open");
    const requestedState = state && typeof state === "object" ? state : {};
    const inheritedState = insideAtlas ? atlasState : {};
    const mergedState = { ...inheritedState, ...requestedState };
    atlasState = window.JIHANKI_ATLAS?.normalizeState?.(
      selectedView,
      mergedState,
    ) || {
      ...mergedState,
      view: selectedView,
    };
    const preserveExperienceReturn =
      options.preserveExperienceReturn === true ||
      (insideAtlas && Boolean(experienceReturnContext));
    openSystemPanel(
      "ATLAS OF TRACES",
      (preserveExperienceReturn ? experienceReturnMarkup() : "") +
        window.JIHANKI_ATLAS.render(selectedView, atlasState),
      "reading",
      "atlas",
      { preserveExperienceReturn },
    );
    if (selectedView === "territory")
      window.JIHANKI_MAP?.bind?.(artifactContent);
    window.JIHANKI_BOOT_STATUS?.signal("atlas", {
      view: selectedView,
      focusRecordId: atlasState.focusRecordId || null,
    });
  }

  function canOpenAtlasFromRecord(view, recordId) {
    const id = String(recordId || "").trim();
    const record = byId(id);
    if (!record || String(activeArtifact?.item?.id || "") !== id) {
      return { available: false, reason: "source-record-not-open" };
    }
    if (maintenanceActive)
      return { available: false, reason: "machine-in-service" };
    if (
      interactionState.purchasePending ||
      interactionState.transaction.status === "pending"
    ) {
      return { available: false, reason: "transaction-busy" };
    }
    const allowed =
      window.JIHANKI_ATLAS?.views?.().map((entry) => entry.id) || [];
    if (!allowed.includes(view))
      return { available: false, reason: "unsupported-atlas-view" };
    return { available: true, reason: null };
  }

  function openAtlasFromRecord(view, state, recordId) {
    const id = String(recordId || "").trim();
    const availability = canOpenAtlasFromRecord(view, id);
    if (!availability.available)
      return { accepted: false, reason: availability.reason };
    const record = byId(id);
    experienceReturnContext = { recordId: id, title: record.title || id };
    openAtlas(
      view,
      {
        ...(state && typeof state === "object" ? state : {}),
        recordId: id,
        focusRecordId: id,
      },
      { preserveExperienceReturn: true },
    );
    if (!artifact.classList.contains("open") || currentView !== "atlas") {
      experienceReturnContext = null;
      return { accepted: false, reason: "atlas-open-failed" };
    }
    return { accepted: true, reason: null };
  }

  function returnToExperienceRecord() {
    const saved = experienceReturnContext;
    if (!saved) return false;
    const record = byId(saved.recordId);
    if (!record) {
      experienceReturnContext = null;
      announce("THE SOURCE RECORD IS NO LONGER AVAILABLE.");
      return false;
    }
    if (!rememberAtlasReturn()) return false;
    openItem(record);
    announce("RETURNED TO SOURCE RECORD: " + (record.title || record.id) + ".");
    return true;
  }

  function rememberAtlasReturn() {
    if (currentView !== "atlas" || !artifact.classList.contains("open"))
      return false;
    const previousAtlasState = { ...atlasState };
    atlasReturnContext = {
      previousAtlasState,
      mapSnapshot: window.JIHANKI_MAP?.snapshot?.(artifactContent) || null,
      windowScrollTop: artifactWindow?.scrollTop || 0,
      contentScrollTop: artifactContent.scrollTop || 0,
    };
    return true;
  }

  function atlasReturnMarkup() {
    return atlasReturnContext
      ? '<div class="atlas-record-return"><button type="button" data-return-atlas>← BACK TO ATLAS / ' +
          esc(
            String(
              atlasReturnContext.previousAtlasState.view || "territory",
            ).toUpperCase(),
          ) +
          "</button></div>"
      : "";
  }

  function returnToAtlas() {
    const saved = atlasReturnContext;
    if (!saved) return;
    atlasReturnContext = null;
    openAtlas(saved.previousAtlasState.view, saved.previousAtlasState);
    if (artifactWindow) artifactWindow.scrollTop = saved.windowScrollTop;
    artifactContent.scrollTop = saved.contentScrollTop;
    if (saved.previousAtlasState.view === "territory" && saved.mapSnapshot)
      window.JIHANKI_MAP?.restore?.(artifactContent, saved.mapSnapshot);
    window.JIHANKI_BOOT_STATUS?.signal("atlas", {
      view: saved.previousAtlasState.view,
      returned: true,
    });
    announce("BACK IN THE ATLAS. YOUR PREVIOUS VIEW HAS BEEN RESTORED.");
  }

  function rememberMapReturn() {
    const snapshot = window.JIHANKI_MAP?.snapshot(artifactContent);
    if (snapshot) mapReturnContext = snapshot;
    return !!snapshot;
  }
  function openMapRecord(item) {
    rememberMapReturn();
    openItem(item);
  }
  function openMapLocation(place) {
    rememberMapReturn();
    showLocation(place);
  }
  function mapReturnMarkup() {
    return mapReturnContext
      ? '<div class="map-expedition-return"><button type="button" data-return-map>BACK TO MAP / EXPEDITION</button></div>'
      : "";
  }
  function returnToMap() {
    const snapshot = mapReturnContext;
    if (!snapshot) return;
    mapReturnContext = null;
    openMap(snapshot.mode, snapshot);
  }
  function openArchaeology(item) {
    if (!item) return;
    openSystemPanel(
      "MEMORY ARCHAEOLOGY",
      '<div class="exploration-return"><button type="button" data-panel-back="' +
        esc(item.id) +
        '">RETURN TO RECORD</button></div>' +
        window.JIHANKI_DISCOVERY.renderGraph(item.id),
    );
    window.JIHANKI_BOOT_STATUS?.signal("archaeology");
    artifactContent
      .querySelectorAll(".relation-media img")
      .forEach(bindImageFallback);
  }
  function openSoundscape() {
    openSystemPanel(
      "ACOUSTIC FIELD",
      window.JIHANKI_SOUNDSCAPE.render(),
      "reading",
    );
    setSoundLabBackgroundIsolation(true);
    // The Sound Lab is silent until a source is played; playback sessions,
    // not the panel shell, decide when the machine BGM should duck.
    window.JIHANKI_AUDIO.suppressForPanel("artifact-panel", false);
    activeCategory = "sound";
    syncArchiveSlotState();
    window.JIHANKI_BOOT_STATUS?.signal("soundlab");
    window.JIHANKI_SOUNDSCAPE.bind(artifactContent);
    window.JIHANKI_AUDIO.bindMedia(artifactContent);
  }
  function stockTag(item) {
    const status = window.JIHANKI_INVENTORY.status(item);
    return (
      '<span class="archive-stock status-' +
      esc(status) +
      '">' +
      esc(window.JIHANKI_INVENTORY.label(item)) +
      "</span>"
    );
  }
  function showCategory(category) {
    if (activeGameDialogId && artifact.classList.contains("open"))
      closeArtifact();
    applyTransition("BROWSE_CATEGORY");
    window.JIHANKI_AUDIO.setState("browsing");
    activeCategory = category === "text-index" ? "notes" : category;
    syncArchiveSlotState();
    const list = window.JIHANKI_CATEGORIES.items(activeCategory);
    const groups = new Map();
    list.forEach((item) => {
      const group = item.group || "ARCHIVE";
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(item);
    });
    const body = [...groups.entries()]
      .map(
        ([group, entries]) =>
          '<div class="archive-group">' +
          esc(group) +
          "</div>" +
          entries
            .map(
              (item, index) =>
                '<button class="archive-item" data-archive-id="' +
                esc(item.id) +
                '" type="button">' +
                "<span>" +
                String(index + 1).padStart(2, "0") +
                "&nbsp;&nbsp;" +
                esc(item.title || "UNTITLED") +
                stockTag(item) +
                "</span>" +
                (item.date ? "<small>" + esc(item.date) + "</small>" : "") +
                (item.description
                  ? '<div class="archive-description">' +
                    esc(item.description) +
                    "</div>"
                  : "") +
                "</button>",
            )
            .join(""),
      )
      .join("");
    const title =
      window.JIHANKI_CATEGORIES.config[activeCategory]?.label ||
      String(activeCategory).toUpperCase();
    const availableCount = window.JIHANKI_INVENTORY.available(list).length;
    screen.innerHTML =
      '<div class="archive"><div class="archive-header"><span class="archive-title">' +
      esc(title) +
      '</span><span class="archive-status">' +
      availableCount +
      " / " +
      list.length +
      " AVAILABLE</span></div>" +
      (list.length ? body : '<div class="archive-item">NO RECORDS HERE</div>') +
      "</div>";
    window.JIHANKI_EVENTS.record("category-opened", {
      category: activeCategory,
      count: list.length,
    });
    announce(
      title +
        " archive. " +
        list.length +
        " records, " +
        availableCount +
        " available.",
    );
    updateCreditDisplay();
  }

  function closeArtifact({
    preserveMapReturn = false,
    preserveExperienceReturn = false,
  } = {}) {
    const wasOpen = artifact.classList.contains("open");
    const closedGameDialogId = wasOpen ? activeGameDialogId : null;
    const restoreGameAudioState =
      wasOpen && currentView === "game" ? gameModeOverlayAudioState : null;
    if (closedGameDialogId) activeGameDialogId = null;
    if (wasOpen) gameModeOverlayAudioState = null;
    artifactRenderToken += 1;
    artifact.classList.remove("open");
    // Flush any action-aware CRT status to the underlying HOME screen after the overlay closes.
    window.JIHANKI_BOOT_STATUS?.flush?.();
    artifact.setAttribute("aria-hidden", "true");
    artifact.removeAttribute("aria-labelledby");
    artifact.setAttribute("aria-label", "JIHANKI machine window");
    if (artifactContent.querySelector(".sound-installation")) {
      setSoundLabBackgroundIsolation(false);
      window.JIHANKI_SOUNDSCAPE.dispose(artifactContent);
    }
    artifactContent.querySelectorAll("audio,video").forEach((media) => {
      try {
        media.pause();
      } catch (_) {}
    });
    window.JIHANKI_AUDIO.clearMedia(artifactContent);
    window.JIHANKI_AUDIO.suppressForPanel("artifact-panel", false);
    activeArtifact = null;
    if (wasOpen) {
      if (
        !preserveMapReturn &&
        artifactContent.querySelector(".memory-map-panel")
      )
        mapReturnContext = null;
      atlasReturnContext = null;
      if (!preserveExperienceReturn) experienceReturnContext = null;
      applyTransition("CLOSE_OVERLAY");
    }
    window.JIHANKI_AUDIO.setState(restoreGameAudioState || audioStateForView());
    // Re-request the ambient loop after panel suppression is removed. A loop
    // paused by the browser while a trace is open must not need HOME to resume.
    if (wasOpen) window.JIHANKI_AUDIO?.start?.();
    if (wasOpen && lastFocusedElement && lastFocusedElement.isConnected) {
      try {
        lastFocusedElement.focus({ preventScroll: true });
      } catch (_) {
        lastFocusedElement.focus();
      }
    }
    lastFocusedElement = null;
    if (wasOpen) announce("Closed record. Returned to " + currentView + ".");
    if (closedGameDialogId) {
      window.JIHANKI_EVENTS?.record("game-dialog-closed", {
        dialogId: closedGameDialogId,
      });
    }
  }

  function bindImageFallback(image) {
    if (!image || image.dataset.imageFallbackBound === "1") return;
    image.dataset.imageFallbackBound = "1";
    const original =
      image.dataset.originalSrc || image.getAttribute("src") || "";
    image.dataset.originalSrc = original;
    const host = image.closest(
      "figure, .markdown-image-frame, .temporal-record-media, .relation-media",
    );
    let status = host?.querySelector(".artifact-media-status");
    if (!status && host) {
      status = document.createElement("span");
      status.className = "artifact-media-status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      host.append(status);
    }
    if (status && host?.classList.contains("temporal-record-media")) {
      status.classList.add("temporal-image-status");
    }
    image.addEventListener("error", () => {
      if (
        !image.dataset.placeholderTried &&
        !/\/assets\/placeholder\.png(?:[?#]|$)/.test(original)
      ) {
        image.dataset.placeholderTried = "1";
        if (status)
          status.textContent =
            "IMAGE UNAVAILABLE / SHOWING ARCHIVE PLACEHOLDER";
        image.src = new URL("assets/placeholder.png", document.baseURI).href;
      } else if (status) {
        status.textContent = "IMAGE AND PLACEHOLDER UNAVAILABLE";
        // Chronology thumbnails are inside their archive-opening button; do not create nested controls.
        if (
          !image.closest("button") &&
          !status.querySelector("[data-media-retry]")
        ) {
          const retry = document.createElement("button");
          retry.type = "button";
          retry.dataset.mediaRetry = "";
          retry.textContent = "RETRY ORIGINAL";
          status.append(" ", retry);
        }
      }
    });
    image.addEventListener("load", () => {
      if (status && !image.dataset.placeholderTried) status.textContent = "";
    });
  }

  const machineImage = document.getElementById("machine-image");
  if (machineImage) bindImageFallback(machineImage);

  async function renderBody(item, renderToken) {
    const body = document.getElementById("artifact-body");
    if (!body) return;
    const type = String(item.type || item.category || "").toLowerCase();
    const file = item.file || "";
    const extension = file.split("?")[0].split(".").pop().toLowerCase();
    const title = esc(item.title || "UNTITLED");
    if (
      item.type === "voicebank" ||
      (item.machineCategory === "utau" && item.image)
    ) {
      const image = item.image
        ? '<figure class="voicebank-image"><img class="artifact-media" src="' +
          esc(item.image) +
          '" alt="' +
          title +
          '" loading="eager" decoding="async"><figcaption class="artifact-media-status" aria-live="polite"></figcaption></figure>'
        : "";
      const link = item.url
        ? '<p><a class="markdown-link" href="' +
          esc(item.url) +
          '" target="_blank" rel="noopener noreferrer">OPEN VOICEBANK RELEASE</a></p>'
        : "";
      body.innerHTML =
        image +
        '<p class="voicebank-subtitle">' +
        esc(item.subtitle || "") +
        '</p><p class="voicebank-context">' +
        esc(item.context || "") +
        '</p><div class="artifact-text">' +
        esc(item.description || "") +
        "</div>" +
        link;
      bindImageFallback(body.querySelector(".voicebank-image img"));
      return;
    }
    const coverHTML =
      item.image && (type === "project" || type === "audio")
        ? '<figure class="project-cover-frame"><img class="project-cover artifact-media" src="' +
          esc(item.image) +
          '" alt="' +
          title +
          '" loading="lazy" decoding="async"><figcaption class="artifact-media-status" aria-live="polite"></figcaption></figure>'
        : "";
    if (item.documentId) {
      await (window.JIHANKI_DOCUMENTS_READY || Promise.resolve(false));
      const loadedDocument = await window.JIHANKI_DOCUMENTS?.load?.(
        item.documentId,
      );
      if (
        renderToken !== artifactRenderToken ||
        !artifact.classList.contains("open")
      )
        return;
      const structuredHTML = loadedDocument
        ? window.JIHANKI_DOCUMENTS?.render(item.documentId) || ""
        : "";
      if (!structuredHTML) {
        body.innerHTML =
          '<div class="artifact-text"><strong>ARCHIVE DOCUMENT COULD NOT BE READ.</strong><br><br>' +
          esc(item.documentId) +
          "</div>";
        return;
      }
      body.innerHTML =
        coverHTML +
        '<div class="artifact-text markdown-rendered">' +
        structuredHTML +
        "</div>";
      body.querySelectorAll("img").forEach(bindImageFallback);
      window.JIHANKI_AUDIO.bindMedia(body);
      return;
    }
    if (
      type === "video" ||
      /^(mp4|webm|mov)$/.test(extension) ||
      type === "audio" ||
      type === "music" ||
      type === "sound" ||
      /^(mp3|wav|ogg|m4a|aac|flac|opus)$/.test(extension)
    ) {
      const mediaMarkup = window.JIHANKI_MEDIA_RECORD?.render(item) || "";
      if (!mediaMarkup) {
        body.textContent = "MEDIA PLAYER COULD NOT BE INITIALISED.";
        return;
      }
      body.innerHTML = mediaMarkup;
      window.JIHANKI_MEDIA_RECORD.bind(body);
      window.JIHANKI_AUDIO.bindMedia(body);
      return;
    }
    if (
      type === "image" ||
      type === "photo" ||
      /^(png|jpe?g|webp|gif)$/.test(extension)
    ) {
      body.innerHTML =
        '<figure class="artifact-photo"><img class="artifact-media" src="' +
        esc(file) +
        '" alt="' +
        title +
        '" loading="eager" decoding="async">' +
        (item.description
          ? '<figcaption class="artifact-caption">' +
            esc(item.description) +
            "</figcaption>"
          : "") +
        '<figcaption class="artifact-media-status" aria-live="polite"></figcaption></figure>';
      bindImageFallback(body.querySelector("img"));
      return;
    }
    if (file) {
      try {
        const response = await fetch(file, { cache: "no-cache" });
        if (!response.ok) throw new Error("HTTP " + response.status);
        const markdown = await response.text();
        if (
          renderToken !== artifactRenderToken ||
          !artifact.classList.contains("open")
        )
          return;
        const base = new URL("./", new URL(file, location.href)).href;
        body.innerHTML =
          coverHTML +
          '<div class="artifact-text markdown-rendered">' +
          window.JIHANKI_MARKDOWN.render(markdown, base) +
          "</div>";
        body.querySelectorAll("img").forEach(bindImageFallback);
        window.JIHANKI_AUDIO.bindMedia(body);
        return;
      } catch (error) {
        if (
          renderToken !== artifactRenderToken ||
          !artifact.classList.contains("open")
        )
          return;
        body.innerHTML =
          '<div class="artifact-text"><strong>RECORD COULD NOT BE READ.</strong><br><br>' +
          esc(file) +
          "<br>" +
          esc(error.message) +
          "</div>";
        return;
      }
    }
    body.textContent = item.description || item.text || "NO DATA";
  }

  function renderRelations(item) {
    const links = window.JIHANKI_DISCOVERY.links(item),
      locations = window.JIHANKI_GEOGRAPHY.locations(item);
    const relationClass = (kind) =>
      "relation-kind-" +
      String(kind || "related-record").replace(/[^a-z0-9-]/gi, "-");
    let html =
      '<section class="artifact-relations"><span class="artifact-section-label">RELATED RECORDS</span>' +
      '<button type="button" class="relation-link archaeology-open" data-explore-id="' +
      esc(item.id) +
      '">OPEN CONNECTION MAP / ' +
      links.length +
      " LINKS</button>";
    if (links.length)
      html += links
        .slice(0, 8)
        .map((link) => {
          const target = link.item;
          const imagePath =
            target.category === "photo" || target.type === "image"
              ? target.image || target.file || ""
              : "";
          const preview = imagePath
            ? '<span class="relation-card-preview"><span class="relation-media"><img src="' +
              esc(imagePath) +
              '" alt="" loading="lazy" decoding="async"></span></span>'
            : "";
          const category = String(
            target.machineCategory ||
              target.category ||
              target.type ||
              "ARCHIVE",
          ).toUpperCase();
          return (
            '<button type="button" class="relation-link relation-card ' +
            relationClass(link.kind) +
            (imagePath ? "" : " relation-card--text-only") +
            '" data-related-id="' +
            esc(target.id) +
            '" aria-label="Open related archive record: ' +
            esc(target.title) +
            '">' +
            preview +
            '<span class="relation-copy"><small>' +
            esc(link.label || link.kind) +
            "</small><strong>" +
            esc(target.title) +
            "</strong><em>" +
            esc(category) +
            " / " +
            esc(target.date || "UNDATED") +
            '</em></span><span class="relation-arrow" aria-hidden="true"></span></button>'
          );
        })
        .join("");
    else html += '<span class="relation-empty">NO RELATED RECORDS YET</span>';
    html += "</section>";
    const placeLinks = window.JIHANKI_RELATIONSHIPS?.placeLinksFor(item) || [];
    if (placeLinks.length)
      html +=
        '<section class="artifact-relations artifact-geographic-relations"><span class="artifact-section-label">GEOGRAPHIC RELATIONS</span>' +
        placeLinks
          .slice(0, 8)
          .map(
            (edge) =>
              '<div class="relation-place-edge"><small>' +
              esc(edge.label || edge.kind) +
              " / " +
              esc(edge.kind) +
              "</small><strong>" +
              esc(edge.from) +
              "</strong><span>—</span><strong>" +
              esc(edge.to) +
              "</strong></div>",
          )
          .join("") +
        '<button type="button" class="location-link location-map-link" data-open-atlas="territory">OPEN ATLAS / TERRITORY</button></section>';
    if (locations.length)
      html +=
        '<section class="artifact-locations"><span class="artifact-section-label">LOCATION INDEX</span>' +
        locations
          .map(
            (place) =>
              '<button type="button" class="location-link" data-place="' +
              esc(place) +
              '">' +
              esc(place) +
              "</button>",
          )
          .join("") +
        '<button type="button" class="location-link location-map-link" data-open-atlas="territory">OPEN ATLAS / TERRITORY</button></section>';
    return html;
  }

  async function openItem(item, receipt) {
    if (!item) return;
    if (
      experienceReturnContext &&
      String(experienceReturnContext.recordId) !== String(item.id)
    ) {
      experienceReturnContext = null;
    }
    const stateChange = applyTransition("OPEN_RECORD", { itemId: item.id });
    if (!stateChange.accepted) return;
    if (activeGameDialogId) {
      const replacedDialogId = activeGameDialogId;
      activeGameDialogId = null;
      window.JIHANKI_EVENTS?.record("game-dialog-closed", {
        dialogId: replacedDialogId,
        reason: "replaced-by-record",
      });
    }
    if (artifact.classList.contains("open")) {
      artifactContent.querySelectorAll("audio,video").forEach((media) => {
        try {
          media.pause();
        } catch (_) {}
      });
      window.JIHANKI_AUDIO.clearMedia(artifactContent);
      window.JIHANKI_AUDIO.suppressForPanel(
        "artifact-panel",
        !isMediaArtifact(item),
      );
    } else {
      lastFocusedElement = document.activeElement;
    }
    activeArtifact = { item, receipt: receipt || null };
    const renderToken = ++artifactRenderToken;
    window.JIHANKI_AUDIO.start();
    if (receipt) {
      window.JIHANKI_AUDIO.setState("reading");
      window.JIHANKI_AUDIO.setState("dispensing", 1350);
    } else {
      window.JIHANKI_AUDIO.setState("reading");
    }
    window.JIHANKI_AUDIO.sfx("button");
    window.JIHANKI_EVENTS.record("memory-opened", {
      itemId: item.id,
      receipt: Boolean(receipt),
      category: item.machineCategory || item.category || item.type || "archive",
    });
    const status = window.JIHANKI_INVENTORY.status(item);
    const unavailable = !window.JIHANKI_INVENTORY.isAvailable(item);
    const date = item.date || "Undated";
    const author = item.author || "ARCHIVE";
    artifactContent.innerHTML =
      mapReturnMarkup() +
      atlasReturnMarkup() +
      (receipt ? window.JIHANKI_RECEIPTS.markup(receipt) : "") +
      (receipt ? transactionConfirmationMarkup() : "") +
      (window.JIHANKI_COLLECTION?.objectMarkup(item.id, receipt?.code) || "") +
      '<h1 class="artifact-title">' +
      esc(item.title || "UNTITLED") +
      "</h1>" +
      '<div class="artifact-meta">' +
      esc(author) +
      " / " +
      esc(date) +
      " / " +
      esc(item.machineCategory || item.category || item.type || "ARCHIVE") +
      "</div>" +
      (window.JIHANKI_EXPERIENCE?.renderForRecord?.(item.id) || "") +
      '<div id="artifact-body">LOADING RECORD...</div>' +
      (unavailable
        ? '<div class="artifact-unavailable"><strong>' +
          esc(window.JIHANKI_INVENTORY.label(item)) +
          "</strong><br>" +
          esc(window.JIHANKI_INVENTORY.message(item)) +
          "</div>"
        : "") +
      renderRelations(item) +
      '<div class="artifact-feedback" role="status" aria-live="polite"></div>' +
      '<div class="artifact-actions"></div>';
    if (typeof artifactWindow !== "undefined" && artifactWindow)
      artifactWindow.scrollTop = 0;
    if (artifactContent) artifactContent.scrollTop = 0;
    artifact.classList.add("open");
    artifact.setAttribute("aria-hidden", "false");
    updateArtifactActions();
    try {
      artifactClose?.focus({ preventScroll: true });
    } catch (_) {
      artifactClose?.focus();
    }
    announce(
      "Opened record: " +
        (item.title || "Untitled") +
        ". " +
        (unavailable
          ? window.JIHANKI_INVENTORY.label(item)
          : "Credit balance " + credits) +
        ".",
    );
    artifactContent
      .querySelectorAll(".relation-media img")
      .forEach(bindImageFallback);
    await renderBody(item, renderToken);
  }

  function purchase(item) {
    if (!item) return false;
    const live = allItems().some(
      (record) => String(record.id) === String(item.id),
    );
    const stockStatus = window.JIHANKI_INVENTORY.status(item);
    const available = live && window.JIHANKI_INVENTORY.isAvailable(item);
    const outcome = applyTransition("PURCHASE_ATTEMPT", {
      itemId: item.id,
      live,
      available,
      stockStatus,
      source: "purchase",
    });
    if (!outcome.accepted) {
      if (outcome.reason === "no-credit") {
        if (artifact.classList.contains("open")) {
          artifactFeedback("NO CREDIT — INSERT A COIN BEFORE DISPENSING");
          updateArtifactActions();
        } else
          showMessage(
            "NO CREDIT",
            "INSERT A COIN FIRST",
            "ONE COIN / ONE ITEM",
          );
      } else if (outcome.reason === "transaction-busy") {
        showInteractionFeedback(
          "TRANSACTION IN PROGRESS",
          "PLEASE WAIT FOR THE CURRENT TRANSACTION",
          "NO CREDIT WAS TAKEN",
        );
      } else if (outcome.reason === "not-in-live-catalogue") {
        showInteractionFeedback(
          "ARCHIVED RECORD",
          "NOT AVAILABLE FOR DISPENSING",
          "TRANSACTION CANCELLED",
        );
      } else {
        showInteractionFeedback(
          window.JIHANKI_INVENTORY.label(item),
          window.JIHANKI_INVENTORY.message(item),
          "ITEM NOT DISPENSED",
        );
      }
      window.JIHANKI_EVENTS.record("purchase-blocked", {
        itemId: item.id,
        reason: outcome.reason,
        status: stockStatus,
        creditsRemaining: credits,
      });
      return false;
    }
    updateCreditDisplay();
    lastDispensed = item.id;
    try {
      const receipt = window.JIHANKI_RECEIPTS.create(item);
      window.JIHANKI_COLLECTION.add(item, receipt);
      const completed = applyTransition("PURCHASE_COMPLETE", {
        itemId: item.id,
        receiptCode: receipt.code,
      });
      if (!completed.accepted)
        throw new Error(
          "Transaction state could not be completed: " + completed.reason,
        );
      window.JIHANKI_AUDIO?.eventSequence?.([
        "ticket",
        "takeOff",
        "pickupClose",
      ]);
      window.JIHANKI_EVENTS.record("memory-dispensed", {
        itemId: item.id,
        receipt: receipt.code,
        creditsRemaining: credits,
      });
      openItem(item, receipt);
      return true;
    } catch (error) {
      const recovered = applyTransition("PURCHASE_ABORT", {
        itemId: item.id,
        reason: "purchase-commit-failed",
      });
      if (recovered.accepted) updateCreditDisplay();
      window.JIHANKI_EVENTS.record("purchase-failed", {
        itemId: item.id,
        reason: String(error?.message || error),
        creditsRemaining: credits,
        refunded: recovered.accepted,
      });
      showInteractionFeedback(
        "TRANSACTION COULD NOT COMPLETE",
        "YOUR CREDIT HAS BEEN RETURNED",
        "PLEASE TRY AGAIN",
      );
      return false;
    }
  }

  function dispense() {
    // A selected record is dispensed as-is; otherwise PICK UP chooses an available record.
    if (
      selectedId &&
      currentView !== "idle" &&
      activeArtifact?.item?.id === selectedId
    ) {
      const selected = allItems().find(
        (item) => String(item.id) === String(selectedId),
      );
      if (selected) {
        purchase(selected);
        return;
      }
    }
    let pool = activeCategory
      ? window.JIHANKI_CATEGORIES.items(activeCategory)
      : allItems();
    pool = window.JIHANKI_INVENTORY.available(pool);
    // Avoid an immediate repeat when there is more than one available record.
    if (pool.length > 1 && lastDispensed) {
      const withoutPrevious = pool.filter((item) => item.id !== lastDispensed);
      if (withoutPrevious.length) pool = withoutPrevious;
    }
    if (!pool.length) {
      const categoryItems = activeCategory
        ? window.JIHANKI_CATEGORIES.items(activeCategory)
        : allItems();
      const unavailable = categoryItems.find(
        (item) => !window.JIHANKI_INVENTORY.isAvailable(item),
      );
      if (unavailable)
        showInteractionFeedback(
          window.JIHANKI_INVENTORY.label(unavailable),
          window.JIHANKI_INVENTORY.message(unavailable),
          "SELECT ANOTHER ITEM",
        );
      else
        showInteractionFeedback(
          "SOLD OUT",
          "NO ITEMS IN STOCK",
          "PLEASE RETURN LATER",
        );
      return;
    }
    const item =
      window.JIHANKI_PERSONALITY?.choose(pool, lastDispensed) ||
      pool[Math.floor(Math.random() * pool.length)];
    purchase(item);
  }

  function showLocation(place) {
    closeArtifact({ preserveMapReturn: true });
    applyTransition("SHOW_LOCATION");
    activeCategory = null;
    window.JIHANKI_AUDIO.setState("browsing");
    const records = window.JIHANKI_GEOGRAPHY.entries(place);
    const html = records
      .map((item, index) => {
        const hasPhoto =
          (item.category === "photo" || item.type === "image") &&
          Boolean(item.file);
        const thumbnail = hasPhoto
          ? '<img class="map-location-thumb" src="' +
            esc(item.file) +
            '" alt="' +
            esc(item.title) +
            '" loading="lazy" decoding="async">'
          : "";
        return (
          '<button class="archive-item map-location-record' +
          (hasPhoto ? " has-photo" : "") +
          '" type="button" data-archive-id="' +
          esc(item.id) +
          '">' +
          thumbnail +
          '<span class="map-location-copy"><strong>' +
          String(index + 1).padStart(2, "0") +
          "&nbsp;&nbsp;" +
          esc(item.title) +
          stockTag(item) +
          "</strong>" +
          "<small>" +
          esc(item.date || "UNDATED") +
          "</small></span></button>"
        );
      })
      .join("");
    screen.innerHTML =
      '<div class="archive location-archive"><div class="archive-header"><span class="archive-title">' +
      esc(place.toUpperCase()) +
      '</span><span class="archive-status">' +
      records.length +
      " RECORDS</span></div>" +
      mapReturnMarkup() +
      (records.length
        ? html
        : '<div class="archive-item">NO RECORDS FOR THIS LOCATION</div>') +
      "</div>";
    window.JIHANKI_EVENTS.record("location-opened", {
      place,
      count: records.length,
    });
    announce(place + ". " + records.length + " associated records.");
    updateCreditDisplay();
  }

  function museumWorkMarkup(query, category, sort) {
    const needle = String(query || "")
      .trim()
      .toLowerCase();
    let records = window.JIHANKI_COLLECTION.all().map((record) => ({
      record,
      item: window.JIHANKI_COLLECTION.resolve(record) || record,
    }));
    if (category && category !== "all")
      records = records.filter(
        (entry) =>
          String(
            entry.item.machineCategory ||
              entry.item.category ||
              entry.item.type ||
              "archive",
          ).toLowerCase() === category,
      );
    if (needle)
      records = records.filter((entry) =>
        [
          entry.item.title,
          entry.item.author,
          entry.item.date,
          entry.item.group,
          entry.item.category,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle),
      );
    if (sort === "title")
      records.sort((a, b) =>
        String(a.item.title).localeCompare(String(b.item.title)),
      );
    else if (sort === "oldest")
      records.sort((a, b) =>
        String(a.record.firstCollectedAt || "").localeCompare(
          String(b.record.firstCollectedAt || ""),
        ),
      );
    else if (sort === "most")
      records.sort(
        (a, b) =>
          Number(b.record.purchaseCount || 0) -
          Number(a.record.purchaseCount || 0),
      );
    return (
      records
        .map((entry, index) => {
          const object = window.JIHANKI_COLLECTION.objectFor(entry.record.id),
            item = entry.item;
          return (
            '<button class="archive-item museum-record" type="button" data-museum-open="' +
            esc(item.id) +
            '"><span class="museum-record-number">' +
            String(index + 1).padStart(2, "0") +
            '</span><span class="museum-record-title">' +
            esc(item.title || "UNTITLED") +
            "</span>" +
            '<span class="collection-count">x' +
            Number(entry.record.purchaseCount || 1) +
            "</span><small>" +
            esc(item.date || "UNDATED") +
            " / " +
            esc(
              item.machineCategory || item.category || item.type || "ARCHIVE",
            ) +
            (object ? " / OBJECT " + esc(object.serial) : "") +
            "</small></button>"
          );
        })
        .join("") ||
      '<div class="collection-empty museum-empty">NO WORKS MATCH THIS VIEW.</div>'
    );
  }

  function museumTabMarkup(tab) {
    const tabs = [
      ["overview", "Overview"],
      ["works", "Works"],
      ["objects", "Objects"],
      ["shelves", "Shelves"],
    ];
    const secondaryActive = ["more", "kept", "trail", "care"].includes(tab);
    return (
      '<nav class="museum-tabs" aria-label="Personal collection sections">' +
      tabs
        .map(
          ([id, label]) =>
            '<button type="button" data-museum-tab="' +
            id +
            '" aria-pressed="' +
            (tab === id ? "true" : "false") +
            '">' +
            label +
            "</button>",
        )
        .join("") +
      '</nav><div class="museum-more-nav"><button type="button" data-museum-tab="more" aria-pressed="' +
      secondaryActive +
      '">More views</button></div>'
    );
  }

  function formatArchiveTimestamp(value) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "DATE UNAVAILABLE";
    const parts = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(date);
    const part = (type) =>
      parts.find((item) => item.type === type)?.value || "";
    return (
      part("day") +
      " " +
      part("month") +
      " " +
      part("year") +
      " / " +
      part("hour") +
      ":" +
      part("minute")
    );
  }

  function museumRender(tab) {
    const museum = window.JIHANKI_MUSEUM,
      records = window.JIHANKI_COLLECTION.all(),
      objects = window.JIHANKI_COLLECTION.objects(),
      stats = museum.stats();
    const storage = museum.storageAvailable
      ? "Saved in this browser."
      : "Browser storage unavailable; changes last for this session.";
    let content = "";
    if (tab === "overview") {
      const trailCount = museum.trail().length;
      content =
        '<div class="museum-intro"><span>My collection</span><p>Collected works, saved entries and objects.</p></div>' +
        '<div class="museum-stats"><span><strong>' +
        records.length +
        "</strong> Works</span><span><strong>" +
        objects.length +
        "</strong> Objects</span>" +
        "<span><strong>" +
        stats.kept +
        "</strong> Saved</span><span><strong>" +
        stats.visits +
        "</strong> Visits</span></div>" +
        '<section class="museum-trail-preview"><div><span>Visit trail</span><strong>' +
        trailCount +
        " entries</strong></div>" +
        '<button type="button" data-museum-tab="trail">View trail</button></section>' +
        '<div class="museum-storage-note">' +
        storage +
        "</div>";
    } else if (tab === "works") {
      const pref = museum.preferences(),
        categories = [
          ...new Set(
            records.map((record) =>
              String(record.category || "archive").toLowerCase(),
            ),
          ),
        ].sort();
      content =
        '<div class="museum-toolbar"><label>Find a work<input id="museum-search" type="search" placeholder="Title, artist, year…" autocomplete="off"></label>' +
        '<label>Category<select id="museum-category"><option value="all">All categories</option>' +
        categories
          .map(
            (value) =>
              '<option value="' +
              esc(value) +
              '" ' +
              (pref.category === value ? "selected" : "") +
              ">" +
              esc(value.toUpperCase()) +
              "</option>",
          )
          .join("") +
        "</select></label>" +
        '<label>Order<select id="museum-sort"><option value="recent" ' +
        (pref.sort === "recent" ? "selected" : "") +
        ">Recent</option>" +
        '<option value="title" ' +
        (pref.sort === "title" ? "selected" : "") +
        '>Title</option><option value="oldest" ' +
        (pref.sort === "oldest" ? "selected" : "") +
        ">First acquired</option>" +
        '<option value="most" ' +
        (pref.sort === "most" ? "selected" : "") +
        ">Most acquired</option></select></label></div>" +
        '<div id="museum-work-list" class="museum-list">' +
        museumWorkMarkup("", pref.category, pref.sort) +
        "</div>";
    } else if (tab === "more") {
      const moreLinks = [
        ["kept", "Saved works", "Entries you saved without purchasing."],
        ["trail", "Visit trail", "Records you have opened."],
        ["care", "Backup and storage", "Export, restore or clear local data."],
      ];
      content =
        '<div class="museum-more-list">' +
        moreLinks
          .map(
            ([id, title, description]) =>
              '<button type="button" data-museum-tab="' +
              id +
              '" class="museum-more-item"><strong>' +
              title +
              "</strong><span>" +
              description +
              "</span></button>",
          )
          .join("") +
        "</div>";
    } else if (tab === "objects") {
      const fieldPasses = objects.filter(
        (object) => object.kind === "field-impression",
      );
      const memoryTraces = objects.filter(
        (object) => object.kind === "memory-trace",
      );
      const souvenirs = objects.filter(
        (object) => !["field-impression", "memory-trace"].includes(object.kind),
      );
      const objectRows = (list) =>
        list
          .map(
            (object) =>
              '<button type="button" class="museum-object-row" data-museum-object="' +
              esc(object.id) +
              '"><span class="museum-object-stamp">' +
              esc(object.stamp) +
              "</span><strong>" +
              esc(object.title) +
              "</strong><small>" +
              esc(object.serial) +
              " / " +
              esc(object.archiveDate) +
              "</small></button>",
          )
          .join("");
      content =
        (souvenirs.length
          ? '<div class="museum-section-heading">Collectible objects / ' +
            souvenirs.length +
            "</div>" +
            objectRows(souvenirs)
          : "") +
        (fieldPasses.length
          ? '<div class="museum-section-heading">Field impressions / ' +
            fieldPasses.length +
            "</div>" +
            objectRows(fieldPasses)
          : "") +
        (memoryTraces.length
          ? '<div class="museum-section-heading">Memory traces / ' +
            memoryTraces.length +
            "</div>" +
            objectRows(memoryTraces)
          : "") +
        (objects.length
          ? '<div class="museum-storage-note">Objects are saved in this browser and included in collection backups.</div>'
          : '<div class="collection-empty">No objects collected yet.</div>');
    } else if (tab === "kept") {
      const kept = museum
        .keptIds()
        .map((id) => byId(id))
        .filter(Boolean);
      content =
        '<div class="museum-section-heading">Saved works / ' +
        kept.length +
        "</div>" +
        (kept.length
          ? kept
              .map(
                (item, index) =>
                  '<button type="button" class="museum-row" data-museum-open="' +
                  esc(item.id) +
                  '"><span>' +
                  String(index + 1).padStart(2, "0") +
                  " / " +
                  esc(item.title) +
                  "</span><small>" +
                  esc(item.date || "UNDATED") +
                  "</small></button>",
              )
              .join("") +
            '<div class="museum-storage-note">Saved works are separate from purchases.</div>'
          : '<div class="collection-empty">Save a work while viewing its record to add it here.</div>');
    } else if (tab === "trail") {
      const trail = museum.trail().slice(-100).reverse();
      content =
        '<div class="museum-section-heading">Recent visits / ' +
        trail.length +
        "</div>" +
        (trail.length
          ? trail
              .map(
                (entry, index) =>
                  '<button type="button" class="museum-row" data-museum-open="' +
                  esc(entry.id) +
                  '"><span>' +
                  String(index + 1).padStart(2, "0") +
                  " / " +
                  esc(entry.title) +
                  "</span><small>" +
                  esc(entry.category || "ARCHIVE") +
                  " / " +
                  esc(formatArchiveTimestamp(entry.visitedAt)) +
                  "</small></button>",
              )
              .join("")
          : '<div class="collection-empty">No visits recorded yet.</div>') +
        '<div class="museum-actions"><button type="button" data-museum-care="clear-trail">Clear visit trail</button></div>';
    } else if (tab === "shelves") {
      const shelves = museum.shelves();
      content =
        '<div class="museum-shelf-guide"><strong>Your shelves</strong><p>Create named groups here, then add a work from its record view. A work can belong to more than one shelf. Shelves are local and do not change the catalogue or purchases.</p><p></p></div>' +
        '<div class="museum-create-shelf"><label for="museum-shelf-name">New shelf</label><div><input id="museum-shelf-name" maxlength="36" placeholder="e.g. Night journeys">' +
        '<button type="button" data-museum-create-shelf>Create</button></div></div>' +
        (shelves.length
          ? shelves
              .map((shelf) => {
                const items = shelf.itemIds
                  .map((id) => byId(id))
                  .filter(Boolean);
                return (
                  '<section class="museum-shelf"><header><div><strong>' +
                  esc(shelf.name) +
                  "</strong><small>" +
                  items.length +
                  " WORKS</small></div>" +
                  '<button type="button" data-museum-delete-shelf="' +
                  esc(shelf.id) +
                  '" aria-label="Delete shelf ' +
                  esc(shelf.name) +
                  '">Remove</button></header>' +
                  (items.length
                    ? items
                        .map(
                          (item) =>
                            '<div class="museum-shelf-item"><button type="button" data-museum-open="' +
                            esc(item.id) +
                            '">' +
                            esc(item.title) +
                            "</button>" +
                            '<button type="button" data-museum-remove-shelf-item="' +
                            esc(shelf.id) +
                            '" data-museum-remove-id="' +
                            esc(item.id) +
                            '" aria-label="Remove ' +
                            esc(item.title) +
                            ' from shelf">−</button></div>',
                        )
                        .join("")
                    : '<p class="museum-shelf-empty">Empty shelf. Add works from their record views.</p>') +
                  '<button type="button" class="museum-shelf-card-export" data-museum-export-shelf="' +
                  esc(shelf.id) +
                  '">Export exhibition card</button></section>'
                );
              })
              .join("")
          : '<div class="collection-empty">No shelves yet. Name one above, then add works from their record pages.</div>');
    } else {
      content =
        '<div class="museum-care-section"><h2>Backup and restore</h2><p>Export the private museum data separately from purchase records. Import merges the backup without deleting current data.</p>' +
        '<button type="button" data-museum-care="export">Export museum</button><button type="button" data-museum-care="import">Import museum</button>' +
        '<input id="museum-import-file" type="file" accept="application/json,.json" hidden></div>' +
        '<div class="museum-care-section"><h2>Collection data</h2><p>Works and objects are backed up separately from purchase receipts.</p>' +
        '<button type="button" data-museum-care="export-collection">Export works and objects</button><button type="button" data-museum-care="import-collection">Import works and objects</button>' +
        '<input id="collection-import-file" type="file" accept="application/json,.json" hidden></div>' +
        '<div class="museum-care-section"><h2>Reset and clear</h2><p>Each action affects only its named local data. Receipts and the public archive remain.</p>' +
        '<button type="button" data-museum-care="clear-kept">Clear saved works</button><button type="button" data-museum-care="clear-shelves">Clear shelves</button>' +
        '<button type="button" data-museum-care="clear-trail">Clear visit trail</button><button type="button" data-museum-care="clear-collection">Clear works and objects</button>' +
        '<button type="button" data-museum-care="reset-personality">Reset machine personality</button><button type="button" data-museum-care="reset-preferences">Reset museum view</button></div>' +
        '<div class="museum-storage-note">Preferences, receipts, personality and collection data are stored separately in this browser.</div>';
    }
    return (
      museumTabMarkup(tab) + '<div class="museum-content">' + content + "</div>"
    );
  }
  function openMuseum(tab) {
    museumTab = [
      "overview",
      "works",
      "objects",
      "shelves",
      "more",
      "kept",
      "trail",
      "care",
    ].includes(tab)
      ? tab
      : "overview";
    openSystemPanel(
      "My collection",
      museumRender(museumTab),
      "collection",
      "museum",
    );
    window.JIHANKI_MUSEUM.setView(museumTab);
    window.JIHANKI_EVENTS.record("museum-opened", { tab: museumTab });
  }
  function showCollection() {
    openMuseum("overview");
  }
  function openCollectibleObject(object) {
    if (!object) return;
    const fieldPass = object.kind === "field-impression",
      memoryTrace = object.kind === "memory-trace";
    const curatedRecord = fieldPass || memoryTrace;
    const sources = curatedRecord
      ? (object.sourceIds || []).map((id) => byId(id)).filter(Boolean)
      : [];
    const provenance = curatedRecord
      ? '<section class="museum-care-section"><h2>Archive fragments</h2>' +
        sources
          .map(
            (item) =>
              '<div class="museum-row"><span>' +
              esc(item.title || item.id) +
              "</span><small>" +
              esc(item.date || "UNDATED") +
              " / " +
              esc(item.id) +
              "</small></div>",
          )
          .join("") +
        (fieldPass
          ? "<p>These are archive fragments, not proof of a physical visit.</p>"
          : "<p>These records are connected by the archive’s curated Satyam 1 relationships.</p>") +
        "</section>"
      : '<button type="button" data-object-source="' +
        esc(object.archiveId) +
        '">OPEN SOURCE RECORD</button>';
    openSystemPanel(
      memoryTrace
        ? "Memory trace"
        : fieldPass
          ? "Field impression"
          : "Collectible object",
      window.JIHANKI_COLLECTION.objectMarkup(
        object.archiveId,
        object.receiptCode,
      ) +
        '<div class="exploration-return">' +
        provenance +
        '<button type="button" data-return-museum>Return to my collection</button></div>',
      "collection",
      "museum",
    );
  }
  function handleMuseumCare(action) {
    const museum = window.JIHANKI_MUSEUM;
    if (action === "export") {
      museum.exportFile();
      announce("Personal museum backup exported.");
      return;
    }
    if (action === "import") {
      artifactContent.querySelector("#museum-import-file")?.click();
      return;
    }
    if (action === "export-collection") {
      window.JIHANKI_COLLECTION.exportFile();
      return;
    }
    if (action === "import-collection") {
      artifactContent.querySelector("#collection-import-file")?.click();
      return;
    }
    if (action === "reset-preferences") {
      if (window.confirm("Reset museum view preference only?")) {
        museum.resetPreferences();
        openMuseum("overview");
        announce("Museum view preference reset.");
      }
      return;
    }
    const actions = {
      "clear-kept": [
        "Clear saved works from this browser's museum?",
        () => museum.clearKept(),
      ],
      "clear-shelves": [
        "Delete all personal shelves? Works and souvenirs remain.",
        () => museum.clearShelves(),
      ],
      "clear-trail": [
        "Clear the local visit trail? Saved works and shelves remain.",
        () => museum.clearTrail(),
      ],
      "clear-collection": [
        "Clear collected works and souvenir objects? Receipts, shelves, saved works and visit trail remain.",
        () => window.JIHANKI_COLLECTION.clear(),
      ],
      "reset-personality": [
        "Reset machine personality only? Museum, collection and receipts remain.",
        () => window.JIHANKI_PERSONALITY.reset(),
      ],
    };
    const selected = actions[action];
    if (!selected) return;
    if (window.confirm(selected[0])) {
      selected[1]();
      openMuseum(museumTab);
      announce("Selected local data cleared.");
    }
  }

  function recordSequence(key) {
    const now = Date.now();
    controlSequence = controlSequence.filter((entry) => now - entry.at < 7000);
    controlSequence.push({ key, at: now });
    controlSequence = controlSequence.slice(-5);
    const pattern = controlSequence.map((entry) => entry.key).join(",");
    if (pattern === "HOME,HOME,HOME,COIN,COIN") {
      serviceArmedUntil = now + 8000;
      showMessage(
        "SERVICE SEQUENCE READY",
        "HOLD / PICK UP",
        "INTERNAL SERVICE",
      );
      window.JIHANKI_EVENTS.record("service-sequence-armed", {});
    }
  }

  function enterMaintenance() {
    serviceArmedUntil = 0;
    maintenanceActive = true;
    serviceActivated = true;
    closeArtifact();
    applyTransition("ENTER_SERVICE");
    window.JIHANKI_EVENTS.record("maintenance-opened", {});
    window.JIHANKI_AUDIO.setState("service");
    window.JIHANKI_AUDIO.sfx("home");
    window.JIHANKI_MAINTENANCE.render("overview");
    announce("Internal service terminal.");
  }

  function exitMaintenance() {
    maintenanceActive = false;
    applyTransition("EXIT_SERVICE");
    activeCategory = null;
    showHome();
    window.JIHANKI_EVENTS.record("maintenance-closed", {});
  }

  window.addEventListener("jihanki:event", (event) => {
    if (event.detail?.type === "field-impression-awarded") {
      announce("A field impression has been placed in your Museum.");
    }
  });

  document.querySelectorAll(".product").forEach((button) => {
    button.addEventListener("click", () => {
      window.JIHANKI_AUDIO.start();
      window.JIHANKI_AUDIO.sfx("button");
      if (maintenanceActive) exitMaintenance();
      const category = button.dataset.category;
      if (category === "sound") openSoundscape();
      else showCategory(category);
    });
  });

  document.getElementById("coin-button").addEventListener("click", () => {
    acceptCoin("physical");
  });

  document.getElementById("home-button").addEventListener("click", () => {
    window.JIHANKI_AUDIO.start();
    window.JIHANKI_AUDIO.sfx("home");
    recordSequence("HOME");
    if (maintenanceActive) {
      exitMaintenance();
      return;
    }
    closeArtifact();
    activeCategory = null;
    showHome();
    window.JIHANKI_EVENTS.record("home-pressed", {});
    window.JIHANKI_ANOMALIES.maybe("home");
  });

  const memoryButton = document.getElementById("memory-button");
  memoryButton.addEventListener("pointerdown", () => {
    if (Date.now() >= serviceArmedUntil) return;
    clearTimeout(serviceHoldTimer);
    serviceHoldTimer = setTimeout(enterMaintenance, 2600);
  });
  window.addEventListener("pointerup", () => clearTimeout(serviceHoldTimer));
  window.addEventListener("pointercancel", () =>
    clearTimeout(serviceHoldTimer),
  );
  memoryButton.addEventListener("click", () => {
    if (serviceActivated) {
      serviceActivated = false;
      return;
    }
    if (maintenanceActive) {
      exitMaintenance();
      return;
    }
    window.JIHANKI_AUDIO.start();
    window.JIHANKI_AUDIO.sfx("button");
    dispense();
    if (!artifact.classList.contains("open"))
      window.JIHANKI_ANOMALIES.maybe("pickup");
  });

  artifactClose?.addEventListener("click", playCabinetPressCue);
  document
    .getElementById("artifact-close")
    .addEventListener("click", closeArtifact);
  artifact.addEventListener("click", (event) => {
    if (event.target === artifact) playCabinetPressCue();
  });
  artifact.addEventListener("click", (event) => {
    if (event.target === artifact) closeArtifact();
  });
  artifactContent.addEventListener(
    "click",
    (event) => {
      const control = event.target.closest(
        ".atlas-shell button, .atlas-record-return button, .archive-experience-actions button, .experience-source-return button",
      );
      if (control) playCabinetPressCue(control);
    },
    true,
  );
  artifactContent.addEventListener("click", (event) => {
    const experienceReturn = event.target.closest(
      "[data-return-experience-record]",
    );
    if (experienceReturn) {
      returnToExperienceRecord();
      return;
    }
    const experienceAction = event.target.closest("[data-experience-action]");
    if (experienceAction) {
      const outcome = window.JIHANKI_EXPERIENCE?.execute?.(
        experienceAction.dataset.experienceProfile,
        experienceAction.dataset.experienceAffordance,
        activeArtifact?.item?.id,
      );
      if (!outcome?.accepted)
        announce(
          outcome?.message || "THIS CONTEXTUAL ACTION IS NOT AVAILABLE.",
        );
      else announce("OPENED SOURCE CONNECTIONS IN ATLAS.");
      return;
    }

    const atlasReturn = event.target.closest("[data-return-atlas]");
    if (atlasReturn) {
      returnToAtlas();
      return;
    }
    const atlasView = event.target.closest("[data-atlas-view]");
    if (atlasView) {
      const nextState = { ...atlasState };
      if (atlasView.hasAttribute("data-atlas-clear-record")) {
        nextState.recordId = null;
        nextState.focusRecordId = null;
      }
      if (atlasView.hasAttribute("data-atlas-clear-place"))
        nextState.place = null;
      if (atlasView.hasAttribute("data-atlas-clear-trail"))
        nextState.trailId = null;
      openAtlas(atlasView.dataset.atlasView, nextState);
      return;
    }
    const atlasRecord = event.target.closest("[data-atlas-record]");
    if (atlasRecord) {
      const recordId = atlasRecord.dataset.atlasRecord;
      openAtlas("constellations", {
        ...atlasState,
        recordId,
        focusRecordId: recordId,
      });
      return;
    }
    const atlasPlace = event.target.closest("[data-atlas-place]");
    if (atlasPlace) {
      openAtlas("territory", {
        ...atlasState,
        place: atlasPlace.dataset.atlasPlace,
      });
      return;
    }
    const atlasTrail = event.target.closest("[data-atlas-trail]");
    if (atlasTrail) {
      openAtlas("trajectories", {
        ...atlasState,
        trailId: atlasTrail.dataset.atlasTrail,
      });
      return;
    }
    const atlasSource = event.target.closest("[data-atlas-open-record]");
    if (atlasSource) {
      const item = byId(atlasSource.dataset.atlasOpenRecord);
      if (item) {
        rememberAtlasReturn();
        openItem(item);
      }
      return;
    }
    const atlasOpen = event.target.closest("[data-open-atlas]");
    if (atlasOpen) {
      openAtlas(atlasOpen.dataset.openAtlas || "territory");
      return;
    }
    const mapReturn = event.target.closest("[data-return-map]");
    if (mapReturn) {
      returnToMap();
      return;
    }
    const temporalRandom = event.target.closest("[data-temporal-random]");
    if (temporalRandom) {
      const records = window.JIHANKI_ARCHIVE || [];
      const item = records.length
        ? records[Math.floor(Math.random() * records.length)]
        : null;
      if (item) {
        if (currentView === "atlas") rememberAtlasReturn();
        openItem(item);
      }
      return;
    }
    const temporalScroll = event.target.closest("[data-temporal-scroll]");
    if (temporalScroll) {
      artifactContent.querySelector("#temporal-timeline")?.scrollIntoView({
        behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)")
          .matches
          ? "auto"
          : "smooth",
        block: "start",
      });
      return;
    }
    const temporalOpen = event.target.closest("[data-temporal-open]");
    if (temporalOpen) {
      const item = byId(temporalOpen.dataset.temporalOpen);
      if (item) {
        if (currentView === "atlas") rememberAtlasReturn();
        openItem(item);
      }
      return;
    }
    const museumTabButton = event.target.closest("[data-museum-tab]");
    if (museumTabButton) {
      openMuseum(museumTabButton.dataset.museumTab);
      return;
    }
    const museumOpen = event.target.closest("[data-museum-open]");
    if (museumOpen) {
      const item = byId(museumOpen.dataset.museumOpen);
      if (item) openItem(item);
      return;
    }
    const museumObject = event.target.closest("[data-museum-object]");
    if (museumObject) {
      const object = window.JIHANKI_COLLECTION.objects().find(
        (entry) => entry.id === museumObject.dataset.museumObject,
      );
      if (object) openCollectibleObject(object);
      return;
    }
    const museumKeep = event.target.closest("[data-museum-keep]");
    if (museumKeep && activeArtifact?.item) {
      window.JIHANKI_MUSEUM.toggleKeep(activeArtifact.item.id);
      updateArtifactActions();
      artifactFeedback(
        window.JIHANKI_MUSEUM.isKept(activeArtifact.item.id)
          ? "WORK KEPT IN YOUR MUSEUM."
          : "WORK REMOVED FROM YOUR MUSEUM.",
      );
      return;
    }
    const museumAddShelf = event.target.closest("[data-museum-add-shelf]");
    if (museumAddShelf && activeArtifact?.item) {
      const shelfId = artifactContent.querySelector(
        "[data-museum-shelf]",
      )?.value;
      if (!shelfId) {
        artifactFeedback("SELECT A SHELF FIRST.");
        return;
      }
      try {
        window.JIHANKI_MUSEUM.addToShelf(shelfId, activeArtifact.item.id);
        artifactFeedback("WORK ADDED TO YOUR SHELF.");
      } catch (error) {
        artifactFeedback(error.message);
      }
      return;
    }
    const returnMuseum = event.target.closest("[data-return-museum]");
    if (returnMuseum) {
      openMuseum(museumTab);
      return;
    }
    const createShelf = event.target.closest("[data-museum-create-shelf]");
    if (createShelf) {
      try {
        window.JIHANKI_MUSEUM.createShelf(
          artifactContent.querySelector("#museum-shelf-name")?.value || "",
        );
        openMuseum("shelves");
      } catch (error) {
        announce(error.message);
      }
      return;
    }
    const exportShelf = event.target.closest("[data-museum-export-shelf]");
    if (exportShelf) {
      window.JIHANKI_MUSEUM.exportShelfCard(
        exportShelf.dataset.museumExportShelf,
      );
      return;
    }
    const deleteShelf = event.target.closest("[data-museum-delete-shelf]");
    if (deleteShelf) {
      if (
        window.confirm(
          "Delete this shelf? Works and souvenirs remain unchanged.",
        )
      ) {
        window.JIHANKI_MUSEUM.deleteShelf(
          deleteShelf.dataset.museumDeleteShelf,
        );
        openMuseum("shelves");
      }
      return;
    }
    const removeShelfItem = event.target.closest(
      "[data-museum-remove-shelf-item]",
    );
    if (removeShelfItem) {
      window.JIHANKI_MUSEUM.removeFromShelf(
        removeShelfItem.dataset.museumRemoveShelfItem,
        removeShelfItem.dataset.museumRemoveId,
      );
      openMuseum("shelves");
      return;
    }
    const museumCare = event.target.closest("[data-museum-care]");
    if (museumCare) {
      handleMuseumCare(museumCare.dataset.museumCare);
      return;
    }
    const searchOpen = event.target.closest("[data-search-open]");
    if (searchOpen) {
      const item = byId(searchOpen.dataset.searchOpen);
      if (item) openItem(item);
      return;
    }
    const explore = event.target.closest("[data-explore-id]");
    if (explore) {
      const item = byId(explore.dataset.exploreId);
      if (item) openArchaeology(item);
      return;
    }
    const back = event.target.closest("[data-panel-back]");
    if (back) {
      const item = byId(back.dataset.panelBack);
      if (item) openItem(item);
      return;
    }
    const mapPinNote = event.target.closest("[data-map-pin-note]");
    if (mapPinNote) {
      const item = byId(mapPinNote.dataset.mapPinNote);
      if (item) {
        if (currentView === "atlas") {
          rememberAtlasReturn();
          openItem(item);
        } else openMapRecord(item);
      }
      return;
    }
    const mapTrailNote = event.target.closest("[data-map-trail-note]");
    if (mapTrailNote) {
      const item = byId(mapTrailNote.dataset.mapTrailNote);
      if (item) {
        if (currentView === "atlas") {
          rememberAtlasReturn();
          openItem(item);
        } else openMapRecord(item);
      }
      return;
    }
    const mapPhoto = event.target.closest("[data-map-photo]");
    if (mapPhoto) {
      const item = byId(mapPhoto.dataset.mapPhoto);
      if (item) {
        if (currentView === "atlas") {
          rememberAtlasReturn();
          openItem(item);
        } else openMapRecord(item);
      }
      return;
    }
    const mapPlace = event.target.closest("[data-map-place]");
    if (mapPlace) {
      if (currentView === "atlas")
        openAtlas("territory", {
          ...atlasState,
          place: mapPlace.dataset.mapPlace,
        });
      else openMapLocation(mapPlace.dataset.mapPlace);
      return;
    }
    const mapMode = event.target.closest("[data-map-mode]");
    if (mapMode) {
      openMap(mapMode.dataset.mapMode);
      return;
    }
    const openMapButton = event.target.closest("[data-open-map]");
    if (openMapButton) {
      openMap(openMapButton.dataset.openMap);
      return;
    }
    const objectDownload = event.target.closest("[data-collectible-download]");
    if (objectDownload) {
      window.JIHANKI_COLLECTION.downloadObject(
        objectDownload.dataset.collectibleDownload,
      );
      return;
    }
    const retry = event.target.closest("[data-media-retry]");
    if (retry) {
      const imageHost = retry.closest(
        "figure, .markdown-image-frame, .temporal-record-media",
      );
      const failedImage =
        imageHost?.querySelector("img") ||
        artifactContent.querySelector("#artifact-body img");
      const failedMedia = artifactContent.querySelector(
        "#artifact-body audio, #artifact-body video",
      );
      if (failedImage) {
        const base =
          failedImage.dataset.originalSrc ||
          failedImage.getAttribute("src").split(/[?#]/)[0];
        const retryURL = new URL(base, document.baseURI);
        retryURL.searchParams.set("retry", String(Date.now()));
        delete failedImage.dataset.placeholderTried;
        failedImage.src = retryURL.href;
        const status =
          imageHost?.querySelector(".artifact-media-status") ||
          retry.closest(".artifact-media-status");
        if (status) status.textContent = "RETRYING IMAGE LOAD…";
      } else if (failedMedia) {
        failedMedia.load();
        const status = artifactContent.querySelector(".media-load-status");
        if (status) status.textContent = "RETRYING MEDIA LOAD…";
      }
      return;
    }
    const target = event.target.closest("button,a");
    if (!target) return;
    if (target.dataset.action === "insert-credit-current") {
      acceptCoin("artifact");
      updateArtifactActions();
      return;
    }
    if (target.dataset.action === "purchase-current") {
      purchase(byId(selectedId));
      return;
    }
    if (target.dataset.objectSource) {
      const item = byId(target.dataset.objectSource);
      if (item) openItem(item);
      return;
    }
    if (target.dataset.relatedId) {
      const item = byId(target.dataset.relatedId);
      if (item) openItem(item);
      return;
    }
    if (target.dataset.place) {
      showLocation(target.dataset.place);
      return;
    }
    if (target.dataset.receiptAction === "print") {
      window.JIHANKI_RECEIPTS.print(target.dataset.receiptId);
      return;
    }
    if (target.dataset.receiptAction === "download") {
      window.JIHANKI_RECEIPTS.download(target.dataset.receiptId);
      return;
    }
  });

  artifactContent.addEventListener("submit", (event) => {
    const atlasSearch = event.target.closest("[data-atlas-search-form]");
    if (!atlasSearch) return;
    event.preventDefault();
    const query =
      artifactContent.querySelector("#atlas-record-search")?.value || "";
    openAtlas("constellations", {
      ...atlasState,
      query,
      recordId: null,
      focusRecordId: null,
    });
  });

  artifactContent.addEventListener("input", (event) => {
    if (event.target.id === "archive-search-input") {
      const results = artifactContent.querySelector("#archive-search-results");
      if (results)
        results.innerHTML = window.JIHANKI_DISCOVERY.renderSearchResults(
          event.target.value,
        );
      window.JIHANKI_BOOT_STATUS?.signal("search", {
        query: event.target.value,
      });
    }
    if (event.target.id === "museum-search") {
      const category =
        artifactContent.querySelector("#museum-category")?.value || "all";
      const sort =
        artifactContent.querySelector("#museum-sort")?.value || "recent";
      const list = artifactContent.querySelector("#museum-work-list");
      if (list)
        list.innerHTML = museumWorkMarkup(event.target.value, category, sort);
    }
  });

  artifactContent.addEventListener("change", async (event) => {
    if (
      event.target.id === "museum-category" ||
      event.target.id === "museum-sort"
    ) {
      const query =
        artifactContent.querySelector("#museum-search")?.value || "";
      const category =
        artifactContent.querySelector("#museum-category")?.value || "all";
      const sort =
        artifactContent.querySelector("#museum-sort")?.value || "recent";
      const list = artifactContent.querySelector("#museum-work-list");
      if (list) list.innerHTML = museumWorkMarkup(query, category, sort);
      window.JIHANKI_MUSEUM.setView(museumTab, sort, category);
      return;
    }
    if (event.target.id === "museum-import-file" && event.target.files?.[0]) {
      try {
        const result = await window.JIHANKI_MUSEUM.importFile(
          event.target.files[0],
        );
        openMuseum("care");
        announce(
          "Museum backup imported. " +
            result.kept +
            " saved works, " +
            result.shelves +
            " shelves.",
        );
      } catch (error) {
        window.alert("Museum import failed: " + error.message);
      } finally {
        event.target.value = "";
      }
      return;
    }
    if (
      event.target.id === "collection-import-file" &&
      event.target.files?.[0]
    ) {
      try {
        const result = await window.JIHANKI_COLLECTION.importFile(
          event.target.files[0],
        );
        openMuseum("care");
        announce(
          "Collection imported. " +
            result.records +
            " works and " +
            result.objects +
            " objects.",
        );
      } catch (error) {
        window.alert("Collection import failed: " + error.message);
      } finally {
        event.target.value = "";
      }
    }
  });

  screen.addEventListener("change", async (event) => {
    if (
      event.target.id !== "collection-import-file" ||
      !event.target.files?.[0]
    )
      return;
    try {
      const result = await window.JIHANKI_COLLECTION.importFile(
        event.target.files[0],
      );
      showCollection();
      announce(
        "Collection imported. " +
          result.records +
          " records and " +
          result.objects +
          " objects read.",
      );
    } catch (error) {
      announce("Collection import failed. " + error.message);
      window.alert("JIHANKI import failed: " + error.message);
    } finally {
      event.target.value = "";
    }
  });

  screen.addEventListener("click", (event) => {
    const mapReturn = event.target.closest("[data-return-map]");
    if (mapReturn) {
      returnToMap();
      return;
    }
    const homeAction = event.target.closest("[data-home-action]");
    if (homeAction) {
      const action = homeAction.dataset.homeAction;
      if (action === "collection") {
        showCollection();
        return;
      }
      if (action === "map") {
        playCabinetPressCue();
        openAtlas("territory");
        return;
      }
      if (action === "search") {
        openSearch();
        return;
      }
      if (action === "installation") {
        openSoundscape();
        return;
      }
      if (action === "audio") {
        const muted = window.JIHANKI_AUDIO.toggleMute();
        window.JIHANKI_EVENTS.record("ambient-control", { muted });
        homeAction.dataset.muted = String(muted);
        homeAction.setAttribute("aria-pressed", String(!muted));
        homeAction.setAttribute(
          "aria-label",
          (muted ? "Enable" : "Mute") +
            " background ambience and vending-machine sounds",
        );
        homeAction.title = muted
          ? "Sound off. Activate to enable."
          : "Sound on. Activate to mute.";
        homeAction.textContent = muted ? "SOUND / OFF" : "SOUND / ON";
        return;
      }
    }
    const collectibleOpen = event.target.closest("[data-collectible-open]");
    if (collectibleOpen) {
      const object = window.JIHANKI_COLLECTION.objects().find(
        (entry) => entry.id === collectibleOpen.dataset.collectibleOpen,
      );
      if (object) openCollectibleObject(object);
      return;
    }
    const collectionAction = event.target.closest("[data-collection-action]");
    if (collectionAction) {
      if (collectionAction.dataset.collectionAction === "export") {
        window.JIHANKI_COLLECTION.exportFile();
        showCollection();
      } else if (collectionAction.dataset.collectionAction === "import") {
        screen.querySelector("#collection-import-file")?.click();
      } else if (collectionAction.dataset.collectionAction === "clear") {
        if (
          window.confirm(
            "Clear this browser's collection and collectible objects? Receipts and event history will remain unchanged.",
          )
        ) {
          window.JIHANKI_COLLECTION.clear();
          showCollection();
        }
      }
      return;
    }
    const audioControl = event.target.closest("[data-audio-toggle]");
    if (audioControl) {
      const muted = window.JIHANKI_AUDIO.toggleMute();
      window.JIHANKI_EVENTS.record("ambient-control", { muted });
      window.JIHANKI_MAINTENANCE.render("ambient");
      return;
    }
    const maintenanceCollectionAction = event.target.closest(
      "[data-maint-collection-action]",
    );
    if (maintenanceCollectionAction && maintenanceActive) {
      if (
        maintenanceCollectionAction.dataset.maintCollectionAction === "export"
      ) {
        window.JIHANKI_COLLECTION.exportFile();
      } else if (
        maintenanceCollectionAction.dataset.maintCollectionAction === "clear" &&
        window.confirm(
          "Clear this browser's JIHANKI collection? Receipts will remain unchanged.",
        )
      ) {
        window.JIHANKI_COLLECTION.clear();
      }
      window.JIHANKI_MAINTENANCE.render("collection");
      return;
    }
    const serviceSection = event.target.closest("[data-maint-section]");
    if (serviceSection && maintenanceActive) {
      window.JIHANKI_MAINTENANCE.render(serviceSection.dataset.maintSection);
      return;
    }
    if (event.target.closest("[data-maint-exit]")) {
      exitMaintenance();
      return;
    }
    const serviceItem = event.target.closest("[data-service-item]");
    if (serviceItem && maintenanceActive) {
      const item = byId(serviceItem.dataset.serviceItem);
      if (item) openItem(item);
      return;
    }
    const servicePlace = event.target.closest("[data-maint-place]");
    if (servicePlace && maintenanceActive) {
      showLocation(servicePlace.dataset.maintPlace);
      return;
    }
    const archiveButton = event.target.closest(
      ".archive-item[data-archive-id]",
    );
    if (!archiveButton) return;
    const item = byId(archiveButton.dataset.archiveId);
    if (item) openItem(item);
  });

  window.addEventListener("jihanki:receipt-download-started", (event) => {
    const code = event.detail?.receiptCode;
    const outcome = applyTransition("RECEIPT_DOWNLOAD_STARTED", {
      receiptCode: code,
    });
    if (outcome.accepted) {
      window.JIHANKI_EVENTS.record("receipt-download-started", { code });
      refreshTransactionConfirmation();
      announce("Receipt download started: " + code + ".");
    }
  });
  window.addEventListener("jihanki:receipt-printed", (event) => {
    const code = event.detail?.receiptCode;
    const outcome = applyTransition("RECEIPT_PRINT_DIALOG_OPENED", {
      receiptCode: code,
    });
    if (outcome.accepted) {
      window.JIHANKI_EVENTS.record("receipt-print-dialog-opened", { code });
      refreshTransactionConfirmation();
      announce("Receipt print dialog opened: " + code + ".");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (artifact.classList.contains("open") && event.key === "Tab") {
      const focusable = [
        ...artifact.querySelectorAll(
          [
            "a[href]",
            "area[href]",
            "button:not([disabled])",
            'input:not([disabled]):not([type="hidden"])',
            "select:not([disabled])",
            "textarea:not([disabled])",
            "audio[controls]",
            "video[controls]",
            '[contenteditable="true"]',
            '[tabindex]:not([tabindex="-1"])',
          ].join(","),
        ),
      ].filter(
        (node) =>
          node.getClientRects().length > 0 &&
          getComputedStyle(node).visibility !== "hidden" &&
          !node.closest("[inert]") &&
          node.getAttribute("aria-hidden") !== "true",
      );
      if (focusable.length) {
        const first = focusable[0],
          last = focusable[focusable.length - 1];
        if (
          event.shiftKey &&
          (document.activeElement === first ||
            !artifact.contains(document.activeElement))
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          (document.activeElement === last ||
            !artifact.contains(document.activeElement))
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    if (event.key === "Escape" && artifact.classList.contains("open")) {
      closeArtifact();
      return;
    }
    if (
      event.key.toLowerCase() === "m" &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      !artifact.classList.contains("open") &&
      !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)
    ) {
      const muted = window.JIHANKI_AUDIO.toggleMute();
      window.JIHANKI_EVENTS.record("ambient-control", {
        muted,
        source: "keyboard",
      });
      if (maintenanceActive) window.JIHANKI_MAINTENANCE.render("ambient");
      else if (!activeCategory) showHome();
    }
  });

  function enterGameMode() {
    if (maintenanceActive)
      return { accepted: false, reason: "machine-in-service" };
    if (
      interactionState.purchasePending ||
      interactionState.transaction.status === "pending"
    ) {
      return { accepted: false, reason: "transaction-busy" };
    }
    if (artifact.classList.contains("open")) closeArtifact();
    const outcome = applyTransition("ENTER_GAME_MODE");
    if (outcome.accepted) {
      activeCategory = null;
      mapReturnContext = null;
      window.JIHANKI_AUDIO.setState("idle");
    }
    return outcome;
  }

  function exitGameMode() {
    const outcome = applyTransition("EXIT_GAME_MODE");
    if (!outcome.accepted) return outcome;
    if (artifact.classList.contains("open")) closeArtifact();
    activeCategory = null;
    mapReturnContext = null;
    showHome();
    return outcome;
  }

  window.JIHANKI_MACHINE = {
    openItem,
    purchase,
    dispense,
    showCategory,
    showLocation,
    showCollection,
    enterGameMode,
    exitGameMode,
    openGameDialog,
    closeGameDialog,
    canOpenAtlasFromRecord,
    openAtlasFromRecord,
    openSearch,
    openMap,
    openArchaeology,
    openSoundscape,
    openMuseum,
    getState() {
      return {
        credits,
        selectedId,
        activeCategory,
        currentView,
        overlay: interactionState.overlay,
        transaction: { ...interactionState.transaction },
        purchasePending: interactionState.purchasePending,
        interactionRevision: interactionState.revision,
        maintenanceActive,
        activeGameDialogId,
        ambient: window.JIHANKI_AUDIO.getState(),
      };
    },
  };
  window.JIHANKI_EVENTS.record("machine-booted", { items: allItems().length });
  updateCreditDisplay();
  showHome();
})();
