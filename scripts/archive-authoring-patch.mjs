#!/usr/bin/env node
/* Read-only M13 source-patch generator for a validated one-record archive transaction. */
import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { fileURLToPath } from "node:url";
import {
  ARCHIVE_GROUP_FILES,
  loadCanonicalArchiveGroups,
} from "./archive-catalogue-inventory.mjs";
import { previewArchiveRecordTransaction } from "./archive-authoring-transaction.mjs";

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const clone = (value) => JSON.parse(JSON.stringify(value));
const whitespace = /\s/;

function skipQuoted(source, start) {
  const quote = source[start];
  let index = start + 1;
  while (index < source.length) {
    const character = source[index];
    if (character === "\\") {
      index += 2;
      continue;
    }
    if (character === quote) return index + 1;
    index += 1;
  }
  throw new Error("Unterminated string literal in canonical source.");
}

function skipComment(source, start) {
  if (source.startsWith("//", start)) {
    const newline = source.indexOf("\n", start + 2);
    return newline < 0 ? source.length : newline + 1;
  }
  if (source.startsWith("/*", start)) {
    const close = source.indexOf("*/", start + 2);
    if (close < 0) throw new Error("Unterminated block comment in canonical source.");
    return close + 2;
  }
  return start;
}

function skipTrivia(source, start) {
  let index = start;
  while (index < source.length) {
    if (whitespace.test(source[index])) {
      index += 1;
      continue;
    }
    if (source[index] === "/" && (source[index + 1] === "/" || source[index + 1] === "*")) {
      index = skipComment(source, index);
      continue;
    }
    break;
  }
  return index;
}

function matchingDelimiter(source, start) {
  const pairs = { "{": "}", "[": "]", "(": ")" };
  const first = source[start];
  if (!pairs[first]) throw new Error("Expected an opening delimiter in canonical source.");
  const stack = [pairs[first]];
  let index = start + 1;

  while (index < source.length) {
    const character = source[index];
    if (character === '"' || character === "'" || character === "`") {
      index = skipQuoted(source, index);
      continue;
    }
    if (character === "/" && (source[index + 1] === "/" || source[index + 1] === "*")) {
      index = skipComment(source, index);
      continue;
    }
    if (pairs[character]) {
      stack.push(pairs[character]);
      index += 1;
      continue;
    }
    if (character === "}" || character === "]" || character === ")") {
      if (stack.at(-1) !== character) {
        throw new Error("Mismatched delimiter in canonical source.");
      }
      stack.pop();
      if (stack.length === 0) return index;
    }
    index += 1;
  }
  throw new Error("Unclosed delimiter in canonical source.");
}

function readPropertyKey(source, start) {
  const character = source[start];
  if (character === '"' || character === "'") {
    const end = skipQuoted(source, start);
    const raw = source.slice(start, end);
    let value;
    try {
      value = vm.runInNewContext("(" + raw + ")", Object.create(null), { timeout: 25 });
    } catch {
      throw new Error("Unsupported quoted property key in canonical source.");
    }
    if (typeof value !== "string") throw new Error("Canonical object property keys must be strings.");
    return { key: value, end };
  }
  const match = source.slice(start).match(/^[$A-Z_a-z][$\w]*/);
  if (!match) throw new Error("Unsupported object property syntax in canonical source.");
  return { key: match[0], end: start + match[0].length };
}

/**
 * Read top-level object property spans without reformatting the source file.
 * Nested object/array values and quoted strings are treated as opaque ranges.
 */
