test("home navigation does not duplicate the SOUND slot with a separate Sound Lab shortcut", async () => {
  const source = await readFile(
    new URL("../js/machine.js", import.meta.url),
    "utf8",
  );
  const homeStart = source.indexOf("function q()");
  const homeEnd = source.indexOf("\n  function F(", homeStart);
  assert.ok(
    homeStart >= 0 && homeEnd > homeStart,
    "home renderer is available",
  );
  const homeRenderer = source.slice(homeStart, homeEnd);
  assert.match(homeRenderer, /data-home-action="collection"/);
  assert.match(homeRenderer, /data-home-action="search"/);
  assert.match(homeRenderer, /data-home-action="audio"/);
  assert.doesNotMatch(
    homeRenderer,
    /data-home-action="installation"|SOUND LAB/,
  );
  assert.match(source, /"sound" === t \? ne\(\) : re\(t\)/);
  assert.match(
    source,
    /function ne\(\)[\s\S]*?JIHANKI_SOUNDSCAPE\.render\(\)[\s\S]*?JIHANKI_SOUNDSCAPE\.bind/,
  );
  assert.match(source, /function ne\(\)/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

class FakeElement {
  constructor(id = "") {
    this.id = id;
    this.listeners = new Map();
    this.dataset = {};
    this.attributes = {};
    this.hidden = true;
    this.disabled = false;
    this.title = "";
    this.value = "";
    this.files = [];
    this._innerHTML = "";
    this.label = new FakeElementLabel();
    this.icon = new FakeElementLabel();
    this._classes = new Set();
    this.classList = {
      contains: (name) => this._classes.has(name),
      add: (name) => this._classes.add(name),
      remove: (name) => this._classes.delete(name),
      toggle: (name, force) => {
        const next =
          force === undefined ? !this._classes.has(name) : Boolean(force);
        if (next) this._classes.add(name);
        else this._classes.delete(name);
        return next;
      },
    };
    this.scrollRegions = new Map();
    this.productLabel = null;
    this.productGameActionLabel = null;
  }
  set innerHTML(value) {
    this._innerHTML = String(value);
  }
  get innerHTML() {
    return this._innerHTML;
  }
  addEventListener(type, callback) {
    const list = this.listeners.get(type) || [];
    list.push(callback);
    this.listeners.set(type, list);
  }
  dispatch(type, fields = {}) {
    const event = {
      target: this,
      defaultPrevented: false,
      immediatePropagationStopped: false,
      preventDefault() {
        this.defaultPrevented = true;
      },
      stopImmediatePropagation() {
        this.immediatePropagationStopped = true;
      },
      ...fields,
    };
    for (const callback of this.listeners.get(type) || []) {
      callback(event);
      if (event.immediatePropagationStopped) break;
    }
    return event;
  }
  click(fields = {}) {
    return this.dispatch("click", fields);
  }
  focus() {
    this.focused = true;
  }
  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }
  getAttribute(name) {
    return this.attributes[name] ?? null;
  }
  removeAttribute(name) {
    delete this.attributes[name];
    if (name === "data-game-hotspot") delete this.dataset.gameHotspot;
  }
  querySelector(selector) {
    if (selector === ".product-label") return this.productLabel;
    if (selector === ".product-game-action-label")
      return this.productGameActionLabel;
    if (selector === ".crt-game")
      return (
        this.scrollRegions.get(selector) ||
        (/class="crt-game(?:\s|")/.test(this._innerHTML) ? {} : null)
      );
    if (selector === ".crt-game-main" || selector === ".crt-game-trace-rail")
      return this.scrollRegions.get(selector) || null;
    if (selector === ".crt-game-context-actions")
      return this._innerHTML.includes('class="crt-game-context-actions"')
        ? {}
        : null;
    if (selector === "[data-back-to-trace]")
      return this._innerHTML.includes("data-back-to-trace") ? {} : null;
    if (selector === "[data-open-game-notebook]")
      return this._innerHTML.includes("data-open-game-notebook") ? {} : null;
    if (selector === ".artifact-actions") return null;
    if (selector === "[data-game-action-icon]") return this.icon;
    if (selector === "[data-game-action-label]") return this.label;
    const caption = selector.match(/^\[data-game-action-caption="([^"]+)"\]$/);
    if (caption) return this.captions?.get(caption[1]) || null;
    const description = selector.match(
      /^\[data-game-action-description="([^"]+)"\]$/,
    );
    if (description) return this.descriptions?.get(description[1]) || null;
    return null;
  }
  querySelectorAll(selector) {
    if (selector === "[data-game-control]") return this.buttons || [];
    if (selector === ".product-game-evidence, .product-game-progress")
      return [];
    return [];
  }
  append() {}
}
class FakeElementLabel {
  constructor(id = "") {
    this.id = id;
    this.textContent = "";
    this.innerHTML = "";
  }
}
class FakeMutationObserver {
  constructor(callback) {
    this.callback = callback;
  }
  observe() {}
  disconnect() {}
}
class FakeDocument {
  constructor(elements) {
    this.elements = elements;
    this.listeners = new Map();
  }
  getElementById(id) {
    return this.elements[id] || null;
  }
  querySelectorAll(selector) {
    if (selector === "#products .product[data-category]")
      return this.elements.products?.buttons || [];
    return [];
  }
  addEventListener(type, callback) {
    const list = this.listeners.get(type) || [];
    list.push(callback);
    this.listeners.set(type, list);
  }
  createElement(tag) {
    return new FakeElement(tag);
  }
  dispatch(type, fields = {}) {
    const event = {
      defaultPrevented: false,
      immediatePropagationStopped: false,
      preventDefault() {
        this.defaultPrevented = true;
      },
      stopImmediatePropagation() {
        this.immediatePropagationStopped = true;
      },
      ...fields,
    };
    for (const callback of this.listeners.get(type) || []) {
      callback(event);
      if (event.immediatePropagationStopped) break;
    }
    return event;
  }
}

function memoryStorage() {
  const values = new Map();
  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    },
    removeItem(key) {
      values.delete(key);
    },
    values,
  };
}

async function loadProductionEngine(storage) {
  const context = vm.createContext({ console, localStorage: storage });
  context.window = context;
  for (const path of [
    "js/game-conditions.js",
    "js/game-state.js",
    "js/game-save.js",
    "js/game-engine.js",
  ]) {
    const source = await readFile(
      new URL("../" + path, import.meta.url),
      "utf8",
    );
    vm.runInContext(source, context, { filename: path });
  }
  return context.JIHANKI_GAME_ENGINE;
}

