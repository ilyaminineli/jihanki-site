import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const rootUrl = new URL("../", import.meta.url);
async function readProjectFile(relativePath) {
  return readFile(new URL(relativePath, rootUrl), "utf8");
}

async function createArtifactWindow() {
  const attributes = new Map([
    ["aria-hidden", "true"],
    ["aria-label", "JIHANKI machine window"],
    ["aria-labelledby", "old-heading"],
  ]);
  let closeButton = null;
  let focusables = [];
  const root = {
    classList: {
      values: new Set(),
      add(value) {
        this.values.add(value);
      },
      remove(value) {
        this.values.delete(value);
      },
      contains(value) {
        return this.values.has(value);
      },
    },
    setAttribute(name, value) {
      attributes.set(name, String(value));
    },
    removeAttribute(name) {
      attributes.delete(name);
    },
    getAttribute(name) {
      return attributes.get(name) ?? null;
    },
    contains(element) {
      return element === this || element?.parent === this;
    },
    querySelectorAll() {
      return focusables;
    },
  };
  const document = {
    activeElement: null,
    getElementById(id) {
      return id === "artifact"
        ? root
        : id === "artifact-close"
          ? closeButton
          : null;
    },
  };
  function makeFocusable(name) {
    return {
      name,
      parent: root,
      isConnected: true,
      visibility: "visible",
      ariaHidden: null,
      inert: false,
      focusCalls: [],
      focus(options) {
        this.focusCalls.push(options ?? null);
        document.activeElement = this;
      },
      getClientRects() {
        return [{ width: 20, height: 20 }];
      },
      getAttribute(attribute) {
        return attribute === "aria-hidden" ? this.ariaHidden : null;
      },
      closest(selector) {
        return selector === "[inert]" && this.inert ? root : null;
      },
    };
  }
  const opener = makeFocusable("opener");
  const first = makeFocusable("first");
  const last = makeFocusable("last");
  closeButton = makeFocusable("close");
  focusables = [first, last];
  document.activeElement = opener;
  const window = {};
  const context = {
    window,
    document,
    getComputedStyle(element) {
      return { visibility: element.visibility };
    },
  };
  const source = await readProjectFile("js/machine/artifact-window.js");
  vm.runInNewContext(source, context, { filename: "artifact-window.js" });
  return {
    api: window.JIHANKI_ARTIFACT_WINDOW,
    root,
    document,
    opener,
    first,
    last,
    closeButton,
    focusables,
  };
}

test("open owns visibility and accessible naming while initial focus goes to Close", async () => {
  const f = await createArtifactWindow();
  f.api.captureReturnFocus(f.opener);
  f.api.open({ label: "ARCHIVE SEARCH" });
  assert.equal(f.api.isOpen(), true);
  assert.equal(f.root.getAttribute("aria-hidden"), "false");
  assert.equal(f.root.getAttribute("aria-label"), "ARCHIVE SEARCH");
  assert.equal(f.root.getAttribute("aria-labelledby"), null);
  assert.equal(f.api.focusInitial(), true);
  assert.equal(f.document.activeElement, f.closeButton);
  assert.equal(f.closeButton.focusCalls.at(-1)?.preventScroll, true);
});

test("record open preserves the current accessible label unless a new panel label is supplied", async () => {
  const f = await createArtifactWindow();
  f.root.setAttribute("aria-label", "A custom current label");
  f.api.open();
  assert.equal(f.root.getAttribute("aria-label"), "A custom current label");
  assert.equal(f.root.getAttribute("aria-labelledby"), "old-heading");
  f.api.open({ label: "My Collection" });
  assert.equal(f.root.getAttribute("aria-label"), "My Collection");
  assert.equal(f.root.getAttribute("aria-labelledby"), null);
});

test("close returns the exact connected opener and restoration uses preventScroll", async () => {
  const f = await createArtifactWindow();
  f.api.captureReturnFocus(f.opener);
  f.api.open({ label: "ARCHIVE SEARCH" });
  const result = f.api.close();
  assert.equal(result.wasOpen, true);
  assert.equal(result.returnFocus, f.opener);
  assert.equal(f.api.isOpen(), false);
  assert.equal(f.root.getAttribute("aria-hidden"), "true");
  assert.equal(f.root.getAttribute("aria-label"), "JIHANKI machine window");
  assert.equal(f.root.getAttribute("aria-labelledby"), null);
  assert.equal(f.api.restoreFocus(result.returnFocus), true);
  assert.equal(f.document.activeElement, f.opener);
  assert.equal(f.opener.focusCalls.at(-1)?.preventScroll, true);
});