function parseObjectProperties(source, open, close) {
  const properties = [];
  const seen = new Set();
  let cursor = open + 1;

  while (cursor < close) {
    cursor = skipTrivia(source, cursor);
    if (source[cursor] === ",") {
      cursor += 1;
      continue;
    }
    if (source[cursor] === "}") break;

    const propertyLineStart = source.lastIndexOf("\n", cursor - 1) + 1;
    const propertyKeyStart = cursor;
    const { key, end: keyEnd } = readPropertyKey(source, cursor);
    if (seen.has(key)) throw new Error("Duplicate top-level property '" + key + "' in source record.");
    seen.add(key);

    cursor = skipTrivia(source, keyEnd);
    if (source[cursor] !== ":") throw new Error("Expected ':' after canonical record property '" + key + "'.");
    cursor = skipTrivia(source, cursor + 1);
    const valueStart = cursor;
    const nested = [];
    let delimiter = null;
    let index = cursor;

    while (index < close) {
      const character = source[index];
      if (character === '"' || character === "'" || character === "`") {
        index = skipQuoted(source, index);
        continue;
      }
      if (character === "/" && (source[index + 1] === "/" || source[index + 1] === "*")) {
        index = skipComment(source, index);
        continue;
      }
      if (character === "{" || character === "[" || character === "(") {
        nested.push({ "{": "}", "[": "]", "(": ")" }[character]);
        index += 1;
        continue;
      }
      if (character === "}" || character === "]" || character === ")") {
        if (nested.length > 0) {
          if (nested.at(-1) !== character) throw new Error("Mismatched nested value in canonical record.");
          nested.pop();
          index += 1;
          continue;
        }
        if (character === "}") {
          delimiter = { type: "close", index };
          break;
        }
      }
      if (character === "," && nested.length === 0) {
        delimiter = { type: "comma", index };
        break;
      }
      index += 1;
    }

    if (!delimiter) throw new Error("Could not find the end of canonical property '" + key + "'.");
    let valueEnd = delimiter.index;
    while (valueEnd > valueStart && whitespace.test(source[valueEnd - 1])) valueEnd -= 1;
    if (valueEnd === valueStart) throw new Error("Canonical property '" + key + "' has an empty value.");

    properties.push({
      key,
      keyStart: propertyKeyStart,
      lineStart: propertyLineStart,
      valueStart,
      valueEnd,
      delimiter: delimiter.type,
      delimiterIndex: delimiter.index,
    });

    cursor = delimiter.type === "comma" ? delimiter.index + 1 : delimiter.index;
    if (delimiter.type === "close") break;
  }
  return properties;
}

function readLiteralObject(source, open, close) {
  const block = source.slice(open, close + 1);
  let value;
  try {
    value = vm.runInNewContext("(" + block + ")", Object.create(null), {
      timeout: 100,
      filename: "canonical-archive-record.js",
    });
  } catch (error) {
    throw new Error("Canonical record could not be read as a data object: " + error.message);
  }
  if (!isObject(value)) throw new Error("Canonical archive array contains a non-object record.");
  return clone(value);
}

function locateCanonicalRecord(source, group, recordId) {
  const marker = new RegExp(
    "window\\.JIHANKI_ARCHIVE_GROUPS\\s*\\.\\s*" + group + "\\s*=\\s*\\[",
  );
  const match = marker.exec(source);
  if (!match) throw new Error("Could not locate the canonical '" + group + "' array assignment.");
  const arrayOpen = match.index + match[0].lastIndexOf("[");
  const arrayClose = matchingDelimiter(source, arrayOpen);
  const matches = [];
  let cursor = arrayOpen + 1;

  while (cursor < arrayClose) {
    cursor = skipTrivia(source, cursor);
    if (source[cursor] === ",") {
      cursor += 1;
      continue;
    }
    if (source[cursor] === "]") break;
    if (source[cursor] !== "{") {
      throw new Error("Expected a record object in the canonical '" + group + "' array.");
    }
    const objectClose = matchingDelimiter(source, cursor);
    const properties = parseObjectProperties(source, cursor, objectClose);
    const idProperty = properties.find((property) => property.key === "id");
    if (!idProperty) throw new Error("Canonical record object has no top-level id property.");
    let id;
    try {
      id = vm.runInNewContext(
        "(" + source.slice(idProperty.valueStart, idProperty.valueEnd) + ")",
        Object.create(null),
        { timeout: 25 },
      );
    } catch {
      throw new Error("Canonical record id is not a supported literal.");
    }
    if (id === recordId) {
      matches.push({
        open: cursor,
        close: objectClose,
        properties,
        record: readLiteralObject(source, cursor, objectClose),
      });
    }
    cursor = objectClose + 1;
    cursor = skipTrivia(source, cursor);
    if (source[cursor] === ",") cursor += 1;
  }

  if (matches.length === 0) throw new Error("Record '" + recordId + "' was not found in its canonical source file.");
  if (matches.length > 1) throw new Error("Record '" + recordId + "' appears more than once in its canonical source file.");
  return matches[0];
}

