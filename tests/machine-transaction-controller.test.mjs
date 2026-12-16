import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

async function loadController() {
  const source = await readFile(
    new URL("../js/machine/transaction-controller.js", import.meta.url),
    "utf8",
  );
  const window = {};
  vm.runInNewContext(source, vm.createContext({ window }));
  return window.JIHANKI_MACHINE_TRANSACTION_CONTROLLER;
}

function makeHarness(overrides = {}) {
  const calls = [];
  const item = {
    id: "photo-127",
    title: "A remembered place",
    stockStatus: "available",
  };
  const state = { credits: 1, pending: false };
  const results = {
    attempt: { accepted: true, reason: null },
    complete: { accepted: true, reason: null },
    abort: { accepted: true, reason: null },
    ...overrides.results,
  };
  const options = {
    getLiveRecords: () => overrides.liveRecords ?? [item],
    getInventory: () => ({
      status: (record) => record.stockStatus || "available",
      isAvailable: (record) => record.available !== false,
    }),
    transition: (event, payload) => {
      calls.push(["transition", event, payload]);
      if (event === "PURCHASE_ATTEMPT") {
        if (results.attempt.accepted) {
          state.credits = Math.max(0, state.credits - 1);
          state.pending = true;
        }
        return results.attempt;
      }
      if (event === "PURCHASE_COMPLETE") {
        if (results.complete.accepted) state.pending = false;
        return results.complete;
      }
      if (event === "PURCHASE_ABORT") {
        if (results.abort.accepted && state.pending) {
          state.credits = Math.min(9, state.credits + 1);
          state.pending = false;
        }
        return results.abort;
      }
      throw new Error("unexpected transition " + event);
    },
    getCredits: () => state.credits,
    isArtifactOpen: () => Boolean(overrides.artifactOpen),
    refreshCredits: () => calls.push(["refresh-credits", state.credits]),
    setLastDispensedId: (id) => calls.push(["last-dispensed", id]),
    createReceipt: (record) => {
      calls.push(["create-receipt", record.id]);
      if (overrides.createReceiptError) throw overrides.createReceiptError;
      return { code: "JHK-TEST-004", itemId: record.id };
    },
    addToCollection: (record, receipt) =>
      calls.push(["collection-add", record.id, receipt.code]),
    playDispenseSequence: () => calls.push(["audio-sequence"]),
    recordEvent: (name, detail) => calls.push(["event", name, detail]),
    openItem: (record, receipt) =>
      calls.push(["open-item", record.id, receipt.code]),
    feedbackBlocked: (detail) => calls.push(["feedback-blocked", detail]),
    feedbackFailure: () => calls.push(["feedback-failure"]),
    ...overrides.options,
  };
  return {
    item,
    calls,
    state,
    options,
  };
}

test("purchase keeps orchestration order and leaves transaction state with the interaction model", async () => {
  const api = await loadController();
  const h = makeHarness();
  const controller = api.create(h.options);

  assert.equal(controller.purchase(h.item), true);
  assert.deepEqual(
    h.calls.map((entry) =>
      entry[0] === "transition" ? entry.slice(0, 2) : entry.slice(0, 1),
    ),
    [
      ["transition", "PURCHASE_ATTEMPT"],
      ["refresh-credits"],
      ["last-dispensed"],
      ["create-receipt"],
      ["collection-add"],
      ["transition", "PURCHASE_COMPLETE"],
      ["audio-sequence"],
      ["event"],
      ["open-item"],
    ],
  );
  assert.equal(h.calls[0][2].itemId, "photo-127");
  assert.equal(h.calls[0][2].live, true);
  assert.equal(h.calls[0][2].available, true);
  assert.equal(h.calls[0][2].source, "purchase");
  assert.equal(h.calls[1][1], 0);
  assert.equal(h.calls[2][1], "photo-127");
  assert.equal(
    h.calls.find(
      (entry) => entry[0] === "event" && entry[1] === "memory-dispensed",
    )[2].receipt,
    "JHK-TEST-004",
  );
  assert.equal(h.calls.at(-1)[1], "photo-127");
});

test("blocked purchases report stock and live-catalogue evidence without creating a receipt", async () => {
  const api = await loadController();
  const h = makeHarness({
    results: { attempt: { accepted: false, reason: "sold-out" } },
  });
  const controller = api.create(h.options);

  assert.equal(
    controller.purchase({
      ...h.item,
      stockStatus: "sold-out",
      available: false,
    }),
    false,
  );
  const feedback = h.calls.find((entry) => entry[0] === "feedback-blocked")[1];
  assert.equal(feedback.reason, "sold-out");
  assert.equal(feedback.stockStatus, "sold-out");
  assert.equal(feedback.credits, 1);
  assert.equal(feedback.artifactOpen, false);
  assert.equal(
    h.calls.some((entry) => entry[0] === "create-receipt"),
    false,
  );
  const blockedEvent = h.calls.find((entry) => entry[0] === "event");
  assert.equal(blockedEvent[1], "purchase-blocked");
  assert.equal(blockedEvent[2].status, "sold-out");
});

