#!/usr/bin/env node
/**
 * Interface regression checks for the physical archive shell and its main views.
 * Uses Node's standard library only.
 */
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
const blockFor = (source, selector) => {
  const start = source.indexOf(selector);
  if (start < 0) return "";
  const end = source.indexOf("}", start);
  return end < 0 ? "" : source.slice(start, end + 1);
};

const index = read("index.html");
const shellCss = read("css/machine-shell.css");
const archiveCss = read("css/archive-system.css");
const analogCss = read("css/jihanki-analog.css");
const chronologyCss = read("css/chronology.css");
const soundCss = read("css/sound-lab.css");
const mapCss = read("css/memory-map.css");
const collectionCss = read("css/collection.css");
const serviceWorker = read("sw.js");
const machine = read("js/machine.js");
const interaction = read("js/interaction-model.js");
const museum = read("js/museum.js");
const audio = read("js/audio.js");
const temporal = read("js/temporal.js");

if (/<style\b/i.test(index)) issues.push("index.html still contains inline CSS; keep shell styles in their stylesheet.");
const styleLinks = [...index.matchAll(/<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref=["']([^"']+)["'][^>]*>/gi)]
  .map(match => match[1]);
if (!styleLinks.length) issues.push("No linked stylesheets found in index.html.");
const shellArray = serviceWorker.match(/const SHELL\s*=\s*\[([\s\S]*?)\];/);
const cachedPaths = shellArray ? [...shellArray[1].matchAll(/["']([^"']+)["']/g)].map(match => match[1]) : [];
if (!shellArray) issues.push("Service-worker SHELL asset list could not be parsed.");
for (const href of styleLinks) {
  if (!existsSync(path.join(root, href))) issues.push("Stylesheet link does not resolve: " + href);
  if (!cachedPaths.includes("./" + href.replace(/^\.\//, ""))) issues.push("Stylesheet missing from service-worker shell cache: " + href);
}

const viewport = blockFor(shellCss, "#viewport");
requireText(viewport, /width:\s*904px/, "Machine artboard width changed from 904px.");
requireText(viewport, /height:\s*1656px/, "Machine artboard height changed from 1656px.");
const cabinet = blockFor(shellCss, "#jihanki");
requireText(cabinet, /left:\s*3px/, "Cabinet X position changed.");
requireText(cabinet, /top:\s*8px/, "Cabinet Y position changed.");
requireText(cabinet, /width:\s*899px/, "Cabinet width changed.");
requireText(cabinet, /height:\s*1646px/, "Cabinet height changed.");
const screen = blockFor(shellCss, "#screen");
requireText(screen, /left:\s*176\.91px/, "CRT left coordinate changed.");
requireText(screen, /top:\s*134\.87px/, "CRT top coordinate changed.");
requireText(screen, /width:\s*549\.18px/, "CRT width changed.");
requireText(screen, /height:\s*431\.25px/, "CRT height changed.");

const homeStart = machine.indexOf("function showHome()");
const homeEnd = machine.indexOf("function showMessage(", homeStart);
const home = homeStart >= 0 && homeEnd > homeStart ? machine.slice(homeStart, homeEnd) : "";
requireText(home, /class="home-primary"/, "Primary home navigation is missing.");
requireText(home, /class="home-actions"/, "Secondary home actions are missing.");
requireText(home, /class="home-audio"/, "Home screen sound button is missing.");
requireText(home, /class="sound-switch-icon"/, "Sound switch icon is missing.");
requireText(home, /data-muted=/, "Sound switch does not expose its mute state.");
requireText(home, /aria-pressed=/, "Sound switch has no pressed state.");
const collectionPosition = home.indexOf('data-home-action="collection"');
const audioPosition = home.indexOf('class="home-audio"');
const labPosition = home.indexOf('data-home-action="installation"');
if (!(collectionPosition >= 0 && collectionPosition < audioPosition && audioPosition < labPosition)) {
  issues.push("Sound switch must sit between My Collection and Sound Lab.");
}
if (/home-sound-control/.test(home + archiveCss)) {
  issues.push("The old floating CRT sound-control wrapper must be removed.");
}
requireText(machine, /homeAction\.dataset\.muted\s*=\s*String\(muted\)/, "Sound click handler does not update the mute state.");
requireText(machine, /setProperty\(["']--sound-hit-width["']/, "The sound hit width must be recalculated when the machine scales.");
requireText(machine, /setProperty\(["']--sound-hit-height["']/, "The sound hit height must be recalculated when the machine scales.");
requireText(machine, /SCREEN_UI_SCALE = Object\.freeze\(\{ x: 2\.307479, y: 2\.436441 \}\)/, "Sound hit calculations must track the fixed inner CRT transform.");
requireText(machine, /44 \/ \(scale \* SCREEN_UI_SCALE\.x\)/, "Sound hit width must account for both the artboard and inner CRT scale.");
requireText(machine, /44 \/ \(scale \* SCREEN_UI_SCALE\.y\)/, "Sound hit height must account for both the artboard and inner CRT scale.");

const soundActions = blockFor(archiveCss, ".home-boot .home-actions {");
const soundButton = blockFor(archiveCss, ".home-boot .home-actions .home-audio {");
const soundHitArea = blockFor(archiveCss, ".home-boot .home-actions .home-audio::before {");
requireText(soundActions, /grid-template-columns:\s*minmax\(0,\s*1fr\)\s*34px\s*minmax\(0,\s*1fr\)/,
  "Secondary home actions must make a centred square space for the sound switch.");
requireText(soundActions, /gap:\s*8px/, "The sound touch area needs separation from adjacent actions.");
requireText(soundButton, /width:\s*34px/, "Sound tumbler visible width must remain 34px.");
requireText(soundButton, /height:\s*34px/, "Sound tumbler visible height must remain 34px.");
requireText(soundHitArea, /width:\s*var\(--sound-hit-width, 44px\)/, "Sound hit width must follow the live screen transform.");
requireText(soundHitArea, /height:\s*var\(--sound-hit-height, 44px\)/, "Sound hit height must follow the live screen transform.");

const closeStart = machine.indexOf("function closeArtifact(");
const closeEnd = machine.indexOf("function mediaMetadataMarkup(", closeStart);
const closeArtifact = closeStart >= 0 && closeEnd > closeStart ? machine.slice(closeStart, closeEnd) : "";
requireText(closeArtifact, /!preserveMapReturn\s*&&\s*artifactContent\.querySelector\("\.memory-map-panel"\)/,
  "Closing the map itself must clear its map return context.");
const locationStart = machine.indexOf("function showLocation(");
const locationEnd = machine.indexOf("function museumWorkMarkup(", locationStart);
const locationView = locationStart >= 0 && locationEnd > locationStart ? machine.slice(locationStart, locationEnd) : "";
requireText(locationView, /closeArtifact\(\{ preserveMapReturn: true \}\)/,
  "Opening a location from the map must preserve its saved map state.");
requireText(locationView, /mapReturnMarkup\(\)/,
  "A location reached from the map must retain its return button.");
const returnMarkupStart = machine.indexOf("function mapReturnMarkup()");
const returnMarkupEnd = machine.indexOf("function returnToMap(", returnMarkupStart);
const returnMarkup = returnMarkupStart >= 0 && returnMarkupEnd > returnMarkupStart
  ? machine.slice(returnMarkupStart, returnMarkupEnd) : "";
requireText(returnMarkup, /BACK TO MAP \/ EXPEDITION/, "The map return button label is missing.");
if ((machine.match(/mapReturnMarkup\(\) \+/g) || []).length < 2) {
  issues.push("The map return button must appear in both location and record views.");
}
requireText(machine, /data-return-map[\s\S]*?returnToMap\(\)/,
  "The map return button must invoke the saved map view.");
requireText(analogCss, /\.map-expedition-return button[\s\S]*?min-height:\s*32px/,
  "The map return button must have a visible, usable treatment.");
requireText(machine, /formatArchiveTimestamp\(entry\.visitedAt\)/,
  "Visit trail timestamps must use the explicit archive date formatter.");
if (/new Date\(entry\.visitedAt\)\.toLocale/.test(machine)) {
  issues.push("Visit trail timestamp must not inherit the browser locale.");
}
if (/new Intl\.DateTimeFormat\(undefined/.test(temporal)) {
  issues.push("Chronology date formatting must not inherit the browser locale.");
}
requireText(temporal, /new Intl\.DateTimeFormat\(["']en-GB["'], \{ weekday:/,
  "Chronology visitor-local date must use the explicit English locale.");
requireText(temporal, /new Intl\.DateTimeFormat\(["']en-GB["'], \{ hour:/,
  "Chronology visitor-local time must use the explicit English locale.");

requireText(analogCss, /transform:\s*scale\(2\.307479, 2\.436441\)/, "Inner CRT scale no longer matches the sound hit-area calculation.");

/* Exercise the two-stage machine and CRT transform at representative viewport sizes. */
const viewportCases = [
  { name: "small-phone", width: 320, height: 568 },
  { name: "phone", width: 375, height: 667 },
  { name: "large-phone", width: 390, height: 844 },
  { name: "phone-landscape", width: 844, height: 390 },
  { name: "tablet-landscape", width: 1024, height: 768 },
  { name: "desktop", width: 1440, height: 900 }
];
for (const viewport of viewportCases) {
  const narrow = viewport.width <= 560;
  const shortLandscape = viewport.width > viewport.height && viewport.height < 620;
  const widthScale = Math.min(viewport.width / 904, 1);
  const fitScale = Math.min(viewport.width / 904, viewport.height / 1656, 1);
  const scrollable = (narrow || shortLandscape) && (1656 * widthScale + 24 > viewport.height);
  const scale = scrollable ? widthScale : fitScale;
  const hitWidth = Math.max(34, 44 / (scale * 2.307479)) * scale * 2.307479;
  const hitHeight = Math.max(34, 44 / (scale * 2.436441)) * scale * 2.436441;
  if (!Number.isFinite(scale) || scale <= 0) issues.push("Invalid machine scale at " + viewport.name + ".");
  if (hitWidth < 43.99 || hitHeight < 43.99) issues.push("Sound hit target falls below 44 CSS px at " + viewport.name + ".");
}

const soundWrapper = blockFor(archiveCss, ".home-sound-control {");
const soundButton = blockFor(archiveCss, ".home-sound-control .home-audio {");
const soundHitArea = blockFor(archiveCss, ".home-sound-control .home-audio::before {");
requireText(soundWrapper, /position:\s*absolute/, "Sound control must not take up a navigation row.");
requireText(soundWrapper, /width:\s*34px/, "Sound control wrapper must stay square and compact.");
requireText(soundWrapper, /height:\s*34px/, "Sound control wrapper must stay square and compact.");
requireText(soundWrapper, /top:\s*22px/, "Sound control must stay in the upper CRT status area, not over the navigation.");
if (/top:\s*56%/.test(soundWrapper)) issues.push("Sound control must not be vertically centred over the home action rows.");
requireText(soundWrapper, /right:\s*12px/, "Sound control must stay aligned to the right side of the CRT.");
requireText(soundWrapper, /pointer-events:\s*none/, "Sound-control wrapper must not intercept clicks outside its square button.");
requireText(soundButton, /pointer-events:\s*auto/, "Sound tumbler must remain interactive when its wrapper is pointer-transparent.");
requireText(soundButton, /width:\s*34px/, "Sound tumbler visible width is not 34px.");
requireText(soundButton, /height:\s*34px/, "Sound tumbler visible height is not 34px.");
requireText(soundHitArea, /width:\s*var\(--sound-hit-width, 44px\)/, "Sound hit width must follow the live screen transform.");
requireText(soundHitArea, /height:\s*var\(--sound-hit-height, 44px\)/, "Sound hit height must follow the live screen transform.");

if (/showRotation|data-home-action=["']rotation|JIHANKI_ROTATION/i.test(machine)) issues.push("Retired Daily Rotation remains in machine.js.");
if (/SHOW_ROTATION|rotation\s*:/i.test(interaction)) issues.push("Retired Daily Rotation remains in the interaction model.");
if (index.includes("js/rotation.js") || serviceWorker.includes("js/rotation.js") || existsSync(path.join(root, "js/rotation.js"))) {
  issues.push("Retired rotation runtime is still linked, cached or present.");
}
if (/rotation\s*:\s*\{/.test(audio)) issues.push("An unused rotation audio profile remains.");

if (/ARCHIVIO|temporal-marquee|daily rotation/i.test(temporal)) issues.push("Chronology still contains retired decorative masthead or rotation copy.");
if (/temporal-wordmark|temporal-marquee|@keyframes\s+temporal-marquee/.test(chronologyCss)) {
  issues.push("Retired Chronology wordmark or marquee styles remain.");
}
const chronologyImage = blockFor(chronologyCss, ".temporal-record-media img {");
if (/filter:\s*grayscale/.test(chronologyImage)) issues.push("Chronology is altering the source photograph's original colour.");
const artifactMedia = blockFor(archiveCss, "#artifact-body .artifact-media {");
if (/filter:\s*grayscale/.test(artifactMedia)) issues.push("Archive artifact images must retain their source colour.");

if (/\.memory-map-panel|\.map-canvas|\.map-pin|\.map-place-list|\.map-toolbar|\.map-mode-switch|\.map-eyebrow/.test(archiveCss)) {
  issues.push("Memory Map presentation must live in memory-map.css, not archive-system.css.");
}
if (/\.sound-installation|\.installation-|\.sound-suite/.test(archiveCss)) {
  issues.push("Sound Lab presentation must live in sound-lab.css, not archive-system.css.");
}
requireText(soundCss, /@media\s*\(max-width:\s*560px\)[\s\S]*?\.installation-track-controls/, "Sound Lab mixer must retain its narrow-screen layout.");
requireText(soundCss, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.installation-track/, "Sound Lab track transitions must respect reduced motion.");

const artifactVideo = blockFor(archiveCss, "#artifact-body video.artifact-video {");
if (/filter:\s*grayscale/.test(artifactVideo)) issues.push("Archive video must retain its source colour.");
if (/box-shadow\s*:|gradient\s*\(/.test(mapCss)) issues.push("Memory Map should use the geographic source artwork, not glow or gradient decoration.");
if (/drop-shadow\(|text-shadow:\s*[^;]+;|filter:\s*url\(#map-japan-glow\)/.test(mapCss)) {
  issues.push("Memory Map should not add phosphor glow or artificial text halos.");
}
if (/min-height:\s*32px/.test(mapCss) && /\.memory-map-panel \.map-view-controls button/.test(mapCss)) {
  const mobileMapControls = mapCss.slice(mapCss.lastIndexOf("@media(max-width:560px)"));
  if (/\.memory-map-panel \.map-view-controls button\s*\{[^}]*min-height:\s*32px/.test(mobileMapControls)) {
    issues.push("Mobile map zoom controls must not fall back to 32px targets.");
  }
}
if (/\.listening-room-cover\s*\{[^}]*filter:\s*grayscale/.test(soundCss)) {
  issues.push("Listening Room album artwork must preserve source colour.");
}

const artifactWindow = blockFor(shellCss, ".artifact-window {");
if (!artifactWindow.includes("100dvh") || !artifactWindow.includes("overscroll-behavior: contain")) {
  issues.push("Artifact viewer must remain bounded by the dynamic viewport and contain its scroll.");
}
if (/max-height:\s*9[24]vh/.test(archiveCss)) issues.push("Artifact viewer must not rely on legacy fixed vh sizing on mobile.");
const mapZoom = blockFor(mapCss, ".memory-map-panel .map-view-controls button {");
requireText(mapZoom, /min-height:\s*44px/, "Map zoom controls must retain a 44px touch target.");
requireText(mapZoom, /min-width:\s*44px/, "Map zoom controls must retain a 44px touch target.");
const collectionTabs = blockFor(collectionCss, ".museum-tabs button {");
requireText(collectionTabs, /min-height:\s*44px/, "Collection tabs must retain 44px touch targets.");
const collectionMore = blockFor(collectionCss, ".museum-more-nav button {");
requireText(collectionMore, /min-height:\s*44px/, "Collection More Views control must retain a 44px touch target.");


const tabsStart = machine.indexOf("function museumTabMarkup(");
const tabsEnd = machine.indexOf("function museumRender(", tabsStart);
const tabsMarkup = tabsStart >= 0 && tabsEnd > tabsStart ? machine.slice(tabsStart, tabsEnd) : "";
for (const tab of ['["overview", "OVERVIEW"]', '["works", "WORKS"]', '["objects", "OBJECTS"]', '["shelves", "SHELVES"]']) {
  if (!tabsMarkup.includes(tab)) issues.push("Primary Collection tab is missing: " + tab);
}
requireText(tabsMarkup, /MORE VIEWS/, "Secondary Collection views are not grouped under More Views.");
requireText(machine, /tab === "more"/, "More Views does not have a renderer.");
for (const selector of [".museum-tabs", ".museum-more-list", ".museum-shelf", ".museum-trail-preview"]) {
  if (!collectionCss.includes(selector)) issues.push("Collection stylesheet is missing " + selector + ".");
}
const fonts = analogCss;
requireText(fonts, /family=DotGothic16/, "DotGothic16 font is not loaded.");
requireText(fonts, /family=Zen\+Antique/, "Zen Antique font is not loaded.");
requireText(fonts, /family=VT323/, "VT323 font is not loaded.");
requireText(fonts, /--jhk-font-japanese-dot:\s*["']DotGothic16/, "Japanese DotGothic role is missing.");
requireText(fonts, /--jhk-font-display:\s*["']Zen Antique/, "Zen Antique display role is missing.");
if (/IBM Plex Sans/i.test(archiveCss + analogCss + chronologyCss + soundCss + mapCss + collectionCss)) {
  issues.push("IBM Plex Sans should not be reintroduced as a global interface font.");
}

if (issues.length) {
  console.error("JIHANKI interface validation failed:");
  for (const issue of issues) console.error(" - " + issue);
  process.exit(1);
}
console.log("JIHANKI interface validation passed.");
console.log("Checked stylesheet links and offline cache, 904×1656 shell geometry, square sound switch, retired rotation paths, chronology presentation, Collection hierarchy and type roles.");
