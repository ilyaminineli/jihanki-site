import test from "node:test";
import assert from "node:assert/strict";
import { moduleProfilerInitScript } from "../scripts/browser-module-profiler.mjs";

test("browser module profiler init script is syntactically valid and QA-only", () => {
  assert.doesNotMatch(moduleProfilerInitScript, /localStorage|sessionStorage\\.setItem/);
  assert.match(moduleProfilerInitScript, /MutationObserver/);
  assert.match(moduleProfilerInitScript, /event-listener/);
  assert.match(moduleProfilerInitScript, /__jihankiModuleProfileSnapshot/);
  assert.match(moduleProfilerInitScript, /__jihankiCollectModuleProfile/);
  assert.doesNotThrow(() => new Function(moduleProfilerInitScript));
});
