import test from "node:test";
import assert from "node:assert/strict";
import { createBrowserHarness } from "./helpers/browser-harness.mjs";

async function modelForTest() {
  const harness = createBrowserHarness();
  await harness.load("js/interaction-model.js");
  return harness.window.JIHANKI_INTERACTION;
}

function accepted(model, state, event, payload) {
  const result = model.transition(state, event, payload);
  assert.equal(result.accepted, true, event + " should be accepted");
  return result.state;
}

test("initial state and rejected transitions are stable", async () => {
  const model = await modelForTest();
  const initial = model.createState();

  assert.equal(initial.view, "idle");
  assert.equal(initial.overlay, "none");
  assert.equal(initial.credits, 0);
  assert.equal(initial.purchasePending, false);
  assert.equal(initial.revision, 0);

  const rejected = model.transition(initial, "NOT_A_REAL_EVENT");
  assert.equal(rejected.accepted, false);
  assert.equal(rejected.reason, "unknown-transition");
  assert.equal(rejected.state.revision, 0);
  assert.equal(initial.revision, 0);
});

test("view navigation, overlays and service return obey the transition table", async () => {
  const model = await modelForTest();
  let state = model.createState();

  state = accepted(model, state, "OPEN_PANEL", { view: "exploration" });
  assert.equal(state.view, "exploration");
  assert.equal(state.overlay, "panel");

  state = accepted(model, state, "CLOSE_OVERLAY");
  assert.equal(state.overlay, "none");

  const closedAgain = model.transition(state, "CLOSE_OVERLAY");
  assert.equal(closedAgain.accepted, false);
  assert.equal(closedAgain.reason, "overlay-already-closed");

  const invalidPanel = model.transition(state, "OPEN_PANEL", {
    view: "service",
  });
  assert.equal(invalidPanel.accepted, false);
  assert.equal(invalidPanel.reason, "invalid-panel-view");

  state = accepted(model, state, "OPEN_RECORD", { itemId: "photo-127" });
  assert.equal(state.overlay, "record");
  assert.equal(state.selectedId, "photo-127");

  state = accepted(model, state, "ENTER_SERVICE");
  assert.equal(state.view, "service");
  assert.equal(state.selectedId, null);

  state = accepted(model, state, "EXIT_SERVICE");
  assert.equal(state.view, "idle");
  assert.equal(state.overlay, "none");
});

test("game mode can exit cleanly after browsing and closing an archive record", async () => {
  const model = await modelForTest();
  let state = accepted(model, model.createState(), "ENTER_GAME_MODE");
  assert.equal(state.view, "game");

  state = accepted(model, state, "BROWSE_CATEGORY", { category: "photo" });
  assert.equal(state.view, "category");

  state = accepted(model, state, "OPEN_RECORD", { itemId: "photo-02" });
  assert.equal(state.overlay, "record");
  state = accepted(model, state, "CLOSE_OVERLAY");
  assert.equal(state.view, "category");

  state = accepted(model, state, "EXIT_GAME_MODE");
  assert.equal(state.view, "idle");
  assert.equal(state.overlay, "none");
  assert.equal(state.selectedId, null);
});

test("credit limit is nine and a rejected tenth insertion does not advance revision", async () => {
  const model = await modelForTest();
  let state = model.createState();

  for (let index = 0; index < 9; index += 1) {
    state = accepted(model, state, "INSERT_CREDIT", { source: "test" });
  }

  assert.equal(state.credits, 9);
  assert.equal(state.revision, 9);

  const rejected = model.transition(state, "INSERT_CREDIT");
  assert.equal(rejected.accepted, false);
  assert.equal(rejected.reason, "credit-limit");
  assert.equal(rejected.state.credits, 9);
  assert.equal(rejected.state.revision, 9);
});

