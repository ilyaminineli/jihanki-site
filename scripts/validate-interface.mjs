#!/usr/bin/env node
/* Interface regression checks for the physical archive shell and its main views */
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
const screenCss = read("css/machine-screen.css");
const artifactCss = read("css/artifact.css");
const artifactWideCss = read("css/artifact-wide.css");
const gameDialogCss = read("css/game-dialog.css");
const crtGameCss = read("css/crt-game.css");
const gameActionCss = read("css/game-action-buttons.css");
const bootStatus = read("js/boot-status.js");
const gameHost = read("js/game/cabinet-host.mjs");
const mediaRecordCss = read("css/media-record.css");
const tokenCss = read("css/modular-style.css");
const archiveCss = read("css/archive-system.css");
const atlasCss = read("css/atlas.css");
const analogCss = read("css/jihanki-analog.css");
const chronologyCss = read("css/chronology.css");
const soundCss = read("css/sound-lab.css");
const soundscape = read("js/soundscape.js");
const mapCss = read("css/memory-map.css");
const collectionCss = read("css/collection.css");
const aokigaharaCss = read("css/aokigahara.css");
const aokigaharaIndex = read("projects/aokigahara/index.html");
const serviceWorker = read("sw.js");
const serviceWorkerShell = read("sw-shell.js");
const machine = read("js/machine.js");
const machineLayout = read("js/machine-layout.js");
const robots = read("robots.txt");
const sitemap = read("sitemap.xml");
const gamePage = read("game.html");
const mediaRecord = read("js/media-record.js");
const video = read("js/video.js");
const interaction = read("js/interaction-model.js");
const museum = read("js/museum.js");
const audio = read("js/audio.js");
const temporal = read("js/temporal.js");

if (/<style\b/i.test(index))
  issues.push(
    "index.html still contains inline CSS; keep shell styles in their stylesheet.",
  );
const styleLinks = [
  ...index.matchAll(
    /<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref=["']([^"']+)["'][^>]*>/gi,
  ),
].map((match) => match[1]);
if (!styleLinks.length)
  issues.push("No linked stylesheets found in index.html.");
