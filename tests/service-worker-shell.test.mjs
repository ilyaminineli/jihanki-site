import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFile,
  mkdtemp,
  mkdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const sourceScript = fileURLToPath(
  new URL("../scripts/build-service-worker-shell.mjs", import.meta.url),
);

async function createFixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), "jihanki-shell-"));
  t.after(() => rm(root, { recursive: true, force: true }));

  const writeFixture = async (relativePath, contents = "fixture") => {
    const target = path.join(root, relativePath);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, contents);
    return target;
  };

  const scriptPath = path.join(root, "scripts/build-service-worker-shell.mjs");
  await mkdir(path.dirname(scriptPath), { recursive: true });
  await copyFile(sourceScript, scriptPath);

  await writeFixture(
    "index.html",
    [
      "<!doctype html>",
      '<link rel="stylesheet" href="./css/main.css">',
      '<script src="./js/audio.js"></script>',
    ].join("\n"),
  );
  await writeFixture(
    "data/documents/index.json",
    JSON.stringify({ schemaVersion: 2, documents: [] }),
  );
  await writeFixture(
    "data/documents/search-index/index.json",
    JSON.stringify({
      schemaVersion: 1,
      strategy: "alphabetical-document-shards-with-ngram-postings",
      documentCount: 1,
      documentShards: [
        { key: "a", path: "documents/search-index/documents/a.json", count: 1 },
      ],
      termShardCount: 1,
      termShards: [
        { key: "f", path: "documents/search-index/terms/f.json", count: 1 },
      ],
    }),
  );
  await writeFixture(
    "data/documents/search-index/documents/a.json",
    JSON.stringify({ schemaVersion: 1, prefix: "a", documents: [] }),
  );
  await writeFixture(
    "data/documents/search-index/terms/f.json",
    JSON.stringify({ schemaVersion: 1, prefix: "f", grams: [] }),
  );
  await writeFixture(
    "data/events/index.json",
    JSON.stringify({ schemaVersion: 1, events: [] }),
  );
  await writeFixture("data/media-manifest.json", "{}");
  await writeFixture(
    "data/game/world.json",
    JSON.stringify({ audio: { ambient: "./media/sound/world-ambience.ogg" } }),
  );
  await writeFixture("data/game/schemas.json", "{}");
  await writeFixture("js/game/action-map.mjs", "export const actions = [];");
  await writeFixture("assets/maps/japan-prefectures.svg", "<svg/>");
  await writeFixture(
    "media/photo/photos_from_japan/August/9/9.8.26.20.29.png",
    "photo fixture",
  );
  await writeFixture(
    "js/audio.js",
    'const cues = ["./media/sound/button.ogg"];',
  );
  await writeFixture("media/sound/button.ogg", "button audio fixture");
  await writeFixture("media/sound/world-ambience.ogg", "ambient audio fixture");
  await writeFixture(
    "css/main.css",
    [
      '@import "./nested.css";',
      '.backdrop { background-image: url("../assets/shell-pattern.svg"); }',
    ].join("\n"),
  );
  await writeFixture(
    "css/nested.css",
    '.nested { background-image: url("./nested-pattern.svg"); }',
  );
  await writeFixture("assets/shell-pattern.svg", "<svg/>");
  await writeFixture("css/nested-pattern.svg", "<svg/>");

  const run = (...args) =>
    spawnSync(process.execPath, [scriptPath, ...args], {
      cwd: root,
      encoding: "utf8",
    });

  const shellPath = path.join(root, "sw-shell.js");
  const readShell = () => readFile(shellPath, "utf8");
  const readUrls = async () => {
    const source = await readShell();
    const match = source.match(
      /self\.JIHANKI_SHELL\s*=\s*Object\.freeze\((\[[\s\S]*?\])\);/,
    );
    assert.ok(match, "generated shell must expose the JIHANKI_SHELL array");
    return JSON.parse(match[1]);
  };

  return { root, run, shellPath, readShell, readUrls };
}

