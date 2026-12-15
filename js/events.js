!(function () {
  const t = "jihanki.events.v1";
  function e() {
    try {
      const e = JSON.parse(localStorage.getItem(t) || "[]");
      return Array.isArray(e) ? e : [];
    } catch (t) {
      return [];
    }
  }
  window.JIHANKI_EVENTS = {
    record: function (n, r) {
      const a = {
        id:
          "evt-" +
          Date.now().toString(36) +
          "-" +
          Math.random().toString(36).slice(2, 7),
        at: new Date().toISOString(),
        type: String(n || "machine-event"),
        detail: r && "object" == typeof r ? r : { message: String(r || "") },
      };
      try {
        const n = e();
        (n.push(a), localStorage.setItem(t, JSON.stringify(n.slice(-300))));
      } catch (t) {}
      return (
        window.dispatchEvent(new CustomEvent("jihanki:event", { detail: a })),
        a
      );
    },
    all: e,
    clear() {
      try {
        localStorage.removeItem(t);
      } catch (t) {}
    },
    count: () => e().length,
  };
})();