const shellArray = serviceWorkerShell.match(
  /self\.JIHANKI_SHELL\s*=\s*Object\.freeze\((\[[\s\S]*?\])\);/,
);
let cachedPaths = [];
if (shellArray) {
  try {
    cachedPaths = JSON.parse(shellArray[1]);
  } catch (_) {
    issues.push("Generated service-worker shell is not valid JSON.");
  }
} else {
  issues.push("Generated service-worker shell asset list could not be parsed.");
}
requireText(
  serviceWorker,
  /importScripts\(["']\.\/sw-shell\.js["']\)/,
  "Service worker must import its generated dependency manifest.",
);
requireText(
  serviceWorker,
  /const RUNTIME_CACHE = ["']jihanki-runtime-["'] \+ self\.JIHANKI_SHELL_VERSION/,
  "Runtime cache namespace must follow the same content fingerprint as the shell.",
);
requireText(
  serviceWorker,
  /MAX_RUNTIME_CACHE_ENTRIES\s*=\s*40/,
  "Runtime cache must have an explicit entry bound.",
);
requireText(
  serviceWorker,
  /MAX_RUNTIME_CACHE_BYTES\s*=\s*48\s*\*\s*1024\s*\*\s*1024/,
  "Runtime cache must have an explicit byte budget.",
);
requireText(
  serviceWorker,
  /async function trimRuntimeCache[\s\S]*?MAX_RUNTIME_CACHE_BYTES/,
  "Runtime cache must evict entries when count or byte budget is exceeded.",
);
for (const href of styleLinks) {
  if (/^https?:\/\//i.test(href)) continue;
  if (!existsSync(path.join(root, href)))
    issues.push("Stylesheet link does not resolve: " + href);
  if (!cachedPaths.includes("./" + href.replace(/^\.\//, "")))
    issues.push("Stylesheet missing from service-worker shell cache: " + href);
}

requireText(
  gameDialogCss,
  /\.game-dialog-panel/,
  "Expanded game dialog content must have its own stylesheet owner.",
);
if (/\.game-dialog-panel|\.game-pocket-detail/.test(artifactCss)) {
  issues.push(
    "Game dialog content belongs in css/game-dialog.css, not css/artifact.css.",
  );
}

const viewport = blockFor(shellCss, "#viewport");
requireText(
  viewport,
  /width:\s*904px/,
  "Machine artboard width changed from 904px.",
);
requireText(
  viewport,
  /height:\s*1656px/,
  "Machine artboard height changed from 1656px.",
);
const cabinet = blockFor(shellCss, "#jihanki");
requireText(cabinet, /left:\s*3px/, "Cabinet X position changed.");
requireText(cabinet, /top:\s*8px/, "Cabinet Y position changed.");
requireText(cabinet, /width:\s*899px/, "Cabinet width changed.");
requireText(cabinet, /height:\s*1646px/, "Cabinet height changed.");
const screen = blockFor(screenCss, "#screen");
requireText(screen, /left:\s*176\.91px/, "CRT left coordinate changed.");
requireText(screen, /top:\s*134\.87px/, "CRT top coordinate changed.");
requireText(screen, /width:\s*549\.18px/, "CRT width changed.");
requireText(screen, /height:\s*431\.25px/, "CRT height changed.");

const homeStart = machine.indexOf("function showHome()");
const homeEnd = machine.indexOf("function showMessage(", homeStart);
const home =
  homeStart >= 0 && homeEnd > homeStart
    ? machine.slice(homeStart, homeEnd)
    : "";
const messageStart = machine.indexOf("function showMessage(");
const messageEnd = machine.indexOf("function openSystemPanel(", messageStart);
const message =
  messageStart >= 0 && messageEnd > messageStart
    ? machine.slice(messageStart, messageEnd)
    : "";
requireText(
  message,
  /class="boot"/,
  "Generated CRT messages must retain the boot typography container.",
);
requireText(
  message,
  /class="boot-title"/,
  "Generated CRT messages must retain the title typography role.",
);
requireText(
  message,
  /class="boot-subtitle"/,
  "Generated CRT messages must retain the subtitle typography role.",
);
requireText(
  home,
  /class="boot home-boot"/,
  "The generated home screen must retain its CRT boot container.",
);
requireText(
  home,
  /class="boot-japanese">自販機/,
  "The generated home screen must retain Japanese boot typography.",
);
requireText(
  home,
  /class="boot-title">JIHANKI/,
  "The generated home screen must retain its English VT323 wordmark.",
);
requireText(
  home,
  /class="boot-loading"/,
  "The generated home screen must retain its CRT status line.",
);
requireText(
  index,
  /<script src="js\/events\.js"><\/script>\s*<script src="js\/boot-status\.js"><\/script>/,
  "The action-aware CRT status controller must load immediately after the local event journal.",
);
requireText(
  bootStatus,
  /function homeLine\(fallback\)/,
  "The CRT status controller must provide a varied home-line fallback.",
);
requireText(
  bootStatus,
  /category-opened[\s\S]*?memory-opened[\s\S]*?coin-accepted/,
  "The CRT status controller must reflect archive browsing, record inspection and credits.",
);
requireText(
  bootStatus,
  /location-opened[\s\S]*?museum-opened[\s\S]*?sound-weave-started/,
  "The CRT status controller must reflect map/location, collection and acoustic-instrument activity.",
);
requireText(
  bootStatus,
  /game-dialog-opened[\s\S]*?maintenance-opened/,
  "The CRT status controller must reflect game and maintenance activity.",
);
requireText(
  bootStatus,
  /document\.addEventListener\(\s*"play"[\s\S]*?document\.addEventListener\(\s*"pause"[\s\S]*?document\.addEventListener\(\s*"ended"/,
  "The CRT status controller must follow real media playback events.",
);
requireText(
  machine,
  /JIHANKI_BOOT_STATUS\?\.homeLine\(personalityLine\)/,
  "HOME must prefer the contextual status while retaining the personality fallback.",
);
requireText(
  machine,
  /JIHANKI_BOOT_STATUS\?\.signal\("map"/,
  "Opening the Memory Map must provide a contextual CRT status.",
);
requireText(
  machine,
  /JIHANKI_BOOT_STATUS\?\.signal\("search"/,
  "Archive search must provide a contextual CRT status.",
);
requireText(
  gameHost,
  /JIHANKI_BOOT_STATUS\?\.signal\("gameAction"/,
  "Accepted game actions must update the contextual CRT status.",
);

requireText(
  home,
  /class="home-primary"/,
  "Primary home navigation is missing.",
);
requireText(
  home,
  /data-home-action="map">ATLAS OF TRACES/,
  "Main home menu must expose Atlas of Traces as its primary action.",
);
requireText(
  machine,
  /if \(action === "map"\)\s*\{[\s\S]*?openAtlas\("territory"\)/,
  "The primary home action must open Atlas / Territory.",
);
if (/data-home-action="installation"|SOUND LAB/.test(home)) {
  issues.push(
    "The duplicate Sound Lab home shortcut must stay removed; SOUND is the single entry point.",
  );
}
requireText(
  machine,
  /if \(category === "sound"\) openSoundscape\(\)/,
  "The physical SOUND bay must open the Acoustic Field workspace.",
);
requireText(
  home,
  /class="home-actions"/,
  "Secondary home actions are missing.",
);
requireText(
  home,
  /data-home-action="collection"/,
  "Collection action is missing from the home row.",
);
requireText(
  home,
  /data-home-action="map"/,
  "Memory Map action is missing from the home row.",
);
requireText(
  home,
  /data-home-action="search"/,
  "Search action is missing from the home row.",
);
requireText(
  home,
  /class="home-audio"/,
  "Home screen sound control is missing.",
);
const categoryStart = machine.indexOf("function showCategory(");
const categoryEnd = machine.indexOf("function closeArtifact(", categoryStart);
const categoryRenderer =
  categoryStart >= 0 && categoryEnd > categoryStart
    ? machine.slice(categoryStart, categoryEnd)
    : "";
requireText(
  categoryRenderer,
  /screen\.innerHTML\s*=\s*'<div class="archive"/,
  "All physical archive categories must render through the shared CRT archive container.",
);
requireText(
  categoryRenderer,
  /class="archive"/,
  "The category renderer must retain the shared scrollable archive surface.",
);

requireText(
  home,
  /data-muted=/,
  "Sound control does not expose its mute state.",
);
requireText(home, /aria-pressed=/, "Sound control has no pressed state.");
const collectionPosition = home.indexOf('data-home-action="collection"');
const mapPosition = home.indexOf('data-home-action="map"');
const searchPosition = home.indexOf('data-home-action="search"');
const audioPosition = home.indexOf('class="home-audio"');
if (!(
  mapPosition >= 0 &&
  mapPosition < collectionPosition &&
  collectionPosition < searchPosition &&
  searchPosition < audioPosition
)) {
  issues.push(
    "Home order must be Atlas first, then Collection and Search, with the square sound pictogram last.",
  );
}
if (/home-sound-control/.test(home + archiveCss)) {
  issues.push("The old floating CRT sound-control wrapper must be removed.");
}
requireText(
  machine,
  /homeAction\.dataset\.muted\s*=\s*String\(muted\)/,
  "Sound click handler does not update the mute state.",
);
const homeActions = blockFor(
  screenCss,
  "#screen-content .home-boot .home-actions {",
);
const homeTextButtons = blockFor(
  screenCss,
  "#screen-content .home-boot .home-actions > button:not(.home-audio) {",
);
const homeAudioButton = blockFor(
  screenCss,
  "#screen-content .home-boot .home-actions > button.home-audio {",
);
requireText(
  homeActions,
  /grid-template-columns:\s*minmax\(0,\s*1fr\)\s+minmax\(0,\s*1fr\)\s+26px/,
  "The home action row must balance Collection and Search beside a compact square sound control.",
);
requireText(
  homeActions,
  /width:\s*min\(100%,\s*214px\)/,
  "The home action row must align to the primary Atlas button measure.",
);
requireText(
  homeTextButtons,
  /min-height:\s*26px;[\s\S]*?height:\s*26px/,
  "Collection and Search must share equal compact CRT-scale action targets.",
);
requireText(
  homeAudioButton,
  /inline-size:\s*26px !important;[\s\S]*?block-size:\s*26px !important;[\s\S]*?aspect-ratio:\s*1 \/ 1;/,
  "The SOUND ON/OFF control must be a compact square pictogram target.",
);
requireText(
  screenCss,
  /\.home-audio-icon\s*\{[^}]*width:\s*13px;[^}]*height:\s*13px/s,
  "The sound control pictogram must remain visually subordinate to the text actions.",
);
requireText(
  machine,
  /class="home-audio-icon"/,
  "The home sound toggle must render its speaker pictogram.",
);
requireText(
  machine,
  /home-audio-muted-mark/,
  "The speaker pictogram must provide a visible muted state.",
);
requireText(
  shellCss,
  /\.product\s*\{[^}]*font-size:\s*22px/s,
  "Physical archive selector captions must use the enlarged machine label scale.",
);
requireText(
  shellCss,
  /\.machine-control\s*\{[^}]*font-size:\s*18px/s,
  "Physical COIN and HOME captions must use the enlarged machine label scale.",
);
requireText(
  shellCss,
  /#memory-button\s*\{[\s\S]*?font-size:\s*18px/s,
  "The MEMORY / PICK UP caption must use the enlarged machine label scale.",
);
requireText(
  gameActionCss,
  /\.game-action-icon\s*\{[^}]*width:\s*26px[^}]*height:\s*26px/s,
  "Game-action pictograms must be enlarged while their hit boxes keep measured dimensions.",
);
requireText(
  screenCss,
  /#screen-content \.archive-item\s*\{[^}]*font-size:\s*9\.5px/s,
  "CRT archive entries must use the enlarged archive label scale.",
);
requireText(
  crtGameCss,
  /#screen-content \.crt-game-hotspot-label\s*\{[^}]*font-size:\s*9px/s,
  "CRT scene-action labels must use the enlarged game label scale.",
);
requireText(
  audio,
  /if \(muted \|\| activeMedia\.size > 0\) return 0;/,
  "Ambient audio must fade to silence while foreground audio or video plays.",
);
requireText(
  audio,
  /const fade = target === 0 \? 0\.24 : 0\.16;/,
  "Ambient audio must fade out smoothly and restore gradually.",
);
requireText(
  audio,
  /media\.addEventListener\("play",\s*\(\)\s*=>\s*\{[\s\S]*?activeMedia\.add\(media\);[\s\S]*?\}\);/s,
  "Foreground playback must activate ambient suppression.",
);
for (const event of ["pause", "ended", "emptied", "abort", "error"]) {
  requireText(
    audio,
    new RegExp("media\\.addEventListener\\(eventName,\\s*releaseActive\\)"),
    "Ambient suppression must release on media " + event + ".",
  );
}
requireText(
  machine,
  /window\.JIHANKI_AUDIO\.bindMedia\(body\)/,
  "Archive audio and video elements must be registered with ambient suppression.",
);

const closeStart = machine.indexOf("function closeArtifact(");
const closeEnd = machine.indexOf("function bindImageFallback(", closeStart);
const closeArtifact =
  closeStart >= 0 && closeEnd > closeStart
    ? machine.slice(closeStart, closeEnd)
    : "";
requireText(
  closeArtifact,
  /!preserveMapReturn\s*&&\s*artifactContent\.querySelector\("\.memory-map-panel"\)/,
  "Closing the map itself must clear its map return context.",
);
const locationStart = machine.indexOf("function showLocation(");
const locationEnd = machine.indexOf(
  "function museumWorkMarkup(",
  locationStart,
);
const locationView =
  locationStart >= 0 && locationEnd > locationStart
    ? machine.slice(locationStart, locationEnd)
    : "";
requireText(
  locationView,
  /closeArtifact\(\{ preserveMapReturn: true \}\)/,
  "Opening a location from the map must preserve its saved map state.",
);
requireText(
  locationView,
  /mapReturnMarkup\(\)/,
  "A location reached from the map must retain its return button.",
);
const returnMarkupStart = machine.indexOf("function mapReturnMarkup()");
const returnMarkupEnd = machine.indexOf(
  "function returnToMap(",
  returnMarkupStart,
);
const returnMarkup =
  returnMarkupStart >= 0 && returnMarkupEnd > returnMarkupStart
    ? machine.slice(returnMarkupStart, returnMarkupEnd)
    : "";
requireText(
  returnMarkup,
  /BACK TO MAP \/ EXPEDITION/,
  "The map return button label is missing.",
);
if ((machine.match(/mapReturnMarkup\(\) \+/g) || []).length < 2) {
  issues.push(
    "The map return button must appear in both location and record views.",
  );
}
requireText(
  machine,
  /data-return-map[\s\S]*?returnToMap\(\)/,
  "The map return button must invoke the saved map view.",
);
requireText(
  analogCss,
  /\.map-expedition-return button[\s\S]*?min-height:\s*32px/,
  "The map return button must have a visible, usable treatment.",
);
requireText(
  machine,
  /formatArchiveTimestamp\(entry\.visitedAt\)/,
  "Visit trail timestamps must use the explicit archive date formatter.",
);
if (/new Date\(entry\.visitedAt\)\.toLocale/.test(machine)) {
  issues.push("Visit trail timestamp must not inherit the browser locale.");
}
if (/new Intl\.DateTimeFormat\(undefined/.test(temporal)) {
  issues.push(
    "Chronology date formatting must not inherit the browser locale.",
  );
}
requireText(
  temporal,
  /new Intl\.DateTimeFormat\(\s*["']en-GB["']\s*,\s*\{\s*day:/,
  "Archive date labels must use an explicit English locale.",
);
requireText(
  temporal,
  /timeZone:\s*["']UTC["']/,
  "Full-day archive dates must be formatted without viewer-timezone shifts.",
);
requireText(
  temporal,
  /temporal-year-only[\s\S]*?Year only/,
  "Year-only records must be separated from records with a month or day.",
);
requireText(
  temporal,
  /order within a year is unknown/,
  "Chronology must disclose that year-only records have no verified internal order.",
);
if (
  /temporal-gap|temporal-record-placeholder|Selected now|Local time|temporal-echo/.test(
    temporal,
  )
) {
  issues.push(
    "Chronology must not invent empty-year cards, fake thumbnails or a pseudo-current record.",
  );
}

const crtScaleX = Number.parseFloat(
  tokenCss.match(/--jhk-crt-scale-x:\s*([\d.]+)/)?.[1] || "NaN",
);
const crtScaleY = Number.parseFloat(
  tokenCss.match(/--jhk-crt-scale-y:\s*([\d.]+)/)?.[1] || "NaN",
);
requireText(
  screenCss,
  /transform:\s*scale\(var\(--jhk-crt-scale-x\), var\(--jhk-crt-scale-y\)\)/,
  "The CRT scale must consume the shared CSS coordinate tokens.",
);
if (
  !Number.isFinite(crtScaleX) ||
  !Number.isFinite(crtScaleY) ||
  crtScaleX <= 0 ||
  crtScaleY <= 0
) {
  issues.push("Shared CRT scale tokens must be positive finite numbers.");
}

/* Exercise the two-stage machine and CRT transform at representative viewport sizes. */
const viewportCases = [
  { name: "small-phone", width: 320, height: 568 },
  { name: "phone", width: 375, height: 667 },
  { name: "large-phone", width: 390, height: 844 },
  { name: "phone-landscape", width: 844, height: 390 },
  { name: "tablet-landscape", width: 1024, height: 768 },
  { name: "desktop", width: 1440, height: 900 },
];
for (const viewport of viewportCases) {
  const narrow = viewport.width <= 560;
  const shortLandscape =
    viewport.width > viewport.height && viewport.height < 620;
  const widthScale = Math.min(viewport.width / 904, 1);
  const fitScale = Math.min(viewport.width / 904, viewport.height / 1656, 1);
  const scrollable =
    (narrow || shortLandscape) && 1656 * widthScale + 24 > viewport.height;
  const scale = scrollable ? widthScale : fitScale;
  const hitWidth = Math.max(26, 44 / (scale * crtScaleX)) * scale * crtScaleX;
  const hitHeight = Math.max(26, 44 / (scale * crtScaleY)) * scale * crtScaleY;
  if (!Number.isFinite(scale) || scale <= 0)
    issues.push("Invalid machine scale at " + viewport.name + ".");
  if (hitWidth < 43.99 || hitHeight < 43.99)
    issues.push(
      "Sound hit target falls below 44 CSS px at " + viewport.name + ".",
    );
}

if (
  /showRotation|data-home-action=["']rotation|JIHANKI_ROTATION/i.test(machine)
)
  issues.push("Retired Daily Rotation remains in machine.js.");
if (/SHOW_ROTATION|rotation\s*:/i.test(interaction))
  issues.push("Retired Daily Rotation remains in the interaction model.");
if (
  index.includes("js/rotation.js") ||
  serviceWorker.includes("js/rotation.js") ||
  existsSync(path.join(root, "js/rotation.js"))
) {
  issues.push("Retired rotation runtime is still linked, cached or present.");
}
if (/rotation\s*:\s*\{/.test(audio))
  issues.push("An unused rotation audio profile remains.");

if (/ARCHIVIO|temporal-marquee|daily rotation/i.test(temporal))
  issues.push(
    "Chronology still contains retired decorative masthead or rotation copy.",
  );
if (
  /temporal-wordmark|temporal-marquee|@keyframes\s+temporal-marquee/.test(
    chronologyCss,
  )
) {
  issues.push("Retired Chronology wordmark or marquee styles remain.");
}
const chronologyImage = blockFor(chronologyCss, ".temporal-record-media img {");
if (/filter:\s*grayscale/.test(chronologyImage))
  issues.push(
    "Chronology is altering the source photograph's original colour.",
  );
const artifactMedia = blockFor(archiveCss, "#artifact-body .artifact-media {");

requireText(
  archiveCss,
  /\.artifact-relations \.relation-card\s*\{[^}]*display:\s*grid[^}]*grid-template-columns:\s*56px minmax\(0,\s*1fr\) 18px/s,
  "Curated related records must remain compact horizontal rows.",
);
requireText(
  archiveCss,
  /\.artifact-relations \.relation-media img,\s*\.archaeology-node \.relation-media img\s*\{[^}]*object-fit:\s*cover/s,
  "Related-record images must be cropped inside fixed thumbnail frames.",
);
requireText(
  archiveCss,
  /\.archaeology-node\s*\{[^}]*grid-template-columns:\s*24px 52px minmax\(0,\s*1fr\) 16px/s,
  "Memory Archaeology thumbnails must remain compact in their list rows.",
);

if (/filter:\s*grayscale/.test(artifactMedia))
  issues.push("Archive artifact images must retain their source colour.");

requireText(
  soundCss,
  /@container\s+sound-lab\s+\(max-width:\s*759px\)[\s\S]*?\.sound-field-layout\s*\{\s*grid-template-columns:\s*minmax\(0,\s*1fr\)/,
  "Acoustic Field must collapse to one column on narrow screens.",
);
requireText(
  soundCss,
  /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.sound-field-node/,
  "Acoustic Field navigation must respect reduced motion.",
);
const soundResponsiveRules = soundCss.slice(
  soundCss.indexOf(
    "/* Responsive composition is based on the width the module actually receives.",
  ),
);
requireText(
  soundResponsiveRules,
  /@container\s+sound-lab\s+\(min-width:\s*760px\)\s+and\s+\(max-width:\s*1059px\)[\s\S]*?\.sound-layer-controls\s*\{[^}]*grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/s,
  "Tablet instrument controls must use a four-column action grid.",
);
requireText(
  soundResponsiveRules,
  /@container\s+sound-lab\s+\(max-width:\s*759px\)[\s\S]*?\.sound-layer-controls\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s,
  "Mobile instrument controls must use a two-column action grid.",
);
requireText(
  soundResponsiveRules,
  /\.sound-layer-controls\s*label\s*\{[^}]*grid-column:\s*1\s*\/\s*-1/s,
  "Mobile layer sliders must each occupy a full-width row.",
);
requireText(
  soundCss,
  /\.sound-field-node\s*\{[^}]*width:\s*44px;[^}]*height:\s*44px/s,
  "Field nodes must retain 44px touch targets.",
);
requireText(
  soundCss,
  /\.sound-layer-remove\s*\{[^}]*width:\s*44px;[^}]*height:\s*44px/s,
  "Field nodes and layer removal controls must retain 44px touch targets.",
);
requireText(
  soundCss,
  /\.sound-preview-transport input\[type=["']range["']\],\s*\.sound-layer-controls input\[type=["']range["']\]\s*\{[^}]*min-height:\s*44px;[^}]*height:\s*44px/s,
  "Sound Lab range controls must retain a 44px interaction area.",
);
requireText(
  soundCss,
  /\.sound-lab-nav button\s*\{[^}]*min-height:\s*46px/s,
  "Sound Lab primary controls must meet the 44px touch-target baseline.",
);
requireText(
  machine,
  /function setSoundLabBackgroundIsolation\(enabled\)\s*\{\s*document\.body\.classList\.toggle\("sound-lab-open", Boolean\(enabled\)\);\s*\}/,
  "Sound Lab must not relocate or duplicate the physical HOME control; artifact-close owns dialog dismissal.",
);
requireText(
  soundscape,
  /sound-record-entry-copy"><strong>/,
  "Sound Lab record rows must present the recording title as their leading content.",
);
if (/sound-record-index/.test(soundscape + soundCss)) {
  issues.push(
    "Redundant recording ID column must not consume Sound Lab record-list width.",
  );
}
requireText(
  soundscape,
  /aria-controls="sound-lab-stage"/,
  "Sound Lab view controls must identify the workspace they switch.",
);
requireText(
  soundscape,
  /id="sound-lab-stage"[^>]*role="region"[^>]*aria-label="Sound Lab workspace"/,
  "The active Sound Lab view must be exposed as a named workspace region.",
);
requireText(
  soundscape,
  /esc\("Volume for " \+ title\)/,
  "Each instrument level control must have a source-specific accessible name.",
);
requireText(
  soundscape,
  /esc\("Pan for " \+ title\)/,
  "Each instrument pan control must have a source-specific accessible name.",
);
requireText(
  soundscape,
  /item\.category === "sound"/,
  "Acoustic Field must browse canonical sound archive records.",
);
requireText(
  soundscape,
  /const MAX_LAYERS = 3/,
  "The experimental instrument must be limited to three simultaneous sources.",
);
requireText(
  soundscape,
  /function graphMarkup\(records, selectedId\)/,
  "Field navigation must represent archive-record relationships.",
);
requireText(
  soundscape,
  /data-sound-view="field"[\s\S]*?data-sound-view="instrument"[\s\S]*?data-sound-view="trace"/,
  "Sound Lab must expose the Field, Instrument and Trace views in one module.",
);
requireText(
  soundscape,
  /data-sound-record=/,
  "Individual field recordings must be directly selectable.",
);
requireText(
  soundscape,
  /data-sound-trace-form/,
  "The Trace view must preserve an arrangement.",
);
requireText(
  soundscape,
  /jihanki\.acoustic-field\.traces\.v1/,
  "Acoustic traces must persist locally in the current browser.",
);
requireText(
  soundscape,
  /window\.JIHANKI_RELATIONSHIPS\?\.links/,
  "Field relations must use the canonical relationship service.",
);
requireText(
  soundscape,
  /window\.JIHANKI_GEOGRAPHY\?\.locations/,
  "Location filters must use the canonical geography index.",
);
requireText(
  soundscape,
  /!String\(item\.group \|\| ""\)\.startsWith\("JIHANKI \/"\)/,
  "System-only vending-machine cues must remain outside the field-recording catalogue.",
);
if (
  /Math\.random|function shuffle|data-field-channel|MAKE A MIX|eventCollectionMarkup|listening-room/i.test(
    soundscape,
  )
) {
  issues.push(
    "The retired channel shuffle, festival sub-panel or separate Listening Room must not return.",
  );
}
requireText(
  audio,
  /function createSoundLabLayer\(media\)/,
  "Instrument audio processing must be owned by the shared JIHANKI audio controller.",
);
requireText(
  audio,
  /function releaseSoundLabLayer\(media\)/,
  "Instrument layers must release shared audio resources when disposed.",
);
requireText(
  machine,
  /if \(category === "sound"\) openSoundscape\(\)/,
  "The physical SOUND selector must open the integrated Acoustic Field module.",
);
requireText(
  soundCss,
  /#artifact:has\(\.sound-installation\)\s*\{[^}]*background:\s*transparent;[^}]*pointer-events:\s*none/s,
  "Acoustic Field must remain a cabinet-mounted overlay rather than blocking the physical machine.",
);
requireText(
  machine,
  /window\.JIHANKI_SOUNDSCAPE\.bind\(artifactContent\)/,
  "The new Sound Lab must bind inside the existing artifact panel.",
);
if (
  /JIHANKI_LISTENING_ROOM|data-install-action|data-install-volume/.test(
    machine + index,
  )
) {
  issues.push(
    "The replaced Sound Lab and Listening Room entry points must be removed.",
  );
}
if (/box-shadow\s*:|gradient\s*\(/.test(mapCss))
  issues.push(
    "Memory Map should use the geographic source artwork, not glow or gradient decoration.",
  );
if (
  /drop-shadow\(|text-shadow:\s*[^;]+;|filter:\s*url\(#map-japan-glow\)/.test(
    mapCss,
  )
) {
  issues.push(
    "Memory Map should not add phosphor glow or artificial text halos.",
  );
}
if (
  /min-height:\s*32px/.test(mapCss) &&
  /\.memory-map-panel \.map-view-controls button/.test(mapCss)
) {
  const mobileMapControls = mapCss.slice(
    mapCss.lastIndexOf("@media(max-width:560px)"),
  );
  if (
    /\.memory-map-panel \.map-view-controls button\s*\{[^}]*min-height:\s*32px/.test(
      mobileMapControls,
    )
  ) {
    issues.push("Mobile map zoom controls must not fall back to 32px targets.");
  }
}

const artifactVideo = blockFor(
  archiveCss,
  "#artifact-body video.artifact-video {",
);
if (/filter:\s*grayscale/.test(artifactVideo))
  issues.push("Archive video must retain its source colour.");
if (/box-shadow\s*:|gradient\s*\(/.test(mapCss))
  issues.push(
    "Memory Map should use the geographic source artwork, not glow or gradient decoration.",
  );
if (
  /drop-shadow\(|text-shadow:\s*[^;]+;|filter:\s*url\(#map-japan-glow\)/.test(
    mapCss,
  )
) {
  issues.push(
    "Memory Map should not add phosphor glow or artificial text halos.",
  );
}
if (
  /min-height:\s*32px/.test(mapCss) &&
  /\.memory-map-panel \.map-view-controls button/.test(mapCss)
) {
  const mobileMapControls = mapCss.slice(
    mapCss.lastIndexOf("@media(max-width:560px)"),
  );
  if (
    /\.memory-map-panel \.map-view-controls button\s*\{[^}]*min-height:\s*32px/.test(
      mobileMapControls,
    )
  ) {
    issues.push("Mobile map zoom controls must not fall back to 32px targets.");
  }
}
if (/\.listening-room-cover\s*\{[^}]*filter:\s*grayscale/.test(soundCss)) {
  issues.push("Listening Room album artwork must preserve source colour.");
}

const artifactWindow = blockFor(artifactCss, ".artifact-window {");
if (
  !artifactWindow.includes("100dvh") ||
  !artifactWindow.includes("overscroll-behavior: contain")
) {
  issues.push(
    "Artifact viewer must remain bounded by the dynamic viewport and contain its scroll.",
  );
}
if (/max-height:\s*9[24]vh/.test(artifactCss))
  issues.push(
    "Artifact viewer must not rely on legacy fixed vh sizing on mobile.",
  );
if (
  index.includes("artifact-width-toggle") ||
  machine.includes("artifactWidthToggle") ||
  machine.includes("ARTIFACT_WIDTH_MODE_KEY") ||
  machine.includes("setArtifactWideMode") ||
  machine.includes("artifact-window--wide")
) {
  issues.push(
    "The optional width toggle, its preference state and its modifier must remain retired.",
  );
}
if (
  !artifactCss.includes("width: min(1240px, calc(100vw - 48px))") ||
  !artifactCss.includes("max-height: calc(100dvh - 24px)")
) {
  issues.push(
    "Artifact windows must use the responsive 1240px desktop surface and remain bounded by the dynamic viewport.",
  );
}
if (
  artifactCss.includes("artifact-window--wide") ||
  artifactCss.includes("artifact-width-toggle")
) {
  issues.push(
    "The artifact stylesheet must not retain width-toggle selectors or a separate wide mode.",
  );
}
if (
  !/#artifact-content\s+\.artifact-text,[\s\S]*?font-size:\s*16px;[\s\S]*?line-height:\s*1\.78;/.test(
    artifactCss,
  )
) {
  issues.push(
    "Long-form artifact text must use the larger reading size and spacing.",
  );
}

if (
  !artifactCss.includes("#artifact-content .archive-document-section p") ||
  !artifactCss.includes("#artifact-content .archive-document-citations li p") ||
  !artifactCss.includes("font-size: 16px;") ||
  !artifactCss.includes("line-height: 1.75;")
) {
  issues.push(
    "Structured archive dossiers must use the larger reading size and line spacing.",
  );
}
const normalizedArtifactCss = artifactCss.replace(/\s+/g, " ");
if (
  !normalizedArtifactCss.includes(
    "#artifact .artifact-window #artifact-content .archive-document-paragraph--tagged",
  ) ||
  !normalizedArtifactCss.includes(
    "#artifact .artifact-window #artifact-content .archive-document-paragraph--tagged > p",
  ) ||
  !normalizedArtifactCss.includes("max-width: 108ch;") ||
  !normalizedArtifactCss.includes("max-width: none;")
) {
  issues.push(
    "Tagged archive paragraphs and nested reading copy must use the responsive default reading measure.",
  );
}

requireText(
  artifactCss,
  /\.artifact-window-tools\s*\{[^}]*background:\s*transparent/s,
  "The sticky machine-window toolbar must not paint an opaque strip over scrolled content.",
);
requireText(
  artifactCss,
  /\.artifact-window-tools\s*\{[^}]*pointer-events:\s*none/s,
  "The transparent machine-window toolbar container must leave pointer handling to its controls.",
);
requireText(
  artifactCss,
  /#artifact-close\s*\{[^}]*min-height:\s*42px;[^}]*pointer-events:\s*auto/s,
  "The close-only machine-window toolbar control must retain pointer access and its minimum hit area.",
);
requireText(
  artifactCss,
  /#artifact-close\s*\{[^}]*flex:\s*0 0 42px;[^}]*width:\s*42px;[^}]*height:\s*42px/s,
  "The close-only machine-window toolbar control must retain its measured square geometry.",
);
requireText(
  gameHost,
  /function syncCabinetSlotIndicators\(\)[\s\S]*?resolveCabinetTraceActions[\s\S]*?data-game-hotspot/,
  "Active game trace actions must populate the physical B1–B8 bays from the shared scene order.",
);
requireText(
  gameHost,
  /products\.addEventListener[\s\S]*?performHotspot\(spotId\)/,
  "Selecting a physical trace bay must dispatch its authored engine hotspot.",
);
requireText(
  gameHost,
  /RETURN TO YOUR TRACE/,
  "Every bay must provide a return path while a game record or utility is open.",
);
if (
  /crt-game-trace-rail|crt-game-next-action|crt-game-actions-zone/.test(
    gameHost,
  )
) {
  issues.push(
    "The CRT must not duplicate the scene-specific trace rail or NEXT action card.",
  );
}
requireText(
  shellCss,
  /#products\[data-game-mode="true"\][\s\S]*?\.product-label/,
  "Game trace labels must use the existing physical archive-bay surface.",
);
requireText(
  index,
  /data-game-action-caption="button_1"/,
  "The fixed round-action caption bank must remain present alongside the physical trace slots.",
);
if (
  !index.includes(
    'rel="canonical" href="https://ilyaminineli.github.io/jihanki-site/"',
  ) ||
  !index.includes('"@type": "WebSite"')
) {
  issues.push(
    "The cabinet must expose its confirmed canonical URL and WebSite metadata.",
  );
}
const aokigaharaCanonical = [...aokigaharaIndex.matchAll(/<link\b[^>]*>/gi)]
  .map((match) => match[0])
  .find((tag) => /\brel=["']canonical["']/i.test(tag));
if (
  !aokigaharaCanonical ||
  !/\bhref=["']https:\/\/ilyaminineli\.github\.io\/jihanki-site\/projects\/aokigahara\//i.test(
    aokigaharaCanonical,
  )
) {
  issues.push("The Aokigahara page must declare its own canonical URL.");
}

if (
  !robots.includes(
    "Sitemap: https://ilyaminineli.github.io/jihanki-site/sitemap.xml",
  )
) {
  issues.push("Robots instructions must point to the production sitemap.");
}
if (
  !sitemap.includes(
    "<loc>https://ilyaminineli.github.io/jihanki-site/</loc>",
  ) ||
  !sitemap.includes(
    "<loc>https://ilyaminineli.github.io/jihanki-site/projects/aokigahara/</loc>",
  )
) {
  issues.push("The sitemap must list both canonical public pages.");
}
if (!gamePage.includes('name="robots" content="noindex, nofollow"')) {
  issues.push(
    "The historical game redirect must remain outside the search index.",
  );
}
const creditToken = blockFor(archiveCss, ".credit-token {");
requireText(
  creditToken,
  /width:\s*5px/,
  "Credit markers must remain flat, uniform dashes.",
);
requireText(
  creditToken,
  /height:\s*2px/,
  "Credit markers must retain their minimal horizontal shape.",
);
if (/radial-gradient|border-radius:\s*50%|box-shadow/.test(creditToken)) {
  issues.push("Credit markers must not regress to glossy spherical coins.");
}
if (/--token-size/.test(machine))
  issues.push(
    "Credit markers must not be rendered with variable sphere sizes.",
  );
if (
  /Noto Serif JP/.test(mapCss + archiveCss) ||
  /var\(--jhk-font-ui\)|var\(--jhk-font-meta\)/.test(mapCss)
) {
  issues.push("Memory Map typography must use the loaded JIHANKI font tokens.");
}
requireText(
  tokenCss,
  /--jhk-font-japanese:\s*["']Zen Antique/,
  "Japanese labels must have an explicit Zen Antique first-choice font.",
);
requireText(
  tokenCss,
  /--jhk-font-japanese-dot:\s*["']DotGothic16/,
  "The pixel-style Japanese fallback must remain available.",
);
const mapZoom = blockFor(
  mapCss,
  ".memory-map-panel .map-view-controls button {",
);
requireText(
  mapZoom,
  /min-height:\s*44px/,
  "Map zoom controls must retain a 44px touch target.",
);
requireText(
  mapZoom,
  /min-width:\s*44px/,
  "Map zoom controls must retain a 44px touch target.",
);
const collectionTabs = blockFor(archiveCss, ".museum-tabs button {");
requireText(
  collectionTabs,
  /min-height:\s*44px/,
  "Collection tabs must retain 44px touch targets.",
);
const collectionMore = blockFor(archiveCss, ".museum-more-nav button {");
requireText(
  collectionMore,
  /min-height:\s*44px/,
  "Collection More Views control must retain a 44px touch target.",
);

const tabsStart = machine.indexOf("function museumTabMarkup(");
const tabsEnd = machine.indexOf("function museumRender(", tabsStart);
const tabsMarkup =
  tabsStart >= 0 && tabsEnd > tabsStart
    ? machine.slice(tabsStart, tabsEnd)
    : "";
for (const tab of [
  '["overview", "Overview"]',
  '["works", "Works"]',
  '["objects", "Objects"]',
  '["shelves", "Shelves"]',
]) {
  if (!tabsMarkup.includes(tab))
    issues.push("Primary Collection tab is missing: " + tab);
}
requireText(
  tabsMarkup,
  /More views/,
  "Secondary Collection views are not grouped under More Views.",
);
requireText(machine, /tab === "more"/, "More Views does not have a renderer.");
for (const selector of [
  ".museum-tabs",
  ".museum-more-list",
  ".museum-shelf",
  ".museum-trail-preview",
]) {
  if (!archiveCss.includes(selector))
    issues.push("Active archive stylesheet is missing " + selector + ".");
}
const fonts = index;
requireText(
  fonts,
  /<link\b(?=[^>]*\brel=["']stylesheet["'])(?=[^>]*\bhref=["']https:\/\/fonts\.googleapis\.com\/css2\?family=DotGothic16&family=VT323&family=Zen\+Antique&display=swap["'])[^>]*>/i,
  "Google font families must be requested directly from the document head.",
);
if (/fonts\.googleapis\.com/.test(tokenCss + analogCss)) {
  issues.push(
    "Font requests must stay in index.html; design tokens only define font roles.",
  );
}
requireText(
  index,
  /rel="preconnect" href="https:\/\/fonts\.googleapis\.com"/,
  "Google Fonts should be preconnected from the document head.",
);
requireText(
  index,
  /rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin/,
  "Google font files should use an early gstatic preconnect.",
);
requireText(
  tokenCss,
  /--jhk-font-terminal:\s*["']VT323["'],\s*["']Zen Antique["'],\s*["']DotGothic16["']/,
  "The canonical control typeface must use VT323 for Latin and Japanese fallback faces for CJK glyphs.",
);
requireText(
  tokenCss,
  /--jhk-font-reading:\s*["']VT323["'],\s*["']Zen Antique["']/,
  "Reading content must use VT323 for Latin glyphs and Zen Antique for Japanese glyphs.",
);
requireText(
  tokenCss,
  /--jhk-font-label:\s*var\(--jhk-font-terminal\)/,
  "English labels must use the central VT323 label token.",
);
requireText(
  tokenCss,
  /--jhk-font-ui:\s*var\(--jhk-font-label\)/,
  "Interface typography must use the shared VT323 label token.",
);
requireText(
  tokenCss,
  /--jhk-font-body:\s*var\(--jhk-font-reading\)/,
  "Reading content must resolve through the shared digital mixed-script font stack.",
);
requireText(
  tokenCss,
  /--jhk-font-meta:\s*9px\/1\.4 var\(--jhk-font-label\)/,
  "Metadata typography must use the shared VT323 label token.",
);
for (const [token, expected] of [
  ["--jhk-crt-content-width", "238px"],
  ["--jhk-crt-content-height", "177px"],
  ["--jhk-crt-scale-x", "2.307479"],
  ["--jhk-crt-scale-y", "2.436441"],
]) {
  const escaped = expected.replace(".", "\\.");
  requireText(
    tokenCss,
    new RegExp(token + ":\\s*" + escaped + "(?:;|\\s)"),
    "Shared CRT geometry token is missing or changed: " + token + ".",
  );
}
requireText(
  screenCss,
  /#screen-content\s*\{[^}]*width:\s*var\(--jhk-crt-content-width\)[^}]*height:\s*var\(--jhk-crt-content-height\)[^}]*transform:\s*scale\(var\(--jhk-crt-scale-x\),\s*var\(--jhk-crt-scale-y\)\)/s,
  "machine-screen.css must own the CRT logical size and transform.",
);
requireText(
  screenCss,
  /#screen \.credit-display\s*\{[^}]*transform:\s*scale\(var\(--jhk-crt-scale-x\),\s*var\(--jhk-crt-scale-y\)\)/s,
  "The credit display must use the same CRT scale as the content.",
);
if (/^#screen-content\s*\{/m.test(analogCss)) {
  issues.push(
    "jihanki-analog.css must not override the CRT content box or transform.",
  );
}
requireText(
  machineLayout,
  /getPropertyValue\("--jhk-crt-scale-x"\)/,
  "Machine layout hit-target calculations must read the shared horizontal CRT scale.",
);
requireText(
  machineLayout,
  /getPropertyValue\("--jhk-crt-scale-y"\)/,
  "Machine layout hit-target calculations must read the shared vertical CRT scale.",
);
if (/2\.307479|2\.436441/.test(machine)) {
  issues.push(
    "Measured CRT scale values must live only in the shared CSS tokens.",
  );
}

requireText(
  tokenCss,
  /html,\s*body\s*\{[^}]*font-family:\s*var\(--jhk-font-reading\)/s,
  "The page baseline must inherit the shared digital reading font.",
);
requireText(
  tokenCss,
  /--jhk-font-japanese-dot:\s*["']DotGothic16/,
  "Japanese DotGothic role is missing.",
);
requireText(
  tokenCss,
  /--jhk-font-display:\s*var\(--jhk-font-reading\)/,
  "Display text must resolve through the shared digital mixed-script font stack.",
);
requireText(
  tokenCss,
  /--jhk-font-mono:\s*var\(--jhk-font-reading\)/,
  "Legacy mono typography must use the central mixed-script digital stack.",
);
requireText(
  tokenCss,
  /--jhk-font-ui:\s*var\(--jhk-font-label\)/,
  "Terminal UI must use the shared VT323 role.",
);
requireText(
  archiveCss,
  /\.markdown-rendered\s*\{[^}]*font-family:\s*var\(--jhk-font-body\)/s,
  "Markdown note containers must explicitly use the shared body font.",
);
requireText(
  archiveCss,
  /\.markdown-rendered h1,[\s\S]*?font-family:\s*var\(--jhk-font-display\)/,
  "Markdown note headings must explicitly use the shared display font.",
);
requireText(
  artifactCss,
  /\.voicebank-artifact,[\s\S]*?font-family:\s*var\(--jhk-font-body\)/,
  "Voicebank artifact text must explicitly use the shared body font.",
);
if (
  /html,\s*body,\s*button,\s*input,\s*select,\s*textarea\s*\{[^}]*font-family/i.test(
    analogCss,
  )
) {
  issues.push(
    "Analog UI must not override the global body font; scope terminal typography to controls.",
  );
}
requireText(
  analogCss,
  /button,\s*input,\s*select,\s*textarea\s*\{[^}]*font-family:\s*var\(--jhk-font-interface\)/s,
  "Form controls must retain the terminal typeface.",
);
requireText(
  atlasCss,
  /\.atlas-view-heading h2\s*\{[^}]*font:\s*[^;]*var\(--jhk-font-label\)/s,
  "Atlas lens headings must retain their own machine-label typography.",
);
if (/\.exploration-heading h1/.test(archiveCss + soundCss))
  issues.push(
    "Removed generated dialog headings must not retain stale shared panel typography.",
  );
requireText(
  soundCss,
  /#artifact:has\(\.sound-installation\)\s*\{[^}]*align-items:\s*stretch;[^}]*justify-content:\s*stretch;[^}]*padding:\s*0;/s,
  "Acoustic Field must remove the floating overlay gutters and stretch to the viewport.",
);
requireText(
  soundCss,
  /#artifact:has\(\.sound-installation\) \.artifact-window\s*\{[^}]*width:\s*100%;[^}]*max-width:\s*none;[^}]*height:\s*100dvh;[^}]*max-height:\s*100dvh;[^}]*overflow-y:\s*auto;/s,
  "Desktop Acoustic Field must fill the viewport in both dimensions and remain independently scrollable.",
);
requireText(
  soundCss,
  /@media \(max-width: 760px\)[\s\S]*?#artifact:has\(\.sound-installation\) \.artifact-window\s*\{[^}]*width:\s*100%;[^}]*height:\s*100dvh;[^}]*max-height:\s*100dvh;[^}]*safe-area-inset-top[\s\S]*?safe-area-inset-left/s,
  "Mobile Acoustic Field must fill the viewport while respecting device safe areas inside its content.",
);
requireText(
  soundCss,
  /\.sound-lab-brand h2\s*\{[^}]*var\(--jhk-font-label\)/s,
  "Acoustic Field heading must use the VT323 label typeface.",
);
requireText(
  soundCss,
  /\.sound-lab-header\s*>\s*p\s*\{[^}]*font:\s*[^;]*var\(--jhk-font-body\)/s,
  "Acoustic Field introduction must use the shared body typeface.",
);

const soundTypeScale = soundCss.slice(
  soundCss.indexOf("/* JIHANKI SOUND LAB / ACOUSTIC FIELD"),
);
const wideCssForValidation = artifactWideCss;
requireText(
  tokenCss,
  /--jhk-type-meta:\s*clamp\(0\.75rem/,
  "Shared archive metadata must have a 12px minimum.",
);
requireText(
  tokenCss,
  /--jhk-type-body:\s*clamp\(0\.9375rem/,
  "Shared archive body text must have a 15px minimum.",
);
requireText(
  tokenCss,
  /--jhk-type-panel:\s*clamp\(1rem/,
  "Shared archive panel headings must use the common responsive scale.",
);
requireText(
  tokenCss,
  /--jhk-type-display:\s*clamp\(1\.75rem/,
  "Shared archive display headings must use the common responsive scale.",
);
requireText(
  soundTypeScale,
  /--sound-size-meta:\s*var\(--jhk-type-meta\)/,
  "Sound Lab metadata must consume the shared archive type scale.",
);
requireText(
  soundTypeScale,
  /--sound-size-body:\s*var\(--jhk-type-body\)/,
  "Sound Lab reading text must consume the shared archive type scale.",
);
requireText(
  soundTypeScale,
  /@container sound-lab \(min-width: 1060px\)[\s\S]*?grid-template-columns:[\s\S]*?minmax\(390px, 1\.3fr\)/,
  "The desktop Field workspace must use the three-column layout when its actual width allows it.",
);
requireText(
  soundTypeScale,
  /@container sound-lab \(min-width: 640px\)[\s\S]*?grid-template-columns: minmax\(190px, 0?\.7fr\) minmax\(0, 1\.3fr\)/,
  "The medium-width Field workspace must use the two-column layout.",
);
requireText(
  soundTypeScale,
  /@container sound-lab \(max-width: 759px\)[\s\S]*?\.sound-field-layout \{\s*grid-template-columns: minmax\(0, 1fr\)/,
  "The narrow Field workspace must stack its content in a readable order.",
);
requireText(
  soundTypeScale,
  /#artifact:has\(\.sound-installation\) \.artifact-window\s*\{[^}]*width:\s*100%;[^}]*max-width:\s*none;/s,
  "The desktop Sound Lab must use the complete available viewport width without a desktop width cap.",
);
requireText(
  soundTypeScale,
  /\.sound-lab-brand h2\s*\{[^}]*font:\s*400 var\(--sound-size-display\)\/1 var\(--jhk-font-label\)/s,
  "The single visible Sound Lab module heading must use its display type scale.",
);
if (/\.exploration-heading h1/.test(soundTypeScale)) {
  issues.push(
    "Sound Lab must not reintroduce a generated dialog heading above its own module heading.",
  );
}

requireText(
  wideCssForValidation,
  /#artifact #artifact-body \.artifact-caption\s*\{[^}]*font: var\(--jhk-type-body\)/,
  "Photograph captions must use the shared readable body size.",
);
requireText(
  wideCssForValidation,
  /#artifact #artifact-content \.media-record-description p\s*\{[^}]*font-size: var\(--jhk-type-body\)/,
  "Audio and video descriptions must use the shared readable body size.",
);
requireText(
  wideCssForValidation,
  /#artifact #artifact-content \.jh-markdown-note\s*\{[^}]*font-size: var\(--jhk-type-body\)/,
  "Markdown notes must use the shared readable body size.",
);
requireText(
  wideCssForValidation,
  /#artifact #artifact-content \.museum-intro p,[\s\S]*?font-size: var\(--jhk-type-body\)/,
  "Collection descriptions must use the shared readable body size.",
);
requireText(
  wideCssForValidation,
  /#artifact #artifact-content \.temporal-now p,[\s\S]*?font-size: var\(--jhk-type-body\)/,
  "Chronology descriptions must use the shared readable body size.",
);
requireText(
  wideCssForValidation,
  /#artifact #artifact-content \.map-trail-card p\s*\{[^}]*font-size: var\(--jhk-type-body\)/,
  "Memory Map trail descriptions must use the shared readable body size.",
);
requireText(
  wideCssForValidation,
  /#artifact #artifact-content \.media-record-control\s*\{[^}]*width: 44px;[^}]*height: 44px/s,
  "Archive media controls must retain comfortable touch targets.",
);
requireText(
  artifactCss,
  /#artifact\s+\.artifact-window\s+#artifact-content\s+\.media-record-control\s*\{[^}]*width:\s*44px;[^}]*min-width:\s*44px;[^}]*height:\s*44px/s,
  "The default responsive archive media controls must retain 44px hit areas.",
);
requireText(
  wideCssForValidation,
  /#artifact:has\(\.artifact-photo\) \.artifact-window,[\s\S]*?@media \(max-width: 480px\)[\s\S]*?width: calc\(100vw - 16px\)/,
  "Photo, media and note-gallery windows must use the available mobile viewport width.",
);
requireText(
  wideCssForValidation,
  /#artifact #artifact-content \.exploration-heading h1\s*\{[^}]*font-size: var\(--jhk-type-section\)/,
  "Archive system panel titles must use the shared section-heading scale.",
);

if (/font-size:\s*(?:8|9|10|11)px\b/.test(soundTypeScale)) {
  issues.push(
    "Sound Lab must not reintroduce sub-12px text for labels or metadata.",
  );
}
if (/html,\s*body\s*\{[^}]*font-family\s*:/s.test(shellCss)) {
  issues.push(
    "Machine shell must not override the global page font; modular-style.css owns the root type.",
  );
}
requireText(
  screenCss,
  /#screen-content\s*\{[^}]*font-family:\s*var\(--jhk-font-reading\)/s,
  "The physical CRT must own an explicit digital reading font.",
);
requireText(
  screenCss,
  /#screen-content \.boot-japanese\s*\{[^}]*font-family:\s*var\(--jhk-font-japanese\)/s,
  "Japanese boot text must use the explicit Japanese typeface.",
);
const homeLayoutRule = screenCss.lastIndexOf(
  "#screen-content .boot.home-boot {",
);
if (homeLayoutRule < 0 || homeLayoutRule < screenCss.lastIndexOf(".boot {")) {
  issues.push(
    "The home layout must be explicitly scoped after the generic CRT boot rule.",
  );
}
requireText(
  screenCss,
  /#screen-content \.boot\.home-boot\s*\{[^}]*justify-content:\s*flex-start;[^}]*align-items:\s*stretch;[^}]*height:\s*100%/s,
  "The home screen must fill the CRT and retain its own top-aligned layout.",
);
requireText(
  screenCss,
  /#screen-content \.archive\s*\{[^}]*min-height:\s*0;[^}]*overflow-y:\s*auto;[^}]*-webkit-overflow-scrolling:\s*touch;[^}]*touch-action:\s*pan-y;[^}]*scrollbar-width:\s*none/s,
  "Category archives must remain vertically touch-scrollable while hiding the Firefox scrollbar.",
);
requireText(
  screenCss,
  /#screen-content \.archive::-webkit-scrollbar\s*\{[^}]*display:\s*none/s,
  "Category archives must hide the visible WebKit scrollbar without disabling scrolling.",
);
requireText(
  screenCss,
  /#screen-content \.archive-item\s*\{[^}]*touch-action:\s*pan-y/s,
  "Archive rows must allow vertical touch gestures to reach their scroll container.",
);

if (
  /\.boot-japanese\s*\{|#screen-content \.home-primary button/.test(analogCss)
) {
  issues.push(
    "CRT typography must be owned by machine-screen.css, not the analog geometry stylesheet.",
  );
}
if (/css\/aokigahara\.css/.test(index)) {
  issues.push(
    "The standalone Aokigahara stylesheet must not be loaded into the global JIHANKI shell.",
  );
}
requireText(
  aokigaharaIndex,
  /href="\.\.\/\.\.\/css\/modular-style\.css"/,
  "The standalone Aokigahara page must load the shared design tokens.",
);
requireText(
  aokigaharaIndex,
  /href="https:\/\/fonts\.googleapis\.com\/css2\?family=DotGothic16&family=VT323&family=Zen\+Antique&display=swap"/,
  "The standalone Aokigahara page must load the shared font families.",
);
requireText(
  aokigaharaCss,
  /body\s*\{[^}]*font-family:\s*var\(--jhk-font-body\)/s,
  "Aokigahara reading text must use the shared digital reading typeface.",
);
requireText(
  archiveCss,
  /\.artifact-relations \.relation-copy strong\s*\{[^}]*font:\s*400 11px\/1\.35 var\(--jhk-font-display\)/s,
  "Related-record titles must use the shared digital display stack while metadata remains terminal.",
);
const fontStylesheets = [
  shellCss,
  screenCss,
  artifactCss,
  mediaRecordCss,
  archiveCss,
  analogCss,
  chronologyCss,
  soundCss,
  artifactWideCss,
  mapCss,
  collectionCss,
  aokigaharaCss,
];
const declaredFontTokens = new Set(
  [...tokenCss.matchAll(/(--jhk-font-[\w-]+)\s*:/g)].map((match) => match[1]),
);
const referencedFontTokens = new Set(
  fontStylesheets
    .join("\n")
    .match(/var\((--jhk-font-[\w-]+)/g)
    ?.map((value) => value.slice(4)) || [],
);
for (const token of referencedFontTokens) {
  if (!declaredFontTokens.has(token))
    issues.push("Undefined shared font token: " + token);
}
if (
  /(?:font-family|font)\s*:[^;]*(?:system-ui|Arial|Georgia|Times New Roman|Courier New|Noto Serif JP|Yu Mincho|sans-serif|serif|monospace)/i.test(
    fontStylesheets.join("\n"),
  )
) {
  issues.push(
    "Component styles must use shared JIHANKI font tokens, not local font stacks.",
  );
}
const expectedStyleOrder = [
  "css/modular-style.css",
  "css/archive-system.css",
  "css/jihanki-analog.css",
  "css/machine-shell.css",
  "css/machine-screen.css",
  "css/artifact.css",
  "css/game-dialog.css",
  "css/media-record.css",
  "css/collection.css",
  "css/chronology.css",
  "css/memory-map.css",
  "css/sound-lab.css",
  "css/artifact-wide.css",
].map((href) => styleLinks.indexOf(href));
if (
  expectedStyleOrder.some(
    (position, index) =>
      position < 0 || (index > 0 && position <= expectedStyleOrder[index - 1]),
  )
) {
  issues.push(
    "Legacy CSS layers must load before the extracted component stylesheets.",
  );
}
const mapToolbarRules = [
  ...mapCss.matchAll(/\.map-toolbar strong\s*\{([^}]*)\}/g),
];
if (
  !mapToolbarRules.length ||
  mapToolbarRules.some((match) => !/var\(--jhk-font-label\)/.test(match[1]))
) {
  issues.push("Memory Network is an English UI label and must use VT323.");
}
for (const [selector, label] of [
  [".artifact-section-label", "Artifact section labels"],
]) {
  const block = blockFor(archiveCss, selector + " {");
  if (!/var\(--jhk-font-label\)/.test(block))
    issues.push(label + " must use VT323.");
}
for (const [selector, label] of [
  [".media-record-kicker", "VIDEO / ARCHIVE metadata"],
  [".media-record-description-label", "Media description labels"],
  [".media-record-voices", "Video voice metadata"],
  [".media-record-meta", "Media metadata"],
  [".media-load-status", "Media load status"],
]) {
  const block = blockFor(mediaRecordCss, selector + " {");
  if (!/var\(--jhk-font-label\)/.test(block))
    issues.push(label + " must use VT323.");
}
requireText(
  mediaRecordCss,
  /\.media-record-description p\s*\{[^}]*var\(--jhk-font-body\)/s,
  "Media descriptions must use the shared digital reading font.",
);
requireText(
  mediaRecordCss,
  /\.media-record-controls\s*\{[^}]*display:\s*grid/s,
  "Audio and video must use the shared custom control surface.",
);
requireText(
  mediaRecordCss,
  /\.media-record-control\s*\{[^}]*border-radius:\s*0/s,
  "Playback buttons must use square JIHANKI controls.",
);
requireText(
  mediaRecordCss,
  /\.media-record-time\s*\{[^}]*var\(--jhk-font-label\)/s,
  "Playback time must use the VT323 label typeface.",
);
requireText(
  mediaRecordCss,
  /\.media-record-range::-webkit-slider-runnable-track\s*\{[^}]*height:\s*2px[^}]*border-radius:\s*0/s,
  "Playback seeking must use a thin, square-edged CRT progress rail.",
);
requireText(
  mediaRecordCss,
  /\.media-record-range::-moz-range-thumb\s*\{[^}]*border-radius:\s*0/s,
  "Firefox playback range handles must remain square.",
);
requireText(
  mediaRecord,
  /data-media-play/,
  "Custom playback must expose a play/pause control.",
);
requireText(
  mediaRecord,
  /data-media-seek/,
  "Custom playback must expose an accessible seek control.",
);
requireText(
  mediaRecord,
  /data-media-volume/,
  "Custom playback must expose an accessible volume control.",
);
requireText(
  mediaRecord,
  /data-media-fullscreen/,
  "Video playback must expose a fullscreen control.",
);
requireText(
  mediaRecord,
  /media\.removeAttribute\("controls"\)/,
  "The browser-native control bar must be removed after custom controls are bound.",
);
requireText(
  mediaRecord,
  /"timeupdate"/,
  "Custom playback time and seek position must follow native media events.",
);
requireText(
  mediaRecord,
  /window\.JIHANKI_MEDIA_RECORD\s*=\s*Object\.freeze\(\s*\{\s*render\s*,\s*bind\s*,\s*mediaKind\s*,\s*controlsMarkup\s*,?\s*\}\s*\)/,
  "Audio and video records must share the media-record renderer.",
);
requireText(
  machine,
  /window\.JIHANKI_MEDIA_RECORD\?\.render\(item\)/,
  "Archive audio and video must use the shared media-record renderer.",
);
requireText(
  video,
  /window\.JIHANKI_VIDEO\s*=\s*\{[\s\S]*?description\(item\)/,
  "Video descriptions must remain in their dedicated content module.",
);
requireText(
  archiveCss,
  /#artifact-body \.artifact-caption\s*\{[^}]*var\(--jhk-font-body\)/s,
  "Artifact image captions must use the shared digital reading font.",
);
requireText(
  collectionCss,
  /\.museum-object-stamp\s*\{[^}]*var\(--jhk-font-label\)/s,
  "Collection stamps must use VT323.",
);
requireText(
  soundscape,
  /MAX_LAYERS\s*=\s*3/,
  "The Acoustic Field instrument must be limited to three simultaneous layers.",
);
requireText(
  soundscape,
  /data-sound-layer-reverse=/,
  "The instrument must expose reverse as an individual source operation.",
);
requireText(
  soundscape,
  /reversed:\s*layer\.reversed/,
  "Acoustic traces must preserve a layer's reverse state.",
);
requireText(
  audio,
  /getReversedSource/,
  "The shared JIHANKI audio authority must prepare reversed sources.",
);

requireText(
  machine,
  /eventCue\?\.\("coinDrop"\)/,
  "Physical coin input must use the recorded coin-drop cue.",
);
requireText(
  machine,
  /eventSequence\?\.\(\s*\[[\s\S]*?"ticket"\s*,\s*"takeOff"\s*,\s*"pickupClose"\s*,?\s*\]\s*\)/,
  "A completed purchase must play the ticket, item-removal and pickup-close sequence.",
);
requireText(
  audio,
  /function eventSequence\(names\)/,
  "Machine transaction cues must play sequentially rather than overlap.",
);
requireText(
  audio,
  /coin_drop\.opus/,
  "Machine audio must reference the additional coin-drop recording.",
);
requireText(
  audio,
  /obtain_ticket\.opus/,
  "Machine audio must reference the additional ticket recording.",
);
requireText(
  audio,
  /pickup_close\.opus/,
  "Machine audio must reference the additional pickup closure recording.",
);
requireText(
  audio,
  /take_off\.opus/,
  "Machine audio must reference the additional item-removal recording.",
);
requireText(
  mapCss,
  /\.map-trail-card p\s*\{[^}]*var\(--jhk-font-body\)/s,
  "Map trail descriptions must use the shared digital reading font.",
);
requireText(
  archiveCss,
  /\.markdown-audio-label\s*\{[^}]*var\(--jhk-font-label\)/s,
  "Audio labels must use VT323.",
);
requireText(
  chronologyCss,
  /\.temporal-now\s*>\s*strong\s*\{[^}]*var\(--jhk-font-label\)/s,
  "Chronology phase labels must use VT323.",
);
requireText(
  chronologyCss,
  /\.temporal-timeline-heading\s*>\s*strong\s*\{[^}]*var\(--jhk-font-label\)/s,
  "Timeline is an English interface label and must use VT323.",
);
requireText(
  chronologyCss,
  /\.temporal-month-header h3\s*\{[^}]*var\(--jhk-font-label\)/s,
  "Month headings are English interface labels and must use VT323.",
);
requireText(
  aokigaharaCss,
  /\.module-title\s*\{[^}]*font-family:\s*var\(--jhk-font-label\)/s,
  "Aokigahara module headings must use VT323.",
);
if (
  /IBM Plex Sans/i.test(
    archiveCss + analogCss + chronologyCss + soundCss + mapCss + collectionCss,
  )
) {
  issues.push(
    "IBM Plex Sans should not be reintroduced as a global interface font.",
  );
}

if (issues.length) {
  console.error("JIHANKI interface validation failed:");
  for (const issue of issues) console.error(" - " + issue);
  process.exit(1);
}
console.log("JIHANKI interface validation passed.");
console.log(
  "Checked static/dynamic CRT text, glyph-aware VT323/Japanese font roles, stylesheet ownership/order, offline cache, 904×1656 shell geometry, Atlas, Acoustic Field, chronology and Collection.",
);