test("purchase gates, pending reservation and receipt-matched completion are enforced", async () => {
  const model = await modelForTest();
  let state = model.createState();

  let result = model.transition(state, "PURCHASE_ATTEMPT", {
    itemId: "photo-127",
    live: true,
    available: true,
  });
  assert.equal(result.accepted, false);
  assert.equal(result.reason, "no-credit");

  state = accepted(model, state, "INSERT_CREDIT");
  result = model.transition(state, "PURCHASE_ATTEMPT", {
    itemId: "photo-127",
    live: false,
    available: true,
  });
  assert.equal(result.accepted, false);
  assert.equal(result.reason, "not-in-live-catalogue");

  result = model.transition(state, "PURCHASE_ATTEMPT", {
    itemId: "photo-127",
    live: true,
    available: false,
    stockStatus: "sold-out",
  });
  assert.equal(result.accepted, false);
  assert.equal(result.reason, "sold-out");

  state = accepted(model, state, "PURCHASE_ATTEMPT", {
    itemId: "photo-127",
    live: true,
    available: true,
  });
  assert.equal(state.credits, 0);
  assert.equal(state.purchasePending, true);
  assert.equal(state.transaction.status, "pending");

  result = model.transition(state, "PURCHASE_ATTEMPT", {
    itemId: "photo-173",
    live: true,
    available: true,
  });
  assert.equal(result.accepted, false);
  assert.equal(result.reason, "transaction-busy");

  result = model.transition(state, "PURCHASE_COMPLETE", {
    itemId: "photo-173",
    receiptCode: "JHK-TEST",
  });
  assert.equal(result.accepted, false);
  assert.equal(result.reason, "no-matching-pending-purchase");

  state = accepted(model, state, "PURCHASE_COMPLETE", {
    itemId: "photo-127",
    receiptCode: "JHK-TEST",
  });
  assert.equal(state.purchasePending, false);
  assert.equal(state.transaction.status, "dispensed");
  assert.equal(state.transaction.receiptCode, "JHK-TEST");
});

test("abort and explicit recovery refund a reserved credit exactly once", async () => {
  const model = await modelForTest();
  let state = accepted(model, model.createState(), "INSERT_CREDIT");
  state = accepted(model, state, "PURCHASE_ATTEMPT", {
    itemId: "photo-127",
    live: true,
    available: true,
  });

  let result = model.transition(state, "PURCHASE_ABORT", {
    itemId: "photo-173",
  });
  assert.equal(result.accepted, false);
  assert.equal(result.reason, "no-matching-pending-purchase");

  state = accepted(model, state, "PURCHASE_ABORT", {
    itemId: "photo-127",
    reason: "test-abort",
  });
  assert.equal(state.credits, 1);
  assert.equal(state.purchasePending, false);
  assert.equal(state.transaction.status, "failed");

  result = model.transition(state, "RECOVER");
  assert.equal(result.accepted, false);
  assert.equal(result.reason, "nothing-to-recover");

  state = accepted(model, state, "PURCHASE_ATTEMPT", {
    itemId: "photo-173",
    live: true,
    available: true,
  });
  state = accepted(model, state, "RECOVER", { reason: "reload-recovery" });
  assert.equal(state.credits, 1);
  assert.equal(state.purchasePending, false);
  assert.equal(state.transaction.reason, "reload-recovery");
});

test("leaving a pending transaction for home recovers its reserved credit", async () => {
  const model = await modelForTest();
  let state = accepted(model, model.createState(), "INSERT_CREDIT");
  state = accepted(model, state, "PURCHASE_ATTEMPT", {
    itemId: "photo-127",
    live: true,
    available: true,
  });

  state = accepted(model, state, "NAVIGATE_HOME");
  assert.equal(state.view, "idle");
  assert.equal(state.selectedId, null);
  assert.equal(state.credits, 1);
  assert.equal(state.purchasePending, false);
  assert.equal(state.transaction.status, "failed");
  assert.equal(state.transaction.reason, "navigation-recovery");
});

test("receipt actions must reference the currently dispensed receipt", async () => {
  const model = await modelForTest();
  let state = accepted(model, model.createState(), "INSERT_CREDIT");
  state = accepted(model, state, "PURCHASE_ATTEMPT", {
    itemId: "photo-127",
    live: true,
    available: true,
  });
  state = accepted(model, state, "PURCHASE_COMPLETE", {
    itemId: "photo-127",
    receiptCode: "JHK-TEST-002",
  });

  let result = model.transition(state, "RECEIPT_DOWNLOAD_STARTED", {
    receiptCode: "WRONG-CODE",
  });
  assert.equal(result.accepted, false);
  assert.equal(result.reason, "receipt-does-not-match-current-transaction");

  state = accepted(model, state, "RECEIPT_DOWNLOAD_STARTED", {
    receiptCode: "JHK-TEST-002",
  });
  assert.equal(state.transaction.status, "receipt-download-started");

  state = accepted(model, state, "RECEIPT_PRINT_DIALOG_OPENED", {
    receiptCode: "JHK-TEST-002",
  });
  assert.equal(state.transaction.status, "print-dialog-opened");
});
