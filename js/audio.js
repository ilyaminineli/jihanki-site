!(function () {
  const e = {
      button: "media/sound/jihanki-sfx/button-sound.opus",
      buttonFallback: "media/sound/jihanki-sfx/button-sound.opus",
      coin: "media/sound/jihanki-sfx/entering-money.opus",
      coinFallback: "media/sound/jihanki-sfx/entering-money.opus",
      home: "media/sound/jihanki-sfx/homebutton.opus",
      homeFallback: "media/sound/jihanki-sfx/homebutton.opus",
      loop: "media/sound/jihanki-sfx/jihanki-music-loop.opus",
      loopFallback: "media/sound/jihanki-sfx/jihanki-music-loop.opus",
      coinDrop: "media/sound/jihanki-sfx/additional/coin_drop.opus",
      ticket: "media/sound/jihanki-sfx/additional/obtain_ticket.opus",
      pickupClose: "media/sound/jihanki-sfx/additional/pickup_close.opus",
      takeOff: "media/sound/jihanki-sfx/additional/take_off.opus",
    },
    t = {
      idle: { volume: 0.095, rate: 1 },
      browsing: { volume: 0.07, rate: 0.995 },
      reading: { volume: 0.04, rate: 0.985 },
      dispensing: { volume: 0.145, rate: 1.01 },
      service: { volume: 0.035, rate: 0.975 },
      collection: { volume: 0.06, rate: 0.99 },
      anomaly: { volume: 0.025, rate: 0.97 },
    },
    n = "jihanki.audio.muted.v1",
    a = new Audio();
  ((a.loop = !0), (a.preload = "none"));
  let o = "" === a.canPlayType('audio/ogg; codecs="opus"'),
    r = !1,
    i = null,
    c = !1,
    s = !1;
  const u = new Map(),
    d = new WeakMap();
  let l = "idle",
    m = "idle",
    f = 0;
  const h = new Set(),
    p = new Set(),
    w = new WeakSet(),
    y = new Set(),
    g = new WeakMap(),
    E = new WeakMap(),
    b = new Map(),
    v = new Set();
  let k = 0;
  try {
    c = "1" === localStorage.getItem(n);
  } catch (e) {}
  function S() {
    return c || h.size > 0 || v.size > 0
      ? 0
      : (t[l] || t.idle).volume * (s ? 0.28 : 1);
  }
  function A() {
    if (((r = !0), (i = null), a.paused))
      try {
        const e = a.play();
        e?.catch &&
          e.catch((e) => {
            i = {
              name: String(e?.name || "PlaybackError").slice(0, 80),
              message: String(
                e?.message || "Ambient playback was rejected.",
              ).slice(0, 180),
            };
          });
      } catch (e) {
        i = {
          name: String(e?.name || "PlaybackError").slice(0, 80),
          message: String(e?.message || "Ambient playback was rejected.").slice(
            0,
            180,
          ),
        };
      }
  }
  function L(e) {
    if (!e) return [...y];
    const t = [];
    return (
      (e.matches?.("audio,video") ||
        ("function" == typeof e.play && "function" == typeof e.pause)) &&
        t.push(e),
      e.querySelectorAll?.("audio,video").forEach((e) => {
        t.includes(e) || t.push(e);
      }),
      t
    );
  }
  function M(e) {
    const t = e.dataset?.audioSessionOwner;
    return t
      ? String(t)
      : e.matches?.("[data-sound-preview]")
        ? "acoustic-field-preview"
        : e.closest?.("[data-sound-audio-bank]")
          ? "acoustic-field"
          : e.closest?.(".sound-installation")
            ? "acoustic-field-preview"
            : "foreground-media";
  }
  function x(e) {
    e &&
      ((e.active = [...e.elements].some((e) => !e.paused && !e.ended)),
      e.elements.size || b.delete(e.owner));
  }
  function j(e) {
    if (!e) return;
    (y.add(e), g.has(e) || g.set(e, M(e)), E.has(e) || E.set(e, !!e.muted));
    try {
      e.muted = c || !!E.get(e);
    } catch (e) {}
    if (w.has(e)) return;
    if ("function" != typeof e.addEventListener) return;
    (w.add(e),
      e.addEventListener("play", () => {
        const t = g.get(e) || M(e);
        if (c)
          try {
            (e.pause(), (e.muted = !0));
          } catch (e) {}
        else
          (O({
            owner: t,
            element: e,
            mode: "acoustic-field" === t ? "mix" : "foreground",
          }),
            h.add(e));
      }));
    const t = () => {
      h.delete(e);
      const t = g.get(e);
      x(t ? b.get(t) : null);
    };
    (["pause", "ended", "emptied", "abort", "error"].forEach((n) =>
      e.addEventListener(n, t),
    ),
      e.addEventListener("volumechange", () => {
        c ? e.muted || (e.muted = !0) : E.set(e, !!e.muted || 0 === e.volume);
      }));
  }
  function O({
    owner: e,
    element: t,
    elements: n,
    mode: a = "foreground",
  } = {}) {
    const o = String(e || "").trim();
    if (!o) throw new TypeError("An audio session owner is required.");
    const r = [...(t ? [t] : []), ...(Array.isArray(n) ? n : [])].filter(
      Boolean,
    );
    let i = b.get(o);
    return (
      i ||
        ((i = { owner: o, mode: a, elements: new Set(), active: !1 }),
        b.set(o, i)),
      (i.mode = "mix" === a ? "mix" : "foreground"),
      r.forEach((e) => {
        (j(e), g.set(e, o), i.elements.add(e));
      }),
      "mix" !== i.mode &&
        (i.elements.forEach((e) => {
          if (!r.includes(e) && !e.paused)
            try {
              e.pause();
            } catch (e) {}
        }),
        x(i)),
      b.forEach((e, t) => {
        t !== o &&
          (e.elements.forEach((e) => {
            if (!e.paused)
              try {
                e.pause();
              } catch (e) {}
          }),
          x(e));
      }),
      (i.active = [...i.elements].some((e) => !e.paused && !e.ended)),
      Object.freeze({ owner: o, release: () => R(o) })
    );
  }
  function R(e) {
    const t = String(e || "").trim(),
      n = b.get(t);
    return !!n && ([...n.elements].forEach((e) => T(e, !0)), b.delete(t), !0);
  }
  function T(e, t = !1) {
    if (!e) return;
    const n = g.get(e);
    try {
      (e.pause(), t && (e.currentTime = 0));
    } catch (e) {}
    (h.delete(e), y.delete(e), g.delete(e));
    const a = n ? b.get(n) : null;
    a && (a.elements.delete(e), x(a));
  }
  function I(e) {
    const t = L(e);
    return (t.forEach((e) => T(e, !0)), (s = !1), t.length);
  }
  function U(e) {
    p.add(e);
    const t = () => p.delete(e);
    return (
      "function" == typeof e.addEventListener &&
        ["ended", "error", "abort", "emptied"].forEach((n) => {
          e.addEventListener(n, t, { once: !0 });
        }),
      t
    );
  }
  ((a.src = o ? e.loopFallback : e.loop),
    (a.muted = c),
    (a.volume = t.idle.volume),
    (a.playbackRate = t.idle.rate),
    a.addEventListener("error", () => {
      o || ((o = !0), (a.src = e.loopFallback), a.load(), r && A());
    }),
    window.setInterval(() => {
      const e = S(),
        t = 0 === e ? 0.24 : 0.16,
        n = a.volume + (e - a.volume) * t;
      try {
        a.volume = Math.abs(e - n) < 0.001 ? e : n;
      } catch (e) {}
    }, 60));
  let D = null,
    C = null;
  const N = new WeakMap(),
    F = new Set();
  function P() {
    const e = [...b.values()].map((e) => ({
      owner: e.owner,
      mode: e.mode,
      active: [...e.elements].some((e) => !e.paused && !e.ended),
      elementCount: e.elements.size,
    }));
    return {
      muted: c,
      activeOwners: e.filter((e) => e.active).map((e) => e.owner),
      sessions: e,
      activeElementCount: [...y].filter((e) => !e.paused && !e.ended).length,
    };
  }
  ((window.JIHANKI_AUDIO = {
    start: A,
    setState: function e(n, o) {
      const r = t[n] ? n : "idle",
        i = l,
        c = Number.isFinite(o) && o > 0;
      if ((c || (m = r), r !== l)) {
        l = r;
        const n = t[r];
        try {
          a.playbackRate = n.rate;
        } catch (e) {}
        window.JIHANKI_EVENTS?.record("ambient-state-changed", {
          from: i,
          to: r,
        });
      }
      const s = ++f;
      if (c) {
        const t = m;
        window.setTimeout(() => {
          s === f && e(t);
        }, o);
      }
      return l;
    },
    getState: () => ({
      state: l,
      muted: c,
      foregroundCount: h.size,
      targetVolume: S(),
      ambientPlaying: !a.paused,
      ambientRequested: r,
      ambientPlayError: i ? { ...i } : null,
      activeOwners: P().activeOwners,
    }),
    acquire: O,
    release: R,
    releaseMedia: I,
    setMediaMuted: function (e, t) {
      if (!e) return !1;
      (j(e), E.set(e, !!t));
      try {
        e.muted = c || !!t;
      } catch (e) {
        return !1;
      }
      return !0;
    },
    setMediaVolume: function (e, t) {
      if (!e) return !1;
      j(e);
      const n = Math.max(0, Math.min(1, Number(t) || 0));
      try {
        return (
          (e.volume = n),
          0 === n ? E.set(e, !0) : (E.set(e, !1), (e.muted = c)),
          !0
        );
      } catch (e) {
        return !1;
      }
    },
    getSessionState: P,
    toggleMute: function (e) {
      const t = "boolean" == typeof e ? e : !c;
      (t &&
        !c &&
        ((k += 1),
        (function () {
          const e = Array.from(p);
          (p.clear(),
            e.forEach((e) => {
              try {
                e.pause();
              } catch (e) {}
              try {
                e.currentTime = 0;
              } catch (e) {}
            }));
        })(),
        (c = !0),
        y.forEach((e) => {
          E.has(e) || E.set(e, !!e.muted);
          try {
            (e.pause(), (e.muted = !0));
          } catch (e) {}
        })),
        (c = t));
      try {
        localStorage.setItem(n, c ? "1" : "0");
      } catch (e) {}
      if (
        ((a.muted = c),
        y.forEach((e) => {
          try {
            e.muted = c || !!E.get(e);
          } catch (e) {}
        }),
        F.forEach((e) => {
          try {
            e.muted = c || !!E.get(e);
          } catch (e) {}
        }),
        C)
      )
        try {
          C.gain.setTargetAtTime(c ? 0 : 1, D.currentTime, 0.02);
        } catch (e) {}
      return (
        c || A(),
        window.JIHANKI_EVENTS?.record(
          c ? "ambient-muted" : "ambient-unmuted",
          {},
        ),
        c
      );
    },
    isMuted: () => c,
    hasCue: (name) =>
      typeof name === "string" &&
      Object.prototype.hasOwnProperty.call(e, name) &&
      Boolean(e[name]),
    duck: function (e) {
      s = !!e;
    },
    clearMedia: function (e) {
      e
        ? I(e)
        : ([...b.keys()].forEach(R),
          [...y].forEach((e) => T(e, !0)),
          h.clear(),
          (s = !1));
    },
    sfx: function (t, n) {
      if (c) return;
      const a = Date.now(),
        r = u.get(t) || 0;
      if ("button" === t && n && "object" == typeof n) {
        if (a - (d.get(n) || 0) < 45) return;
        d.set(n, a);
      } else if (a - r < 45) return;
      u.set(t, a);
      const i = o && e[t + "Fallback"] ? e[t + "Fallback"] : e[t];
      if (!i) return;
      let s = () => {};
      try {
        const e = new Audio(i);
        ((s = U(e)), (e.volume = "coin" === t ? 0.55 : 0.4));
        const n = e.play();
        n?.catch && n.catch(s);
      } catch (e) {
        s();
      }
    },
    eventCue: function (t) {
      if (c) return;
      const n = e[t];
      if (!n) return;
      let a = () => {};
      try {
        const e = new Audio(n);
        ((a = U(e)),
          (e.preload = "none"),
          (e.volume =
            {
              coinDrop: 0.48,
              memoryResonance: 0.18,
              electricalHum: 0.12,
              metallicBellCluster: 0.16,
            }[t] ?? 0.42));
        const o = e.play();
        (o?.catch && o.catch(a),
          window.JIHANKI_EVENTS?.record("machine-audio-cue", { cue: t }));
      } catch (e) {
        a();
      }
    },
    eventSequence: function (t) {
      if (c || !Array.isArray(t)) return;
      const n = t.filter((t) => Object.prototype.hasOwnProperty.call(e, t)),
        a = k;
      let o = 0;
      !(function t() {
        if (c || a !== k || o >= n.length) return;
        const r = n[o++];
        let i = !1,
          s = () => {};
        const u = () => {
          i || ((i = !0), s(), c || a !== k || t());
        };
        try {
          const t = new Audio(e[r]);
          ((s = U(t)),
            (t.preload = "auto"),
            (t.volume = "coinDrop" === r ? 0.48 : 0.42),
            t.addEventListener("ended", u, { once: !0 }),
            t.addEventListener("error", u, { once: !0 }));
          const n = t.play();
          (n?.catch && n.catch(u),
            window.JIHANKI_EVENTS?.record("machine-audio-cue", {
              cue: r,
              sequence: !0,
            }));
        } catch (e) {
          u();
        }
      })();
    },
    bindMedia: function (e) {
      L(e).forEach(j);
    },
    createSoundLabLayer: function (e) {
      if (!e) return null;
      (F.add(e),
        E.has(e) || E.set(e, !!e.muted),
        g.set(e, "acoustic-field"),
        j(e),
        (e.muted = c || !!E.get(e)));
      const t = window.AudioContext || window.webkitAudioContext;
      if ("function" != typeof t) return null;
      if (N.has(e)) return N.get(e);
      try {
        D ||
          ((D = new t()),
          (C = D.createGain()),
          (C.gain.value = c ? 0 : 1),
          C.connect(D.destination));
        const n = D,
          a = n.createMediaElementSource(e),
          o = n.createGain(),
          r = n.createDelay(1.5),
          i = n.createGain(),
          s = n.createGain(),
          u = n.createGain(),
          d =
            "function" == typeof n.createStereoPanner
              ? n.createStereoPanner()
              : null;
        ((o.gain.value = 1),
          (r.delayTime.value = 0.34),
          (i.gain.value = 0.22),
          (s.gain.value = 0),
          (u.gain.value = 0.72),
          a.connect(o),
          a.connect(r),
          r.connect(i),
          i.connect(r),
          r.connect(s),
          o.connect(u),
          s.connect(u),
          d ? (u.connect(d), d.connect(C)) : u.connect(C));
        let l = null;
        const m = Object.freeze({
          supportsPan: !!d,
          getReversedSource: async () => {
            if (l) return l;
            const t = e.dataset?.soundLabOriginalSrc || e.currentSrc || e.src;
            if (!t || "function" != typeof window.fetch)
              throw new Error("REVERSE NEEDS A LOADABLE SOURCE FILE.");
            const a = await window.fetch(t);
            if (!a.ok) throw new Error("SOURCE COULD NOT BE READ FOR REVERSE.");
            const o = await n.decodeAudioData(await a.arrayBuffer());
            if (o.length * o.numberOfChannels * 2 > 33554432)
              throw new Error("REVERSE LIMIT / DECODED SOURCE EXCEEDS 32 MB.");
            const r = (function (e) {
                const t = e.numberOfChannels,
                  n = e.length,
                  a = n * t * 2,
                  o = new ArrayBuffer(44 + a),
                  r = new DataView(o),
                  i = (e, t) => {
                    for (let n = 0; n < t.length; n += 1)
                      r.setUint8(e + n, t.charCodeAt(n));
                  };
                (i(0, "RIFF"),
                  r.setUint32(4, 36 + a, !0),
                  i(8, "WAVE"),
                  i(12, "fmt "),
                  r.setUint32(16, 16, !0),
                  r.setUint16(20, 1, !0),
                  r.setUint16(22, t, !0),
                  r.setUint32(24, e.sampleRate, !0),
                  r.setUint32(28, e.sampleRate * t * 2, !0),
                  r.setUint16(32, 2 * t, !0),
                  r.setUint16(34, 16, !0),
                  i(36, "data"),
                  r.setUint32(40, a, !0));
                const c = Array.from({ length: t }, (t, n) =>
                  e.getChannelData(n),
                );
                let s = 44;
                for (let e = 0; e < n; e += 1) {
                  const a = n - e - 1;
                  for (let e = 0; e < t; e += 1) {
                    const t = Math.max(-1, Math.min(1, c[e][a]));
                    (r.setInt16(
                      s,
                      Math.round(t < 0 ? 32768 * t : 32767 * t),
                      !0,
                    ),
                      (s += 2));
                  }
                }
                return o;
              })(o),
              i = window.URL || URL;
            return (
              (l = i.createObjectURL(new Blob([r], { type: "audio/wav" }))),
              l
            );
          },
          setGain: (e) => (
            u.gain.setTargetAtTime(
              Math.max(0, Math.min(1, Number(e) || 0)),
              n.currentTime,
              0.025,
            ),
            !0
          ),
          setPan: (e) =>
            !!d &&
            (d.pan.setTargetAtTime(
              Math.max(-1, Math.min(1, Number(e) || 0)),
              n.currentTime,
              0.025,
            ),
            !0),
          setEcho: (e) => (
            s.gain.setTargetAtTime(e ? 0.22 : 0, n.currentTime, 0.04),
            !0
          ),
          destroy() {
            if (
              ([a, o, r, i, s, u, d].filter(Boolean).forEach((e) => {
                try {
                  e.disconnect();
                } catch (e) {}
              }),
              N.delete(e),
              F.delete(e),
              l)
            ) {
              try {
                (window.URL || URL).revokeObjectURL?.(l);
              } catch (e) {}
              l = null;
            }
          },
        });
        return (
          N.set(e, m),
          "suspended" === n.state &&
            "function" == typeof n.resume &&
            n.resume().catch(() => {}),
          m
        );
      } catch (e) {
        return null;
      }
    },
    releaseSoundLabLayer: function (e) {
      if (!e) return;
      const t = N.get(e);
      (t?.destroy?.(), N.delete(e), F.delete(e), T(e, !0));
    },
    suppressForPanel: function (e, t) {
      e && (t ? v.add(e) : v.delete(e));
    },
    stop() {
      (a.pause(), (r = !1));
    },
  }),
    document.addEventListener(
      "click",
      (e) => {
        const t = e.target?.closest?.(
          'button, input[type="button"], input[type="submit"], input[type="reset"], [role="button"]',
        );
        t &&
          !t.disabled &&
          "true" !== t.getAttribute?.("aria-disabled") &&
          "custom" !== t.getAttribute?.("data-jihanki-sfx") &&
          window.JIHANKI_AUDIO?.sfx?.("button", t);
      },
      !0,
    ),
    document.addEventListener("pointerdown", A, { passive: !0, once: !0 }),
    document.addEventListener("visibilitychange", () => {
      !document.hidden && r && a.paused && !c && A();
    }));
})();
