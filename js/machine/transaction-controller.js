!(function () {
  "use strict";
  window.JIHANKI_MACHINE_TRANSACTION_CONTROLLER = Object.freeze({
    create: function (e = {}) {
      const t = [
        "getLiveRecords",
        "getInventory",
        "transition",
        "getCredits",
        "isArtifactOpen",
        "refreshCredits",
        "setLastDispensedId",
        "createReceipt",
        "addToCollection",
        "playDispenseSequence",
        "recordEvent",
        "openItem",
        "feedbackBlocked",
        "feedbackFailure",
      ];
      for (const r of t)
        if ("function" != typeof e[r])
          throw new TypeError(
            "Machine transaction controller requires " + r + "().",
          );
      return Object.freeze({
        purchase: function (t) {
          if (!t) return !1;
          const r = (e.getLiveRecords() || []).some(
              (e) => String(e.id) === String(t.id),
            ),
            i = e.getInventory(),
            n = i.status(t),
            s = r && i.isAvailable(t),
            c = e.transition("PURCHASE_ATTEMPT", {
              itemId: t.id,
              live: r,
              available: s,
              stockStatus: n,
              source: "purchase",
            });
          if (!c.accepted)
            return (
              e.feedbackBlocked({
                reason: c.reason,
                item: t,
                stockStatus: n,
                credits: e.getCredits(),
                artifactOpen: e.isArtifactOpen(),
              }),
              e.recordEvent("purchase-blocked", {
                itemId: t.id,
                reason: c.reason,
                status: n,
                creditsRemaining: e.getCredits(),
              }),
              !1
            );
          (e.refreshCredits(), e.setLastDispensedId(t.id));
          try {
            const r = e.createReceipt(t);
            e.addToCollection(t, r);
            const i = e.transition("PURCHASE_COMPLETE", {
              itemId: t.id,
              receiptCode: r.code,
            });
            if (!i.accepted)
              throw new Error(
                "Transaction state could not be completed: " + i.reason,
              );
            return (
              e.playDispenseSequence(),
              e.recordEvent("memory-dispensed", {
                itemId: t.id,
                receipt: r.code,
                creditsRemaining: e.getCredits(),
              }),
              e.openItem(t, r),
              !0
            );
          } catch (r) {
            const i = e.transition("PURCHASE_ABORT", {
              itemId: t.id,
              reason: "purchase-commit-failed",
            });
            return (
              i.accepted && e.refreshCredits(),
              e.recordEvent("purchase-failed", {
                itemId: t.id,
                reason: String(r?.message || r),
                creditsRemaining: e.getCredits(),
                refunded: i.accepted,
              }),
              e.feedbackFailure(),
              !1
            );
          }
        },
      });
    },
  });
})();