function formatKey(key) {
  return /^[$A-Z_a-z][$\w]*$/.test(key) ? key : JSON.stringify(key);
}

function isScalar(value) {
  return value === null || ["string", "number", "boolean"].includes(typeof value);
}

function canInlineObject(value) {
  return Object.values(value).every((child) =>
    isScalar(child) || (Array.isArray(child) && child.every(isScalar))
  );
}

function formatJsValue(value, indent) {
  if (value === null || typeof value !== "object") {
    if (typeof value === "string") return JSON.stringify(value);
    if (typeof value === "number" && !Number.isFinite(value)) throw new Error("Non-finite numbers cannot be patched.");
    if (typeof value === "undefined" || typeof value === "function") throw new Error("Unsupported archive value.");
    return String(value);
  }

  const pad = " ".repeat(indent);
  if (Array.isArray(value)) {
    const inline = "[" + value.map((item) => formatJsValue(item, indent + 2)).join(", ") + "]";
    if (value.every(isScalar) && inline.length <= 96 && !inline.includes("\n")) return inline;
    if (value.length === 0) return "[]";
    return "[\n" + value.map((item) =>
      " ".repeat(indent + 2) + formatJsValue(item, indent + 2) + ","
    ).join("\n") + "\n" + pad + "]";
  }

  const entries = Object.entries(value);
  const compact = "{ " + entries.map(([key, child]) =>
    formatKey(key) + ": " + formatJsValue(child, indent + 2)
  ).join(", ") + " }";
  if (canInlineObject(value) && compact.length <= 100 && !compact.includes("\n")) return compact;
  if (entries.length === 0) return "{}";
  return "{\n" + entries.map(([key, child]) =>
    " ".repeat(indent + 2) + formatKey(key) + ": " + formatJsValue(child, indent + 2) + ","
  ).join("\n") + "\n" + pad + "}";
}

function applyRecordChanges(source, recordSpan, canonical, proposed, changedFields) {
  const properties = recordSpan.properties;
  const propertyMap = new Map(properties.map((property) => [property.key, property]));
  const replacements = [];
  const additions = [];

  for (const field of changedFields) {
    const property = propertyMap.get(field);
    const beforePresent = Object.prototype.hasOwnProperty.call(canonical, field);
    const afterPresent = Object.prototype.hasOwnProperty.call(proposed, field);

    if (beforePresent && afterPresent) {
      if (!property) throw new Error("Source property '" + field + "' is missing despite the canonical snapshot.");
      const lineStart = property.lineStart;
      const lineEnd = source.indexOf("\n", lineStart);
      const linePrefix = source.slice(lineStart, property.keyStart);
      if (!/^\s*$/.test(linePrefix)) throw new Error("Unsupported inline property layout for '" + field + "'.");
      const indent = linePrefix.length;
      replacements.push({
        start: property.valueStart,
        end: property.valueEnd,
        text: formatJsValue(proposed[field], indent),
      });
    } else if (beforePresent && !afterPresent) {
      if (!property) throw new Error("Source property '" + field + "' is missing and cannot be removed safely.");
      if (property.delimiter !== "comma") {
        throw new Error("Cannot safely remove final non-comma property '" + field + "'.");
      }
      const newline = source.indexOf("\n", property.delimiterIndex);
      replacements.push({
        start: property.lineStart,
        end: newline < 0 ? property.delimiterIndex + 1 : newline + 1,
        text: "",
      });
    } else if (!beforePresent && afterPresent) {
      if (property) throw new Error("Proposed new property '" + field + "' already exists in source.");
      additions.push(field);
    }
  }

  if (additions.length) {
    const objectLineStart = source.lastIndexOf("\n", recordSpan.open - 1) + 1;
    const closeLineStart = source.lastIndexOf("\n", recordSpan.close - 1) + 1;
    const baseIndent = source.slice(objectLineStart, recordSpan.open);
    const closeIndent = source.slice(closeLineStart, recordSpan.close);
    if (!/^\s*$/.test(baseIndent) || !/^\s*$/.test(closeIndent)) {
      throw new Error("Cannot safely add properties to a single-line or inline canonical record.");
    }
    const propertyIndent = baseIndent + "  ";
    const newLines = additions.sort().map((field) =>
      propertyIndent + formatKey(field) + ": " +
      formatJsValue(proposed[field], propertyIndent.length) + ",\n"
    ).join("");
    replacements.push({ start: closeLineStart, end: closeLineStart, text: newLines });
  }

  let updated = source;
  replacements.sort((left, right) => right.start - left.start || right.end - left.end);
  for (const replacement of replacements) {
    updated =
      updated.slice(0, replacement.start) +
      replacement.text +
      updated.slice(replacement.end);
  }
  return updated;
}

