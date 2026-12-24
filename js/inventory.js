!(function () {
  const t = new Set(["sold-out", "restocking", "archived", "withdrawn"]),
    n = {
      new: "NEW STOCK",
      available: "AVAILABLE",
      "low-stock": "LOW STOCK",
      "sold-out": "SOLD OUT",
      restocking: "RESTOCKING",
      archived: "ARCHIVED",
      withdrawn: "WITHDRAWN",
    };
  function e(t) {
    const n = String(t?.stock?.status || "available").toLowerCase(),
      e = t?.stock?.quantity;
    return Number.isFinite(e) &&
      e <= 0 &&
      !["restocking", "archived", "withdrawn"].includes(n)
      ? "sold-out"
      : n;
  }
  function o(n) {
    return !!n && !t.has(e(n));
  }
  window.JIHANKI_INVENTORY = {
    status: e,
    label: function (t) {
      return t?.stock?.label || n[e(t)] || "UNCLASSIFIED";
    },
    message: function (t) {
      const n = e(t);
      return "restocking" === n
        ? t.stock?.note || "RESTOCKING IN PROGRESS. CHECK BACK LATER."
        : "sold-out" === n
          ? t.stock?.note || "OUT OF STOCK. TRY AGAIN LATER."
          : "archived" === n || "withdrawn" === n
            ? "NOT AVAILABLE FOR DISPENSING."
            : "IN STOCK.";
    },
    isAvailable: o,
    available: (t) => (t || []).filter(o),
    unavailable: (t) => (t || []).filter((t) => !o(t)),
    summary: () =>
      (window.JIHANKI_ARCHIVE || []).reduce((t, n) => {
        const o = e(n);
        return ((t[o] = (t[o] || 0) + 1), t);
      }, {}),
  };
})();
