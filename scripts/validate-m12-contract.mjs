#!/usr/bin/env node
import {
  makeInvalidM12Fixtures,
  makeValidM12Fixture,
} from "../tests/fixtures/m12-contract-fixtures.mjs";
import { validateM12Contract } from "./m12-schema.mjs";

const validIssues = validateM12Contract(makeValidM12Fixture());
if (validIssues.length) {
  console.error("M12 valid fixture failed:");
  for (const issue of validIssues) {
    console.error(" - " + issue.code + " " + issue.path + ": " + issue.message);
  }
  process.exit(1);
}

const scenarios = makeInvalidM12Fixtures();
let failed = false;
for (const scenario of scenarios) {
  const issues = validateM12Contract(scenario.fixture);
  const codes = new Set(issues.map((issue) => issue.code));
  const missing = scenario.expectedCodes.filter((code) => !codes.has(code));
  if (missing.length) {
    failed = true;
    console.error("M12 negative fixture failed: " + scenario.name);
    console.error(" Missing expected issue codes: " + missing.join(", "));
    for (const issue of issues) {
      console.error(
        " - " + issue.code + " " + issue.path + ": " + issue.message,
      );
    }
  } else {
    console.log(
      "PASS " +
        scenario.name +
        " (" +
        scenario.expectedCodes.length +
        " expected rejection codes)",
    );
  }
}
if (failed) process.exit(1);
console.log(
  "M12 schema validation passed: valid fixture accepted; " +
    scenarios.length +
    " negative fixtures rejected as expected.",
);
