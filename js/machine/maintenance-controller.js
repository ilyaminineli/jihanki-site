(function () {
  "use strict";

  const UNLOCK_SEQUENCE = Object.freeze([
    "HOME",
    "HOME",
    "HOME",
    "COIN",
    "COIN",
  ]);
  const SEQUENCE_WINDOW_MS = 7000;
  const AUTHORIZATION_WINDOW_MS = 8000;
  const HOLD_DURATION_MS = 2600;

  function create(options = {}) {
    const required = [
      "now",
      "setTimer",
      "clearTimer",
      "isServiceActive",
      "enterService",
      "exitService",
      "onSequenceArmed",
    ];
    for (const name of required) {
      if (typeof options[name] !== "function") {
        throw new TypeError(
          "Machine maintenance controller requires " + name + "().",
        );
      }
    }

    let inputSequence = [];
    let authorizationExpiresAt = 0;
    let holdTimer = null;
    let suppressNextMemoryClick = false;
    let enteringService = false;

    function isServiceActive() {
      return enteringService || Boolean(options.isServiceActive());
    }

    function isAuthorized() {
      return authorizationExpiresAt > options.now();
    }

    function recordPhysicalInput(key) {
      if (!UNLOCK_SEQUENCE.includes(key)) return false;

      const now = options.now();
      inputSequence = inputSequence.filter(
        (entry) => now - entry.at < SEQUENCE_WINDOW_MS,
      );
      inputSequence.push({ key, at: now });
      inputSequence = inputSequence.slice(-UNLOCK_SEQUENCE.length);

      const matches =
        inputSequence.length === UNLOCK_SEQUENCE.length &&
        inputSequence.every(
          (entry, index) => entry.key === UNLOCK_SEQUENCE[index],
        );
      if (!matches) return false;

      authorizationExpiresAt = now + AUTHORIZATION_WINDOW_MS;
      options.onSequenceArmed();
      return true;
    }

    function cancelHold() {
      if (holdTimer === null) return false;
      options.clearTimer(holdTimer);
      holdTimer = null;
      return true;
    }

    function startHold() {
      if (!isAuthorized() || isServiceActive()) return false;
      cancelHold();
      holdTimer = options.setTimer(() => {
        holdTimer = null;
        authorizationExpiresAt = 0;
        if (isServiceActive()) return;

        suppressNextMemoryClick = true;
        enteringService = true;
        let result;
        try {
          result = options.enterService();
        } finally {
          enteringService = false;
        }
        if (result === false) suppressNextMemoryClick = false;
      }, HOLD_DURATION_MS);
      return true;
    }

    function exitService() {
      if (!isServiceActive()) return false;
      return options.exitService() !== false;
    }

    function handleMemoryClick() {
      if (suppressNextMemoryClick) {
        suppressNextMemoryClick = false;
        return true;
      }
      if (isServiceActive()) {
        exitService();
        return true;
      }
      return false;
    }

    return Object.freeze({
      recordPhysicalInput,
      isAuthorized,
      isActive: isServiceActive,
      startHold,
      cancelHold,
      exit: exitService,
      handleMemoryClick,
      snapshot: () =>
        Object.freeze({
          authorized: isAuthorized(),
          authorizationExpiresAt,
          active: isServiceActive(),
          holdPending: holdTimer !== null,
          suppressNextMemoryClick,
          recentInputs: inputSequence.map((entry) => ({ ...entry })),
        }),
    });
  }

  window.JIHANKI_MACHINE_MAINTENANCE_CONTROLLER = Object.freeze({
    create,
    UNLOCK_SEQUENCE,
    SEQUENCE_WINDOW_MS,
    AUTHORIZATION_WINDOW_MS,
    HOLD_DURATION_MS,
  });
})();
