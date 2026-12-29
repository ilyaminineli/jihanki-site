import test from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { generateArchiveRecordPatch } from "../scripts/archive-authoring-patch.mjs";

function fixture() {
  const root = mkdtempSync(path.join(os.tmpdir(), "jihanki-authoring-patch-"));
  const sourcePath = "data/archive/collections/photos.js";
  const absoluteSource = path.join(root, sourcePath);
  mkdirSync(path.dirname(absoluteSource), { recursive: true });

  const original = {
    id: "photo-01",
    title: "Vending machine glow",
    description: "A quiet machine at night.",
    type: "image",
    category: "photo",
    file: "media/photo.jpg",
    date: "2026-07-29",
    metadata: { locations: ["Aokigahara"], related: [] },
  };

  const source = `((window.JIHANKI_ARCHIVE_GROUPS = window.JIHANKI_ARCHIVE_GROUPS || {}),
  (window.JIHANKI_ARCHIVE_GROUPS.photos = [
    {
      id: "photo-01",
      title: "Vending machine glow",
      description: "A quiet machine at night.",
      type: "image",
      category: "photo",
      file: "media/photo.jpg",
      date: "2026-07-29",
      metadata: {
        locations: ["Aokigahara"],
        related: [],
      },
    },
  ]));
`;
  writeFileSync(absoluteSource, source, "utf8");

  const groups = {
    photos: [structuredClone(original)],
    videos: [],
  };

  function transaction(proposedRecord) {
    return {
      schemaVersion: 1,
      operation: "update",
      recordId: original.id,
      sourceGroup: "photos",
      expectedBefore: structuredClone(original),
      proposedRecord: structuredClone(proposedRecord),
    };
  }

  return {
    root,
    sourcePath,
    absoluteSource,
    source,
    original,
    groups,
    transaction,
    cleanup: () => rmSync(root, { recursive: true, force: true }),
  };
}

test("generates a deterministic one-file Git patch without writing canonical source", () => {
  const data = fixture();
  try {
    const proposed = { ...structuredClone(data.original), title: "Vending machine after dark" };
    const input = data.transaction(proposed);
    const groupsBefore = structuredClone(data.groups);
    const sourceBefore = readFileSync(data.absoluteSource, "utf8");

    const first = generateArchiveRecordPatch({
      transaction: input,
      root: data.root,
      groups: data.groups,
    });
    const second = generateArchiveRecordPatch({
      transaction: input,
      root: data.root,
      groups: data.groups,
    });

    assert.equal(first.status, "ready-for-review");
    assert.equal(first.writesPerformed, false);
    assert.equal(first.canonicalSourceWritten, false);
    assert.equal(first.canonicalSource, data.sourcePath);
    assert.deepEqual(first.changedFields, ["title"]);
    assert.equal(first.patch, second.patch);
    assert.match(first.patch, /^diff --git a\/data\/archive\/collections\/photos\.js b\/data\/archive\/collections\/photos\.js/m);
    assert.match(first.patch, /^--- a\/data\/archive\/collections\/photos\.js$/m);
    assert.match(first.patch, /^\+\+\+ b\/data\/archive\/collections\/photos\.js$/m);
    assert.match(first.patch, /^@@ -\d+,\d+ \+\d+,\d+ @@$/m);
    assert.match(first.patch, /-\s+title: "Vending machine glow",/);
    assert.match(first.patch, /\+\s+title: "Vending machine after dark",/);
    assert.equal(first.patch.split("diff --git ").length - 1, 1);
    assert.deepEqual(data.groups, groupsBefore);
    assert.equal(readFileSync(data.absoluteSource, "utf8"), sourceBefore);
  } finally {
    data.cleanup();
  }
});

