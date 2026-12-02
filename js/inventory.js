/* Catalogue-authored stock rules */
(function () {
  const UNAVAILABLE = new Set([
    "sold-out",
    "restocking",
    "archived",
    "withdrawn",
  ]);
  const LABELS = {
    new: "NEW STOCK",
    available: "AVAILABLE",
    "low-stock": "LOW STOCK",
    "sold-out": "SOLD OUT",
    restocking: "RESTOCKING",
    archived: "ARCHIVED",
    withdrawn: "WITHDRAWN",
  };
  function status(item) {
    const authored = String(item?.stock?.status || "available").toLowerCase();
    const quantity = item?.stock?.quantity;
    if (
      Number.isFinite(quantity) &&
      quantity <= 0 &&
      !["restocking", "archived", "withdrawn"].includes(authored)
    )
      return "sold-out";
    return authored;
  }
  function isAvailable(item) {
    return !!item && !UNAVAILABLE.has(status(item));
  }
  function label(item) {
    return item?.stock?.label || LABELS[status(item)] || "UNCLASSIFIED";
  }
  function message(item) {
    const s = status(item);
    if (s === "restocking")
      return (
        item.stock?.note || "RESTOCKING IN PROGRESS. PLEASE CHECK BACK LATER."
      );
    if (s === "sold-out")
      return item.stock?.note || "OUT OF STOCK. PLEASE TRY AGAIN LATER.";
    if (s === "archived" || s === "withdrawn")
      return "NOT AVAILABLE FOR DISPENSING.";
    return "IN STOCK.";
  }
  window.JIHANKI_INVENTORY = {
    status,
    label,
    message,
    isAvailable,
    available(items) {
      return (items || []).filter(isAvailable);
    },
    unavailable(items) {
      return (items || []).filter((item) => !isAvailable(item));
    },
    summary() {
      const all = window.JIHANKI_ARCHIVE || [];
      return all.reduce((out, item) => {
        const s = status(item);
        out[s] = (out[s] || 0) + 1;
        return out;
      }, {});
    },
  };
})();
