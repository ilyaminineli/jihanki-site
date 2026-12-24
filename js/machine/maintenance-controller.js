!(function () {
  "use strict";
  const e = Object.freeze(["HOME", "HOME", "HOME", "COIN", "COIN"]);
  window.JIHANKI_MACHINE_MAINTENANCE_CONTROLLER = Object.freeze({
    create: function (n = {}) {
      const t = [
        "now",
        "setTimer",
        "clearTimer",
        "isServiceActive",
        "enterService",
        "exitService",
        "onSequenceArmed",
      ];
      for (const e of t)
        if ("function" != typeof n[e])
          throw new TypeError(
            "Machine maintenance controller requires " + e + "().",
          );
      let r = [],
        i = 0,
        c = null,
        o = !1,
        u = !1;
      function l() {
        return u || Boolean(n.isServiceActive());
      }
      function s() {
        return i > n.now();
      }
      function f() {
        return null !== c && (n.clearTimer(c), (c = null), !0);
      }
      function a() {
        return !!l() && !1 !== n.exitService();
      }
      return Object.freeze({
        recordPhysicalInput: function (t) {
          if (!e.includes(t)) return !1;
          const c = n.now();
          return (
            (r = r.filter((e) => c - e.at < 7e3)),
            r.push({ key: t, at: c }),
            (r = r.slice(-e.length)),
            !(r.length !== e.length || !r.every((n, t) => n.key === e[t])) &&
              ((i = c + 8e3), n.onSequenceArmed(), !0)
          );
        },
        isAuthorized: s,
        isActive: l,
        startHold: function () {
          return (
            !(!s() || l()) &&
            (f(),
            (c = n.setTimer(() => {
              if (((c = null), (i = 0), l())) return;
              let e;
              ((o = !0), (u = !0));
              try {
                e = n.enterService();
              } finally {
                u = !1;
              }
              !1 === e && (o = !1);
            }, 2600)),
            !0)
          );
        },
        cancelHold: f,
        exit: a,
        handleMemoryClick: function () {
          return o ? ((o = !1), !0) : !!l() && (a(), !0);
        },
        snapshot: () =>
          Object.freeze({
            authorized: s(),
            authorizationExpiresAt: i,
            active: l(),
            holdPending: null !== c,
            suppressNextMemoryClick: o,
            recentInputs: r.map((e) => ({ ...e })),
          }),
      });
    },
    UNLOCK_SEQUENCE: e,
    SEQUENCE_WINDOW_MS: 7e3,
    AUTHORIZATION_WINDOW_MS: 8e3,
    HOLD_DURATION_MS: 2600,
  });
})();
