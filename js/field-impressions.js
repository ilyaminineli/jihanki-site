!(function () {
  const e = "saiko-first-summit-2026-07-27",
    i = (window.JIHANKI_MAP?.trails || []).find((i) => i.id === e),
    t = Array.isArray(i?.photoIds) ? [...new Set(i.photoIds)] : [];
  if (!i || 5 !== t.length) return;
  const n = {
    id: e,
    title: "SAIKONEON — FIRST SUMMIT NEAR SAIKO",
    stamp: "FIELD IMPRESSION / YAMANASHI",
    inscription:
      "Five photographs encountered in the archive. A record of looking, not proof of travel.",
    serial: "SAIKO / 27 JUL 2026",
    archiveDate: "27 JULY 2026",
    sourceIds: t,
  };
  function o() {
    const e = window.JIHANKI_MUSEUM?.trail?.() || [],
      i = new Set(e.map((e) => e.id));
    if (!t.every((e) => i.has(e))) return !1;
    const o = window.JIHANKI_COLLECTION?.addFieldPass?.(n);
    return !!o?.created;
  }
  (window.addEventListener("jihanki:event", (e) => {
    const i = e.detail || {};
    "memory-opened" === i.type && t.includes(i.detail?.itemId) && o();
  }),
    o(),
    (window.JIHANKI_FIELD_IMPRESSIONS = {
      check: o,
      trailId: e,
      sourceIds: t.slice(),
    }));
})();
