(function () {
  "use strict";

  const root = document.getElementById("artifact");
  const closeButton = document.getElementById("artifact-close");
  if (!root) throw new Error("JIHANKI artifact window root is missing.");

  const focusableSelector = [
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
  ].join(",");
  let returnFocusTarget = null;

  function isOpen() {
    return root.classList.contains("open");
  }

  function captureReturnFocus(target = document.activeElement) {
    returnFocusTarget =
      target && typeof target.focus === "function" ? target : null;
    return returnFocusTarget;
  }

  function setReturnFocus(target) {
    return captureReturnFocus(target);
  }

  function open(options = {}) {
    root.classList.add("open");
    root.setAttribute("aria-hidden", "false");
    if (options.label !== undefined) {
      root.removeAttribute("aria-labelledby");
      root.setAttribute(
        "aria-label",
        String(options.label || "JIHANKI machine window"),
      );
    }
  }

  function focusInitial() {
    if (!closeButton || typeof closeButton.focus !== "function") return false;
    try {
      closeButton.focus({ preventScroll: true });
    } catch (error) {
      closeButton.focus();
    }
    return true;
  }

  function close() {
    const result = {
      wasOpen: isOpen(),
      returnFocus: returnFocusTarget,
    };
    root.classList.remove("open");
    root.setAttribute("aria-hidden", "true");
    root.removeAttribute("aria-labelledby");
    root.setAttribute("aria-label", "JIHANKI machine window");
    returnFocusTarget = null;
    return result;
  }

  function restoreFocus(target) {
    if (
      !target ||
      target.isConnected !== true ||
      typeof target.focus !== "function"
    ) {
      return false;
    }
    try {
      target.focus({ preventScroll: true });
    } catch (error) {
      target.focus();
    }
    return true;
  }

  function handleKeydown(event, onEscape) {
    if (!isOpen()) return false;

    if (event.key === "Escape") {
      if (typeof onEscape === "function") onEscape();
      return true;
    }
    if (event.key !== "Tab") return false;

    const focusable = [
      ...root.querySelectorAll(focusableSelector),
    ].filter(
      (element) =>
        element.getClientRects().length > 0 &&
        getComputedStyle(element).visibility !== "hidden" &&
        !element.closest("[inert]") &&
        element.getAttribute("aria-hidden") !== "true",
    );
    if (!focusable.length) return false;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    const outside = !root.contains(active);
    const shouldWrap = event.shiftKey
      ? outside || active === first
      : outside || active === last;
    if (!shouldWrap) return false;

    event.preventDefault();
    (event.shiftKey ? last : first).focus();
    return true;
  }

  window.JIHANKI_ARTIFACT_WINDOW = Object.freeze({
    isOpen,
    captureReturnFocus,
    setReturnFocus,
    open,
    focusInitial,
    close,
    restoreFocus,
    handleKeydown,
  });
})();
