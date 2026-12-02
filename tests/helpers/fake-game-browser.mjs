const BUTTON_IDS = new Set([
  "begin-game",
  "return-cabinet",
  "wait-action",
  "mute-toggle",
  "motion-toggle",
  "inventory-toggle",
  "notebook-toggle",
  "export-save",
  "import-save",
  "reset-save",
  "record-close",
]);

const ELEMENT_IDS = [
  "start-screen",
  "begin-game",
  "game-interface",
  "scene-stage",
  "scene-art",
  "hotspot-layer",
  "scene-title",
  "scene-subtitle",
  "scene-description",
  "scene-layer-label",
  "interaction-message",
  "quest-status",
  "return-cabinet",
  "wait-action",
  "mute-toggle",
  "motion-toggle",
  "inventory-toggle",
  "notebook-toggle",
  "inventory-panel",
  "notebook-panel",
  "inventory-list",
  "notebook-list",
  "inventory-count",
  "notebook-count",
  "field-note-form",
  "field-note",
  "export-save",
  "import-save",
  "import-file",
  "reset-save",
  "record-overlay",
  "record-panel-body",
  "record-close",
];

let appImportSequence = 0;

class FakeClassList {
  constructor(owner) {
    this.owner = owner;
  }
  values() {
    return new Set(
      String(this.owner.className || "")
        .split(/\s+/)
        .filter(Boolean),
    );
  }
  add(...names) {
    const values = this.values();
    names.forEach((name) => values.add(name));
    this.owner.className = [...values].join(" ");
  }
  remove(...names) {
    const values = this.values();
    names.forEach((name) => values.delete(name));
    this.owner.className = [...values].join(" ");
  }
  contains(name) {
    return this.values().has(name);
  }
  toggle(name, force) {
    const values = this.values();
    const shouldAdd = force === undefined ? !values.has(name) : Boolean(force);
    if (shouldAdd) values.add(name);
    else values.delete(name);
    this.owner.className = [...values].join(" ");
    return shouldAdd;
  }
}

function matches(node, selector) {
  if (selector === "button.game-hotspot") {
    return (
      node.tagName === "BUTTON" &&
      String(node.className).split(/\s+/).includes("game-hotspot")
    );
  }
  if (selector === "[data-close-panel]")
    return Object.prototype.hasOwnProperty.call(node.dataset, "closePanel");
  return false;
}

export class FakeElement {
  constructor(tagName = "div", ownerDocument = null) {
    this.tagName = String(tagName).toUpperCase();
    this.ownerDocument = ownerDocument;
    this.parentElement = null;
    this.children = [];
    this.listeners = new Map();
    this.dataset = {};
    this.style = {};
    this.attributes = {};
    this.className = "";
    this.classList = new FakeClassList(this);
    this._textContent = "";
    this.hidden = false;
    this.value = "";
    this.files = [];
    this.disabled = false;
    this.type = "";
  }

  get textContent() {
    return (
      this._textContent +
      this.children.map((child) => child.textContent).join("")
    );
  }

  set textContent(value) {
    this._textContent = String(value ?? "");
    for (const child of this.children) child.parentElement = null;
    this.children = [];
  }

  append(...nodes) {
    for (const node of nodes) {
      if (node == null) continue;
      if (typeof node === "string") {
        this._textContent += node;
        continue;
      }
      node.parentElement = this;
      this.children.push(node);
    }
  }

  appendChild(node) {
    this.append(node);
    return node;
  }

  replaceChildren(...nodes) {
    for (const child of this.children) child.parentElement = null;
    this._textContent = "";
    this.children = [];
    this.append(...nodes);
  }

  addEventListener(type, callback) {
    const list = this.listeners.get(type) || [];
    list.push(callback);
    this.listeners.set(type, list);
  }

  dispatch(type, fields = {}) {
    const event = {
      target: this,
      currentTarget: this,
      defaultPrevented: false,
      preventDefault() {
        this.defaultPrevented = true;
      },
      ...fields,
    };
    for (const callback of this.listeners.get(type) || []) callback(event);
    return event;
  }

  click() {
    return this.dispatch("click");
  }

  focus() {
    if (this.ownerDocument) this.ownerDocument.activeElement = this;
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
    if (name.startsWith("data-")) {
      const key = name
        .slice(5)
        .replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      this.dataset[key] = String(value);
    }
  }

  getAttribute(name) {
    return this.attributes[name] ?? null;
  }
  removeAttribute(name) {
    delete this.attributes[name];
  }

  querySelectorAll(selector) {
    const found = [];
    const visit = (parent) => {
      for (const child of parent.children) {
        if (matches(child, selector)) found.push(child);
        visit(child);
      }
    };
    visit(this);
    return found;
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }

