import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const [regexSource, textSource, markdownSource, indexHtml] = await Promise.all([
  readFile(new URL("../js/shared/regex.js", import.meta.url), "utf8"),
  readFile(new URL("../js/shared/text.js", import.meta.url), "utf8"),
  readFile(new URL("../js/markdown.js", import.meta.url), "utf8"),
  readFile(new URL("../index.html", import.meta.url), "utf8"),
]);

function createRuntime({ includeMarkdown = false } = {}) {
  const window = {};
  const context = vm.createContext({ window, URL });
  vm.runInContext(regexSource, context, { filename: "js/shared/regex.js" });
  vm.runInContext(textSource, context, { filename: "js/shared/text.js" });
  if (includeMarkdown) {
    vm.runInContext(markdownSource, context, { filename: "js/markdown.js" });
  }
  return window;
}

test("shared HTML escaping covers every special character in a single pass", () => {
  const window = createRuntime();
  assert.equal(
    window.JIHANKI_SHARED.escapeHTML("&<>\"'"),
    "&amp;&lt;&gt;&quot;&#039;",
  );
  assert.equal(window.JIHANKI_SHARED.escapeHTML(null), "");
  assert.equal(window.JIHANKI_SHARED.escapeHTML(42), "42");
  assert.equal(
    window.JIHANKI_SHARED.escapeHTML("&amp;"),
    "&amp;amp;",
    "existing entities are escaped again rather than trusted as markup",
  );
});

test("shared media patterns distinguish audio extensions from audio paths", () => {
  const patterns = createRuntime().JIHANKI_REGEX;
  for (const extension of ["mp3", "wav", "ogg", "m4a", "aac", "flac", "opus"]) {
    assert.equal(patterns.audioExtension.test(extension), true, extension);
    assert.equal(
      patterns.audioFilePath.test("media/sound/sample." + extension),
      true,
    );
  }
  assert.equal(patterns.audioExtension.test("mp4"), false);
  assert.equal(patterns.audioFilePath.test("media/video/sample.mp4"), false);
  assert.equal(
    patterns.audioFilePath.test("media/sound/sample.opus?download=1"),
    false,
  );
});

test("shared global Markdown patterns can be reused across independent renders", () => {
  const patterns = createRuntime().JIHANKI_REGEX.markdown;
  const renderInline = (value) =>
    value
      .replace(patterns.inlineLink, '<a href="$2">$1</a>')
      .replace(patterns.strongAsterisk, "<strong>$1</strong>")
      .replace(patterns.strongUnderscore, "<strong>$1</strong>")
      .replace(patterns.emphasisAsterisk, "<em>$1</em>")
      .replace(patterns.emphasisUnderscore, "<em>$1</em>")
      .replace(patterns.inlineCode, "<code>$1</code>");

  assert.equal(
    renderInline("[first](https://example.com) **bold** `code`"),
    '<a href="https://example.com">first</a> <strong>bold</strong> <code>code</code>',
  );
  assert.equal(
    renderInline("[second](https://example.org) __strong__ _emphasis_"),
    '<a href="https://example.org">second</a> <strong>strong</strong> <em>emphasis</em>',
  );
});

test("the public Markdown renderer consumes shared patterns without changing its output contract", () => {
  const window = createRuntime({ includeMarkdown: true });
  const rendered = window.JIHANKI_MARKDOWN.render(
    '<script>alert("x")</script> & **bold** and _italic_\n\n[audio](media/sound/trace.opus)',
    "https://jihanki.invalid/",
  );

  assert.match(
    rendered,
    /&lt;script&gt;alert\(&quot;x&quot;\)&lt;\/script&gt;/,
  );
  assert.match(rendered, /&amp; <strong>bold<\/strong> and <em>italic<\/em>/);
  assert.match(rendered, /<audio controls preload="metadata"/);
  assert.equal(window.JIHANKI_MARKDOWN.escape("<tag>"), "&lt;tag&gt;");
});

test("the shared utility scripts load before every runtime that consumes them", () => {
  const orderedScripts = [
    "js/shared/regex.js",
    "js/shared/text.js",
    "js/archive-documents.js",
    "js/temporal.js",
    "js/markdown.js",
    "js/soundscape.js",
    "js/atlas.js",
    "js/machine.js",
    "js/experience-runtime.js",
    "js/game/cabinet-host.mjs",
  ];
  const positions = orderedScripts.map((path) =>
    indexHtml.indexOf('src="' + path + '"'),
  );

  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual(
    positions,
    [...positions].sort((a, b) => a - b),
    "shared utilities and runtime consumers must retain deterministic script order",
  );
});
