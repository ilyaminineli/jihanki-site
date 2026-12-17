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
  assert.match(host, /a\(s\.id, n\)/);
  const syncStart = host.indexOf("function Y()");
  const syncEnd = host.indexOf("\nfunction ", syncStart + 12);
  assert.ok(syncStart >= 0 && syncEnd > syncStart);
  const sync = host.slice(syncStart, syncEnd);
  for (const contract of [
    "Boolean(A && N && h && !J()",
    "g.hidden = !t",
    'g.setAttribute("aria-hidden", String(!t))',
    "const s = e[i]",
    "a(s.id, n)",
    'o.querySelector("[data-game-action-icon]")',
    'o.querySelector("[data-game-action-label]")',
    'o.setAttribute("aria-labelledby", d.id)',
    'o.setAttribute("aria-describedby", p.id)',
  ])
    assert.ok(
      sync.includes(contract),
      "missing current action-bank sync contract " + contract,
    );
  assert.match(sync, /"unavailable" === r\.kind/);
  const handlerStart = host.indexOf(
    'g &&\n    g.addEventListener(\n      "click"',
  );
  const handlerEnd = host.indexOf(
    "\n  c &&\n    c.addEventListener",
    handlerStart,
  );
  assert.ok(handlerStart >= 0 && handlerEnd > handlerStart);
  const handler = host.slice(handlerStart, handlerEnd);
  assert.match(
    handler,
    /!N[\s\S]*!h[\s\S]*J\(\)[\s\S]*classList\.contains\("open"\)/,
  );
  assert.match(handler, /i = e\[o\]/);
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
    /querySelectorAll\(["']\.product["']\)[\s\S]*?"sound" === t \? ne\(\) : re\(t\)/,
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
  assert.match(handler, /i = e\[o\]/);
  assert.match(handler, /"hotspot" === n\.kind/);
  assert.match(handler, /"archive-record" === n\.kind/);
  assert.match(handler, /"panel" === n\.kind/);
  assert.match(handler, /"return-panel" === n\.kind/);

  const hotspotStart = host.indexOf("function Ee(e) {");
  const hotspotEnd = host.indexOf("\nfunction ge(", hotspotStart);
  const hotspot = host.slice(hotspotStart, hotspotEnd);
  assert.match(hotspot, /A\.performAction\(e\)/);
  assert.match(hotspot, /"operate" === o\.action && o\.flagId/);
  assert.match(
    hotspot,
    /const acceptedFlagValue = Boolean\(V\(\)\.flags\?\.\[o\.flagId\]\)/,
  );
  const actionResult = hotspot.indexOf("A.performAction(e)");
  const operationCue = hotspot.indexOf('window.JIHANKI_AUDIO?.sfx?.("button")');
  assert.ok(actionResult >= 0 && operationCue > actionResult);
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
  const expectedGlyphNames = [
    "aperture",
    "photograph",
    "soundWaves",
    "threshold",
    "status",
    "pocket",
    "notebook",
    "relay",
    "pulseCycle",
    "coolingFan",
    "compare",
    "bookmark",
  ];
  const glyphNames = expectedGlyphNames
    .map((name) => ({ name, index: glyphBlock.indexOf(name + ":") }))
    .sort((left, right) => left.index - right.index);
  assert.ok(glyphNames.every((entry) => entry.index >= 0));
  assert.deepEqual(
    glyphNames.map((entry) => entry.name),
    expectedGlyphNames,
  );
  const svgTemplates = [
    ...glyphBlock.matchAll(/'(<svg\b[\s\S]*?<\/svg>)'/g),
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
  assert.match(host, /o\.setAttribute\("aria-labelledby", d\.id\)/);
  assert.match(host, /o\.setAttribute\("aria-describedby", p\.id\)/);
  assert.match(host, /o\.querySelector\("\[data-game-action-icon\]"\)/);
  assert.match(host, /o\.querySelector\("\[data-game-action-label\]"\)/);
});

test("compact CRT panels route long-form content through the machine-owned game dialog", async () => {
  const html = await readProjectFile("index.html");
  const host = await readProjectFile("js/game/cabinet-host.mjs");
  const machine = await readProjectFile("js/machine.js");
  const css = await readProjectFile("css/crt-game.css");

  assert.match(
    host,
    /function le\(e\)/,
    "one Cabinet Host projection selects the active compact panel",
  );
  const panelStart = host.indexOf("function le(e)");
  const panelEnd = host.indexOf("\nfunction ", panelStart + 12);
  const panel = host.slice(panelStart, panelEnd);
  for (const panelName of ["pocket", "notebook", "status", "context"]) {
    assert.ok(
      panel.includes('"' + panelName + '"'),
      "current projection includes " + panelName,
    );
  }
  assert.match(panel, /data-game-dialog="pocket-details"/);
  assert.match(panel, /data-game-dialog="notebook-history"/);
  assert.match(panel, /data-game-dialog="save-tools"/);
  assert.match(panel, /data-game-return/);

  assert.match(
    host,
    /function Z\(e\)/,
    "Pocket full-detail HTML belongs to the Cabinet Host item projector",
  );
  assert.match(host, /function Q\(e, t, a, n\)/);
  assert.match(host, /window\.JIHANKI_MACHINE\?\.openGameDialog\?\.\(\{/);
  assert.match(host, /Z\(e\)/);
  assert.match(machine, /openGameDialog: function \(e = \{\}\)/);
  assert.match(machine, /closeGameDialog: function \(e\)/);
  assert.match(machine, /window\.JIHANKI_ARTIFACT_WINDOW\.setReturnFocus\(s\)/);

  const actionBank =
    html.match(/<div\s+id="game-action-buttons"[\s\S]*?<\/div>/)?.[0] || "";
  assert.equal(
    (actionBank.match(/data-game-control="button_[1-8]"/g) || []).length,
    8,
  );
  assert.equal(
    (actionBank.match(/data-game-action-caption="button_[1-8]"/g) || []).length,
    8,
  );
  assert.match(host, /g &&\s*g\.addEventListener\(\s*"click"/);
  assert.match(host, /function ge\(e, t\)/);
  assert.match(host, /function Ie\(\)/);
  assert.match(host, /me\(t\)/);
  assert.match(css, /\.game-action-caption/);
  assert.match(
    css,
    /#screen-content \.crt-game-panel \.crt-game-back\s*\{[^}]*position:\s*static/,
  );
  assert.match(host, /resolveCabinetTraceActions as o/);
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
  const navigationController = await readProjectFile(
    "js/machine/navigation-controller.js",
  );
  assert.match(
    navigationController,
    /closest\(target, "\[data-temporal-open\]"\)/,
  );
  assert.match(machine, /navigationController\.handleClick\(e\.target\)/);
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
    /background:\s*0 0/,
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
  let returnFocusTarget = null;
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
  const interactionState = {
    overlay: options.overlay || "none",
    purchasePending: Boolean(options.purchasePending),
    transaction: { status: options.transactionStatus || "idle" },
  };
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
    JIHANKI_ARTIFACT_WINDOW: {
      isOpen() {
        return classes.has("open");
      },
      captureReturnFocus(target) {
        returnFocusTarget = target || null;
      },
      setReturnFocus(target) {
        returnFocusTarget = target || null;
      },
      open({ label } = {}) {
        classes.add("open");
        artifact.setAttribute("aria-hidden", "false");
        artifact.removeAttribute("aria-labelledby");
        artifact.setAttribute(
          "aria-label",
          String(label || "JIHANKI machine window"),
        );
      },
      focusInitial() {
        artifactClose.focus();
        return true;
      },
      close() {
        const result = {
          wasOpen: classes.has("open"),
          returnFocus: returnFocusTarget,
        };
        classes.delete("open");
        artifact.setAttribute("aria-hidden", "true");
        artifact.removeAttribute("aria-labelledby");
        artifact.setAttribute("aria-label", "JIHANKI machine window");
        returnFocusTarget = null;
        return result;
      },
      restoreFocus(target) {
        if (
          !target ||
          target.isConnected !== true ||
          typeof target.focus !== "function"
        )
          return false;
        target.focus();
        return true;
      },
    },
  };
  const context = {
    maintenanceController: {
      isActive: () => Boolean(options.maintenanceActive),
    },
    m: interactionState,
    h: options.currentView || "game",
    K: null,
    _: null,
    document,
    window,
    artifact,
    artifactContent,
    artifactClose,
    P() {
      return "service";
    },
    G(title, content, audioState, view) {
      calls.transitions.push({ type: "OPEN_PANEL", payload: { view } });
      interactionState.overlay = "panel";
      window.JIHANKI_AUDIO.setState(audioState);
      window.JIHANKI_AUDIO.suppressForPanel("artifact-panel", true);
      window.JIHANKI_ARTIFACT_WINDOW.captureReturnFocus(document.activeElement);
      artifactContent.innerHTML =
        '<div class="exploration-panel">' + content + "</div>";
      window.JIHANKI_ARTIFACT_WINDOW.open({ label: title });
      window.JIHANKI_ARTIFACT_WINDOW.focusInitial();
    },
    se() {
      const wasOpen = window.JIHANKI_ARTIFACT_WINDOW.isOpen();
      const id = context.K;
      if (id) context.K = null;
      const priorAudio = context._;
      context._ = null;
      const closed = window.JIHANKI_ARTIFACT_WINDOW.close();
      window.JIHANKI_AUDIO.clearMedia(artifactContent);
      window.JIHANKI_AUDIO.suppressForPanel("artifact-panel", false);
      interactionState.overlay = "none";
      window.JIHANKI_AUDIO.setState(priorAudio || "service");
      if (wasOpen && closed.returnFocus) {
        window.JIHANKI_ARTIFACT_WINDOW.restoreFocus(closed.returnFocus);
      }
      if (id)
        window.JIHANKI_EVENTS.record("game-dialog-closed", { dialogId: id });
    },
  };
  Object.defineProperties(context, {
    currentView: {
      get() {
        return this.h;
      },
    },
    interactionState: {
      get() {
        return this.m;
      },
    },
    activeGameDialogId: {
      get() {
        return this.K;
      },
    },
    gameModeOverlayAudioState: {
      get() {
        return this._;
      },
    },
    lastFocusedElement: {
      get() {
        return returnFocusTarget;
      },
    },
  });

  const openMarker = "openGameDialog: function (e = {})";
  const closeMarker = "closeGameDialog: function (e)";
  const openProperty = machineSource.indexOf(openMarker);
  const closeProperty = machineSource.indexOf(closeMarker, openProperty);
  const nextProperty = machineSource.indexOf(
    "\n      canOpenAtlasFromRecord:",
    closeProperty,
  );
  assert.ok(
    openProperty >= 0 &&
      closeProperty > openProperty &&
      nextProperty > closeProperty,
    "public machine API must expose the game-dialog open and close methods",
  );
  const openStart = machineSource.indexOf("function ", openProperty);
  const closeStart = machineSource.indexOf("function ", closeProperty);
  const openExpression = machineSource
    .slice(openStart, closeProperty)
    .trim()
    .replace(/,\s*$/, "");
  const closeExpression = machineSource
    .slice(closeStart, nextProperty)
    .trim()
    .replace(/,\s*$/, "");
  const api = vm.runInNewContext(
    "(function () {\nconst openGameDialog = " +
      openExpression +
      ";\nconst closeGameDialog = " +
      closeExpression +
      ";\nreturn { openGameDialog, closeGameDialog, dismiss: se };\n})()",
    context,
    { filename: "js/machine.js#public-game-dialog-api" },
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

test("existing machine close, backdrop and Escape routes close game dialogs through the shared artifact-window lifecycle", async () => {
  const machineSource = await readProjectFile("js/machine.js");
  const artifactSource = await readProjectFile("js/machine/artifact-window.js");
  const html = await readProjectFile("index.html");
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
  assert.equal(harness.api.closeGameDialog("game-save-tools").accepted, true);
  assert.equal(harness.artifact.classList.contains("open"), false);
  assert.equal(harness.context.m.overlay, "none");
  assert.equal(harness.context.K, null);
  assert.equal(opener.focusCalls, 1);
  assert.equal(harness.document.activeElement, opener);
  assert.ok(
    harness.calls.events.some(
      (event) =>
        event.name === "game-dialog-closed" &&
        event.detail.dialogId === "game-save-tools",
    ),
  );

  assert.match(html, /id="artifact-close"/);
  assert.match(
    machineSource,
    /artifact-close[\s\S]*?addEventListener\(\s*"click"/,
    "the existing physical close control remains machine-owned",
  );
  assert.match(
    machineSource,
    /e\.target === t[\s\S]*?se\(\)/,
    "the existing backdrop route uses the shared close lifecycle",
  );
  assert.match(
    machineSource,
    /JIHANKI_ARTIFACT_WINDOW\.handleKeydown\(e, se\)/,
    "the machine delegates Escape and Tab behavior to the artifact-window owner",
  );
  assert.match(artifactSource, /if \(event\.key === "Escape"\)/);
  assert.match(artifactSource, /if \(event\.key !== "Tab"\) return false/);
  assert.match(artifactSource, /event\.preventDefault\(\)/);
  assert.match(artifactSource, /restoreFocus/);
});