function gitBlobHash(content) {
  return createHash("sha1")
    .update("blob " + Buffer.byteLength(content, "utf8") + "\0")
    .update(content, "utf8")
    .digest("hex");
}

function unifiedDiff(filePath, beforeText, afterText) {
  if (beforeText === afterText) throw new Error("Patch generation produced no source changes.");
  if (beforeText.includes("\r\n") || afterText.includes("\r\n")) {
    throw new Error("CRLF source files are not supported; refusing to normalize line endings.");
  }
  const before = beforeText.split("\n");
  const after = afterText.split("\n");
  let prefix = 0;
  while (prefix < before.length && prefix < after.length && before[prefix] === after[prefix]) prefix++;
  let suffix = 0;
  while (
    suffix < before.length - prefix &&
    suffix < after.length - prefix &&
    before[before.length - 1 - suffix] === after[after.length - 1 - suffix]
  ) suffix++;

  const beforeEnd = before.length - suffix;
  const afterEnd = after.length - suffix;
  const contextStart = Math.max(0, prefix - 3);
  const contextEnd = Math.min(before.length, beforeEnd + 3);
  const oldCount = contextEnd - contextStart;
  const newCount = (prefix - contextStart) + (afterEnd - prefix) + (contextEnd - beforeEnd);
  const body = [
    ...before.slice(contextStart, prefix).map((line) => " " + line),
    ...before.slice(prefix, beforeEnd).map((line) => "-" + line),
    ...after.slice(prefix, afterEnd).map((line) => "+" + line),
    ...before.slice(beforeEnd, contextEnd).map((line) => " " + line),
  ].join("\n");

  const oldHash = gitBlobHash(beforeText);
  const newHash = gitBlobHash(afterText);
  const oldStart = contextStart + 1;
  const newStart = contextStart + 1;
  const file = filePath.replaceAll("\\", "/");
  return [
    "diff --git a/" + file + " b/" + file,
    "index " + oldHash.slice(0, 7) + ".." + newHash.slice(0, 7) + " 100644",
    "--- a/" + file,
    "+++ b/" + file,
    "@@ -" + oldStart + "," + oldCount + " +" + newStart + "," + newCount + " @@",
    body,
    "",
  ].join("\n");
}

/**
 * Generate a deterministic, one-file unified Git patch. The result is data only:
 * this function never writes either the canonical source or the patch file.
 */
