!(function () {
  const i = "satyam-1-then-visit-now",
    t = ["photo-127", "daily-2026-08-03", "photo-173"],
    e = window.JIHANKI_RELATIONSHIPS?.linkDefinitions || {},
    o = (i, t) => Array.isArray(e[i]) && e[i].some((i) => i.id === t);
  if (!(
    o("photo-127", "daily-2026-08-03") &&
    o("daily-2026-08-03", "photo-173") &&
    o("photo-173", "daily-2026-08-03")
  ))
    return;
  const n = {
    id: i,
    kind: "memory-trace",
    title: "SATYAM 1 / THEN — THE VISIT — NOW",
    stamp: "MEMORY TRACE / SATYAM 1",
    inscription:
      "A photograph from before the visit, the 3 August visit with Koba-san, and a later photograph of the clearing.",
    serial: "SATYAM 1 / 03 AUG 2026",
    archiveDate: "3 AUGUST 2026",
    sourceIds: t,
  };
  function a() {
    const i = window.JIHANKI_MUSEUM?.trail?.() || [],
      e = new Set(i.map((i) => i.id));
    if (!t.every((i) => e.has(i))) return !1;
    const o = window.JIHANKI_COLLECTION?.addFieldPass?.(n);
    return !!o?.created;
  }
  (window.addEventListener("jihanki:event", (i) => {
    const e = i.detail || {};
    "memory-opened" === e.type && t.includes(e.detail?.itemId) && a();
  }),
    a(),
    (window.JIHANKI_MEMORY_TRACES = {
      check: a,
      traceId: i,
      sourceIds: t.slice(),
    }));
})();
