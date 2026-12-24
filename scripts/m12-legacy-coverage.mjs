#!/usr/bin/env node
/* Read-only census of legacy place-name coverage against the M12 stable place registry. */
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

function normalizeLabel(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .trim()
    .toLocaleLowerCase();
}

function compareText(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}

function list(value) {
  return Array.isArray(value) ? value : [];
}

export function buildM12LegacyNameCoverage({
  events = [],
  placeLinks = [],
  routes = [],
  placeEntities,
} = {}) {
  const places = list(placeEntities?.places);
  const aliasIndex = new Map();

  for (const place of places) {
    const labels = [
      place?.name,
      ...list(place?.names).map((entry) => entry?.value),
    ];
    for (const label of labels) {
      if (typeof label !== "string" || !label.trim()) continue;
      const key = normalizeLabel(label);
      if (!aliasIndex.has(key)) aliasIndex.set(key, new Set());
      aliasIndex.get(key).add(place.id);
    }
  }

  const occurrences = [];
  const add = (domain, ownerId, field, label) => {
    if (typeof label !== "string" || !label.trim()) return;
    occurrences.push({ domain, ownerId: String(ownerId ?? ""), field, label });
  };

  for (const event of list(events)) {
    for (const label of list(event?.placeIds)) {
      add("events", event?.id, "placeIds", label);
    }
  }

  for (const [index, link] of list(placeLinks).entries()) {
    const ownerId = link?.id || "place-link-" + (index + 1);
    add("placeLinks", ownerId, "from", link?.from);
    add("placeLinks", ownerId, "to", link?.to);
  }

  for (const route of list(routes)) {
    for (const [index, stop] of list(route?.stops).entries()) {
      add("routes", route?.id, "stops[" + index + "]", stop);
    }
    for (const evidence of list(route?.evidence)) {
      for (const label of list(evidence?.placeIds)) {
        add("routes", route?.id, "evidence.placeIds", label);
      }
    }
  }

  const resolvedOccurrences = [];
  const unresolvedOccurrences = [];
  const ambiguousOccurrences = [];
  const aggregates = new Map();

  for (const occurrence of occurrences) {
    const key = normalizeLabel(occurrence.label);
    const candidatePlaceIds = [...(aliasIndex.get(key) || [])].sort(
      compareText,
    );
    const status =
      candidatePlaceIds.length === 0
        ? "unresolved"
        : candidatePlaceIds.length === 1
          ? "resolved"
          : "ambiguous";
    occurrence.status = status;
    occurrence.candidatePlaceIds = candidatePlaceIds;
    const result = occurrence;

    if (status === "resolved") resolvedOccurrences.push(result);
    else if (status === "ambiguous") ambiguousOccurrences.push(result);
    else unresolvedOccurrences.push(result);

    if (!aggregates.has(key)) {
      aggregates.set(key, {
        label: occurrence.label,
        occurrences: 0,
        domains: new Set(),
        status,
        candidatePlaceIds,
      });
    }
    const aggregate = aggregates.get(key);
    aggregate.occurrences += 1;
    aggregate.domains.add(occurrence.domain);
    if (
      aggregate.status !== status ||
      aggregate.candidatePlaceIds.join("|") !== candidatePlaceIds.join("|")
    ) {
      aggregate.status = "ambiguous";
      aggregate.candidatePlaceIds = [
        ...new Set([...aggregate.candidatePlaceIds, ...candidatePlaceIds]),
      ].sort(compareText);
    }
  }

  const domains = {};
  for (const domain of ["events", "placeLinks", "routes"]) {
    const items = occurrences.filter((item) => item.domain === domain);
    domains[domain] = {
      totalOccurrences: items.length,
      resolvedOccurrences: items.filter((item) =>
        resolvedOccurrences.includes(item),
      ).length,
      unresolvedOccurrences: items.filter((item) =>
        unresolvedOccurrences.includes(item),
      ).length,
      ambiguousOccurrences: items.filter((item) =>
        ambiguousOccurrences.includes(item),
      ).length,
      uniqueLabels: new Set(items.map((item) => normalizeLabel(item.label)))
        .size,
    };
  }

  const names = [...aggregates.values()]
    .map((entry) => ({
      label: entry.label,
      occurrences: entry.occurrences,
      domains: [...entry.domains].sort(compareText),
      status: entry.status,
      candidatePlaceIds: entry.candidatePlaceIds,
    }))
    .sort((left, right) =>
      compareText(normalizeLabel(left.label), normalizeLabel(right.label)),
    );

  const mapLine = {
    true: list(routes).filter((route) => route?.mapLine === true).length,
    false: list(routes).filter((route) => route?.mapLine === false).length,
    unspecified: list(routes).filter(
      (route) => route?.mapLine !== true && route?.mapLine !== false,
    ).length,
  };

  return {
    schemaVersion: 1,
    targetPlaceCount: places.length,
    totalOccurrences: occurrences.length,
    resolvedOccurrences: resolvedOccurrences.length,
    unresolvedOccurrences: unresolvedOccurrences.length,
    ambiguousOccurrences: ambiguousOccurrences.length,
    domains,
    resolvedNames: names.filter((entry) => entry.status === "resolved"),
    unresolvedNames: names.filter((entry) => entry.status === "unresolved"),
    ambiguousNames: names.filter((entry) => entry.status === "ambiguous"),
    mapLineAudit: mapLine,
    limitations: [
      "This is a coverage census, not a migration or place-identification decision.",
      "Unresolved labels do not receive generated place IDs.",
      "Ambiguous labels retain every candidate and are never resolved by first-match selection.",
      "Route stops and legacy mapLine flags do not establish measured route geometry.",
    ],
  };
}

async function loadLegacyInputs() {
  const context = vm.createContext({ window: {} });
  const files = [
    "../data/relationships/places.js",
    "../data/relationships/events.js",
    "../data/relationships/place-links.js",
    "../data/relationships/trails.js",
  ];
  for (const relative of files) {
    const source = await readFile(new URL(relative, import.meta.url), "utf8");
    vm.runInContext(source, context, { filename: relative });
  }
  return {
    events: context.window.JIHANKI_EVENT_DATA?.events || [],
    relationships: context.window.JIHANKI_RELATIONSHIP_DATA || {},
  };
}

const directExecution =
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (directExecution) {
  const { events, relationships } = await loadLegacyInputs();
  const report = buildM12LegacyNameCoverage({
    events,
    placeLinks: relationships.placeLinks,
    routes: relationships.trails,
    placeEntities: relationships.placeEntities,
  });
  console.log(JSON.stringify(report, null, 2));
}
