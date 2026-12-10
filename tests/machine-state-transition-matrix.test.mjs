import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("the M15 machine-state matrix maps all twelve transitions to executable evidence", async () => {
  const matrix = await read(
    "docs/implementation/MACHINE_STATE_OWNERSHIP_TRANSITION_MATRIX.md",
  );
  const rows = matrix
    .split("\n")
    .filter((line) => /^\| M15-T\d{2} \|/.test(line));
  assert.equal(rows.length, 12, "all M15 transition rows must remain present");

  const linkedPaths = [];
  for (let index = 1; index <= 12; index += 1) {
    const id = "M15-T" + String(index).padStart(2, "0");
    const row = rows.find((line) => line.startsWith("| " + id + " |"));
    assert.ok(row, id + " must remain mapped");
    assert.match(
      row,
      /\| (?:tests|scripts)\//,
      id + " must cite automated evidence",
    );
    assert.match(
      row,
      /\| [^|]+ \|$/,
      id + " must state remaining external acceptance",
    );
    for (const match of row.matchAll(/(?:tests|scripts)\/[A-Za-z0-9._/-]+/g)) {
      linkedPaths.push(match[0]);
    }
  }

  const uniquePaths = [...new Set(linkedPaths)];
  assert.ok(
    uniquePaths.length >= 12,
    "the matrix must map each transition to an owning QA surface",
  );
  await Promise.all(uniquePaths.map((path) => read(path)));
  assert.match(matrix, /O1 — Escape hierarchy \(RESOLVED IN WEB HOST\)/);
  assert.match(
    matrix,
    /O2 — Persistence-aware HOME feedback \(RESOLVED IN WEB HOST\)/,
  );
  assert.match(matrix, /M15 remains IN PROGRESS/);
  assert.match(matrix, /Physical and assistive acceptance remains open/);
});