test("the generated patch passes git apply --check and applies only the target record", () => {
  const data = fixture();
  try {
    const proposed = { ...structuredClone(data.original), title: "A revised archive title" };
    const result = generateArchiveRecordPatch({
      transaction: data.transaction(proposed),
      root: data.root,
      groups: data.groups,
    });
    assert.equal(result.status, "ready-for-review");

    const init = spawnSync("git", ["init", "--quiet"], { cwd: data.root, encoding: "utf8" });
    assert.equal(init.status, 0, init.stderr || init.error?.message);
    for (const [key, value] of [["user.name", "JIHANKI test"], ["user.email", "jihanki-test@example.invalid"]]) {
      const config = spawnSync("git", ["config", key, value], { cwd: data.root, encoding: "utf8" });
      assert.equal(config.status, 0, config.stderr || config.error?.message);
    }
    const add = spawnSync("git", ["add", data.sourcePath], { cwd: data.root, encoding: "utf8" });
    assert.equal(add.status, 0, add.stderr || add.error?.message);
    const commit = spawnSync("git", ["commit", "--quiet", "-m", "fixture"], { cwd: data.root, encoding: "utf8" });
    assert.equal(commit.status, 0, commit.stderr || commit.error?.message);

    const check = spawnSync("git", ["apply", "--check", "-"], {
      cwd: data.root,
      input: result.patch,
      encoding: "utf8",
    });
    assert.equal(check.status, 0, check.stderr || check.error?.message);

    const apply = spawnSync("git", ["apply", "-"], {
      cwd: data.root,
      input: result.patch,
      encoding: "utf8",
    });
    assert.equal(apply.status, 0, apply.stderr || apply.error?.message);

    const updatedSource = readFileSync(data.absoluteSource, "utf8");
    assert.match(updatedSource, /title: "A revised archive title"/);
    assert.match(updatedSource, /description: "A quiet machine at night\."/);
    assert.match(updatedSource, /file: "media\/photo\.jpg"/);
    assert.equal((updatedSource.match(/id: "photo-01"/g) || []).length, 1);
  } finally {
    data.cleanup();
  }
});

test("updates nested values and adds/removes root fields without rewriting the rest of the file", () => {
  const data = fixture();
  try {
    const proposed = {
      id: data.original.id,
      title: "Nested source update",
      type: "image",
      category: "photo",
      file: data.original.file,
      date: data.original.date,
      metadata: { locations: ["Aokigahara", "Yamanashi"], related: [] },
      author: "eli",
    };
    const result = generateArchiveRecordPatch({
      transaction: data.transaction(proposed),
      root: data.root,
      groups: data.groups,
    });

    assert.equal(result.status, "ready-for-review");
    assert.deepEqual(result.changedFields, ["author", "description", "metadata", "title"]);
    assert.match(result.patch, /\+\s+author: "eli",/);
    assert.match(result.patch, /-\s+description: "A quiet machine at night\.",/);
    assert.match(result.patch, /locations: \["Aokigahara", "Yamanashi"\]/);
    assert.equal(readFileSync(data.absoluteSource, "utf8"), data.source);
  } finally {
    data.cleanup();
  }
});

test("rejects a source file whose record no longer matches the canonical before-snapshot", () => {
  const data = fixture();
  try {
    writeFileSync(
      data.absoluteSource,
      data.source.replace('title: "Vending machine glow"', 'title: "Edited outside transaction"'),
      "utf8",
    );
    const result = generateArchiveRecordPatch({
      transaction: data.transaction({
        ...structuredClone(data.original),
        title: "Proposed title",
      }),
      root: data.root,
      groups: data.groups,
    });
    assert.equal(result.status, "rejected");
    assert.ok(result.diagnostics.some((item) => item.code === "SOURCE_SNAPSHOT_MISMATCH"));
    assert.equal(result.writesPerformed, false);
  } finally {
    data.cleanup();
  }
});

test("rejects record IDs duplicated across canonical source groups", () => {
  const data = fixture();
  try {
    data.groups.videos.push(structuredClone(data.original));
    const result = generateArchiveRecordPatch({
      transaction: data.transaction({
        ...structuredClone(data.original),
        title: "Proposed title",
      }),
      root: data.root,
      groups: data.groups,
    });
    assert.equal(result.status, "rejected");
    assert.ok(result.diagnostics.some((item) => item.code === "RECORD_ID_NOT_GLOBALLY_UNIQUE"));
  } finally {
    data.cleanup();
  }
});

test("rejects stale or schema-invalid transactions before producing a patch", () => {
  const data = fixture();
  try {
    const stale = data.transaction({
      ...structuredClone(data.original),
      title: "Proposed title",
    });
    stale.expectedBefore.title = "Stale snapshot";
    const staleResult = generateArchiveRecordPatch({
      transaction: stale,
      root: data.root,
      groups: data.groups,
    });
    assert.equal(staleResult.status, "rejected");
    assert.ok(staleResult.diagnostics.some((item) => item.code === "STALE_BEFORE_SNAPSHOT"));
    assert.equal(staleResult.patch, undefined);

    const invalidResult = generateArchiveRecordPatch({
      transaction: data.transaction({
        ...structuredClone(data.original),
        date: "2026-02-30",
      }),
      root: data.root,
      groups: data.groups,
    });
    assert.equal(invalidResult.status, "rejected");
    assert.ok(invalidResult.diagnostics.some((item) => item.code === "ARCHIVE_SCHEMA_INVALID"));
  } finally {
    data.cleanup();
  }
});
