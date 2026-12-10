import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const escape = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const window = { JIHANKI_MARKDOWN: { escape } };
const document = { addEventListener() {} };
const context = { window, document };
const archiveCollections = [
  "videos",
  "photos",
  "utau",
  "music",
  "sound",
  "field-recordings",
  "notes",
  "texts",
  "performances",
];
for (const collection of archiveCollections) {
  const path = `../data/archive/collections/${collection}.js`;
  vm.runInNewContext(await read(path), context, { filename: path });
}
vm.runInNewContext(await read("../data/archive.js"), context);
vm.runInNewContext(await read("../js/video.js"), context);
vm.runInNewContext(await read("../js/media-record.js"), context);

const videos = window.JIHANKI_ARCHIVE.filter(
  (record) => record.type === "video",
);
const byId = (id) => videos.find((record) => record.id === id);

test("each main video has a substantial description and explicit credit", () => {
  const mainIds = [
    "fuji-six-yokai-video",
    "mountain-remembers-mv",
    "endless-road",
    "gonshan",
    "tunnel",
    "hotaru",
    "shiki",
  ];
  for (const id of mainIds) {
    const record = byId(id);
    assert.ok(record, `missing video record: ${id}`);
    assert.ok(
      window.JIHANKI_VIDEO.description(record).length >= 150,
      `description is too brief for ${id}`,
    );
    assert.ok(
      Array.isArray(record.credits) && record.credits.length > 0,
      `production credits are missing for ${id}`,
    );
  }
});

test("video player displays role-labelled credits and preserves UTAU voices", () => {
  const hotaru = byId("hotaru");
  const html = window.JIHANKI_MEDIA_RECORD.render(hotaru);
  assert.match(html, /PRODUCTION CREDITS/);
  assert.match(html, /Music and lyrics/);
  assert.match(html, /Takismana \(Julia Baranyuk\)/);
  assert.match(html, /Cinematography/);
  assert.match(html, /Varvara Andreeva/);
  assert.match(html, /UTAU VOICES/);
  assert.match(html, /Akane Iirai/);
  assert.match(html, /Eugene/);
});

test("Six Great Yōkai credits identify both the maker and the narrator", () => {
  const html = window.JIHANKI_MEDIA_RECORD.render(byId("fuji-six-yokai-video"));
  assert.match(html, /Illustration, script and editing/);
  assert.match(html, /Ilya Minin \(Eli\)/);
  assert.match(html, /Pos Eugene/);
});

test("SHIKI remains accurately attributed without an invented synopsis", () => {
  const description = window.JIHANKI_VIDEO.description(byId("shiki"));
  assert.match(description, /Takismana/);
  assert.match(
    description,
    /no artist statement, synopsis or role-specific production details/i,
  );
});