function setGlobal(name, value) {
  const prior = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, {
    configurable: true,
    writable: true,
    value,
  });
  return () => {
    if (prior) Object.defineProperty(globalThis, name, prior);
    else delete globalThis[name];
  };
}

function makeTarget(match) {
  return {
    closest(selector) {
      return match[selector] || null;
    },
  };
}

test("the active cabinet host exposes visitor impressions through the physical bank and preserves the Notebook panel", async () => {
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const storage = memoryStorage();
  storage.setItem("jihanki.collection.v1", "archive-collection-untouched");
  storage.setItem("jihanki.receipts.v1", "archive-receipts-untouched");
  storage.setItem("jihanki.machine.v1", "machine-state-untouched");
  const engineApi = await loadProductionEngine(storage);
  const persistenceStatus = { available: true, readOnly: false };
  const originalCreate = engineApi.create.bind(engineApi);
  const hostEngineApi = {
    ...engineApi,
    create(configuration) {
      const instance = originalCreate(configuration);
      return {
        ...instance,
        getSnapshot() {
          const snapshot = instance.getSnapshot();
          snapshot.persistence = {
            ...snapshot.persistence,
            ...persistenceStatus,
          };
          return snapshot;
        },
      };
    },
  };

  const ids = [
    "screen-content",
    "artifact",
    "artifact-content",
    "artifact-close",
    "machine-announcer",
    "home-button",
    "memory-button",
    "products",
    "game-action-buttons",
  ];
  const elements = Object.fromEntries(
    ids.map((id) => [id, new FakeElement(id)]),
  );
  const bank = elements["game-action-buttons"];
  const products = elements["products"];
  const productDefinitions = [
    ["video", "VIDEO", "VIDEO — Browse video archive"],
    ["photo", "PHOTO", "PHOTO — Browse photo archive"],
    ["utau", "UTAU", "UTAU — Browse UTAU archive"],
    ["text", "DOCS", "DOCS — Browse documents archive"],
    ["music", "MUSIC", "MUSIC — Browse music archive"],
    ["sound", "SOUND", "SOUND — Browse sound archive"],
    ["text-index", "NOTES", "NOTES — Browse notes archive"],
    ["performance", "PERF", "PERF — Browse performance archive"],
  ];
  products.buttons = productDefinitions.map(
    ([category, label, accessible], index) => {
      const slot = new FakeElement("slot-" + (index + 1));
      slot.dataset.category = category;
      slot.productLabel = new FakeElementLabel("product-label-" + (index + 1));
      slot.productLabel.textContent = label;
      slot.setAttribute("aria-label", accessible);
      slot.title = accessible;
      return slot;
    },
  );
  const screenElement = elements["screen-content"];
  screenElement.scrollRegions = new Map([
    [".crt-game", { scrollTop: 18, scrollLeft: 0 }],
    [".crt-game-main", { scrollTop: 74, scrollLeft: 0 }],
  ]);
  bank.captions = new Map();
  bank.descriptions = new Map();
  bank.buttons = Array.from({ length: 8 }, (_, index) => {
    const button = new FakeElement("game-action-" + (index + 1));
    button.dataset.gameControl = "button_" + (index + 1);
    const control = button.dataset.gameControl;
    bank.captions.set(
      control,
      new FakeElementLabel("game-action-caption-" + control),
    );
    bank.descriptions.set(
      control,
      new FakeElementLabel("game-action-description-" + control),
    );
    return button;
  });
  const document = new FakeDocument(elements);
  let currentView = "archive";
  elements["artifact-close"].click = () => {
    elements["artifact"].classList.remove("open");
    currentView = "game";
    return { defaultPrevented: false };
  };
  let maintenanceActive = false;
  let pendingTransaction = false;
  let exitCalls = 0;
  const gameDialogs = [];
  const mapCalls = [];
  const museumKept = new Set();
  const museumCalls = [];
  const machine = {
    enterGameMode() {
      currentView = "game";
      return { accepted: true };
    },
    exitGameMode() {
      exitCalls += 1;
      if (maintenanceActive)
        return { accepted: false, reason: "machine-in-service" };
      if (pendingTransaction)
        return { accepted: false, reason: "transaction-busy" };
      currentView = "home";
      elements["screen-content"].innerHTML =
        '<div class="boot home-boot">JIHANKI HOME</div>';
      return { accepted: true };
    },
    openItem(record) {
      currentView = "archive";
      elements["artifact"].classList.add("open");
      elements["artifact-content"].innerHTML =
        '<article class="archive-record-reader"><h1>' +
        String(record.title || record.id) +
        "</h1><p>CANONICAL ARCHIVE RECORD CONTENT.</p></article>";
      for (const callback of window.listeners.get("jihanki:event") || []) {
        callback({
          detail: {
            type: "memory-opened",
            detail: { itemId: String(record.id) },
          },
        });
      }
      return { accepted: true };
    },
    openGameDialog(options) {
      gameDialogs.push(options);
      return { accepted: true };
    },
    closeGameDialog() {
      return { accepted: true };
    },
    getState() {
      return {
        currentView,
        maintenanceActive,
        purchasePending: pendingTransaction,
        transaction: { status: pendingTransaction ? "pending" : "idle" },
      };
    },
  };
  const audio = {
    starts: 0,
    cues: [],
    sequences: [],
    states: [],
    start() {
      this.starts += 1;
    },
    setState(state) {
      this.states.push(state);
    },
    sfx(name) {
      this.cues.push(name);
    },
    eventSequence(names) {
      this.sequences.push(names.slice());
    },
  };
  const sharedWindow = {};
  const sharedContext = vm.createContext({ window: sharedWindow });
  for (const path of ["js/shared/regex.js", "js/shared/text.js"]) {
    vm.runInContext(
      await readFile(new URL("../" + path, import.meta.url), "utf8"),
      sharedContext,
      { filename: path },
    );
  }
  const window = {
    JIHANKI_REGEX: sharedWindow.JIHANKI_REGEX,
    JIHANKI_SHARED: sharedWindow.JIHANKI_SHARED,
    JIHANKI_GAME_ENGINE: hostEngineApi,
    JIHANKI_MACHINE: machine,
    JIHANKI_ARCHIVE: [
      { id: "photo-02", title: "A single machine under shelter" },
    ],
    JIHANKI_AUDIO: audio,
    JIHANKI_MAP: {
      render(mode) {
        mapCalls.push(["render", mode]);
        return '<section class="map-canvas"><div class="map-pan-layer"></div></section>';
      },
      bind(root) {
        mapCalls.push(["bind", root?.id || "artifact-content"]);
      },
    },
    JIHANKI_MUSEUM: {
      isKept(id) {
        return museumKept.has(id);
      },
      toggleKeep(id) {
        museumCalls.push(id);
        if (museumKept.has(id)) {
          museumKept.delete(id);
          return false;
        }
        museumKept.add(id);
        return true;
      },
    },
    confirm: () => true,
    listeners: new Map(),
    addEventListener(type, callback) {
      const list = this.listeners.get(type) || [];
      list.push(callback);
      this.listeners.set(type, list);
    },
  };
  const restore = [
    setGlobal("window", window),
    setGlobal("document", document),
    setGlobal("MutationObserver", FakeMutationObserver),
    setGlobal("fetch", async () => ({
      ok: true,
      async json() {
        return structuredClone(world);
      },
    })),
  ];

  try {
    const hostUrl = new URL("../js/game/cabinet-host.mjs", import.meta.url);
    hostUrl.searchParams.set(
      "integration-test",
      String(Date.now()) + "-" + Math.random(),
    );
    await import(hostUrl.href);
    await new Promise((resolve) => setImmediate(resolve));

    assert.equal(
      bank.hidden,
      true,
      "the physical game bank is dormant before contextual entry",
    );
    const follow = new FakeElement("follow-return-trace");
    elements["artifact-content"].dispatch("click", {
      target: makeTarget({
        "[data-game-trace-action]": Object.assign(follow, {
          dataset: { gameTraceAction: "follow" },
        }),
      }),
    });
    const screen = elements["screen-content"];
    assert.match(screen.innerHTML, /CABINET YARD/i);
    assert.equal(
      bank.hidden,
      false,
      "the physical bank becomes active inside the original cabinet CRT",
    );
    assert.equal(bank.buttons[3].disabled, false);
    const stableAccessibleNames = [
      "INSPECT — Inspect the focused object or record",
      "FOLLOW — Follow the next connected trace or record",
      "LISTEN — Listen to the current scene or sound record",
      "COMPARE — Compare the relevant objects or archive records",
      "LOCATE — Open the geographic Memory Map",
      "PRESERVE — Keep the focused record in your personal Museum",
      "CONTEXT — Open the Pocket, Field Notebook and scene tools",
      "RETURN — Go back one level in the current machine context",
    ];
    const stableVisibleNames = stableAccessibleNames.map(
      (name) => name.split(" — ")[0],
    );
    const stableDescriptions = stableAccessibleNames.map(
      (name) => name.split(" — ")[1],
    );
    const assertStableBank = () => {
      assert.deepEqual(
        bank.buttons.map((button) => {
          const id = button.getAttribute("aria-labelledby");
          return (
            [...bank.captions.values()].find((caption) => caption.id === id)
              ?.textContent || null
          );
        }),
        stableVisibleNames,
        "the visible action caption must be the physical button's accessible name",
      );
      assert.deepEqual(
        bank.buttons.map((button) => {
          const id = button.getAttribute("aria-describedby");
          return (
            [...bank.descriptions.values()].find(
              (description) => description.id === id,
            )?.textContent || null
          );
        }),
        stableDescriptions,
        "the longer action explanation must remain available as its accessible description",
      );
      bank.buttons.forEach((button, index) => {
        assert.ok(button.title.startsWith(stableAccessibleNames[index]));
        assert.equal(
          button.label.textContent,
          stableVisibleNames[index],
          "the action label span stays synchronized with its caption",
        );
        assert.match(
          button.icon.innerHTML,
          /^<svg\b[^>]*class="game-action-glyph"[^>]*aria-hidden="true"[^>]*focusable="false"/,
        );
        assert.equal(button.icon.textContent, "");
      });
    };
    assertStableBank();

    // The scene-specific trace rail is now the upper field of B1–B8. Fixed round-action verbs stay on their lower plaques.
    assert.equal(products.buttons[0].dataset.gameHotspot, "photo-two");
    assert.equal(products.buttons[1].dataset.gameHotspot, "yard-hum");
    assert.equal(products.buttons[0].productLabel.textContent, "PHOTO-02");
    assert.match(
      products.buttons[0].getAttribute("aria-label"),
      /^PHOTO-02 — B1 \/ Open the documentary photograph$/,
      "the visible name is concise while the full authored description remains accessible",
    );
    assert.deepEqual(
      [...bank.captions.values()].map((caption) => caption.textContent),
      [
        "INSPECT",
        "FOLLOW",
        "LISTEN",
        "COMPARE",
        "LOCATE",
        "PRESERVE",
        "CONTEXT",
        "RETURN",
      ],
      "the eight fixed round-action captions remain unchanged below the physical bay slots",
    );
    assert.equal(products.buttons[6].disabled, true);
    products.dispatch("click", {
      target: makeTarget({ ".product[data-category]": products.buttons[0] }),
    });
    assert.equal(elements["artifact"].classList.contains("open"), true);
    assert.match(
      elements["artifact-content"].innerHTML,
      /A single machine under shelter/,
    );
    assert.equal(
      products.buttons[0].dataset.gameHotspot,
      "photo-two",
      "the physical trace slot stays mapped while the modal archive reader overlays the cabinet",
    );
    assert.equal(
      products.buttons[1].dataset.gameHotspot,
      "yard-hum",
      "the second bay retains its authored scene action while the record reader is open",
    );
    assert.equal(
      bank.hidden,
      true,
      "the fixed round-action bank is temporarily unavailable while the record reader is open",
    );
    elements["artifact-close"].click();
    assert.equal(elements["artifact"].classList.contains("open"), false);
    products.dispatch("click", {
      target: makeTarget({ ".product[data-category]": products.buttons[1] }),
    });
    assert.match(screen.innerHTML, /CABINET YARD/i);
    const readTraceSave = JSON.parse(
      storage.getItem("jihanki.game-engine.save.v1"),
    );
    assert.ok(
      readTraceSave.state.viewedArchiveRecordIds.includes("photo-02"),
      "returning from the archive reader must preserve the viewed source record",
    );
    assert.equal(products.buttons[0].dataset.gameHotspot, "photo-two");

    // The two Yard scene-link bays must work through the physical upper fields.
    assert.equal(products.buttons[2].dataset.gameHotspot, "service-seam");
    assert.equal(products.buttons[2].productLabel.textContent, "↪");
    assert.match(
      products.buttons[2].getAttribute("aria-label"),
      /^↪ RETURN SEAM — B3 \/ Follow the return channel$/,
    );
    products.dispatch("click", {
      target: makeTarget({ ".product[data-category]": products.buttons[2] }),
    });
    assert.match(screen.innerHTML, /RETURN CHANNEL/i);
    assert.equal(products.buttons[6].dataset.gameHotspot, "channel-return");
    assert.equal(products.buttons[6].productLabel.textContent, "↩");
    products.dispatch("click", {
      target: makeTarget({ ".product[data-category]": products.buttons[6] }),
    });
    assert.match(screen.innerHTML, /CABINET YARD/i);

    assert.equal(
      products.buttons[3].dataset.gameHotspot,
      "archive-thread-entry",
    );
    assert.equal(products.buttons[3].productLabel.textContent, "⛓");
    assert.match(
      products.buttons[3].getAttribute("aria-label"),
      /^⛓ ARCHIVE LINK — B4 \/ Open the archive relationship table$/,
    );
    products.dispatch("click", {
      target: makeTarget({ ".product[data-category]": products.buttons[3] }),
    });
    assert.match(screen.innerHTML, /MEMORY WEAVE/i);
    assert.equal(
      products.buttons[7].dataset.gameHotspot,
      "return-from-memory-weave",
    );
    assert.equal(products.buttons[7].productLabel.textContent, "↩");
    products.dispatch("click", {
      target: makeTarget({ ".product[data-category]": products.buttons[7] }),
    });
    assert.match(screen.innerHTML, /CABINET YARD/i);

    // A same-scene LISTEN update must preserve the current vertical CRT reading position.
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[2] }),
    });
    assert.equal(screenElement.scrollRegions.get(".crt-game").scrollTop, 18);
    assert.equal(
      screenElement.scrollRegions.get(".crt-game-main").scrollTop,
      74,
    );

    // COMPARE enters Memory Weave from the Yard; RETURN restores the parent scene.
    assert.equal(bank.buttons[3].disabled, false);
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[3] }),
    });
    assert.match(screen.innerHTML, /MEMORY WEAVE/i);
    assertStableBank();
    assert.equal(bank.buttons[7].disabled, false);
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[7] }),
    });
    assert.match(screen.innerHTML, /CABINET YARD/i);
    assertStableBank();

    // MEMORY / PICK UP remains the machine's physical object-transfer path.
    const pickup = elements["memory-button"].click();
    assert.equal(pickup.defaultPrevented, true);
    assert.match(screen.innerHTML, /CABINET YARD/i);
    const pickupSave = JSON.parse(
      storage.getItem("jihanki.game-engine.save.v1"),
    );
    assert.ok(
      pickupSave.state.inventoryObjectIds.includes("obj-carbon-slip"),
      "the physical MEMORY control must transfer the Carbon Slip into game inventory",
    );
    assert.deepEqual(audio.sequences, [["takeOff", "pickupClose"]]);

    // FOLLOW enters Return Channel from the Yard without changing its position or label.
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[1] }),
    });
    assert.match(screen.innerHTML, /RETURN CHANNEL/i);
    assert.equal(audio.states.at(-1), "service");
    assertStableBank();

    // INSPECT and LISTEN retain the machine's authored evidence handlers.
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[0] }),
    });
    assert.match(screen.innerHTML, /MARKS INSPECTED/);
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[2] }),
    });
    assert.match(screen.innerHTML, /3 PULSES \/ PAUSE/);

    // The initial STEADY cycle is a wrong hypothesis, not a completed discovery.
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[3] }),
    });
    assert.doesNotMatch(screen.innerHTML, /THREE MARKS \/ RECORDED/);
    assert.match(
      screen.innerHTML,
      /NOT READY TO COMPARE|blurred band|BLURRED BAND/i,
    );

    // CONTEXT owns the extra mechanism tools without stealing a universal verb slot.
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[6] }),
    });
    assert.match(screen.innerHTML, /MACHINE TOOLS/);
    assert.match(screen.innerHTML, /SEAT THE PAPER SLIP/i);
    assert.match(screen.innerHTML, /COOL RELAY/);
    assert.match(screen.innerHTML, /PIPE CYCLE/);

    const clickContextHotspot = (id) => {
      const button = new FakeElement("context-" + id);
      button.dataset.gameHotspot = id;
      screen.dispatch("click", {
        target: makeTarget({ "[data-game-hotspot]": button }),
      });
    };
    clickContextHotspot("slip-slot");
    assert.match(screen.innerHTML, /MACHINE TOOLS/);
    clickContextHotspot("cooling-switch");
    assert.match(screen.innerHTML, /MACHINE TOOLS/);

    // RETURN from Context goes to the same Return Channel scene.
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[7] }),
    });
    assert.match(screen.innerHTML, /RETURN CHANNEL/i);
    assertStableBank();

    // COMPARE with STEADY reports a wrong alignment; CYCLE lives only in Context.
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[3] }),
    });
    assert.match(screen.innerHTML, /blurred band|BLURRED BAND/i);
    assert.doesNotMatch(screen.innerHTML, /THREE MARKS \/ RECORDED/);

    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[6] }),
    });
    clickContextHotspot("pulse-cycle-selector");
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[7] }),
    });
    assert.match(screen.innerHTML, /RETURN CHANNEL/i);
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[3] }),
    });
    const mechanismSave = JSON.parse(
      storage.getItem("jihanki.game-engine.save.v1"),
    );
    assert.equal(
      mechanismSave.state.questProgress["quest-three-marks"].status,
      "complete",
      "the existing engine must persist Three Marks completion after THREE / REST",
    );
    assert.equal(
      mechanismSave.state.flags["three-pulse-cycle-selected"],
      true,
      "the existing engine must retain the selected THREE / REST cycle",
    );

    // PRESERVE uses only the visitor's Museum, and LOCATE uses the existing Memory Map.
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[5] }),
    });
    assert.deepEqual(museumCalls, ["photo-02"]);
    assert.equal(museumKept.has("photo-02"), true);
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[4] }),
    });
    assert.deepEqual(mapCalls, [
      ["render", "geography"],
      ["bind", "artifact-content"],
    ]);
    assert.equal(gameDialogs.at(-1).id, "cabinet-locate-map");

    // CONTEXT opens the personal utilities; RETURN unwinds Notebook → Context → scene.
    bank.dispatch("click", {
      target: makeTarget({ "[data-game-control]": bank.buttons[6] }),
    });
    assert.match(screen.innerHTML, /POCKET/);
    assert.match(screen.innerHTML, /FIELD NOTEBOOK/);
    assert.match(screen.innerHTML, /SAVE \/ STATUS/);
    const notebookCard = new FakeElement("notebook-card");
    notebookCard.dataset.gamePanel = "notebook";
    screen.dispatch("click", {
      target: makeTarget({ "[data-game-panel]": notebookCard }),
    });
    assert.match(screen.innerHTML, /data-game-impression-form/);
    assert.match(screen.innerHTML, /maxlength="500"/);
    assert.doesNotMatch(
      screen.innerHTML,
      /VISITOR-WRITTEN IMPRESSIONS ARE NOT AVAILABLE/,
    );

    const textarea = {
      value: "  A quiet pause beside the return pipe.  ",
      focus() {},
    };
    const form = {
      querySelector(selector) {
        return selector === '[name="impression"]' ? textarea : null;
      },
    };
    const submitted = screen.dispatch("submit", {
      target: makeTarget({ "[data-game-impression-form]": form }),
    });
    assert.equal(submitted.defaultPrevented, true);
    assert.match(screen.innerHTML, /A quiet pause beside the return pipe\./);
    assert.match(screen.innerHTML, /data-game-impression-form/);

    const saved = JSON.parse(storage.getItem("jihanki.game-engine.save.v1"));
    const impression = saved.state.notebookEntries.find(
      (entry) => entry.kind === "visitor-impression",
    );
    assert.ok(impression, "the active CRT host must reach the new engine API");
    assert.equal(impression.truthLayer, "interpretive");
    assert.equal(impression.text, "A quiet pause beside the return pipe.");
    assert.deepEqual(impression.sourceRecordIds, []);
    assert.equal(
      storage.getItem("jihanki.collection.v1"),
      "archive-collection-untouched",
    );
    assert.equal(
      storage.getItem("jihanki.receipts.v1"),
      "archive-receipts-untouched",
    );
    assert.equal(
      storage.getItem("jihanki.machine.v1"),
      "machine-state-untouched",
    );

    const notebookEscape = document.dispatch("keydown", { key: "Escape" });
    assert.equal(notebookEscape.defaultPrevented, true);
    assert.match(screen.innerHTML, /MACHINE \/ CONTEXT/i);
    assert.equal(
      notebookCard.focused,
      true,
      "Escape must restore focus to the Notebook opener",
    );
    assert.equal(currentView, "game");
    assert.equal(exitCalls, 0, "Escape from Notebook must not leave game mode");

    const contextEscape = document.dispatch("keydown", { key: "Escape" });
    assert.equal(contextEscape.defaultPrevented, true);
    assert.match(screen.innerHTML, /RETURN CHANNEL/i);
    assert.equal(
      bank.buttons[6].focused,
      true,
      "Escape must restore focus to the Context action",
    );
    assert.equal(currentView, "game");
    assert.equal(
      exitCalls,
      0,
      "Escape from Context must unwind to the scene root",
    );

    for (const [panelName, panelPattern] of [
      ["pocket", /POCKET/],
      ["status", /SAVE \/ STATUS/],
    ]) {
      bank.buttons[6].focused = false;
      bank.dispatch("click", {
        target: makeTarget({ "[data-game-control]": bank.buttons[6] }),
      });
      assert.match(screen.innerHTML, /MACHINE \/ CONTEXT/i);
      const opener = new FakeElement("open-" + panelName);
      opener.dataset.gamePanel = panelName;
      screen.dispatch("click", {
        target: makeTarget({ "[data-game-panel]": opener }),
      });
      assert.match(screen.innerHTML, panelPattern);
      const panelReturn = document.dispatch("keydown", { key: "Escape" });
      assert.equal(panelReturn.defaultPrevented, true);
      assert.match(screen.innerHTML, /MACHINE \/ CONTEXT/i);
      assert.equal(
        opener.focused,
        true,
        "Escape must restore the in-CRT card that opened " + panelName,
      );
      const sceneReturn = document.dispatch("keydown", { key: "Escape" });
      assert.equal(sceneReturn.defaultPrevented, true);
      assert.match(screen.innerHTML, /RETURN CHANNEL/i);
      assert.equal(bank.buttons[6].focused, true);
      assert.equal(exitCalls, 0);
    }

    const saveBeforeExit = storage.getItem("jihanki.game-engine.save.v1");

    // Maintenance keeps ownership of physical HOME; the game host must not intercept it.
    maintenanceActive = true;
    const duringMaintenance = elements["home-button"].click();
    assert.equal(duringMaintenance.defaultPrevented, false);
    assert.equal(exitCalls, 0);
    assert.equal(currentView, "game");
    assert.equal(bank.hidden, false);

    // A pending archive transaction rejects HOME without closing the current game/record context.
    maintenanceActive = false;
    pendingTransaction = true;
    const blockedHome = elements["home-button"].click();
    assert.equal(blockedHome.defaultPrevented, true);
    assert.equal(exitCalls, 1);
    assert.equal(currentView, "game");
    assert.equal(bank.hidden, false);
    assert.match(
      elements["machine-announcer"].textContent,
      /PENDING ARCHIVE TRANSACTION/,
    );

    // Once the transaction is clear, physical HOME exits to JIHANKI's own home renderer.
    pendingTransaction = false;
    const acceptedHome = elements["home-button"].click();
    assert.equal(acceptedHome.defaultPrevented, true);
    assert.equal(exitCalls, 2);
    assert.equal(currentView, "home");
    assert.equal(bank.hidden, true);
    assert.match(elements["screen-content"].innerHTML, /JIHANKI HOME/);
    assert.match(
      elements["machine-announcer"].textContent,
      /PROGRESS SAVED/,
      "HOME may claim success only when the engine reports writable persistent storage",
    );
    assert.equal(products.buttons[0].productLabel.textContent, "VIDEO");
    assert.equal(products.buttons[0].dataset.gameHotspot, undefined);
    assert.equal(
      products.buttons[0].getAttribute("aria-label"),
      "VIDEO — Browse video archive",
      "outside game mode the original archive category label and accessible name return",
    );
    assert.equal(
      storage.getItem("jihanki.game-engine.save.v1"),
      saveBeforeExit,
      "leaving game mode must preserve the existing game save",
    );

    // Contextual re-entry resumes the same game engine; Escape uses the same machine exit.
    elements["artifact-content"].dispatch("click", {
      target: makeTarget({
        "[data-game-trace-action]": Object.assign(follow, {
          dataset: { gameTraceAction: "follow" },
        }),
      }),
    });
    assert.match(elements["screen-content"].innerHTML, /CABINET YARD/i);
    persistenceStatus.available = false;
    const escaped = document.dispatch("keydown", { key: "Escape" });
    assert.equal(escaped.defaultPrevented, true);
    assert.equal(exitCalls, 3);
    assert.equal(currentView, "home");
    assert.equal(bank.hidden, true);
    assert.match(
      elements["machine-announcer"].textContent,
      /SAVE UNAVAILABLE.*MAY NOT SURVIVE RELOAD/,
      "volatile in-memory state must never be described as durably saved",
    );
    assert.equal(
      storage.getItem("jihanki.game-engine.save.v1"),
      saveBeforeExit,
    );

    // A future-version read-only save is a distinct warning, not an unavailable-storage claim.
    elements["artifact-content"].dispatch("click", {
      target: makeTarget({
        "[data-game-trace-action]": Object.assign(follow, {
          dataset: { gameTraceAction: "follow" },
        }),
      }),
    });
    persistenceStatus.available = true;
    persistenceStatus.readOnly = true;
    const readOnlyHome = elements["home-button"].click();
    assert.equal(readOnlyHome.defaultPrevented, true);
    assert.equal(exitCalls, 4);
    assert.equal(currentView, "home");
    assert.match(
      elements["machine-announcer"].textContent,
      /SAVE IS READ-ONLY.*EXISTING DATA WAS PRESERVED/,
    );
    assert.equal(
      storage.getItem("jihanki.game-engine.save.v1"),
      saveBeforeExit,
      "read-only exit must preserve the existing save envelope",
    );
  } finally {
    restore.reverse().forEach((undo) => undo());
  }
});

