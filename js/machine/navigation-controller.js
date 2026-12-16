(function () {
  "use strict";

  function create(options = {}) {
    const navigation = options.navigation;
    if (!navigation) {
      throw new TypeError(
        "Machine navigation controller requires a state coordinator.",
      );
    }

    function closest(target, selector) {
      return target?.closest?.(selector) || null;
    }

    function captureAtlasReturn() {
      return typeof options.captureAtlasReturn === "function"
        ? options.captureAtlasReturn()
        : navigation.captureAtlasReturn();
    }

    function notify(message) {
      options.notify?.(message);
    }

    function renderAtlas(view, state) {
      options.renderAtlas?.(view, state);
    }

    function openRecord(record) {
      if (record) options.openRecord?.(record);
    }

    function handleClick(target) {
      const sourceReturnButton = closest(
        target,
        "[data-return-experience-record]",
      );
      if (sourceReturnButton) {
        const sourceReturn = navigation.getExperienceReturn();
        if (!sourceReturn) return true;

        const record = options.resolveRecord?.(sourceReturn.recordId);
        if (record) {
          if (captureAtlasReturn()) {
            openRecord(record);
            notify(
              "RETURNED TO SOURCE RECORD: " + (record.title || record.id) + ".",
            );
          }
        } else {
          navigation.clearExperienceReturn();
          notify("THE SOURCE RECORD IS NO LONGER AVAILABLE.");
        }
        return true;
      }

      if (closest(target, "[data-return-atlas]")) {
        const atlasReturn = navigation.consumeAtlasReturn();
        if (!atlasReturn) return true;

        const {
          previousAtlasState,
          mapSnapshot,
          windowScrollTop,
          contentScrollTop,
        } = atlasReturn;

        renderAtlas(previousAtlasState.view, previousAtlasState);
        if (options.windowScroller) {
          options.windowScroller.scrollTop = windowScrollTop;
        }
        if (options.contentScroller) {
          options.contentScroller.scrollTop = contentScrollTop;
        }
        if (previousAtlasState.view === "territory" && mapSnapshot) {
          options.restoreMapSnapshot?.(mapSnapshot);
        }
        options.signalAtlasReturn?.(previousAtlasState);
        notify("BACK IN THE ATLAS. YOUR PREVIOUS VIEW HAS BEEN RESTORED.");
        return true;
      }

      const viewButton = closest(target, "[data-atlas-view]");
      if (viewButton) {
        const state = navigation.getAtlasState();
        if (viewButton.hasAttribute("data-atlas-clear-record")) {
          state.recordId = null;
          state.focusRecordId = null;
        }
        if (viewButton.hasAttribute("data-atlas-clear-place")) {
          state.place = null;
        }
        if (viewButton.hasAttribute("data-atlas-clear-trail")) {
          state.trailId = null;
        }
        renderAtlas(viewButton.dataset.atlasView, state);
        return true;
      }

      const recordFocus = closest(target, "[data-atlas-record]");
      if (recordFocus) {
        const recordId = recordFocus.dataset.atlasRecord;
        renderAtlas("constellations", {
          ...navigation.getAtlasState(),
          recordId,
          focusRecordId: recordId,
        });
        return true;
      }

      const placeFocus = closest(target, "[data-atlas-place]");
      if (placeFocus) {
        renderAtlas("territory", {
          ...navigation.getAtlasState(),
          place: placeFocus.dataset.atlasPlace,
        });
        return true;
      }

      const trailFocus = closest(target, "[data-atlas-trail]");
      if (trailFocus) {
        renderAtlas("trajectories", {
          ...navigation.getAtlasState(),
          trailId: trailFocus.dataset.atlasTrail,
        });
        return true;
      }

      const atlasRecord = closest(target, "[data-atlas-open-record]");
      if (atlasRecord) {
        const record = options.resolveRecord?.(
          atlasRecord.dataset.atlasOpenRecord,
        );
        if (record) {
          captureAtlasReturn();
          openRecord(record);
        }
        return true;
      }

      const openAtlas = closest(target, "[data-open-atlas]");
      if (openAtlas) {
        renderAtlas(openAtlas.dataset.openAtlas || "territory");
        return true;
      }

      if (closest(target, "[data-return-map]")) {
        options.returnMap?.();
        return true;
      }

      if (closest(target, "[data-temporal-random]")) {
        const records = options.getArchiveRecords?.() || [];
        const record = records.length
          ? records[Math.floor(Math.random() * records.length)]
          : null;
        if (record) {
          if (options.getMachineView?.() === "atlas") captureAtlasReturn();
          openRecord(record);
        }
        return true;
      }

      const temporalRecord = closest(target, "[data-temporal-open]");
      if (temporalRecord) {
        const record = options.resolveRecord?.(
          temporalRecord.dataset.temporalOpen,
        );
        if (record) {
          if (options.getMachineView?.() === "atlas") captureAtlasReturn();
          openRecord(record);
        }
        return true;
      }

      return false;
    }

    return Object.freeze({ handleClick });
  }

  window.JIHANKI_MACHINE_NAVIGATION_CONTROLLER = Object.freeze({ create });
})();
