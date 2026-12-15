!(function () {
  "use strict";
  const e = Object.freeze([
      "idle",
      "category",
      "location",
      "exploration",
      "temporal",
      "atlas",
      "museum",
      "service",
      "game",
    ]),
    n = Object.freeze(["none", "panel", "record"]),
    t = Object.freeze({ credits: 9 }),
    r = Object.freeze({
      NAVIGATE_HOME: {
        from: "*",
        view: "idle",
        overlay: "none",
        clearsSelection: !0,
      },
      BROWSE_CATEGORY: {
        from: "*",
        view: "category",
        overlay: "none",
        clearsSelection: !0,
      },
      SHOW_LOCATION: {
        from: "*",
        view: "location",
        overlay: "none",
        clearsSelection: !0,
      },
      OPEN_PANEL: {
        from: "*",
        view: "payload.view",
        overlay: "panel",
        clearsSelection: !0,
      },
      OPEN_RECORD: {
        from: "*",
        view: "same",
        overlay: "record",
        selectsRecord: !0,
      },
      CLOSE_OVERLAY: { from: "*", view: "same", overlay: "none" },
      ENTER_SERVICE: {
        from: "*",
        view: "service",
        overlay: "none",
        clearsSelection: !0,
      },
      EXIT_SERVICE: {
        from: ["service"],
        view: "idle",
        overlay: "none",
        clearsSelection: !0,
      },
      ENTER_GAME_MODE: {
        from: "*",
        view: "game",
        overlay: "none",
        clearsSelection: !0,
      },
      EXIT_GAME_MODE: {
        from: ["game"],
        view: "idle",
        overlay: "none",
        clearsSelection: !0,
      },
      INSERT_CREDIT: {
        from: "*",
        transaction: "credit-accepted",
        maximumCredits: 9,
      },
      PURCHASE_ATTEMPT: {
        from: "*",
        transaction: ["blocked", "pending"],
        reservesCredit: !0,
      },
      PURCHASE_COMPLETE: { from: ["pending"], transaction: "dispensed" },
      PURCHASE_ABORT: {
        from: ["pending"],
        transaction: "failed",
        refundsReservedCredit: !0,
      },
      RECOVER: { from: "*", transaction: "failed", refundsPendingCredit: !0 },
      RECEIPT_DOWNLOAD_STARTED: {
        from: ["dispensed", "print-dialog-opened", "receipt-download-started"],
        transaction: "receipt-download-started",
      },
      RECEIPT_PRINT_DIALOG_OPENED: {
        from: ["dispensed", "receipt-download-started", "print-dialog-opened"],
        transaction: "print-dialog-opened",
      },
    });
  function i(e, n, t) {
    return (
      n && (e.revision += 1),
      { accepted: n, reason: t || null, state: e }
    );
  }
  window.JIHANKI_INTERACTION = Object.freeze({
    VIEWS: e,
    OVERLAYS: n,
    LIMITS: t,
    TABLE: r,
    createState: function () {
      return {
        view: "idle",
        overlay: "none",
        credits: 0,
        selectedId: null,
        purchasePending: !1,
        transaction: {
          status: "idle",
          itemId: null,
          receiptCode: null,
          reason: null,
          source: null,
        },
        revision: 0,
      };
    },
    transition: function (n, a, s = {}) {
      const o = (function (e) {
          return {
            view: e.view,
            overlay: e.overlay,
            credits: e.credits,
            selectedId: e.selectedId,
            purchasePending: e.purchasePending,
            transaction: { ...e.transaction },
            revision: e.revision,
          };
        })(
          n || {
            view: "idle",
            overlay: "none",
            credits: 0,
            selectedId: null,
            purchasePending: !1,
            transaction: {
              status: "idle",
              itemId: null,
              receiptCode: null,
              reason: null,
              source: null,
            },
            revision: 0,
          },
        ),
        c = r[a];
      if (!c) return i(o, !1, "unknown-transition");
      if (
        Array.isArray(c.from) &&
        !c.from.includes(
          "PURCHASE_COMPLETE" === a ||
            "PURCHASE_ABORT" === a ||
            "RECEIPT_DOWNLOAD_STARTED" === a ||
            "RECEIPT_PRINT_DIALOG_OPENED" === a
            ? o.transaction.status
            : o.view,
        )
      )
        return i(o, !1, "invalid-source-state");
      if ("EXIT_SERVICE" === a && "service" !== o.view)
        return i(o, !1, "not-in-service");
      switch (a) {
        case "ENTER_GAME_MODE":
          return "service" === o.view
            ? i(o, !1, "machine-in-service")
            : o.purchasePending || "pending" === o.transaction.status
              ? i(o, !1, "transaction-busy")
              : ((o.view = "game"),
                (o.overlay = "none"),
                (o.selectedId = null),
                i(o, !0));
        case "EXIT_GAME_MODE":
          return o.purchasePending || "pending" === o.transaction.status
            ? i(o, !1, "transaction-busy")
            : ((o.view = "idle"),
              (o.overlay = "none"),
              (o.selectedId = null),
              i(o, !0));
        case "NAVIGATE_HOME":
        case "BROWSE_CATEGORY":
        case "SHOW_LOCATION":
        case "ENTER_SERVICE":
        case "EXIT_SERVICE":
          return (
            (o.view = c.view),
            (o.overlay = c.overlay),
            c.clearsSelection && (o.selectedId = null),
            ("NAVIGATE_HOME" !== a &&
              "EXIT_SERVICE" !== a &&
              "ENTER_SERVICE" !== a) ||
              ((o.purchasePending = !1),
              "pending" === o.transaction.status &&
                ((o.credits = Math.min(t.credits, o.credits + 1)),
                (o.transaction = {
                  status: "failed",
                  itemId: o.transaction.itemId,
                  receiptCode: null,
                  reason: "navigation-recovery",
                  source: null,
                }))),
            i(o, !0)
          );
        case "OPEN_PANEL": {
          const n = s.view || "exploration";
          return e.includes(n) && "service" !== n
            ? ((o.view = n),
              (o.overlay = "panel"),
              (o.selectedId = null),
              i(o, !0))
            : i(o, !1, "invalid-panel-view");
        }
        case "OPEN_RECORD":
          return void 0 === s.itemId ||
            null === s.itemId ||
            "" === String(s.itemId)
            ? i(o, !1, "missing-record-id")
            : ((o.overlay = "record"),
              (o.selectedId = String(s.itemId)),
              i(o, !0));
        case "CLOSE_OVERLAY":
          return "none" === o.overlay
            ? i(o, !1, "overlay-already-closed")
            : ((o.overlay = "none"), i(o, !0));
        case "INSERT_CREDIT":
          return o.credits >= t.credits
            ? ((o.transaction = {
                status: "blocked",
                itemId: o.selectedId,
                receiptCode: null,
                reason: "credit-limit",
                source: s.source || "physical",
              }),
              i(o, !1, "credit-limit"))
            : ((o.credits += 1),
              (o.transaction = {
                status: "credit-accepted",
                itemId: o.selectedId,
                receiptCode: null,
                reason: null,
                source: s.source || "physical",
              }),
              i(o, !0));
        case "PURCHASE_ATTEMPT": {
          if (o.purchasePending) return i(o, !1, "transaction-busy");
          const e = String(s.itemId || "");
          if (!e) return i(o, !1, "missing-record-id");
          let n = null;
          return (
            s.live
              ? s.available
                ? o.credits < 1 && (n = "no-credit")
                : (n = String(s.stockStatus || "unavailable"))
              : (n = "not-in-live-catalogue"),
            n
              ? ((o.transaction = {
                  status: "blocked",
                  itemId: e,
                  receiptCode: null,
                  reason: n,
                  source: s.source || "purchase",
                }),
                i(o, !1, n))
              : ((o.credits -= 1),
                (o.selectedId = e),
                (o.purchasePending = !0),
                (o.transaction = {
                  status: "pending",
                  itemId: e,
                  receiptCode: null,
                  reason: null,
                  source: s.source || "purchase",
                }),
                i(o, !0))
          );
        }
        case "PURCHASE_COMPLETE":
          return o.purchasePending &&
            "pending" === o.transaction.status &&
            String(s.itemId || "") === o.transaction.itemId &&
            s.receiptCode
            ? ((o.purchasePending = !1),
              (o.transaction = {
                ...o.transaction,
                status: "dispensed",
                receiptCode: String(s.receiptCode),
                reason: null,
              }),
              i(o, !0))
            : i(o, !1, "no-matching-pending-purchase");
        case "PURCHASE_ABORT":
          return !o.purchasePending ||
            "pending" !== o.transaction.status ||
            (s.itemId && String(s.itemId) !== o.transaction.itemId)
            ? i(o, !1, "no-matching-pending-purchase")
            : ((o.credits = Math.min(t.credits, o.credits + 1)),
              (o.purchasePending = !1),
              (o.transaction = {
                ...o.transaction,
                status: "failed",
                receiptCode: null,
                reason: String(s.reason || "purchase-failed"),
              }),
              i(o, !0));
        case "RECOVER":
          return o.purchasePending && "pending" === o.transaction.status
            ? ((o.credits = Math.min(t.credits, o.credits + 1)),
              (o.purchasePending = !1),
              (o.transaction = {
                ...o.transaction,
                status: "failed",
                receiptCode: null,
                reason: String(s.reason || "recovered"),
              }),
              i(o, !0))
            : i(o, !1, "nothing-to-recover");
        case "RECEIPT_DOWNLOAD_STARTED":
        case "RECEIPT_PRINT_DIALOG_OPENED":
          return ("RECEIPT_DOWNLOAD_STARTED" === a
            ? ["dispensed", "print-dialog-opened", "receipt-download-started"]
            : ["dispensed", "receipt-download-started", "print-dialog-opened"]
          ).includes(o.transaction.status) &&
            s.receiptCode &&
            String(s.receiptCode) === o.transaction.receiptCode
            ? ((o.transaction = {
                ...o.transaction,
                status:
                  "RECEIPT_DOWNLOAD_STARTED" === a
                    ? "receipt-download-started"
                    : "print-dialog-opened",
              }),
              i(o, !0))
            : i(o, !1, "receipt-does-not-match-current-transaction");
        default:
          return i(o, !1, "unhandled-transition");
      }
    },
  });
})();