test("the CRT exposes current Three Marks mechanism state and explicit missing-step feedback", async () => {
  const host = await readFile(
    new URL("../js/game/cabinet-host.mjs", import.meta.url),
    "utf8",
  );
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  assert.ok(host.includes("function X(e)"));
  assert.match(host, /SLIP/);
  assert.match(host, /MARKS INSPECTED/);
  assert.ok(host.includes("3 PULSES / PAUSE"));
  assert.match(host, /VIBRATING/);
  assert.match(host, /NOT READY TO COMPARE/);
  assert.match(host, /seat the Carbon Slip in the slot/);
  assert.match(host, /operate the cooling relay until it is vibrating/);
  assert.match(
    world.quests.find((quest) => quest.id === "quest-three-marks").notes,
    /LISTEN records selection of the written\/visual clue, not proof of audible playback/i,
  );
});

test("the production game engine rechecks the live relay state before comparison", async () => {
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const storage = memoryStorage();
  const api = await loadProductionEngine(storage);
  const engine = api.create({ world, storage });

  assert.equal(engine.collect("obj-carbon-slip").accepted, true);
  assert.equal(engine.performAction("service-seam").accepted, true);
  assert.equal(engine.performAction("relay-plate").accepted, true);
  assert.equal(engine.performAction("return-pipe").accepted, true);
  assert.equal(engine.useObject("obj-carbon-slip", "slip-slot").accepted, true);
  assert.equal(engine.performAction("cooling-switch").accepted, true);
  assert.equal(engine.getSnapshot().flags["cooling-relay-on"], true);
  assert.equal(engine.performAction("pulse-cycle-selector").accepted, true);

  assert.equal(engine.performAction("cooling-switch").accepted, true);
  assert.equal(engine.getSnapshot().flags["cooling-relay-on"], false);
  const blocked = engine.performAction("three-cut-marks");
  assert.equal(blocked.accepted, false);
  assert.equal(blocked.reason, "quest-conditions-not-met");

  assert.equal(engine.performAction("cooling-switch").accepted, true);
  assert.equal(engine.getSnapshot().flags["cooling-relay-on"], true);
  const completed = engine.performAction("three-cut-marks");
  assert.equal(completed.accepted, true);
  assert.equal(
    engine
      .getSnapshot()
      .quests.find((quest) => quest.id === "quest-three-marks").progress.status,
    "complete",
  );
});

