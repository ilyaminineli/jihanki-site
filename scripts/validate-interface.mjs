#!/usr/bin/env node
/* Current-contract interface checks for the integrated JIHANKI machine. */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const issues = [];
const read = (file) => {
  const full = path.join(root, file);
  if (!existsSync(full)) {
    issues.push("Missing required file: " + file);
    return "";
  }
  return readFileSync(full, "utf8");
};
const requireText = (source, pattern, label) => {
  if (!pattern.test(source)) issues.push(label);
};
const requireIncludes = (source, value, label) => {
  if (!source.includes(value)) issues.push(label);
};
const countMatches = (source, pattern) => [...source.matchAll(pattern)].length;
const blockFor = (source, selector) => {
  const start = source.indexOf(selector);
  if (start < 0) return "";
  const end = source.indexOf("}", start);
  return end < 0 ? "" : source.slice(start, end + 1);
};
const ordered = (source, values) => {
  let cursor = -1;
  for (const value of values) {
    const next = source.indexOf(value);
    if (next < 0 || next <= cursor) return false;
    cursor = next;
  }
  return true;
};

const index = read("index.html");
const shellCss = read("css/machine-shell.css");
const screenCss = read("css/machine-screen.css");
const tokenCss = read("css/modular-style.css");
const artifactCss = read("css/artifact.css");
const artifactWideCss = read("css/artifact-wide.css");
const gameDialogCss = read("css/game-dialog.css");
const crtGameCss = read("css/crt-game.css");
const gameActionCss = read("css/game-action-buttons.css");
const soundCss = read("css/sound-lab.css");
const mediaRecordCss = read("css/media-record.css");
const archiveCss = read("css/archive-system.css");
const mapCss = read("css/memory-map.css");
const collectionCss = read("css/collection.css");
const temporalCss = read("css/chronology.css");
const atlasCss = read("css/atlas.css");

const serviceWorker = read("sw.js");
const serviceWorkerShell = read("sw-shell.js");
const machine = read("js/machine.js");
const machineLayout = read("js/machine-layout.js");
const artifactWindow = read("js/machine/artifact-window.js");
const navigationCoordinator = read("js/machine/navigation-coordinator.js");
const navigationController = read("js/machine/navigation-controller.js");
const transactionController = read("js/machine/transaction-controller.js");
const maintenanceController = read("js/machine/maintenance-controller.js");
const machineApi = read("js/machine/public-api.js");
const interaction = read("js/interaction-model.js");
const gameEngine = read("js/game-engine.js");
const gameHost = read("js/game/cabinet-host.mjs");
const actionMap = read("js/game/action-map.mjs");
const soundscape = read("js/soundscape.js");
const audio = read("js/audio.js");
const mediaRecord = read("js/media-record.js");
const temporal = read("js/temporal.js");
const atlas = read("js/atlas.js");
const video = read("js/video.js");
read("robots.txt");
read("sitemap.xml");
read("game.html");

if (/<style\b/i.test(index)) {
  issues.push("index.html must keep presentation rules in linked stylesheets.");
}

