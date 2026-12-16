import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const root = new URL("../", import.meta.url);

async function readProjectFile(relativePath) {
  return readFile(new URL(relativePath, root), "utf8");
}

function measurementBlock(source, name) {
  const selector = "#game-action-" + name.slice(-1);
  return rule(source, selector);
}

function px(block, property) {
  const match = block.match(
    new RegExp("(?:^|\\n)\\s*" + property + ":\\s*([0-9.]+)px\\s*;"),
  );
  assert.ok(match, "expected a pixel " + property + " declaration");
  return Number(match[1]);
}

function rule(source, selector) {
  const start = source.indexOf(selector + " {");
  assert.ok(start >= 0, "expected CSS rule " + selector);
  const open = source.indexOf("{", start);
  const close = source.indexOf("}", open);
  assert.ok(close > open, "expected a closed CSS rule for " + selector);
  return source.slice(open + 1, close);
}

test("the eight round controls retain their measured cabinet positions and fixed verb order", async () => {
  const reference = await readProjectFile("css/game-action-buttons.css");
  const design = await readProjectFile(
    "docs/design/CABINET_FORECOURT_GAME_DESIGN.md",
  );
  const actionMap = await readProjectFile("js/game/action-map.mjs");
  const positions = [
    ["button_1", 126, 883],
    ["button_2", 282, 883],
    ["button_3", 437, 883],
    ["button_4", 593, 883],
    ["button_5", 126, 1213],
    ["button_6", 282, 1213],
    ["button_7", 437, 1213],
    ["button_8", 593, 1213],
  ];
  const commonButton = rule(reference, ".game-action-button");
  assert.equal(px(commonButton, "width"), 62.76);
  assert.equal(px(commonButton, "height"), 60.24);
  const verbs = [
    ["inspect", "INSPECT"],
    ["follow", "FOLLOW"],
    ["listen", "LISTEN"],
    ["compare", "COMPARE"],
    ["locate", "LOCATE"],
    ["preserve", "PRESERVE"],
    ["context", "CONTEXT"],
    ["return", "RETURN"],
  ];
  assert.ok(design.includes("### Shared eight-button action vocabulary"));
  for (let index = 0; index < positions.length; index += 1) {
    const [id, left, top] = positions[index];
    const measured = measurementBlock(reference, id);
    assert.equal(px(measured, "left"), left, id + " horizontal position");
    assert.equal(px(measured, "top"), top, id + " vertical position");
    assert.equal(px(commonButton, "width"), 62.76, id + " shared width");
    assert.equal(px(commonButton, "height"), 60.24, id + " shared height");
    assert.ok(actionMap.includes('id: "' + verbs[index][0] + '"'));
    assert.ok(actionMap.includes('label: "' + verbs[index][1] + '"'));
    const designRow = design
      .split("\n")
      .find((line) =>
        line.startsWith("| " + String(index + 1).padStart(2, "0")),
      );
    assert.ok(
      designRow,
      "design document must include action row " + (index + 1),
    );
    const designCells = designRow.split("|").map((cell) => cell.trim());
    assert.equal(designCells[1], String(index + 1).padStart(2, "0"));
    assert.equal(designCells[2], "**" + verbs[index][1] + "**");
  }
});

test("the active world and control grammar contain no inert WAIT action", async () => {
  const world = JSON.parse(await readProjectFile("data/game/world.json"));
  const schema = JSON.parse(await readProjectFile("data/game/schemas.json"));
  const legacyCore = await readProjectFile("js/game/core.mjs");
  const activeEngine = await readProjectFile("js/game-engine.js");
  assert.ok(
    world.scenes.every((scene) =>
      (scene.spots || []).every(
        (spot) =>
          spot.action !== "wait" &&
          spot.id !== "forecourt-wait" &&
          spot.id !== "channel-wait",
      ),
    ),
  );
  assert.equal(
    schema.$defs.spot.properties.action.enum.includes("wait"),
    false,
  );
  assert.doesNotMatch(legacyCore, /"wait"|spot\.action === "wait"/);
  assert.doesNotMatch(activeEngine, /"wait"|action === "wait"/);
});

