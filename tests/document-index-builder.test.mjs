import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

const repoRoot = process.cwd();
const script = path.join(repoRoot, "scripts/build-document-index.mjs");
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

test("document index builder generates public terms and a dated event projection deterministically", (t) => {
  const root = fsTemp();
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const publicBodyPath = "events/2026/07/25-daily-2026-07-25/document.json";
  const internalBodyPath = "documents/editorial/internal/review/document.json";
  mkdirSync(path.dirname(path.join(root, publicBodyPath)), { recursive: true });
  mkdirSync(path.dirname(path.join(root, internalBodyPath)), {
    recursive: true,
  });
  writeFileSync(
    path.join(root, publicBodyPath),
    JSON.stringify({
      id: "daily-2026-07-25",
      title: "Water / Uno-Misaki",
      date: "2026-07-25",
      documentType: "travel-diary",
      status: "published",
      sections: [
        {
          id: "visit",
          title: "Tunnel",
          blocks: [
            { type: "paragraph", text: "Recorded near 宇の岬トンネル." },
          ],
        },
      ],
    }),
  );
  writeFileSync(
    path.join(root, internalBodyPath),
    JSON.stringify({
      id: "internal-review",
      title: "Internal review",
      date: "2026-12-01",
      documentType: "internal-editorial-brief",
      status: "internal",
      visibility: "internal",
      sections: [
        {
          id: "review",
          title: "Review",
          blocks: [{ type: "paragraph", text: "unpublished editorial proof" }],
        },
      ],
    }),
  );
  writeFileSync(
    path.join(root, "documents/index.json"),
    JSON.stringify({
      schemaVersion: 2,
      documents: [
        {
          id: "daily-2026-07-25",
          title: "Water / Uno-Misaki",
          date: "2026-07-25",
          documentType: "travel-diary",
          visibility: "public",
          path: publicBodyPath,
        },
        {
          id: "internal-review",
          title: "Internal review",
          date: "2026-12-01",
          documentType: "internal-editorial-brief",
          visibility: "internal",
          path: internalBodyPath,
        },
      ],
    }),
  );
  const run = (mode) =>
    spawnSync(process.execPath, [script, "--root", root, mode], {
      encoding: "utf8",
    });
  const built = run("--write");
  assert.equal(built.status, 0, built.stderr || built.stdout);
  const searchManifest = readJson(
    path.join(root, "documents/search-index/index.json"),
  );
  assert.equal(searchManifest.documentCount, 1);
  const documentShard = readJson(
    path.join(root, searchManifest.documentShards[0].path),
  );
  assert.deepEqual(
    documentShard.documents.map((item) => item.id),
    ["daily-2026-07-25"],
  );
  assert.ok(documentShard.documents[0].terms.includes("recorded"));
  assert.ok(documentShard.documents[0].terms.includes("宇の岬トンネル"));
  const events = readJson(path.join(root, "events/index.json"));
  assert.deepEqual(
    events.events.map((item) => item.id),
    ["daily-2026-07-25"],
  );
  assert.equal(run("--check").status, 0);
  writeFileSync(path.join(root, "documents/search-index.json"), "{}");
  assert.notEqual(run("--check").status, 0);
});

function fsTemp() {
  const root = path.join(
    os.tmpdir(),
    "jihanki-builder-" + process.pid + "-" + Date.now(),
  );
  mkdirSync(root, { recursive: true });
  return root;
}
