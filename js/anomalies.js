/* Rare authored machine responses. */
/* Do not modify their contents */
(function () {
  const RESPONSES = [
    ["UNREGISTERED MEMORY DETECTED", "SOURCE RECORD NOT FOUND"],
    ["PICK-UP SLOT NOT EMPTY", "PLEASE CHECK THE LOWER COMPARTMENT"],
    ["STOCK ROTATION INTERRUPTED", "PREVIOUS ITEM STILL PRESENT"],
    ["THE MACHINE REMEMBERS", "NO FURTHER DETAILS AVAILABLE"],
    ["UNKNOWN RECORD CODE", "RECORD STORED AS A FRAGMENT"],
  ];
  let lastAt = 0;
  function maybe(trigger) {
    const now = Date.now();
    if (now - lastAt < 90000 || Math.random() > 0.012) return false;
    lastAt = now;
    const message = RESPONSES[Math.floor(Math.random() * RESPONSES.length)];
    window.JIHANKI_EVENTS?.record("anomaly", { trigger, message: message[0] });
    window.JIHANKI_AUDIO?.setState("anomaly", 2600);
    window.JIHANKI_AUDIO?.sfx("button");
    const screen = document.getElementById("screen-content");
    if (screen)
      screen.innerHTML =
        '<div class="boot anomaly-screen"><div class="boot-title">' +
        window.JIHANKI_MARKDOWN.escape(message[0]) +
        '</div><div class="boot-subtitle">' +
        window.JIHANKI_MARKDOWN.escape(message[1]) +
        '</div><div class="boot-loading">JHK / SIGNAL UNSTABLE</div></div>';
    return true;
  }
  window.JIHANKI_ANOMALIES = { maybe };
})();