const linkTags = [...index.matchAll(/<link\b[^>]*>/gi)].map((match) => match[0]);
const styleLinks = linkTags
  .filter((tag) => /\brel=["']stylesheet["']/i.test(tag))
  .map((tag) => tag.match(/\bhref=["']([^"']+)["']/i)?.[1])
  .filter(Boolean);
if (!styleLinks.length) issues.push("No linked stylesheets found in index.html.");

const shellVersion = serviceWorkerShell.match(
  /self\.JIHANKI_SHELL_VERSION\s*=\s*["']([^"']+)["']/,
)?.[1];
const shellArray = serviceWorkerShell.match(
  /self\.JIHANKI_SHELL\s*=\s*Object\.freeze\((\[[\s\S]*?\])\);/,
);
let cachedPaths = [];
if (!shellVersion || !shellArray) {
  issues.push("Generated offline-shell version or dependency array is missing.");
} else {
  try {
    cachedPaths = JSON.parse(shellArray[1]);
  } catch {
    issues.push("Generated offline-shell dependency array is not valid JSON.");
  }
}
requireText(
  serviceWorker,
  /importScripts\(["']\.\/sw-shell\.js["']\)/,
  "Service worker must import the generated offline-shell manifest.",
);
requireText(
  serviceWorker,
  /SHELL_CACHE\s*=\s*["']jihanki-shell-["']\s*\+\s*self\.JIHANKI_SHELL_VERSION/,
  "Shell cache namespace must use the generated content fingerprint.",
);
requireText(
  serviceWorker,
  /RUNTIME_CACHE\s*=\s*["']jihanki-runtime-["']\s*\+\s*self\.JIHANKI_SHELL_VERSION/,
  "Runtime cache namespace must use the same generated content fingerprint.",
);
requireText(
  serviceWorker,
  /MAX_RUNTIME_CACHE_ENTRIES\s*=\s*40/,
  "Runtime cache must retain its explicit entry bound.",
);
requireText(
  serviceWorker,
  /MAX_RUNTIME_CACHE_BYTES\s*=\s*50331648/,
  "Runtime cache must retain its explicit 48 MiB byte budget.",
);
requireText(
  serviceWorker,
  /async function trimRuntimeCache[\s\S]*?s\.length\s*>\s*40\s*\|\|\s*n\s*>\s*50331648/,
  "Runtime cache must evict least-recently-used entries when either bound is exceeded.",
);
requireText(
  serviceWorker,
  /CACHE_SIZE_HEADER\s*=\s*["']X-Jihanki-Cache-Size["']/,
  "Runtime cache entries must retain their byte-size metadata.",
);
requireText(
  serviceWorker,
  /maxAssetBytes/,
  "Runtime cache must enforce media-type-specific asset limits.",
);
for (const href of styleLinks) {
  if (/^(?:https?:)?\/\//i.test(href)) continue;
  if (!existsSync(path.join(root, href)))
    issues.push("Linked stylesheet does not resolve: " + href);
  if (!cachedPaths.includes("./" + href.replace(/^\.\//, "")))
    issues.push("Linked stylesheet is missing from the offline shell: " + href);
}
for (const asset of [
  "./index.html",
  "./js/machine-layout.js",
  "./js/machine.js",
  "./js/machine/artifact-window.js",
  "./js/machine/navigation-coordinator.js",
  "./js/machine/navigation-controller.js",
  "./js/machine/transaction-controller.js",
  "./js/machine/maintenance-controller.js",
  "./js/machine/public-api.js",
  "./js/game/cabinet-host.mjs",
  "./js/audio.js",
  "./js/soundscape.js",
  "./data/documents/search-index/index.json",
]) {
  if (!cachedPaths.includes(asset))
    issues.push("Required offline-shell dependency is missing: " + asset);
}

/* Physical machine and CRT geometry remain the measured 904 × 1656 artboard. */
const viewport = blockFor(shellCss, "#viewport {");
const cabinet = blockFor(shellCss, "#jihanki {");
const screen = blockFor(screenCss, "#screen {");
requireText(viewport, /width:\s*904px/, "Machine artboard width changed from 904px.");
requireText(viewport, /height:\s*1656px/, "Machine artboard height changed from 1656px.");
requireText(cabinet, /left:\s*3px/, "Physical cabinet X position changed.");
requireText(cabinet, /top:\s*8px/, "Physical cabinet Y position changed.");
requireText(cabinet, /width:\s*899px/, "Physical cabinet width changed.");
requireText(cabinet, /height:\s*1646px/, "Physical cabinet height changed.");
requireText(screen, /left:\s*176\.91px/, "CRT left coordinate changed.");
requireText(screen, /top:\s*134\.87px/, "CRT top coordinate changed.");
requireText(screen, /width:\s*549\.18px/, "CRT width changed.");
requireText(screen, /height:\s*431\.25px/, "CRT height changed.");

const scaleX = Number.parseFloat(tokenCss.match(/--jhk-crt-scale-x:\s*([\d.]+)/)?.[1] || "NaN");
const scaleY = Number.parseFloat(tokenCss.match(/--jhk-crt-scale-y:\s*([\d.]+)/)?.[1] || "NaN");
if (!Number.isFinite(scaleX) || scaleX <= 0)
  issues.push("Horizontal CRT scale token must be positive.");
if (!Number.isFinite(scaleY) || scaleY <= 0)
  issues.push("Vertical CRT scale token must be positive.");
requireText(
  screenCss,
  /transform:\s*scale\(var\(--jhk-crt-scale-x\),\s*var\(--jhk-crt-scale-y\)\)/,
  "CRT content must use the shared horizontal and vertical coordinate scales.",
);
requireText(
  machineLayout,
  /JIHANKI_MACHINE_LAYOUT\s*=\s*Object\.freeze/,
  "Responsive machine geometry must be owned by the extracted layout module.",
);
requireText(
  machineLayout,
  /width:\s*904,\s*height:\s*1656/,
  "Responsive machine layout must retain the measured artboard dimensions.",
);
requireText(
  machineLayout,
  /visualViewport\?\.addEventListener\("resize"/,
  "Layout must respond to visual viewport changes.",
);
requireText(
  machineLayout,
  /classList\.toggle\("machine-scroll"/,
  "Short mobile viewports must use the scrollable machine mode.",
);
requireText(
  machineLayout,
  /setProperty\(\s*"--sound-hit-width"/,
  "Sound interaction targets must scale with the measured CRT transform.",
);
requireText(
  machineLayout,
  /setProperty\(\s*"--sound-hit-height"/,
  "Sound interaction targets must scale vertically with the measured CRT transform.",
);

/* Current document and dialog shells. */
requireText(
  index,
  /id="artifact"[\s\S]*?role="dialog"[\s\S]*?aria-modal="true"[\s\S]*?aria-hidden="true"/,
  "The shared artifact window must remain an initially hidden modal dialog.",
);
requireText(
  index,
  /id="artifact-close"/,
  "The shared artifact window must retain its single close control.",
);
requireText(
  index,
  /id="artifact-content"/,
  "The shared artifact window must retain one content mount.",
);
requireText(
  artifactCss,
  /\.artifact-window\s*\{[^}]*max-height:\s*calc\(100dvh - 24px\)/s,
  "Artifact windows must remain bounded by the dynamic viewport.",
);
requireText(
  artifactCss,
  /\.artifact-window\s*\{[^}]*width:\s*min\(1240px/s,
  "Desktop artifact reading surface must retain the 1240px maximum width.",
);
requireText(
  gameDialogCss,
  /\.game-dialog-panel/,
  "Game dialog content must have its own stylesheet owner.",
);
if (/\.game-dialog-panel|\.game-pocket-detail/.test(artifactCss))
  issues.push("Game dialog and Pocket detail styling must remain in css/game-dialog.css.");
requireText(
  artifactWindow,
  /captureReturnFocus:\s*\w+/,
  "Artifact window must capture its return-focus target.",
);
requireText(
  artifactWindow,
  /restoreFocus:\s*function/,
  "Artifact window must restore focus to a connected opener.",
);
requireText(
  artifactWindow,
  /handleKeydown:\s*function/,
  "Artifact window must own Escape and Tab handling.",
);
requireText(
  artifactWindow,
  /"Escape" === \w+\.key/,
  "Escape handling must remain in the shared artifact-window owner.",
);
requireText(
  artifactWindow,
  /"Tab" !== \w+\.key/,
  "Tab trapping must remain in the shared artifact-window owner.",
);
requireText(
  machine,
  /JIHANKI_ARTIFACT_WINDOW\.handleKeydown\(e,\s*\w+\)/,
  "Machine keyboard handling must delegate to the artifact-window controller.",
);

/* Machine controllers: state and behavior live in their extracted owners. */
const scriptTags = [...index.matchAll(/<script\b[^>]*src=["']([^"']+)["'][^>]*>/gi)].map(
  (match) => match[1],
);
for (const dependency of [
  "js/machine-layout.js",
  "js/machine/artifact-window.js",
  "js/machine/navigation-coordinator.js",
  "js/machine/navigation-controller.js",
  "js/machine/transaction-controller.js",
  "js/machine/maintenance-controller.js",
  "js/machine/public-api.js",
]) {
  if (!scriptTags.includes(dependency)) issues.push("index.html must load " + dependency + ".");
  if (!cachedPaths.includes("./" + dependency))
    issues.push("Offline shell must cache " + dependency + ".");
}
if (
  !ordered(scriptTags, [
    "js/machine-layout.js",
    "js/atlas.js",
    "js/machine/artifact-window.js",
    "js/machine/navigation-coordinator.js",
    "js/machine/navigation-controller.js",
    "js/machine/transaction-controller.js",
    "js/machine/maintenance-controller.js",
    "js/machine/public-api.js",
    "js/machine.js",
  ])
) {
  issues.push("Machine modules must load before the machine host, in dependency order.");
}
if (!ordered(scriptTags, ["js/game-state.js", "js/game-save.js", "js/game-engine.js"])) {
  issues.push("The classic game engine must load after its state and save modules.");
}
requireText(
  machine,
  /JIHANKI_MACHINE_NAVIGATION\.create/,
  "Machine must create its state-only navigation coordinator.",
);
requireText(
  machine,
  /JIHANKI_MACHINE_NAVIGATION_CONTROLLER\.create/,
  "Machine must wire the navigation behavior controller.",
);
requireText(
  machine,
  /\w+\.handleClick\(e\.target\)/,
  "Machine click handling must delegate Atlas and Chronicle routing.",
);
requireText(
  machine,
  /JIHANKI_MACHINE_TRANSACTION_CONTROLLER\.create/,
  "Purchase orchestration must use the transaction controller.",
);
requireText(
  machine,
  /\w+\.purchase\(e\)/,
  "Machine purchases must route through the transaction controller.",
);
requireText(
  machine,
  /JIHANKI_MACHINE_MAINTENANCE_CONTROLLER\.create/,
  "Maintenance lifecycle must use the maintenance controller.",
);
requireText(
  machine,
  /\w+\.startHold/,
  "The physical MEMORY long-hold must route through the maintenance controller.",
);
requireText(
  machine,
  /JIHANKI_MACHINE_API\.create/,
  "Public machine methods must be composed by the machine API module.",
);
requireText(machineApi, /METHOD_NAMES/, "The machine API must keep an explicit method contract.");
requireText(machineApi, /Object\.freeze\(\w+\)/, "The public machine API must remain immutable.");
requireText(
  machine,
  /openGameDialog:\s*function/,
  "The machine public API must own game-dialog admission.",
);
requireText(
  machine,
  /closeGameDialog:\s*function/,
  "The machine public API must own game-dialog close routing.",
);
requireText(
  interaction,
  /EXIT_GAME_MODE/,
  "The interaction model must define the game-to-idle HOME transition.",
);
requireText(
  transactionController,
  /PURCHASE_ATTEMPT[\s\S]*?PURCHASE_COMPLETE[\s\S]*?PURCHASE_ABORT/,
  "The transaction controller must preserve attempt, completion, and rollback phases.",
);
requireText(
  maintenanceController,
  /startHold[\s\S]*?cancelHold/,
  "Maintenance hold ownership must include start and cancel paths.",
);
requireText(
  navigationController,
  /\[data-return-atlas\][\s\S]*?consumeAtlasReturn[\s\S]*?restoreMapSnapshot/,
  "Atlas BACK must consume the saved view and restore map state.",
);
requireText(
  navigationController,
  /\[data-temporal-open\]/,
  "Chronicle record opening must capture its Atlas return state in the navigation controller.",
);
requireText(
  navigationCoordinator,
  /captureAtlasReturn/,
  "Navigation state owner must capture the Atlas return snapshot.",
);
requireText(
  navigationCoordinator,
  /consumeAtlasReturn/,
  "Navigation state owner must consume the return snapshot once.",
);
requireText(
  temporal,
  /data-temporal-open/,
  "Temporal records must expose the current navigation contract.",
);
requireText(
  atlas,
  /JIHANKI_TEMPORAL/,
  "Atlas Chronicle must delegate its temporal view to the Temporal renderer.",
);

/* Canonical physical selectors and the separately owned game action bank. */
const categoryIds = ["video", "photo", "note", "yokai", "music", "sound", "text", "other"];
const productCount = countMatches(index, /class=["']product["']/g);
if (productCount !== 8)
  issues.push("The physical archive must retain its eight category selectors.");
for (const id of categoryIds) {
  if (!index.includes('id="' + id + '"'))
    issues.push("Missing physical archive category selector: " + id);
}
requireText(
  machine,
  /"sound" === \w+ \? \w+\(\) : \w+\(\w+\)/,
  "The physical SOUND selector must open the integrated Acoustic Field; other selectors open archive categories.",
);
requireText(index, /id="coin-button"/, "Physical COIN control must remain in the machine shell.");
requireText(index, /id="home-button"/, "Physical HOME control must remain in the machine shell.");
requireText(
  index,
  /id="memory-button"/,
  "Physical MEMORY control must remain in the machine shell.",
);
requireText(
  gameHost,
  /getElementById\("home-button"\)/,
  "Cabinet Host must bind the existing physical HOME control.",
);
requireText(
  gameHost,
  /getElementById\("memory-button"\)/,
  "Cabinet Host must bind the existing physical MEMORY control.",
);
const actionControls = countMatches(index, /data-game-control="button_[1-8]"/g);
if (actionControls !== 8)
  issues.push("The secondary game action bank must retain eight physical controls.");
if (countMatches(index, /data-game-action-icon/g) !== 8)
  issues.push("All eight game controls must retain an icon mount.");
if (countMatches(index, /data-game-action-label/g) !== 8)
  issues.push("All eight game controls must retain an accessible verb mount.");
requireText(index, /id="game-action-buttons"[^>]*hidden/, "Game action bank must start hidden.");
requireText(
  gameActionCss,
  /\.game-action-button\s*\{[^}]*width:\s*62\.76px[^}]*height:\s*60\.24px/s,
  "Physical action-bank button geometry must retain its measured dimensions.",
);
requireText(
  gameHost,
  /function Y\(\)[\s\S]*?g\.hidden = !t[\s\S]*?aria-hidden/,
  "Cabinet Host must synchronize action-bank visibility and accessibility state.",
);
requireText(
  gameHost,
  /resolveCabinetGameAction as a/,
  "The fixed round-button bank must use the shared scene-aware game action resolver.",
);
if (!gameHost.includes("function q() {") || !gameHost.includes('removeAttribute("data-game-hotspot")'))
  issues.push("The upper archive selectors must retain their category identity and be cleared of scene-hotspot assignments.");
if (gameHost.includes('c &&\n    c.addEventListener(\n      "click"'))
  issues.push("Cabinet Host must not intercept the physical archive-category selectors as game actions.");
requireText(
  actionMap,
  /CABINET_GAME_ACTIONS/,
  "Physical game verbs must come from the shared action map.",
);
requireText(
  actionMap,
  /resolveCabinetGameAction/,
  "The scene-aware fixed-verb resolver must be owned by the action-map module.",
);
requireText(
  gameHost,
  /window\.JIHANKI_MACHINE\?\.openGameDialog/,
  "Long-form game panels must use the machine-owned dialog API.",
);
requireText(
  gameHost,
  /function Z\(e\)/,
  "Pocket detail content must be projected by the Cabinet Host item renderer.",
);
requireText(
  gameHost,
  /data-game-dialog="pocket-details"/,
  "Pocket detail entry must use its stable game-dialog identifier.",
);
requireText(
  gameEngine,
  /API_VERSION:\s*1/,
  "The production game engine must retain public API version 1.",
);

/* Acoustic Field stays integrated with the physical SOUND bay and shared audio authority. */
requireText(
  machine,
  /JIHANKI_SOUNDSCAPE\.render\(\)[\s\S]*?JIHANKI_SOUNDSCAPE\.bind/,
  "SOUND must open and bind the existing Acoustic Field module inside the artifact window.",
);
requireText(
  soundscape,
  /data-sound-view="field"[\s\S]*?data-sound-view="instrument"[\s\S]*?data-sound-view="trace"/,
  "Acoustic Field must keep its Field, Instrument, and Trace views in one module.",
);
requireText(soundscape, /data-sound-record=/, "Field recordings must remain directly selectable.");
requireText(
  soundscape,
  /data-sound-trace-form/,
  "Acoustic traces must retain their local preservation form.",
);
requireText(
  soundscape,
  /JIHANKI_RELATIONSHIPS/,
  "Soundscape field relationships must use the canonical relationship service.",
);
requireText(
  soundscape,
  /JIHANKI_GEOGRAPHY/,
  "Soundscape location relationships must use the canonical geography index.",
);
requireText(
  soundscape,
  /t\.layers\.length\s*>=\s*3/,
  "The instrument must reject a fourth simultaneous source.",
);
requireText(
  soundscape,
  /THREE LAYERS OCCUPIED/,
  "The instrument must communicate its three-layer limit.",
);
requireText(soundscape, /03 LAYERS/, "The Instrument view must display its three-layer capacity.");
requireText(
  soundscape,
  /reversed:\s*e\.reversed/,
  "Saved acoustic traces must retain each layer's reverse state.",
);
requireText(
  audio,
  /createSoundLabLayer:\s*function/,
  "Instrument layers must be created by the shared audio owner.",
);
requireText(
  audio,
  /releaseSoundLabLayer:\s*function/,
  "Instrument layers must be released by the shared audio owner.",
);
requireText(
  audio,
  /eventSequence:\s*function/,
  "Machine sound cues must use the shared sequential audio API.",
);
requireText(
  audio,
  /bindMedia:\s*function/,
  "Archive media must be registered with the shared audio owner.",
);
requireText(
  soundCss,
  /\.sound-field-node\s*\{[^}]*width:\s*44px;[^}]*height:\s*44px/s,
  "Acoustic Field relationship nodes must retain 44px hit areas.",
);
requireText(
  soundCss,
  /\.sound-layer-remove\s*\{[^}]*width:\s*44px;[^}]*height:\s*44px/s,
  "Instrument layer removal must retain a 44px hit area.",
);
requireText(
  soundCss,
  /\.sound-lab-nav button\s*\{[^}]*min-height:\s*46px/s,
  "Acoustic Field view controls must retain comfortable touch targets.",
);
requireText(
  soundCss,
  /@container sound-lab \(width<=759px\)[\s\S]*?grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/,
  "Narrow Acoustic Field layouts must reflow instrument controls to two columns.",
);
requireText(
  soundCss,
  /@container sound-lab \(width>=760px\) and \(width<=1059px\)[\s\S]*?grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/,
  "Medium Acoustic Field layouts must use the four-column instrument grid.",
);
requireText(
  soundCss,
  /@container sound-lab \(width>=1060px\)/,
  "Wide Acoustic Field layouts must use the full three-column field layout.",
);
requireText(
  soundCss,
  /@media \(prefers-reduced-motion: reduce\)/,
  "Acoustic Field must respect reduced-motion preferences.",
);
requireText(
  soundCss,
  /body\.sound-lab-open #viewport/,
  "Acoustic Field must isolate the physical machine only while its overlay is open.",
);
requireText(
  soundCss,
  /#artifact:has\(\.sound-installation\)\s*\{[^}]*pointer-events:\s*none;[^}]*background:\s*0 0/s,
  "Acoustic Field must remain an integrated transparent artifact overlay.",
);
requireText(
  soundCss,
  /#artifact:has\(\.sound-installation\) \.artifact-window\s*\{[^}]*width:\s*100%;[^}]*max-width:\s*none;[^}]*height:\s*100dvh/s,
  "Acoustic Field must occupy the available viewport without a desktop width cap.",
);
requireText(
  soundCss,
  /env\(safe-area-inset-top\)[\s\S]*env\(safe-area-inset-left\)/,
  "Acoustic Field content must respect mobile safe areas.",
);
requireText(
  soundscape,
  /window\.JIHANKI_SOUNDSCAPE\s*=\s*Object\.freeze/,
  "Acoustic Field must expose one frozen public module API.",
);
if (/JIHANKI_LISTENING_ROOM|data-install-action|data-install-volume/.test(machine + index))
  issues.push("Retired Listening Room and duplicate Sound Lab entry points must remain absent.");

/* Archive audio/video use the shared media renderer and audio lifecycle. */
requireText(
  mediaRecord,
  /removeAttribute\("controls"\)/,
  "Custom media controls must replace browser-native controls after binding.",
);
requireText(mediaRecord, /data-media-play/, "Media records must expose play/pause controls.");
requireText(mediaRecord, /data-media-seek/, "Media records must expose a seek control.");
requireText(mediaRecord, /data-media-volume/, "Media records must expose a volume control.");
requireText(
  mediaRecord,
  /JIHANKI_MEDIA_RECORD\s*=\s*Object\.freeze/,
  "Audio and video records must share one media-record renderer.",
);
requireText(
  machine,
  /JIHANKI_MEDIA_RECORD\?\.render\(e\)/,
  "Archive media display must route through the shared renderer.",
);
requireText(
  machine,
  /JIHANKI_MEDIA_RECORD\.bind\(\w+\)/,
  "Rendered archive media must be bound through the shared media controller.",
);
requireText(
  video,
  /JIHANKI_VIDEO[\s\S]*description/,
  "Video descriptions must remain in their dedicated module.",
);
requireText(
  audio,
  /foregroundCount:\s*h\.size/,
  "Shared audio owner must expose its active foreground-media count.",
);
requireText(
  audio,
  /activeOwners:\s*P\(\)\.activeOwners/,
  "Shared audio owner must expose its active owner sessions.",
);
requireText(
  audio,
  /\["pause",\s*"ended",\s*"emptied",\s*"abort",\s*"error"\]/,
  "Shared audio owner must release foreground ownership on media terminal events.",
);
requireText(
  audio,
  /e\.addEventListener\(n,\s*t\)/,
  "Shared audio owner must subscribe each media element to terminal events.",
);

/* Typography uses shared roles without imposing stale view-specific sizes. */
for (const token of [
  "--jhk-font-reading",
  "--jhk-font-body",
  "--jhk-font-label",
  "--jhk-font-japanese",
  "--jhk-type-meta",
  "--jhk-type-body",
  "--jhk-type-display",
]) {
  if (!tokenCss.includes(token + ":")) issues.push("Missing shared typography token: " + token);
}
requireText(
  screenCss,
  /font-family:\s*var\(--jhk-font-reading\)/,
  "The physical CRT must use the shared digital reading role.",
);
requireText(
  screenCss,
  /boot-japanese[\s\S]*?var\(--jhk-font-japanese\)/,
  "Japanese CRT boot text must use the shared Japanese role.",
);
requireText(
  artifactCss,
  /\.artifact-window\s*\{[^}]*font-family:\s*var\(--jhk-font-body\)/s,
  "Artifact reading surfaces must use the shared body font.",
);
requireText(
  soundCss,
  /--sound-size-meta:\s*var\(--jhk-type-meta\)/,
  "Acoustic Field metadata must consume the shared metadata scale.",
);
requireText(
  soundCss,
  /--sound-size-body:\s*var\(--jhk-type-body\)/,
  "Acoustic Field reading text must consume the shared body scale.",
);
const typographySheets =
  shellCss +
  screenCss +
  artifactCss +
  artifactWideCss +
  gameDialogCss +
  soundCss +
  mediaRecordCss +
  archiveCss +
  mapCss +
  collectionCss +
  temporalCss +
  atlasCss;
if (/IBM Plex Sans/i.test(typographySheets))
  issues.push("Retired IBM Plex Sans must not re-enter shared interface typography.");

/* Atlas, map and Chronicle retain their shared return/navigation owners. */
requireText(
  navigationController,
  /data-return-atlas/,
  "Atlas BACK must be handled by the navigation controller.",
);
requireText(
  navigationController,
  /consumeAtlasReturn/,
  "Atlas BACK must consume its saved return context exactly once.",
);
requireText(
  navigationController,
  /data-temporal-open/,
  "Chronicle record activation must be handled by the navigation controller.",
);
requireText(
  navigationController,
  /captureAtlasReturn/,
  "Chronicle navigation must capture Atlas return state.",
);
requireText(
  navigationCoordinator,
  /captureAtlasReturn/,
  "Navigation state owner must retain the Atlas return snapshot.",
);
requireText(
  navigationCoordinator,
  /consumeAtlasReturn/,
  "Navigation state owner must expose one-shot return consumption.",
);
requireText(
  navigationController,
  /data-return-map/,
  "Map-origin returns must be recognized by the navigation controller.",
);
requireText(temporal, /data-temporal-open/, "Temporal renderer must produce record-open controls.");
requireText(atlas, /JIHANKI_TEMPORAL/, "Atlas Chronicle must use the shared Temporal renderer.");
requireText(
  mapCss,
  /\.memory-map-panel/,
  "Memory Map must retain its dedicated component stylesheet.",
);
requireText(
  collectionCss,
  /\.museum-tabs/,
  "Collection must retain its dedicated component stylesheet.",
);
requireText(
  collectionCss,
  /\.museum-more-list/,
  "Collection's secondary archive list must retain its dedicated stylesheet owner.",
);

/* Modular CSS order and component ownership. */
const expectedStyleOrder = [
  "css/modular-style.css",
  "css/archive-system.css",
  "css/jihanki-analog.css",
  "css/machine-shell.css",
  "css/game-action-buttons.css",
  "css/machine-screen.css",
  "css/artifact.css",
  "css/game-dialog.css",
  "css/media-record.css",
  "css/collection.css",
  "css/chronology.css",
  "css/memory-map.css",
  "css/atlas.css",
  "css/sound-lab.css",
  "css/crt-game.css",
  "css/artifact-wide.css",
];
if (!ordered(styleLinks, expectedStyleOrder))
  issues.push("Shared tokens and modular machine/view stylesheets must load in dependency order.");
requireText(
  mediaRecordCss,
  /\.media-record-controls/,
  "Media-record controls must retain their shared stylesheet owner.",
);
requireText(
  mediaRecordCss,
  /\.media-record-range/,
  "Media seeking must retain its shared range-control styling.",
);
requireText(
  crtGameCss,
  /#screen-content \.crt-game/,
  "Cabinet CRT content must retain its dedicated stylesheet owner.",
);
requireText(
  gameActionCss,
  /\.game-action-button/,
  "Physical game controls must retain their dedicated stylesheet owner.",
);

if (issues.length) {
  console.error("JIHANKI current-interface validation failed:");
  for (const issue of issues) console.error(" - " + issue);
  process.exit(1);
}
console.log("JIHANKI current-interface validation passed.");
console.log(
  "Validated shell/cache integrity, measured CRT geometry, extracted machine/game owners, Acoustic Field, shared media/audio, responsive touch targets, typography roles and Atlas/Chronicle return contracts.",
);
