import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("machine navigation owns caller snapshots and explicit return restoration", async () => {
  const machine = await read("js/machine.js");

  assert.match(machine, /let O = 0,[\s\S]*?L = \{ view: "territory" \},[\s\S]*?R = null/);
  assert.match(machine, /function Q\(\)[\s\S]*?previousAtlasState:[\s\S]*?mapSnapshot:[\s\S]*?windowScrollTop:[\s\S]*?contentScrollTop:/);
  assert.match(machine, /data-return-atlas/);
  assert.match(machine, /z\(e\.previousAtlasState\.view, e\.previousAtlasState\)/);
  assert.match(machine, /window\.JIHANKI_MAP\?\.restore\?\.\(a, e\.mapSnapshot\)/);
});

test("Atlas normalizes lens state and does not acquire machine return-stack ownership", async () => {
  const atlas = await read("js/atlas.js");

  assert.match(atlas, /function p\(t, a = \{\}\)/);
  assert.match(atlas, /normalizeState: p/);
  assert.match(atlas, /currentViewMarkup: E/);
  assert.doesNotMatch(atlas, /previousAtlasState|returnStack|history\.pushState/);
});

test("Temporal owns chronology rendering and exposes record IDs, not machine navigation", async () => {
  const temporal = await read("js/temporal.js");

  assert.match(temporal, /data-temporal-open=/);
  assert.match(temporal, /parseDate: n/);
  assert.match(temporal, /stats\(\)/);
  assert.doesNotMatch(temporal, /JIHANKI_MACHINE|data-return-atlas|history\.pushState/);
});

test("Atlas Chronicle composes Temporal while leaving direct source activation to the machine", async () => {
  const [atlas, machine] = await Promise.all([
    read("js/atlas.js"),
    read("js/machine.js"),
  ]);

  assert.match(atlas, /JIHANKI_TEMPORAL/);
  assert.match(atlas, /a\.render\(\)/);
  assert.match(machine, /data-temporal-open/);
  assert.match(machine, /const [A-Za-z_$]+ = d\(u\.dataset\.temporalOpen\)/);
  assert.match(machine, /e && \("atlas" === h && Q\(\), de\(e\)\)/);
});

test("closing an archive source invalidates the Atlas return snapshot", async () => {
  const machine = await read("js/machine.js");
  const closeStart = machine.indexOf("function se(");
  const closeEnd = machine.indexOf("function ce(", closeStart);
  assert.ok(closeStart >= 0 && closeEnd > closeStart);
  const closeSource = machine.slice(closeStart, closeEnd);

  assert.match(closeSource, /R = null/);
  assert.match(closeSource, /!o\) H = null/);
  assert.match(closeSource, /M\("CLOSE_OVERLAY"\)/);
});

test("HOME is machine-owned and reaches the ordinary home renderer", async () => {
  const machine = await read("js/machine.js");
  const homeStart = machine.indexOf("function q()");
  const homeEnd = machine.indexOf("function F(", homeStart);
  assert.ok(homeStart >= 0 && homeEnd > homeStart);

  const homeSource = machine.slice(homeStart, homeEnd);
  assert.match(homeSource, /M\("NAVIGATE_HOME"\)/);
  assert.match(homeSource, /JIHANKI home/);
  assert.match(homeSource, /data-home-action="map"/);
  assert.doesNotMatch(homeSource, /rememberTemporalReturn|previousTemporalState/);
});

test("Soundscape remains an independent machine-hosted installation renderer", async () => {
  const [machine, soundscape] = await Promise.all([
    read("js/machine.js"),
    read("js/soundscape.js"),
  ]);

  assert.match(machine, /JIHANKI_SOUNDSCAPE\.render\(\)/);
  assert.match(machine, /JIHANKI_SOUNDSCAPE\.dispose\(a\)/);
  assert.match(soundscape, /JIHANKI_SOUNDSCAPE/);
  assert.doesNotMatch(soundscape, /JIHANKI_ATLAS|JIHANKI_TEMPORAL/);
});
