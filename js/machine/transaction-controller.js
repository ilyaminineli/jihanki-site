(function () {
  "use strict";

  function create(options = {}) {
    const required = [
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
    for (const name of required) {
      if (typeof options[name] !== "function") {
        throw new TypeError(
          "Machine transaction controller requires " + name + "().",
        );
      }
    }

    function purchase(item) {
      if (!item) return false;

      const live = (options.getLiveRecords() || []).some(
          (record) => String(record.id) === String(item.id),
        ),
        inventory = options.getInventory(),
        stockStatus = inventory.status(item),
        available = live && inventory.isAvailable(item),
        attempt = options.transition("PURCHASE_ATTEMPT", {
          itemId: item.id,
          live,
          available,
          stockStatus,
          source: "purchase",
        });

      if (!attempt.accepted) {
        options.feedbackBlocked({
          reason: attempt.reason,
          item,
          stockStatus,
          credits: options.getCredits(),
          artifactOpen: options.isArtifactOpen(),
        });
        options.recordEvent("purchase-blocked", {
          itemId: item.id,
          reason: attempt.reason,
          status: stockStatus,
          creditsRemaining: options.getCredits(),
        });
        return false;
      }

      options.refreshCredits();
      options.setLastDispensedId(item.id);

      try {
        const receipt = options.createReceipt(item);
        options.addToCollection(item, receipt);
        const completion = options.transition("PURCHASE_COMPLETE", {
          itemId: item.id,
          receiptCode: receipt.code,
        });
        if (!completion.accepted) {
          throw new Error(
            "Transaction state could not be completed: " + completion.reason,
          );
        }

        options.playDispenseSequence();
        options.recordEvent("memory-dispensed", {
          itemId: item.id,
          receipt: receipt.code,
          creditsRemaining: options.getCredits(),
        });
        options.openItem(item, receipt);
        return true;
      } catch (error) {
        const aborted = options.transition("PURCHASE_ABORT", {
          itemId: item.id,
          reason: "purchase-commit-failed",
        });
        if (aborted.accepted) options.refreshCredits();

        options.recordEvent("purchase-failed", {
          itemId: item.id,
          reason: String(error?.message || error),
          creditsRemaining: options.getCredits(),
          refunded: aborted.accepted,
        });
        options.feedbackFailure();
        return false;
      }
    }

    return Object.freeze({ purchase });
  }

  window.JIHANKI_MACHINE_TRANSACTION_CONTROLLER = Object.freeze({ create });
})();
