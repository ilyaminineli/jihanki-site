!(function () {
  const E = [
    ["UNREGISTERED MEMORY DETECTED", "SOURCE RECORD NOT FOUND"],
    ["PICK-UP SLOT NOT EMPTY", "PLEASE CHECK THE LOWER COMPARTMENT"],
    ["STOCK ROTATION INTERRUPTED", "PREVIOUS ITEM STILL PRESENT"],
    ["THE MACHINE REMEMBERS", "NO FURTHER DETAILS AVAILABLE"],
    ["UNKNOWN RECORD CODE", "RECORD STORED AS A FRAGMENT"],
  ];
  let n = 0;
  window.JIHANKI_ANOMALIES = {
    maybe: function (o) {
      const t = Date.now();
      if (t - n < 9e4 || Math.random() > 0.012) return !1;
      n = t;
      const e = E[Math.floor(Math.random() * E.length)];
      (window.JIHANKI_EVENTS?.record("anomaly", { trigger: o, message: e[0] }),
        window.JIHANKI_AUDIO?.setState("anomaly", 2600),
        window.JIHANKI_AUDIO?.sfx("button"));
      const I = document.getElementById("screen-content");
      return (
        I &&
          (I.innerHTML =
            '<div class="boot anomaly-screen"><div class="boot-title">' +
            window.JIHANKI_MARKDOWN.escape(e[0]) +
            '</div><div class="boot-subtitle">' +
            window.JIHANKI_MARKDOWN.escape(e[1]) +
            '</div><div class="boot-loading">JHK / SIGNAL UNSTABLE</div></div>'),
        !0
      );
    },
  };
})();
