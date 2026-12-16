import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (name) => readFile(new URL("../" + name, import.meta.url), "utf8");
function luminance(hex) {
  const raw = hex.replace("#", "");
  const normalized =
    raw.length === 3 ? [...raw].map((channel) => channel + channel).join("") : raw;
  if (!/^[0-9a-f]{6}$/i.test(normalized)) {
    throw new TypeError("Expected a three- or six-digit hexadecimal color.");
  }
  const rgb = normalized
    .match(/.{2}/g)
    .map((v) => parseInt(v, 16) / 255);
  const linear = rgb.map((v) =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}
test("Pocket inspection is selected per game object", async () => {
  const host = await read("js/game/cabinet-host.mjs");
  assert.match(host, /function renderPocketDetailsDialog\(objectId\)/);
  assert.match(host, /data-game-object=/);
  assert.match(host, /aria-label="EXAMINE OBJECT: /);
  assert.match(host, /renderPocketDetailsDialog\(objectId\)/);
  assert.match(host, /item\.useTargets/);
  assert.match(host, /item\.inspectText/);
});
test("system panels name the shared dialog without injecting a duplicate visible heading", async () => {
  const machine = await read("js/machine.js"),
    html = await read("index.html");
  assert.match(
    html,
    /id="artifact"[\s\S]*?role="dialog"[\s\S]*?aria-modal="true"/,
  );
  assert.match(
    machine,
    /artifactContent\.innerHTML =\s*'<div class="exploration-panel">' \+ content/,
  );
  assert.doesNotMatch(machine, /artifact-dialog-title|exploration-heading/);
  assert.match(
    machine,
    /setAttribute\(\s*"aria-label",\s*String\(title \|\| "JIHANKI machine window"\),?\s*\)/,
  );
  assert.match(
    machine,
    /setAttribute\("aria-label", "JIHANKI machine window"\)/,
  );
  assert.match(machine, /removeAttribute\("aria-labelledby"\)/);
});
test("Pocket truth-layer text meets WCAG AA contrast against the artifact surface", async () => {
  const css = await read("css/game-dialog.css"),
    tokens = await read("css/modular-style.css");
  const fgName = css.match(
    /\.game-dialog-panel \.crt-game-list-heading span\s*\{[^}]*color:\s*var\((--jhk-color-gray-\d+)\)/s,
  )?.[1];
  assert.ok(fgName);
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const fg = tokens.match(
    new RegExp(escape(fgName) + ":\\s*(#[0-9a-fA-F]{3,6})"),
  )?.[1];
  const bgName = "jhk-color-gray-9";
  const bg = tokens.match(
    new RegExp("--" + bgName + ":\\s*(#[0-9a-fA-F]{3,6})"),
  )?.[1];
  assert.ok(fg && bg);
  const pair = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
  assert.ok((pair[0] + 0.05) / (pair[1] + 0.05) >= 4.5);
});
test("game dialog content belongs to its own stylesheet, after the shared artifact shell", async () => {
  const html = await read("index.html");
  const artifactIndex = html.indexOf('href="css/artifact.css"');
  const dialogIndex = html.indexOf('href="css/game-dialog.css"');
  assert.ok(artifactIndex >= 0 && dialogIndex > artifactIndex);
  const artifact = await read("css/artifact.css"),
    dialog = await read("css/game-dialog.css");
  assert.doesNotMatch(artifact, /\.game-dialog-panel|\.game-pocket-detail/);
  assert.match(dialog, /\.game-dialog-panel/);
  assert.match(dialog, /\.game-pocket-detail/);
});
