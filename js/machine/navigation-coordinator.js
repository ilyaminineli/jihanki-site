(function () {
  "use strict";

  function clone(value) {
    if (Array.isArray(value)) return value.map(clone);
    if (!value || typeof value !== "object") return value;
    const result = {};
    for (const [key, entry] of Object.entries(value))
      result[key] = clone(entry);
    return result;
  }

  function create(options = {}) {
    const atlas = options.atlas || window.JIHANKI_ATLAS;
    let atlasState = { view: "territory" };
    let atlasReturn = null;
    let experienceReturn = null;

    function normalizeAtlasState(view, state = {}) {
      const input = state && typeof state === "object" ? state : {};
      const normalized = atlas?.normalizeState?.(view, input) || {
        ...input,
        view,
      };
      return clone(normalized);
    }

    function setAtlasState(view, state = {}) {
      atlasState = normalizeAtlasState(view, state);
      return getAtlasState();
    }

    function getAtlasState() {
      return clone(atlasState);
    }

    function captureAtlasReturn() {
      if (
        options.getMachineView?.() !== "atlas" ||
        options.isArtifactOpen?.() !== true
      ) {
        return null;
      }

      atlasReturn = {
        previousAtlasState: getAtlasState(),
        mapSnapshot: clone(
          options.captureMapSnapshot?.() || atlasState.mapSnapshot || null,
        ),
        windowScrollTop: Number(options.getMachineScrollTop?.() || 0),
        contentScrollTop: Number(options.getContentScrollTop?.() || 0),
      };
      return getAtlasReturn();
    }

    function getAtlasReturn() {
      return clone(atlasReturn);
    }

    function consumeAtlasReturn() {
      const result = getAtlasReturn();
      atlasReturn = null;
      return result;
    }

    function clearAtlasReturn() {
      atlasReturn = null;
    }

    function setExperienceReturn(record) {
      const recordId = String(record?.recordId || "").trim();
      if (!recordId) {
        experienceReturn = null;
        return null;
      }
      experienceReturn = {
        recordId,
        title: String(record?.title || recordId),
      };
      return getExperienceReturn();
    }

    function getExperienceReturn() {
      return clone(experienceReturn);
    }

    function clearExperienceReturn() {
      experienceReturn = null;
    }

    function clearReturnContexts({ preserveExperienceReturn = false } = {}) {
      clearAtlasReturn();
      if (!preserveExperienceReturn) clearExperienceReturn();
    }

    function reset() {
      atlasState = normalizeAtlasState("territory", {});
      clearReturnContexts();
    }

    function snapshot() {
      return {
        atlasState: getAtlasState(),
        atlasReturn: getAtlasReturn(),
        experienceReturn: getExperienceReturn(),
      };
    }

    return Object.freeze({
      setAtlasState,
      getAtlasState,
      captureAtlasReturn,
      getAtlasReturn,
      consumeAtlasReturn,
      clearAtlasReturn,
      setExperienceReturn,
      getExperienceReturn,
      clearExperienceReturn,
      clearReturnContexts,
      reset,
      snapshot,
    });
  }

  window.JIHANKI_MACHINE_NAVIGATION = Object.freeze({ create });
})();