export function generateArchiveRecordPatch({ transaction, root = process.cwd(), groups } = {}) {
  const canonicalGroups = groups || loadCanonicalArchiveGroups(root);
  const preview = previewArchiveRecordTransaction({ transaction, groups: canonicalGroups });
  if (preview.status !== "ready-for-review") {
    return { status: "rejected", diagnostics: preview.diagnostics, writesPerformed: false };
  }

  const globalMatches = Object.values(canonicalGroups)
    .flat()
    .filter((record) => record && record.id === preview.recordId);
  if (globalMatches.length !== 1) {
    return {
      status: "rejected",
      diagnostics: [{
        code: "RECORD_ID_NOT_GLOBALLY_UNIQUE",
        message: "A source patch requires the record ID to resolve to exactly one canonical record across all groups.",
        field: "recordId",
      }],
      writesPerformed: false,
    };
  }

  const relativePath = ARCHIVE_GROUP_FILES[preview.sourceGroup];
  if (!relativePath) throw new Error("No canonical source path is registered for this group.");
  const absoluteRoot = path.resolve(root);
  const absoluteSource = path.resolve(absoluteRoot, relativePath);
  if (!absoluteSource.startsWith(absoluteRoot + path.sep)) throw new Error("Canonical source path escaped the repository root.");
  const beforeText = readFileSync(absoluteSource, "utf8");
  const span = locateCanonicalRecord(beforeText, preview.sourceGroup, preview.recordId);

  const canonicalRecord = clone(canonicalGroups[preview.sourceGroup].find((record) => record.id === preview.recordId));
  if (!isDeepStrictEqual(span.record, canonicalRecord) ||
      !isDeepStrictEqual(span.record, transaction.expectedBefore)) {
    return {
      status: "rejected",
      diagnostics: [{
        code: "SOURCE_SNAPSHOT_MISMATCH",
        message: "The source-file record does not exactly match the validated canonical before-snapshot. Refresh and review the source before generating a patch.",
        field: "expectedBefore",
      }],
      writesPerformed: false,
    };
  }

  const afterText = applyRecordChanges(
    beforeText,
    span,
    canonicalRecord,
    preview.previewRecord,
    preview.changedFields,
  );

  // Parse the changed collection in isolation and prove only the selected record changed.
  const context = vm.createContext({ window: {} });
  vm.runInContext(afterText, context, { filename: relativePath, timeout: 1000 });
  const afterGroup = context.window.JIHANKI_ARCHIVE_GROUPS?.[preview.sourceGroup];
  if (!Array.isArray(afterGroup)) throw new Error("Patched source no longer exposes its canonical archive group.");
  const updatedMatches = afterGroup.filter((record) => record && record.id === preview.recordId);
  if (updatedMatches.length !== 1 ||
      !isDeepStrictEqual(clone(updatedMatches[0]), preview.previewRecord)) {
    throw new Error("Generated source does not reconstruct the exact proposed record.");
  }
  if (afterGroup.length !== canonicalGroups[preview.sourceGroup].length) {
    throw new Error("Generated source changes the canonical group record count.");
  }
  for (let index = 0; index < afterGroup.length; index += 1) {
    const beforeRecord = canonicalGroups[preview.sourceGroup][index];
    if (beforeRecord.id === preview.recordId) continue;
    if (!isDeepStrictEqual(clone(afterGroup[index]), clone(beforeRecord))) {
      throw new Error("Generated source changes an unrelated canonical record.");
    }
  }

  return {
    status: "ready-for-review",
    operation: "update",
    recordId: preview.recordId,
    sourceGroup: preview.sourceGroup,
    canonicalSource: relativePath,
    changedFields: preview.changedFields,
    sourceBeforeBlob: gitBlobHash(beforeText),
    sourceAfterBlob: gitBlobHash(afterText),
    patch: unifiedDiff(relativePath, beforeText, afterText),
    writesPerformed: false,
    canonicalSourceWritten: false,
  };
}

function readTransaction(filePath) {
  return JSON.parse(readFileSync(filePath, "utf8"));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const inputPath = process.argv[2];
  if (!inputPath || process.argv.length !== 3) {
    process.stderr.write("Usage: node scripts/archive-authoring-patch.mjs <transaction.json> > <review.patch>\n");
    process.exitCode = 2;
  } else {
    try {
      const result = generateArchiveRecordPatch({
        transaction: readTransaction(path.resolve(process.cwd(), inputPath)),
        root: process.cwd(),
      });
      if (result.status !== "ready-for-review") {
        process.stderr.write(JSON.stringify(result, null, 2) + "\n");
        process.exitCode = 1;
      } else {
        process.stdout.write(result.patch);
      }
    } catch (error) {
      process.stderr.write(String(error?.stack || error) + "\n");
      process.exitCode = 1;
    }
  }
}
