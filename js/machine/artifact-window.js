!(function () {
  "use strict";
  const t = document.getElementById("artifact"),
    e = document.getElementById("artifact-close");
  if (!t) throw new Error("JIHANKI artifact window root is missing.");
  const n = [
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
  let i = null;
  function o() {
    return t.classList.contains("open");
  }
  function r(t = document.activeElement) {
    return ((i = t && "function" == typeof t.focus ? t : null), i);
  }
  window.JIHANKI_ARTIFACT_WINDOW = Object.freeze({
    isOpen: o,
    captureReturnFocus: r,
    setReturnFocus: function (t) {
      return r(t);
    },
    open: function (e = {}) {
      (t.classList.add("open"),
        t.setAttribute("aria-hidden", "false"),
        void 0 !== e.label &&
          (t.removeAttribute("aria-labelledby"),
          t.setAttribute(
            "aria-label",
            String(e.label || "JIHANKI machine window"),
          )));
    },
    focusInitial: function () {
      if (!e || "function" != typeof e.focus) return !1;
      try {
        e.focus({ preventScroll: !0 });
      } catch (t) {
        e.focus();
      }
      return !0;
    },
    close: function () {
      const e = { wasOpen: o(), returnFocus: i };
      return (
        t.classList.remove("open"),
        t.setAttribute("aria-hidden", "true"),
        t.removeAttribute("aria-labelledby"),
        t.setAttribute("aria-label", "JIHANKI machine window"),
        (i = null),
        e
      );
    },
    restoreFocus: function (t) {
      if (!t || !0 !== t.isConnected || "function" != typeof t.focus) return !1;
      try {
        t.focus({ preventScroll: !0 });
      } catch (e) {
        t.focus();
      }
      return !0;
    },
    handleKeydown: function (e, i) {
      if (!o()) return !1;
      if ("Escape" === e.key) return ("function" == typeof i && i(), !0);
      if ("Tab" !== e.key) return !1;
      const r = [...t.querySelectorAll(n)].filter(
        (t) =>
          t.getClientRects().length > 0 &&
          "hidden" !== getComputedStyle(t).visibility &&
          !t.closest("[inert]") &&
          "true" !== t.getAttribute("aria-hidden"),
      );
      if (!r.length) return !1;
      const c = r[0],
        u = r[r.length - 1],
        s = document.activeElement,
        a = !t.contains(s);
      return (
        !!(e.shiftKey ? a || s === c : a || s === u) &&
        (e.preventDefault(), (e.shiftKey ? u : c).focus(), !0)
      );
    },
  });
})();