test("the physical game-action bank uses one shared verb map and stays isolated from machine/archive controls", async () => {
  const html = await readProjectFile("index.html");
  const css = await readProjectFile("css/game-action-buttons.css");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const actionMapSource = await readProjectFile("js/game/action-map.mjs");
  const machine = await readProjectFile("js/machine.js");
  const serviceWorker = await readProjectFile("sw.js");
  const serviceWorkerShell = await readProjectFile("sw-shell.js");
  assert.ok(html.includes('href="css/game-action-buttons.css"'));
  const bankMatch = html.match(
    /<div\s+id="game-action-buttons"[\s\S]*?<\/div>/,
  );
  assert.ok(bankMatch);
  const bank = bankMatch[0];
  assert.match(bank, /role="group"/);
  assert.match(bank, /aria-label="Cabinet game actions"/);
  assert.match(bank, /aria-hidden="true"/);
  assert.match(bank, /\shidden(?:\s|>)/);
  for (let index = 1; index <= 8; index += 1) {
    const id = "game-action-" + index,
      control = "button_" + index;
    const buttonStart = bank.search(new RegExp('<button\\s+id="' + id + '"'));
    assert.ok(buttonStart >= 0, id);
    const buttonEnd = bank.indexOf("</button>", buttonStart);
    const markup = bank.slice(buttonStart, buttonEnd);
    assert.ok(markup.includes('data-game-control="' + control + '"'));
    assert.ok(markup.includes("disabled"));
    assert.ok(markup.includes("data-game-action-label"));
    assert.ok(css.includes("#" + id + " {"));
  }
  const expected = [
    ["inspect", "INSPECT", "aperture"],
    ["follow", "FOLLOW", "threshold"],
    ["listen", "LISTEN", "soundWaves"],
    ["compare", "COMPARE", "compare"],
    ["locate", "LOCATE", "map"],
    ["preserve", "PRESERVE", "bookmark"],
    ["context", "CONTEXT", "notebook"],
    ["return", "RETURN", "threshold"],
  ];
  for (const [id, label, glyph] of expected) {
    assert.match(
      actionMapSource,
      new RegExp(
        'id: "' +
          id +
          '"[\\s\\S]*?label: "' +
          label +
          '"[\\s\\S]*?glyph: "' +
          glyph +
          '"',
      ),
    );
  }
  assert.doesNotMatch(host, /GAME_ACTIONS_BY_SCENE/);
  assert.match(host, /CABINET_GAME_ACTIONS as e/);
  assert.match(host, /const s = e\[i\]/);
  assert.match(host, /a\(s\.id, G\(\)\)/);
  const syncStart = host.indexOf("function Y()");
  const syncEnd = host.indexOf("\nfunction ", syncStart + 12);
  assert.ok(syncStart >= 0 && syncEnd > syncStart);
  const sync = host.slice(syncStart, syncEnd);
  for (const contract of [
    "Boolean(A && N && h && !J()",
    "g.hidden = !t",
    'g.setAttribute("aria-hidden", String(!t))',
    "const s = e[i]",
    "a(s.id, G())",
    'o.querySelector("[data-game-action-icon]")',
    'o.querySelector("[data-game-action-label]")',
    'button.setAttribute("aria-labelledby", d.id)',
    'button.setAttribute("aria-describedby", p.id)',
  ])
    assert.ok(sync.includes(contract), "missing current action-bank sync contract " + contract);
  assert.match(sync, /"unavailable" === r\.kind/);
  const handlerStart = host.indexOf('g &&\n    g.addEventListener(\n      "click"');
  const handlerEnd = host.indexOf("\n  c &&\n    c.addEventListener", handlerStart);
  assert.ok(handlerStart >= 0 && handlerEnd > handlerStart);
  const handler = host.slice(handlerStart, handlerEnd);
  assert.match(handler, /!N[\s\S]*!h[\s\S]*J\(\)[\s\S]*classList\.contains\("open"\)/);
  assert.match(handler, /const i = e\[o\]/);
  assert.match(handler, /a\(e, G\(\)\)/);
  assert.match(handler, /Ee\(n\.target\)/);
  assert.match(handler, /ge\(n\.panel, t\)/);
  assert.doesNotMatch(machine, /data-game-control/);
  assert.match(machine, /document\.querySelectorAll\("\.product"\)/);
  assert.match(host, /c &&\s*c\.addEventListener\(\s*"click"/);
  assert.match(host, /if \(!t \|\| !N \|\| !A \|\| J\(\)\) return/);
  const archiveStart = html.indexOf('<div id="products"');
  const archiveEnd = html.indexOf("</div>", archiveStart);
  const archiveBank = html.slice(archiveStart, archiveEnd);
  assert.equal([...archiveBank.matchAll(/class="product"/g)].length, 8);
  assert.match(
    machine,
    /querySelectorAll\(["']\.product["']\)[\s\S]*showCategory\(category\)/,
  );
  assert.doesNotMatch(
    host,
    /querySelectorAll\(["']\.product["']\)|addEventListener\(["']click["'][\s\S]*?\.product/,
  );
  assert.doesNotMatch(host, /coin-button|coinButton/);
  assert.ok(serviceWorkerShell.includes("./css/game-action-buttons.css"));
  assert.ok(serviceWorkerShell.includes("./js/game/action-map.mjs"));
  assert.match(serviceWorker, /importScripts\(["']\.\/sw-shell\.js["']\)/);
  assert.match(
    serviceWorker,
    /const SHELL_CACHE = "jihanki-shell-" \+ self\.JIHANKI_SHELL_VERSION/,
  );
  assert.match(css, /:focus-visible/);
  assert.match(css, /border-radius:\s*50%/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test("physical round-button activation uses one shared button cue and dispatches the shared action descriptor", async () => {
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const start = host.indexOf('g &&\n    g.addEventListener(\n      "click"');
  const end = host.indexOf("\n  c &&\n    c.addEventListener", start);
  assert.ok(start >= 0 && end > start);
  const handler = host.slice(start, end);
  const accepted = handler.indexOf("t.preventDefault()");
  const cue = handler.indexOf('window.JIHANKI_AUDIO.sfx("button")');
  const resolve = handler.indexOf("a(e, G())");
  assert.ok(accepted >= 0 && cue > accepted && resolve > cue);
  assert.match(handler, /t\.stopImmediatePropagation\(\)/);
  assert.match(handler, /const i = e\[o\]/);
  assert.match(handler, /"hotspot" === n\.kind/);
  assert.match(handler, /"archive-record" === n\.kind/);
  assert.match(handler, /"panel" === n\.kind/);
  assert.match(handler, /"return-panel" === n\.kind/);

  const hotspotStart = host.indexOf("function Ee(e) {");
  const hotspotEnd = host.indexOf("\nfunction ge(", hotspotStart);
  const hotspot = host.slice(hotspotStart, hotspotEnd);
  assert.match(hotspot, /A\.performAction\(e\)/);
  assert.match(hotspot, /"operate" === o\.action && o\.flagId/);
  assert.match(hotspot, /const acceptedFlagValue = Boolean\(V\(\)\.flags\?\.\[o\.flagId\]\)/);
  const accepted = hotspot.indexOf("A.performAction(e)");
  const operationCue = hotspot.indexOf('window.JIHANKI_AUDIO?.sfx?.("button")');
  assert.ok(accepted >= 0 && operationCue > accepted);
});

test("the eight round controls use stable accessible verbs and decorative SVG glyphs", async () => {
  const index = await readProjectFile("index.html");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const actionMap = await readProjectFile("js/game/action-map.mjs");
  const bankMatch = index.match(
    /<div\s+id="game-action-buttons"[\s\S]*?<\/div>/,
  );
  assert.ok(bankMatch);
  const iconSlots = [
    ...bankMatch[0].matchAll(
      /<span\s+class="game-action-icon"\s+data-game-action-icon\s+aria-hidden="true"\s*>\s*<\/span>/g,
    ),
  ];
  const verbSlots = [
    ...bankMatch[0].matchAll(
      /<span\s+class="game-action-verb"\s+data-game-action-label\s*>\s*<\/span>/g,
    ),
  ];
  assert.equal(iconSlots.length, 8);
  assert.equal(verbSlots.length, 8);
  const glyphStart = host.indexOf("const k = Object.freeze({");
  const glyphEnd = host.indexOf("\n  });", glyphStart);
  assert.ok(glyphStart >= 0 && glyphEnd > glyphStart);
  const glyphBlock = host.slice(glyphStart, glyphEnd);
  const glyphNames = [
    ...glyphBlock.matchAll(/^\s{2}([A-Za-z][A-Za-z0-9]*):\s*'<svg\b/gm),
  ].map((match) => match[1]);
  assert.deepEqual(glyphNames, [
    "aperture",
    "photograph",
    "soundWaves",
    "threshold",
    "status",
    "pocket",
    "notebook",
    "relay",
    "pipe",
    "pulseCycle",
    "slip",
    "coolingFan",
    "compare",
    "map",
    "bookmark",
  ]);
  const svgTemplates = [
    ...glyphBlock.matchAll(
      /^\s{2}[A-Za-z][A-Za-z0-9]*:\s*'(<svg[\s\S]*?<\/svg>)',?$/gm,
    ),
  ].map((match) => match[1]);
  assert.equal(svgTemplates.length, 15);
  for (const svg of svgTemplates) {
    assert.match(svg, /class="game-action-glyph"/);
    assert.match(svg, /viewBox="0 0 24 24"/);
    assert.match(svg, /aria-hidden="true"/);
    assert.match(svg, /focusable="false"/);
    assert.doesNotMatch(svg, /<title\b|aria-label=/i);
  }
  const expected = [
    ["inspect", "INSPECT", "Inspect the focused object or record"],
    ["follow", "FOLLOW", "Follow the next connected trace or record"],
    ["listen", "LISTEN", "Listen to the current scene or sound record"],
    ["compare", "COMPARE", "Compare the relevant objects or archive records"],
    ["locate", "LOCATE", "Open the geographic Memory Map"],
    ["preserve", "PRESERVE", "Keep the focused record in your personal Museum"],
    ["context", "CONTEXT", "Open the Pocket, Field Notebook and scene tools"],
    ["return", "RETURN", "Go back one level in the current machine context"],
  ];
  for (const [id, label, description] of expected) {
    assert.match(
      actionMap,
      new RegExp('id: "' + id + '"[\\s\\S]*?label: "' + label + '"'),
    );
    assert.ok(actionMap.includes(label + " — " + description));
  }
  assert.doesNotMatch(host, /GAME_ACTIONS_BY_SCENE/);
  assert.match(host, /button\.setAttribute\("aria-labelledby", caption\.id\)/);
  assert.match(
    host,
    /button\.setAttribute\("aria-describedby", description\.id\)/,
  );
  assert.match(host, /button\.querySelector\("\[data-game-action-icon\]"\)/);
  assert.match(host, /button\.querySelector\("\[data-game-action-label\]"\)/);
});

test("compact CRT panels route long-form content through the machine-owned game dialog", async () => {
  const html = await readProjectFile("index.html");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  const css = await readProjectFile("css/crt-game.css");

  assert.match(host, /function le\(e\)/, "one Cabinet Host projection selects the active compact panel");
  const panelStart = host.indexOf("function le(e)");
  const panelEnd = host.indexOf("\nfunction ", panelStart + 12);
  const panel = host.slice(panelStart, panelEnd);
  for (const panelName of ["pocket", "notebook", "status", "context"]) {
    assert.ok(panel.includes('"' + panelName + '"'), "current projection includes " + panelName);
  }
  assert.match(panel, /data-game-dialog="pocket-details"/);
  assert.match(panel, /data-game-dialog="notebook-history"/);
  assert.match(panel, /data-game-dialog="save-tools"/);
  assert.match(panel, /data-game-return/);

  assert.match(host, /function Z\(e\)/, "Pocket full-detail HTML belongs to the Cabinet Host item projector");
  assert.match(host, /function Q\(e, t, a, n\)/);
  assert.match(host, /window\.JIHANKI_MACHINE\?\.openGameDialog\?\.\(\{/);
  assert.match(host, /Z\(e\)/);
  assert.match(machine, /openGameDialog: function \(e = \{\}\)/);
  assert.match(machine, /closeGameDialog: function \(e\)/);
  assert.match(machine, /window\.JIHANKI_ARTIFACT_WINDOW\.setReturnFocus\(s\)/);

  const actionBank = html.match(/<div\s+id="game-action-buttons"[\s\S]*?<\/div>/)?.[0] || "";
  assert.equal((actionBank.match(/data-game-control="button_[1-8]"/g) || []).length, 8);
  assert.equal((actionBank.match(/data-game-action-caption="button_[1-8]"/g) || []).length, 8);
  assert.match(host, /g &&\s*g\.addEventListener\(\s*"click"/);
  assert.match(host, /function ge\(e, t\)/);
  assert.match(host, /function Ie\(\)/);
  assert.match(host, /me\(t\)/);
  assert.match(css, /\.game-action-caption/);
  assert.match(css, /#screen-content \.crt-game-panel \.crt-game-back\s*\{[^}]*position:\s*static/);
  assert.match(host, /function syncCabinetSlotIndicators|function \w+\(\)[\s\S]*resolveCabinetTraceActions/);
});
test("the existing home CRT and canonical PHOTO record route remain unchanged without a duplicate timeline control", async () => {
  const machine = await readFile(
    new URL("../js/machine.js", import.meta.url),
    "utf8",
  );
  const homeStart = machine.indexOf("function q()");
  const homeEnd = machine.indexOf("function F(", homeStart);
  const home = machine.slice(homeStart, homeEnd);
  assert.match(home, /data-home-action="map"/);
  assert.doesNotMatch(home, /data-home-action="temporal"/);
  assert.match(home, /ATLAS OF TRACES/);
  assert.match(machine, /data-temporal-open/);
  assert.match(machine, /function z\(e = "territory"/);
});
test("the eight game actions map to the measured existing round cabinet buttons", async () => {
  const reference = await readProjectFile("css/game-action-buttons.css");
  const css = await readProjectFile("css/game-action-buttons.css");
  const index = await readProjectFile("index.html");
  const positions = [
    ["button_1", "game-action-1", 126, 883],
    ["button_2", "game-action-2", 282, 883],
    ["button_3", "game-action-3", 437, 883],
    ["button_4", "game-action-4", 593, 883],
    ["button_5", "game-action-5", 126, 1213],
    ["button_6", "game-action-6", 282, 1213],
    ["button_7", "game-action-7", 437, 1213],
    ["button_8", "game-action-8", 593, 1213],
  ];
  const commonButton = rule(reference, ".game-action-button");
  assert.equal(px(commonButton, "width"), 62.76);
  assert.equal(px(commonButton, "height"), 60.24);
  for (const [referenceId, id, left, top] of positions) {
    const measured = measurementBlock(reference, referenceId);
    const buttonRule = rule(css, "#" + id);
    assert.equal(px(measured, "left"), left);
    assert.equal(px(measured, "top"), top);
    assert.equal(px(buttonRule, "left"), left);
    assert.equal(px(buttonRule, "top"), top);
    assert.equal(
      px(buttonRule, "left"),
      left,
      id + " must match the guide's X position",
    );
    assert.equal(
      px(buttonRule, "top"),
      top,
      id + " must match the guide's Y position",
    );
  }
  assert.match(
    css,
    /background:\s*transparent/,
    "game actions must overlay the artwork without replacing the existing physical buttons",
  );
  assert.match(
    css,
    /border-radius:\s*50%/,
    "the hit areas must match the round physical button faces",
  );
  assert.match(index, /id="game-action-buttons"/);
  assert.equal([...index.matchAll(/id="game-action-[1-8]"/g)].length, 8);
});

test("the cabinet and future action bank share the existing responsive 904 by 1656 viewport scale", async () => {
  const layout = await readProjectFile("js/machine-layout.js");
  const shell = await readProjectFile("css/machine-shell.css");
  const viewport = rule(shell, "#viewport");

  assert.equal(px(viewport, "width"), 904, "the machine canvas width");
  assert.equal(px(viewport, "height"), 1656, "the machine canvas height");
  assert.match(
    viewport,
    /translate\(-50%,\s*-50%\)\s*scale\(var\(--scale,\s*1\)\)/,
    "the full cabinet is scaled as one coordinate system",
  );
  assert.match(layout, /JIHANKI_MACHINE_LAYOUT = Object\.freeze/);
  assert.match(layout, /dimensions: e/);
  assert.match(layout, /resize: n/);
  assert.match(layout, /Math\.min\(n \/ e\.width, 1\)/);
  assert.match(layout, /Math\.min\(n \/ e\.width, i \/ e\.height, 1\)/);
  assert.match(layout, /setProperty\(["']--scale["']/);
  assert.match(layout, /classList\.toggle\("machine-scroll", c\)/);
  assert.match(layout, /classList\.toggle\("compact-canvas", c\)/);
  assert.match(layout, /visualViewport\?\.addEventListener\("resize", n\)/);
});

function extractMachineFunction(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  assert.ok(start >= 0, "missing production function: " + startMarker);
  assert.ok(end > start, "missing production function boundary: " + endMarker);
  return source.slice(start, end).trim();
}

function createGameDialogHarness(machineSource, options = {}) {
  const calls = {
    transitions: [],
    audioStates: [],
    panelSuppression: [],
    events: [],
    announcements: [],
    clearMedia: 0,
    artifactAttributes: {},
  };
  const document = { activeElement: null };
  const classes = new Set(options.artifactOpen ? ["open"] : []);
  const artifact = {
    classList: {
      contains(name) {
        return classes.has(name);
      },
      add(name) {
        classes.add(name);
      },
      remove(name) {
        classes.delete(name);
      },
    },
    setAttribute(name, value) {
      calls.artifactAttributes[name] = String(value);
    },
    removeAttribute(name) {
      delete calls.artifactAttributes[name];
    },
  };
  function focusTarget(name) {
    return {
      name,
      isConnected: true,
      focusCalls: 0,
      focus() {
        this.focusCalls += 1;
        document.activeElement = this;
      },
    };
  }
  const artifactClose = focusTarget("artifact-close");
  const artifactContent = {
    innerHTML: "",
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    },
  };
  let currentAudioState = options.audioState || "service";
  const window = {
    JIHANKI_AUDIO: {
      getState() {
        return { state: currentAudioState };
      },
      setState(state) {
        calls.audioStates.push(state);
        currentAudioState = state;
      },
      suppressForPanel(id, enabled) {
        calls.panelSuppression.push([id, enabled]);
      },
      clearMedia() {
        calls.clearMedia += 1;
      },
    },
    JIHANKI_EVENTS: {
      record(name, detail) {
        calls.events.push({ name, detail });
      },
    },
  };
  const interactionState = {
    overlay: options.overlay || "none",
    purchasePending: Boolean(options.purchasePending),
    transaction: { status: options.transactionStatus || "idle" },
  };
  const context = {
    maintenanceActive: Boolean(options.maintenanceActive),
    interactionState,
    currentView: options.currentView || "game",
    artifact,
    artifactContent,
    artifactClose,
    document,
    window,
    activeGameDialogId: null,
    gameModeOverlayAudioState: null,
    activeCategory: "photo",
    artifactRenderToken: 0,
    activeArtifact: { id: "stale-archive-record" },
    lastFocusedElement: null,
    mapReturnContext: null,
    bindImageFallback() {},
    esc(value) {
      return String(value);
    },
    announce(message) {
      calls.announcements.push(String(message));
    },
    audioStateForView() {
      return "idle";
    },
    applyTransition(type, payload) {
      calls.transitions.push({ type, payload });
      if (type === "OPEN_PANEL") {
        if (interactionState.overlay !== "none") {
          return { accepted: false, reason: "overlay-open" };
        }
        interactionState.overlay = "panel";
      } else if (type === "CLOSE_OVERLAY") {
        interactionState.overlay = "none";
      }
      return { accepted: true, reason: null };
    },
  };

  const openSystemPanel = extractMachineFunction(
    machineSource,
    "  function openSystemPanel(",
    "\n\n  function openGameDialog(",
  );
  const gameDialog = extractMachineFunction(
    machineSource,
    "  function openGameDialog(",
    "\n  async function openSearch(",
  );
  const closeArtifact = extractMachineFunction(
    machineSource,
    "  function closeArtifact(",
    "\n  function bindImageFallback(",
  );
  const executable = [
    openSystemPanel,
    gameDialog,
    closeArtifact,
    "return { openGameDialog, closeGameDialog, closeArtifact };",
  ].join("\n\n");
  const api = vm.runInNewContext(
    "(function () {\n" + executable + "\n})()",
    context,
    {
      filename: "js/machine.js#game-dialog-contract",
    },
  );
  return {
    api,
    context,
    calls,
    document,
    artifact,
    artifactClose,
    artifactContent,
    focusTarget,
  };
}

test("machine-owned game dialog opens in game mode and restores the exact connected opener", async () => {
  const machineSource = await readProjectFile("js/machine.js");
  const harness = createGameDialogHarness(machineSource);
  const opener = harness.focusTarget("notebook-history-button");
  harness.document.activeElement = opener;

  const opened = harness.api.openGameDialog({
    id: "field-notebook-history",
    title: "FIELD NOTEBOOK / FULL HISTORY",
    content: "<section><p>Game-local history</p></section>",
    returnFocus: opener,
  });
  assert.deepEqual(
    { ...opened },
    { accepted: true, reason: null, dialogId: "field-notebook-history" },
  );
  assert.equal(harness.context.currentView, "game");
  assert.equal(harness.context.interactionState.overlay, "panel");
  assert.equal(harness.context.activeGameDialogId, "field-notebook-history");
  assert.equal(harness.artifact.classList.contains("open"), true);
  assert.equal(harness.calls.artifactAttributes["aria-hidden"], "false");
  assert.equal(
    harness.calls.artifactAttributes["aria-label"],
    "FIELD NOTEBOOK / FULL HISTORY",
  );
  assert.doesNotMatch(
    harness.artifactContent.innerHTML,
    /FIELD NOTEBOOK \/ FULL HISTORY|artifact-dialog-title/,
  );
  assert.match(harness.artifactContent.innerHTML, /Game-local history/);
  assert.equal(harness.context.lastFocusedElement, opener);
  assert.equal(harness.document.activeElement, harness.artifactClose);
  assert.deepEqual(harness.calls.audioStates, ["browsing"]);
  assert.deepEqual(harness.calls.panelSuppression, [["artifact-panel", true]]);
  assert.equal(harness.calls.transitions.length, 1);
  assert.equal(harness.calls.transitions[0].type, "OPEN_PANEL");
  assert.equal(harness.calls.transitions[0].payload.view, "game");
  assert.equal(harness.calls.events.length, 1);
  assert.equal(harness.calls.events[0].name, "game-dialog-opened");
  assert.equal(
    harness.calls.events[0].detail.dialogId,
    "field-notebook-history",
  );

  const mismatch = harness.api.closeGameDialog("other-dialog");
  assert.equal(mismatch.accepted, false);
  assert.equal(mismatch.reason, "game-dialog-not-open");
  assert.equal(harness.artifact.classList.contains("open"), true);
  assert.equal(harness.context.activeGameDialogId, "field-notebook-history");

  const closed = harness.api.closeGameDialog("field-notebook-history");
  assert.deepEqual(
    { ...closed },
    { accepted: true, reason: null, dialogId: "field-notebook-history" },
  );
  assert.equal(harness.context.currentView, "game");
  assert.equal(harness.context.interactionState.overlay, "none");
  assert.equal(harness.context.activeGameDialogId, null);
  assert.equal(harness.artifact.classList.contains("open"), false);
  assert.equal(harness.calls.artifactAttributes["aria-hidden"], "true");
  assert.equal(
    harness.calls.artifactAttributes["aria-label"],
    "JIHANKI machine window",
  );
  assert.equal(opener.focusCalls, 1);
  assert.equal(harness.document.activeElement, opener);
  assert.equal(harness.calls.clearMedia, 1);
  assert.deepEqual(harness.calls.panelSuppression, [
    ["artifact-panel", true],
    ["artifact-panel", false],
  ]);
  assert.deepEqual(harness.calls.audioStates, ["browsing", "service"]);
  assert.equal(harness.calls.events.length, 2);
  assert.equal(harness.calls.events[0].name, "game-dialog-opened");
  assert.equal(
    harness.calls.events[0].detail.dialogId,
    "field-notebook-history",
  );
  assert.equal(harness.calls.events[1].name, "game-dialog-closed");
  assert.equal(
    harness.calls.events[1].detail.dialogId,
    "field-notebook-history",
  );
});

test("machine-owned game dialog rejects invalid content, maintenance, transactions, non-game views and existing overlays", async () => {
  const machineSource = await readProjectFile("js/machine.js");
  const valid = {
    id: "field-notebook-history",
    title: "FIELD NOTEBOOK",
    content: "<p>History</p>",
  };
  const cases = [
    {
      options: { ...valid, id: "../archive" },
      state: {},
      reason: "invalid-dialog-id",
    },
    {
      options: { ...valid, title: " " },
      state: {},
      reason: "invalid-dialog-content",
    },
    {
      options: { ...valid, content: " " },
      state: {},
      reason: "invalid-dialog-content",
    },
    {
      options: { ...valid, content: 42 },
      state: {},
      reason: "invalid-dialog-content",
    },
    {
      options: valid,
      state: { maintenanceActive: true },
      reason: "machine-in-service",
    },
    {
      options: valid,
      state: { purchasePending: true },
      reason: "transaction-busy",
    },
    {
      options: valid,
      state: { transactionStatus: "pending" },
      reason: "transaction-busy",
    },
    {
      options: valid,
      state: { currentView: "home" },
      reason: "not-in-game-mode",
    },
    {
      options: valid,
      state: { currentView: "archive" },
      reason: "not-in-game-mode",
    },
    { options: valid, state: { overlay: "record" }, reason: "overlay-open" },
    { options: valid, state: { artifactOpen: true }, reason: "overlay-open" },
  ];
  for (const entry of cases) {
    const harness = createGameDialogHarness(machineSource, entry.state);
    const result = harness.api.openGameDialog(entry.options);
    assert.equal(result.accepted, false, entry.reason);
    assert.equal(result.reason, entry.reason);
    assert.equal(harness.context.activeGameDialogId, null);
    assert.equal(
      harness.artifact.classList.contains("open"),
      entry.state.artifactOpen === true,
    );
    assert.deepEqual(harness.calls.transitions, []);
    assert.deepEqual(harness.calls.audioStates, []);
    assert.deepEqual(harness.calls.panelSuppression, []);
    assert.deepEqual(harness.calls.events, []);
  }
});

test("existing machine close, backdrop and Escape routes close game dialogs through the same lifecycle", async () => {
  const machineSource = await readProjectFile("js/machine.js");
  const harness = createGameDialogHarness(machineSource);
  const opener = harness.focusTarget("save-tools-button");
  harness.document.activeElement = opener;

  assert.equal(
    harness.api.openGameDialog({
      id: "game-save-tools",
      title: "GAME SAVE / BACKUP AND RECOVERY",
      content: "<section>Save tools</section>",
      returnFocus: opener,
    }).accepted,
    true,
  );

  harness.api.closeArtifact();
  assert.equal(harness.artifact.classList.contains("open"), false);
  assert.equal(harness.context.interactionState.overlay, "none");
  assert.equal(harness.context.activeGameDialogId, null);
  assert.equal(opener.focusCalls, 1);
  assert.equal(harness.document.activeElement, opener);
  assert.ok(
    harness.calls.events.some(
      (event) =>
        event.name === "game-dialog-closed" &&
        event.detail.dialogId === "game-save-tools",
    ),
  );

  assert.match(
    machineSource,
    /document\s*\.getElementById\(["']artifact-close["']\)\s*\.addEventListener\(["']click["'],\s*closeArtifact\)/,
    "the existing close button must use the machine-owned close function",
  );
  assert.match(
    machineSource,
    /artifact\.addEventListener\(["']click["'],\s*\(?\s*event\s*\)?\s*=>\s*\{\s*if\s*\(event\.target\s*===\s*artifact\)\s*closeArtifact\(\)/,
    "backdrop dismissal must use the same close function",
  );
  const keydownStart = machineSource.indexOf(
    'document.addEventListener("keydown"',
  );
  const keydownEnd = machineSource.indexOf(
    "function enterGameMode()",
    keydownStart,
  );
  assert.ok(keydownStart >= 0 && keydownEnd > keydownStart);
  const keydown = machineSource.slice(keydownStart, keydownEnd);
  assert.match(
    keydown,
    /event\.key === "Tab"[\s\S]*artifact\.querySelectorAll/,
    "the existing Tab focus trap must stay in place",
  );
  assert.match(
    keydown,
    /event\.key === "Escape"[\s\S]*closeArtifact\(\)/,
    "Escape must close the game dialog using the existing artifact lifecycle",
  );
});
