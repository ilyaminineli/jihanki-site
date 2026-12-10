import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const source = await readFile(
  new URL("../js/boot-status.js", import.meta.url),
  "utf8",
);

function createRuntime({ homeVisible = false } = {}) {
  const windowListeners = new Map();
  const documentListeners = new Map();
  const homeNode = { textContent: "" };
  let artifactOpen = false;
  const document = {
    querySelector(selector) {
      if (selector === "#artifact.open") return artifactOpen ? {} : null;
      if (selector === "#screen-content .home-boot .boot-loading")
        return homeVisible ? homeNode : null;
      if (selector === ".artifact-title") return null;
      return null;
    },
    addEventListener(type, listener) {
      documentListeners.set(type, listener);
    },
  };
  const window = {
    addEventListener(type, listener) {
      windowListeners.set(type, listener);
    },
  };
  vm.runInNewContext(source, { window, document });
  return {
    api: window.JIHANKI_BOOT_STATUS,
    homeNode,
    windowListeners,
    documentListeners,
    setArtifactOpen(value) {
      artifactOpen = Boolean(value);
    },
    emit(type, detail = {}) {
      windowListeners.get("jihanki:event")?.({ detail: { type, detail } });
    },
    mediaEvent(type, media) {
      documentListeners.get(type)?.({ target: media });
    },
  };
}

test("boot status has multiple non-repeating start-up messages beyond the legacy slogans", () => {
  const runtime = createRuntime();
  runtime.emit("machine-booted", { items: 200 });
  const first = runtime.api.homeLine("NIGHT CIRCUIT / MEMORY SIGNALS ACTIVE");
  runtime.emit("machine-booted", { items: 200 });
  const second = runtime.api.homeLine("WE RECOGNISE YOUR ROUTE");
  assert.notEqual(first, second);
  assert.doesNotMatch(first + second, /NIGHT CIRCUIT|WE RECOGNISE YOUR ROUTE/);
});

test("the next home line reflects the last archive action and safely truncates user text", () => {
  const runtime = createRuntime();
  runtime.emit("category-opened", { category: "photo" });
  const category = runtime.api.homeLine();
  assert.match(category, /PHOTO/);

  runtime.api.signal("search", { query: "<script>alert(1)</script>" });
  const search = runtime.api.homeLine();
  assert.doesNotMatch(search, /<script|<\/script>/);
  assert.match(search, /SEARCH/);
});

test("a visible home status updates immediately but remains available for the next HOME render", () => {
  const runtime = createRuntime({ homeVisible: true });
  const line = runtime.api.signal("soundMuted");
  assert.equal(runtime.homeNode.textContent, line);
  assert.equal(runtime.api.homeLine(), line);
});

test("machine events route to distinct collection, credit, location and game messages", () => {
  const runtime = createRuntime();
  runtime.emit("coin-accepted", { credits: 3 });
  assert.match(runtime.api.homeLine(), /3/);

  runtime.emit("location-opened", { place: "KAWAGUCHIKO" });
  assert.match(runtime.api.homeLine(), /KAWAGUCHIKO/);

  runtime.emit("museum-opened", { tab: "SHELVES" });
  assert.match(runtime.api.homeLine(), /SHELVES/);

  runtime.emit("game-dialog-opened", { dialogId: "notebook-history" });
  assert.match(runtime.api.homeLine(), /GAME|NOTEBOOK|RECORD/);
});

test("real media play, pause and end actions each select a contextual message", () => {
  const runtime = createRuntime();
  const media = {
    tagName: "AUDIO",
    closest(selector) {
      if (selector === ".listening-room") return {};
      return null;
    },
  };
  runtime.mediaEvent("play", media);
  assert.match(runtime.api.homeLine(), /PLAYING|PLAYBACK|ARCHIVE/);
  runtime.mediaEvent("pause", media);
  assert.match(runtime.api.homeLine(), /PAUSED/);
  runtime.mediaEvent("ended", media);
  assert.match(runtime.api.homeLine(), /COMPLETE|END OF RECORDING/);
});

test("signals stay pending while the machine window covers the home CRT and flush when it closes", () => {
  const runtime = createRuntime({ homeVisible: true });
  runtime.setArtifactOpen(true);
  const line = runtime.api.signal("map");
  assert.notEqual(runtime.homeNode.textContent, line);
  runtime.api.flush();
  assert.notEqual(runtime.homeNode.textContent, line);
  runtime.setArtifactOpen(false);
  runtime.api.flush();
  assert.equal(runtime.homeNode.textContent, line);
});

test("operational status messages describe actions plainly", () => {
  const runtime = createRuntime();
  runtime.emit("coin-accepted", { credits: 2 });
  assert.match(runtime.api.homeLine(), /CREDIT|COIN/);

  runtime.emit("museum-opened", { tab: "SHELVES" });
  assert.match(runtime.api.homeLine(), /COLLECTION|SHELVES/);

  runtime.mediaEvent("pause", {
    tagName: "AUDIO",
    closest() {
      return null;
    },
  });
  assert.match(runtime.api.homeLine(), /PAUSED/);
});

test("game status names completed actions and preserves machine context", () => {
  const runtime = createRuntime();
  runtime.api.signal("gameAction", { action: "INSPECT OBJECT" });
  assert.match(runtime.api.homeLine(), /INSPECT OBJECT/);
  runtime.api.signal("gameExit");
  assert.match(runtime.api.homeLine(), /GAME CLOSED|JIHANKI HOME/);
});