test("the CRT is a trace reader and leaves scene-specific actions on the physical cabinet", async () => {
  const host = await readFile(
    new URL("../js/game/cabinet-host.mjs", import.meta.url),
    "utf8",
  );
  assert.match(host, /crt-game-orientation-visible/);
  assert.match(host, /A2 and A3 \/ Expanded scene reader/);
  assert.match(host, /aria-label="Machine notice ticker"/);
  assert.doesNotMatch(host, /A4 \/ MACHINE NOTICE|crt-game-notice-label/);
  assert.match(host, /resolveCabinetTraceActions/);
  assert.match(host, /function he\(/);
  assert.match(host, /m = document\.getElementById\("home-button"\)/);
  assert.match(host, /m\s*&&\s*m\.addEventListener\(\s*"click"/);
  assert.doesNotMatch(
    host,
    /crt-game-trace-rail|crt-game-next-action|crt-game-actions-zone/,
  );
  assert.doesNotMatch(host, /openArchiveEndpoint|crt-game-next-trigger/);
  assert.match(host, /resolveCabinetTraceSymbol/);
  assert.match(host, /crt-game-notice-track/);
  assert.match(
    host,
    /crt-game-notice" tabindex="0" role="status" aria-live="polite"/,
  );
  assert.match(host, /crt-game-reader/);
  assert.match(
    host,
    /function _\(e\)[\s\S]*?\.crt-game-notice-copy[\s\S]*?e\.title = O/,
    "the Cabinet Host owns the live notice ticker projection",
  );
  assert.match(
    host,
    /window\.addEventListener\("jihanki:machine-notice",\s*\(e\)\s*=>\s*\{[\s\S]*?_\(t\)/,
    "the machine notice event is forwarded into the host-owned ticker",
  );
  const css = await readFile(
    new URL("../css/crt-game.css", import.meta.url),
    "utf8",
  );
  assert.match(css, /grid-template-rows:\s*24px\s+minmax\(0,\s*1fr\)/);
  assert.match(
    css,
    /\.crt-game-reader\s*\{[^}]*grid-template-rows:\s*minmax\(0,\s*1fr\)\s+24px/s,
  );
  assert.match(css, /crt-notice-marquee/);
  assert.match(
    css,
    /#screen-content \.crt-game\s*\{[^}]*overflow:\s*hidden auto/s,
    "the CRT shell owns vertical scrolling for the active scene and panels",
  );
  assert.doesNotMatch(host, /crt-game-notice-panel/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test("game action verbs are separate captions, leaving the round buttons icon-only", async () => {
  const [html, host, styles] = await Promise.all([
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../js/game/cabinet-host.mjs", import.meta.url), "utf8"),
    readFile(new URL("../css/crt-game.css", import.meta.url), "utf8"),
  ]);
  assert.equal((html.match(/class="game-action-caption"/g) || []).length, 8);
  assert.match(host, /data-game-action-caption=/);
  assert.match(styles, /\.game-action-verb\s*\{\s*display:\s*none/s);
  assert.match(styles, /\.game-action-caption/);
});

test("scene trace actions are mapped to the eight cabinet bays while fixed round captions remain in place", async () => {
  const [host, html, shell, actionStyles] = await Promise.all([
    readFile(new URL("../js/game/cabinet-host.mjs", import.meta.url), "utf8"),
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../css/machine-shell.css", import.meta.url), "utf8"),
    readFile(new URL("../css/crt-game.css", import.meta.url), "utf8"),
  ]);
  assert.ok(host.includes("resolveCabinetTraceActions"));
  assert.ok(host.includes("d.addEventListener"));
  assert.ok(host.includes("function Ee(e)"));
  assert.ok(host.includes("RETURN TO YOUR TRACE"));
  assert.match(host, /resolveCabinetTraceLabel as i/);
  assert.match(host, /resolveCabinetTraceSymbol as s/);
  const {
    resolveCabinetTraceActions,
    resolveCabinetTraceLabel,
    resolveCabinetTraceSymbol,
  } = await import("../js/game/action-map.mjs");
  const trace = resolveCabinetTraceActions({
    spots: [
      { id: "later", traceOrder: 2, shortLabel: "Later", symbol: "↗" },
      { id: "first", traceOrder: 0, shortLabel: "First", symbol: "↩" },
      { id: "middle", traceOrder: 1, shortLabel: "Middle", symbol: "" },
    ],
  });
  assert.deepEqual(
    trace.map((spot) => spot.id),
    ["first", "middle", "later"],
  );
  assert.equal(resolveCabinetTraceLabel(trace[0]), "FIRST");
  assert.equal(resolveCabinetTraceSymbol(trace[0]), "↩");
  assert.doesNotMatch(
    host,
    /crt-game-trace-rail|crt-game-next-action|crt-game-actions-zone/,
  );
  assert.ok(shell.includes('#products[data-game-mode="true"]'));
  assert.equal(html.split('data-game-action-caption="button_').length - 1, 8);
  assert.ok(actionStyles.includes("#game-action-buttons .game-action-caption"));
  assert.equal(html.split('data-game-control="button_').length - 1, 8);
});

test("CRT status keeps A4 inside the integrated reader frame and omits duplicate physical control labels", async () => {
  const [host, machine, styles] = await Promise.all([
    readFile(new URL("../js/game/cabinet-host.mjs", import.meta.url), "utf8"),
    readFile(new URL("../js/machine.js", import.meta.url), "utf8"),
    readFile(new URL("../css/crt-game.css", import.meta.url), "utf8"),
  ]);
  assert.match(host, /aria-label="Machine notice ticker"/);
  assert.doesNotMatch(host, /A4 \/ MACHINE NOTICE|crt-game-notice-label/);
  assert.match(host, /crt-game-notice-track/);
  assert.match(
    host,
    /crt-game-notice" tabindex="0" role="status" aria-live="polite"/,
  );
  assert.doesNotMatch(host, /crt-game-notice-panel/);
  assert.match(host, /<section class="crt-game-reader"/);
  assert.ok(
    host.indexOf('class="crt-game-main"') <
      host.indexOf('class="crt-game-status"'),
  );
  assert.match(machine, /e\?\.querySelector\("\.crt-game-scene"\)/);
  assert.match(machine, /new window\.CustomEvent\("jihanki:machine-notice"/);
  assert.match(machine, /jihanki:machine-notice/);
  assert.match(styles, /\.crt-game-reader/);
  assert.match(
    styles,
    /\.crt-game-status\s*\{[^}]*grid-template-rows:\s*minmax\(0,\s*1fr\)/s,
  );
  assert.match(styles, /\.crt-game-status\s*\{[^}]*height:\s*24px/s);
  assert.doesNotMatch(
    host,
    /crt-game-footnote|crt-game-exit-hint|HOME \/ EXIT/,
  );
  assert.match(styles, /\.crt-game-controls-hint\s*\{\s*display:\s*none/s);
  assert.match(
    styles,
    /\.crt-game-scene\s+\.crt-game-notice\.is-scrolling\s+\.crt-game-notice-track/,
  );
  assert.match(styles, /crt-notice-marquee/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
});

test("Memory Weave exposes all documentary and relationship entries in its eight trace slots", async () => {
  const host = await readFile(
    new URL("../js/game/cabinet-host.mjs", import.meta.url),
    "utf8",
  );
  const actionMap = await readFile(
    new URL("../js/game/action-map.mjs", import.meta.url),
    "utf8",
  );
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const ids = world.scenes
    .find((scene) => scene.id === "memory-weave")
    .spots.map((spot) => spot.id);
  assert.deepEqual(ids, [
    "thread-photo-portal",
    "thread-photo-interior",
    "thread-diary",
    "thread-bell",
    "thread-work",
    "connect-tunnel-views",
    "connect-field-work",
    "return-from-memory-weave",
  ]);
  assert.doesNotMatch(actionMap, /SCENE_TRACE_ACTION_PRIORITY/);
  assert.match(actionMap, /Number\.isInteger\(e\?\.traceOrder\)/);
  assert.match(host, /resolveCabinetTraceActions/);
  assert.ok(
    world.scenes
      .find((scene) => scene.id === "memory-weave")
      .spots.every(
        (spot) =>
          Number.isInteger(spot.traceOrder) &&
          typeof spot.shortLabel === "string",
      ),
  );
  assert.match(host, /data-game-hotspot/);
  assert.match(host, /function Ee\(e\)/);
  assert.match(host, /Ee\(a\.dataset\.gameHotspot\)/);
  assert.doesNotMatch(host, /openArchiveEndpoint/);
});

test("Context utility cards stay in document flow above the scene-specific machine tools", async () => {
  const host = await readFile(
    new URL("../js/game/cabinet-host.mjs", import.meta.url),
    "utf8",
  );
  const css = await readFile(
    new URL("../css/crt-game.css", import.meta.url),
    "utf8",
  );
  assert.match(host, /class="crt-game-context-utilities"/);
  assert.match(
    css,
    /#screen-content \.crt-game-context-utilities,[\s\S]*display: grid/,
  );
  assert.doesNotMatch(
    css,
    /#screen-content \.crt-game-context-utilities\s*\{[^}]*position:\s*absolute/,
    "the Context utility grid must not inherit the legacy floating utility panel layout",
  );
});

test("physical bays show scene actions only during gameplay and restore archive categories after exit", async () => {
  const [host, html, css] = await Promise.all([
    readFile(new URL("../js/game/cabinet-host.mjs", import.meta.url), "utf8"),
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../css/machine-shell.css", import.meta.url), "utf8"),
  ]);
  assert.match(host, /resolveCabinetTraceActions/);
  assert.match(host, /data-game-hotspot/);
  assert.match(host, /RETURN TO YOUR TRACE/);
  assert.equal((html.match(/class="product-label"/g) || []).length, 8);
  assert.equal(html.split('data-game-action-caption="button_').length - 1, 8);
  assert.match(css, /#products\[data-game-mode="true"\]/);
  assert.match(css, /\.product-label/);
});

test("Sound Lab uses a full-viewport machine workspace and exits through the artifact close control", async () => {
  const [html, machine, artifactCss, wideCss, soundCss] = await Promise.all([
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../js/machine.js", import.meta.url), "utf8"),
    readFile(new URL("../css/artifact.css", import.meta.url), "utf8"),
    readFile(new URL("../css/artifact-wide.css", import.meta.url), "utf8"),
    readFile(new URL("../css/sound-lab.css", import.meta.url), "utf8"),
  ]);
  assert.doesNotMatch(html, /artifact-width-toggle/);
  assert.doesNotMatch(
    machine,
    /artifactWidthToggle|ARTIFACT_WIDTH_MODE_KEY|setArtifactWideMode/,
  );
  assert.ok(artifactCss.includes("width: min(1240px, 100vw - 48px)"));
  assert.doesNotMatch(wideCss, /artifact-window--wide|artifact-width-toggle/);
  assert.match(
    soundCss,
    /#artifact:has\(\.sound-installation\)\s*\{[^}]*justify-content: stretch;[^}]*align-items: stretch;[^}]*padding: 0;/s,
  );
  assert.match(
    soundCss,
    /#artifact:has\(\.sound-installation\) \.artifact-window\s*\{[^}]*width: 100%;[^}]*max-width: none;[^}]*height: 100dvh;[^}]*max-height: 100dvh;/s,
  );
  assert.match(
    soundCss,
    /@media \(width<=760px\)[\s\S]*?#artifact:has\(\.sound-installation\) \.artifact-window\s*\{[^}]*width: 100%;[^}]*height: 100dvh;[^}]*max-height: 100dvh;/s,
  );
  assert.doesNotMatch(soundCss, /width: min\(1240px, calc\(100vw - 48px\)\)/);
  assert.doesNotMatch(soundCss, /height: (?:90|92)dvh;/);
  assert.ok(soundCss.includes("overflow: hidden auto;"));
  const soundOverlay =
    soundCss.match(
      /#artifact:has\(\.sound-installation\)\s*\{([^}]+)\}/,
    )?.[1] || "";
  assert.match(
    soundOverlay,
    /background:\s*0 0/,
    "the full-screen Sound Lab artifact shell remains transparent",
  );
  assert.match(
    soundCss,
    /body\.sound-lab-open #viewport,[\s\S]*?#viewport \*\s*\{[^}]*pointer-events: none !important;/,
  );
  assert.doesNotMatch(soundCss, /#home-button\.sound-lab-home-action/);
  assert.doesNotMatch(
    machine,
    /soundLabHomeControlSnapshot|toolbar\.insertBefore\(home/,
  );
  assert.match(
    machine,
    /function D\(e\)\s*\{\s*document\.body\.classList\.toggle\("sound-lab-open", Boolean\(e\)\)/,
  );
  assert.match(
    machine,
    /document\.body\.classList\.toggle\("sound-lab-open", Boolean\(e\)\)/,
  );
  assert.match(machine, /D\(!1\);[\s\S]*?JIHANKI_SOUNDSCAPE\.dispose/);
  assert.match(machine, /D\(!0\)[\s\S]*?suppressForPanel/);
  const soundLabEntry =
    machine.match(/function ne\(\)\s*\{([\s\S]*?)\n  \}/)?.[1] || "";
  assert.ok(soundLabEntry, "Sound Lab entry function must remain present");
  assert.doesNotMatch(
    soundLabEntry,
    /suppressForPanel\(\s*"artifact-panel",\s*!1\s*\)/,
    "Sound Lab entry must not release ambient suppression before the workspace closes",
  );
  assert.match(
    machine,
    /suppressForPanel\("artifact-panel", !0\);\s*\(window\.JIHANKI_ARTIFACT_WINDOW\.isOpen\(\)/,
    "archive players suppress ambient audio as soon as their panel opens",
  );
  assert.match(html, /id="artifact-close"[\s\S]*?aria-label="Close"/);
  assert.ok(
    soundCss.includes("#artifact:has(.sound-installation) .artifact-window"),
  );
});

test("Sound Lab is a full-viewport close-only workspace with inert cabinet background", async () => {
  const [machine, soundCss, artifactCss] = await Promise.all([
    readFile(new URL("../js/machine.js", import.meta.url), "utf8"),
    readFile(new URL("../css/sound-lab.css", import.meta.url), "utf8"),
    readFile(new URL("../css/artifact.css", import.meta.url), "utf8"),
  ]);
  assert.match(machine, /function D\(e\)\s*\{/);
  assert.match(machine, /D\(!0\)/);
  assert.match(machine, /D\(!1\)/);
  assert.match(
    soundCss,
    /#artifact:has\(\.sound-installation\) \.artifact-window\s*\{[^}]*width: 100%;[^}]*max-width: none;[^}]*height: 100dvh;[^}]*max-height: 100dvh;/s,
  );
  assert.doesNotMatch(soundCss, /height: (?:90|92)dvh;/);
  assert.match(
    soundCss,
    /body\.sound-lab-open #viewport,[\s\S]*?pointer-events: none !important/,
  );
  assert.match(artifactCss, /#artifact-close/);
});

test("Sound Lab remains behind the physical SOUND slot and uses a distinct workspace heading", async () => {
  const [machine, soundscape] = await Promise.all([
    readFile(new URL("../js/machine.js", import.meta.url), "utf8"),
    readFile(new URL("../js/soundscape.js", import.meta.url), "utf8"),
  ]);
  assert.ok(machine.includes('"sound" === t ? ne() : re(t)'));
  assert.match(
    machine,
    /function ne\(\)[\s\S]*?JIHANKI_SOUNDSCAPE\.render\(\)[\s\S]*?JIHANKI_SOUNDSCAPE\.bind/,
  );
  assert.match(
    machine,
    /function ne\(\)[\s\S]*?G\("ACOUSTIC FIELD", window\.JIHANKI_SOUNDSCAPE\.render\(\)/,
  );
  assert.match(soundscape, /SOUND LAB/);
  assert.match(machine, /class="home-audio-icon"/);
  assert.match(machine, /home-audio-muted-mark/);
});