test("non-live archive items are passed as non-live and never reach receipt or Collection", async () => {
  const api = await loadController();
  const item = { id: "old-photo", stockStatus: "archived" };
  const h = makeHarness({
    liveRecords: [],
    results: { attempt: { accepted: false, reason: "not-in-live-catalogue" } },
  });
  const controller = api.create(h.options);

  assert.equal(controller.purchase(item), false);
  assert.equal(h.calls[0][2].live, false);
  assert.equal(h.calls[0][2].available, false);
  assert.equal(
    h.calls.some((entry) => entry[0] === "create-receipt"),
    false,
  );
  assert.equal(
    h.calls.some((entry) => entry[0] === "collection-add"),
    false,
  );
});

test("a failed purchase commit aborts the pending transaction, refreshes credits and reports the error", async () => {
  const api = await loadController();
  const h = makeHarness({
    createReceiptError: new Error("receipt storage unavailable"),
  });
  const controller = api.create(h.options);

  assert.equal(controller.purchase(h.item), false);
  assert.deepEqual(
    h.calls
      .filter((entry) => entry[0] === "transition")
      .map((entry) => entry[1]),
    ["PURCHASE_ATTEMPT", "PURCHASE_ABORT"],
  );
  assert.equal(h.state.credits, 1);
  assert.equal(h.state.pending, false);
  assert.equal(
    h.calls.filter((entry) => entry[0] === "refresh-credits").length,
    2,
  );
  const failure = h.calls.find(
    (entry) => entry[0] === "event" && entry[1] === "purchase-failed",
  );
  assert.equal(failure[2].reason, "receipt storage unavailable");
  assert.equal(failure[2].refunded, true);
  assert.equal(h.calls.at(-1)[0], "feedback-failure");
});

test("a rejected completion is treated as a failed commit and aborts the reserved credit", async () => {
  const api = await loadController();
  const h = makeHarness({
    results: { complete: { accepted: false, reason: "state-conflict" } },
  });
  const controller = api.create(h.options);

  assert.equal(controller.purchase(h.item), false);
  assert.equal(h.state.credits, 1);
  assert.equal(h.state.pending, false);
  const failure = h.calls.find(
    (entry) => entry[0] === "event" && entry[1] === "purchase-failed",
  );
  assert.match(failure[2].reason, /state-conflict/);
  assert.equal(failure[2].refunded, true);
});

test("null items do not mutate transaction state or call side effects", async () => {
  const api = await loadController();
  const h = makeHarness();
  const controller = api.create(h.options);

  assert.equal(controller.purchase(null), false);
  assert.deepEqual(h.calls, []);
});

test("construction rejects a missing machine adapter rather than silently skipping required work", async () => {
  const api = await loadController();
  assert.throws(() => api.create({}), /requires getLiveRecords\(\)/);
});

test("machine host adapts the public purchase API and the controller loads before it", async () => {
  const [machine, html, controllerSource] = await Promise.all([
    readFile(new URL("../js/machine.js", import.meta.url), "utf8"),
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(
      new URL("../js/machine/transaction-controller.js", import.meta.url),
      "utf8",
    ),
  ]);
  const coordinatorScript = html.indexOf(
      'src="js/machine/navigation-controller.js"',
    ),
    transactionScript = html.indexOf(
      'src="js/machine/transaction-controller.js"',
    ),
    machineScript = html.indexOf('src="js/machine.js"');

  assert.ok(
    coordinatorScript >= 0 &&
      transactionScript > coordinatorScript &&
      machineScript > transactionScript,
    "transaction controller must load before the machine host",
  );
  assert.match(machine, /JIHANKI_MACHINE_TRANSACTION_CONTROLLER\.create\(/);
  assert.match(machine, /return transactionController\.purchase\(e\)/);
  const purchaseStart = machine.indexOf("function ue(e)");
  const purchaseEnd = machine.indexOf("\n  function me()", purchaseStart);
  assert.ok(purchaseStart >= 0 && purchaseEnd > purchaseStart);
  const adapter = machine.slice(purchaseStart, purchaseEnd);
  assert.match(adapter, /transactionController\.purchase/);
  assert.doesNotMatch(
    adapter,
    /PURCHASE_ATTEMPT|PURCHASE_COMPLETE|PURCHASE_ABORT|JIHANKI_RECEIPTS|JIHANKI_COLLECTION/,
    "purchase transition and commit order must live in the extracted controller",
  );
  assert.doesNotMatch(
    controllerSource,
    /document\.|innerHTML|addEventListener|JIHANKI_AUDIO\.setState/,
    "transaction orchestration must not own rendering, listeners or global audio state",
  );
});