test("discovers fixed, audio, world and transitive CSS dependencies", async (t) => {
  const fixture = await createFixture(t);
  const result = fixture.run("--write");

  assert.equal(result.status, 0, result.stderr);
  const urls = await fixture.readUrls();

  for (const dependency of [
    "./",
    "./index.html",
    "./data/documents/index.json",
    "./data/documents/search-index/index.json",
    "./data/documents/search-index/documents/a.json",
    "./data/documents/search-index/terms/f.json",
    "./data/events/index.json",
    "./data/media-manifest.json",
    "./data/game/world.json",
    "./data/game/schemas.json",
    "./assets/maps/japan-prefectures.svg",
    "./media/photo/photos_from_japan/August/9/9.8.26.20.29.png",
    "./media/sound/button.ogg",
    "./media/sound/world-ambience.ogg",
    "./css/main.css",
    "./css/nested.css",
    "./assets/shell-pattern.svg",
    "./css/nested-pattern.svg",
  ]) {
    assert.ok(
      urls.includes(dependency),
      "missing generated dependency: " + dependency,
    );
  }
});

test("validates a JavaScript shell array with a trailing comma", async (t) => {
  const fixture = await createFixture(t);
  const generated = fixture.run("--write");
  assert.equal(generated.status, 0, generated.stderr);

  const shell = await fixture.readShell();
  const legacyFormattedShell = shell.replace(/\n\]\);\s*$/, ",\n]);\n");
  assert.notEqual(
    legacyFormattedShell,
    shell,
    "fixture must add a trailing comma before the array close",
  );
  await writeFile(fixture.shellPath, legacyFormattedShell);

  const result = fixture.run("--check");
  assert.equal(
    result.status,
    0,
    "trailing-comma shell should validate\nstdout:\n" +
      result.stdout +
      "\nstderr:\n" +
      result.stderr,
  );
});

test("writes a canonical shell deterministically and passes repeated checks", async (t) => {
  const fixture = await createFixture(t);
  const firstWrite = fixture.run("--write");
  assert.equal(firstWrite.status, 0, firstWrite.stderr);
  const firstBytes = await fixture.readShell();

  const secondWrite = fixture.run("--write");
  assert.equal(secondWrite.status, 0, secondWrite.stderr);
  const secondBytes = await fixture.readShell();
  assert.equal(
    secondBytes,
    firstBytes,
    "repeated generation must be byte-stable",
  );

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    const check = fixture.run("--check");
    assert.equal(
      check.status,
      0,
      "check " + attempt + " failed: " + check.stderr,
    );
  }
});

test("changes the shell version when dependency contents change", async (t) => {
  const fixture = await createFixture(t);
  const firstWrite = fixture.run("--write");
  assert.equal(firstWrite.status, 0, firstWrite.stderr);

  const firstShell = await fixture.readShell();
  const firstVersion = firstShell.match(
    /self\.JIHANKI_SHELL_VERSION\s*=\s*["']([^"']+)["']/,
  )?.[1];
  assert.ok(firstVersion, "generated shell must include its version token");

  await writeFile(
    path.join(fixture.root, "css/nested.css"),
    '.nested { color: red; background-image: url("./nested-pattern.svg"); }',
  );
  const secondWrite = fixture.run("--write");
  assert.equal(secondWrite.status, 0, secondWrite.stderr);

  const secondShell = await fixture.readShell();
  const secondVersion = secondShell.match(
    /self\.JIHANKI_SHELL_VERSION\s*=\s*["']([^"']+)["']/,
  )?.[1];
  assert.ok(secondVersion);
  assert.notEqual(
    secondVersion,
    firstVersion,
    "content changes must invalidate the shell version",
  );
});

test("reports a malformed shell array directly instead of treating it as missing URLs", async (t) => {
  const fixture = await createFixture(t);
  const generated = fixture.run("--write");
  assert.equal(generated.status, 0, generated.stderr);

  const shell = await fixture.readShell();
  const malformed = shell.replace('"./css/main.css"', "17");
  assert.notEqual(malformed, shell);
  await writeFile(fixture.shellPath, malformed);

  const result = fixture.run("--check");
  assert.notEqual(
    result.status,
    0,
    "invalid array entries must fail validation",
  );
  assert.match(
    result.stderr,
    /JIHANKI_SHELL.*(?:array|strings)|(?:array|strings).*JIHANKI_SHELL/i,
    "expected a focused array-shape diagnostic, got:\n" + result.stderr,
  );
});