  remove() {
    if (!this.parentElement) return;
    this.parentElement.children = this.parentElement.children.filter(
      (child) => child !== this,
    );
    this.parentElement = null;
  }
}

class FakeDocument {
  constructor() {
    this.listeners = new Map();
    this.body = new FakeElement("body", this);
    this.activeElement = this.body;
    this.elements = new Map();
    this.closePanelButtons = [];
  }

  createElement(tagName) {
    return new FakeElement(tagName, this);
  }

  querySelector(selector) {
    if (selector.startsWith("#"))
      return this.elements.get(selector.slice(1)) || null;
    return null;
  }

  querySelectorAll(selector) {
    if (selector === "[data-close-panel]")
      return this.closePanelButtons.slice();
    return [];
  }

  addEventListener(type, callback) {
    const list = this.listeners.get(type) || [];
    list.push(callback);
    this.listeners.set(type, list);
  }

  dispatch(type, fields = {}) {
    const event = {
      target: this.body,
      currentTarget: this,
      defaultPrevented: false,
      preventDefault() {
        this.defaultPrevented = true;
      },
      ...fields,
    };
    for (const callback of this.listeners.get(type) || []) callback(event);
    return event;
  }
}

function createStorage(initial = {}) {
  const values = new Map(
    Object.entries(initial).map(([key, value]) => [key, String(value)]),
  );
  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(String(key), String(value));
    },
    removeItem(key) {
      values.delete(String(key));
    },
    snapshot() {
      return Object.fromEntries(values);
    },
  };
}

function createAudioStub() {
  const audio = {
    muted: false,
    startCalls: 0,
    stopCalls: 0,
    states: [],
    cues: [],
    sequences: [],
    start() {
      audio.startCalls += 1;
    },
    stop() {
      audio.stopCalls += 1;
    },
    setState(state) {
      audio.states.push(state);
      return state;
    },
    toggleMute(force) {
      audio.muted = typeof force === "boolean" ? force : !audio.muted;
      return audio.muted;
    },
    isMuted() {
      return audio.muted;
    },
    sfx(name) {
      audio.cues.push(name);
    },
    eventSequence(names) {
      audio.sequences.push(names.slice());
    },
  };
  return audio;
}

export function createFakeGameBrowser({
  world,
  archive,
  storage = createStorage(),
}) {
  const document = new FakeDocument();
  for (const id of ELEMENT_IDS) {
    let tagName = BUTTON_IDS.has(id) ? "button" : "div";
    if (id === "field-note-form") tagName = "form";
    if (id === "field-note") tagName = "textarea";
    if (id === "import-file") tagName = "input";
    const element = new FakeElement(tagName, document);
    element.id = id;
    if (
      [
        "game-interface",
        "inventory-panel",
        "notebook-panel",
        "record-overlay",
        "import-file",
      ].includes(id)
    )
      element.hidden = true;
    if (id === "import-file") element.files = [];
    document.elements.set(id, element);
  }

  const inventoryClose = new FakeElement("button", document);
  inventoryClose.dataset.closePanel = "true";
  const notebookClose = new FakeElement("button", document);
  notebookClose.dataset.closePanel = "true";
  document.closePanelButtons.push(inventoryClose, notebookClose);

  const audio = createAudioStub();
  const window = {
    localStorage: storage,
    JIHANKI_ARCHIVE: archive,
    JIHANKI_AUDIO: audio,
    confirm: () => true,
    listeners: new Map(),
    addEventListener(type, callback) {
      const list = this.listeners.get(type) || [];
      list.push(callback);
      this.listeners.set(type, list);
    },
  };

  const previous = {
    window: Object.getOwnPropertyDescriptor(globalThis, "window"),
    document: Object.getOwnPropertyDescriptor(globalThis, "document"),
    fetch: Object.getOwnPropertyDescriptor(globalThis, "fetch"),
  };

  globalThis.window = window;
  globalThis.document = document;
  globalThis.fetch = async () => ({
    ok: true,
    status: 200,
    async json() {
      return structuredClone(world);
    },
  });

  function cleanup() {
    for (const key of ["window", "document", "fetch"]) {
      if (previous[key]) Object.defineProperty(globalThis, key, previous[key]);
      else delete globalThis[key];
    }
  }

  async function loadApp() {
    const url = new URL("../../js/game/app.mjs", import.meta.url);
    url.searchParams.set("qa-run", String(++appImportSequence));
    await import(url.href);
    await new Promise((resolve) => setImmediate(resolve));
  }

  return {
    window,
    document,
    elements: Object.fromEntries([...document.elements.entries()]),
    audio,
    storage,
    cleanup,
    loadApp,
  };
}

export { createStorage as createFakeStorage };