test("a detached opener is not restored", async () => {
  const f = await createArtifactWindow();
  f.api.captureReturnFocus(f.opener);
  f.api.open();
  const result = f.api.close();
  f.opener.isConnected = false;
  assert.equal(f.api.restoreFocus(result.returnFocus), false);
  assert.equal(f.document.activeElement, f.opener);
});

test("Tab wraps at the first or last focusable element and Escape delegates to machine close", async () => {
  const f = await createArtifactWindow();
  f.api.open();
  let prevented = 0;
  const forward = {
    key: "Tab",
    shiftKey: false,
    preventDefault() {
      prevented += 1;
    },
  };
  f.document.activeElement = f.last;
  assert.equal(
    f.api.handleKeydown(forward, () => {}),
    true,
  );
  assert.equal(f.document.activeElement, f.first);
  f.document.activeElement = f.first;
  assert.equal(
    f.api.handleKeydown({ ...forward, shiftKey: true }, () => {}),
    true,
  );
  assert.equal(f.document.activeElement, f.last);
  f.document.activeElement = f.first;
  assert.equal(
    f.api.handleKeydown(forward, () => {}),
    false,
  );
  assert.equal(prevented, 2);
  let escapes = 0;
  assert.equal(
    f.api.handleKeydown({ key: "Escape" }, () => {
      escapes += 1;
    }),
    true,
  );
  assert.equal(escapes, 1);
  f.api.close();
  assert.equal(
    f.api.handleKeydown({ key: "Escape" }, () => {
      escapes += 1;
    }),
    false,
  );
  assert.equal(escapes, 1);
});

test("Tab ignores hidden and inert descendants", async () => {
  const f = await createArtifactWindow();
  const hidden = {
    ...f.first,
    visibility: "hidden",
    focusCalls: [],
    focus() {},
  };
  const inert = { ...f.last, inert: true, focusCalls: [], focus() {} };
  f.focusables.splice(0, f.focusables.length, hidden, inert);
  f.api.open();
  f.document.activeElement = f.opener;
  let prevented = 0;
  assert.equal(
    f.api.handleKeydown({
      key: "Tab",
      shiftKey: false,
      preventDefault() {
        prevented += 1;
      },
    }),
    false,
  );
  assert.equal(prevented, 0);
});

test("machine delegates artifact DOM lifecycle but keeps audio and overlay decisions", async () => {
  const machine = await readProjectFile("js/machine.js");
  assert.match(machine, /JIHANKI_ARTIFACT_WINDOW\.open\(\{ label: e \}\)/);
  assert.match(
    machine,
    /JIHANKI_ARTIFACT_WINDOW\.captureReturnFocus\(document\.activeElement\)/,
  );
  assert.match(machine, /JIHANKI_ARTIFACT_WINDOW\.close\(\)/);
  assert.match(
    machine,
    /JIHANKI_ARTIFACT_WINDOW\.restoreFocus\(focusReturn\.returnFocus\)/,
  );
  assert.match(machine, /JIHANKI_ARTIFACT_WINDOW\.handleKeydown\(e, se\)/);
  assert.match(machine, /JIHANKI_ARTIFACT_WINDOW\.setReturnFocus\(s\)/);
  assert.match(
    machine,
    /JIHANKI_AUDIO\.suppressForPanel\("artifact-panel", !0\)/,
  );
  assert.match(
    machine,
    /JIHANKI_AUDIO\.suppressForPanel\("artifact-panel", !1\)/,
  );
  assert.match(machine, /JIHANKI_AUDIO\.clearMedia\(a\)/);
  assert.match(machine, /JIHANKI_AUDIO\.setState\(r \|\| P\(\)\)/);
  assert.match(machine, /JIHANKI_AUDIO\?\.start\?\.\(\)/);
  assert.match(machine, /M\("OPEN_PANEL"/);
  assert.match(machine, /M\("CLOSE_OVERLAY"\)/);
  assert.doesNotMatch(
    machine,
    /t\.classList\.(?:add|remove|contains)\("open"\)/,
  );
  assert.doesNotMatch(
    machine,
    /setAttribute\("aria-hidden", "(?:true|false)"\)/,
  );
  assert.doesNotMatch(machine, /removeAttribute\("aria-labelledby"\)/);
  assert.doesNotMatch(machine, /T\.focus\(/);
});
