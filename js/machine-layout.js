!(function () {
  "use strict";
  const e = Object.freeze({ width: 904, height: 1656 }),
    t = (() => {
      const e = getComputedStyle(document.documentElement),
        t = Number.parseFloat(e.getPropertyValue("--jhk-crt-scale-x")),
        n = Number.parseFloat(e.getPropertyValue("--jhk-crt-scale-y"));
      return Object.freeze({
        x: Number.isFinite(t) && t > 0 ? t : 1,
        y: Number.isFinite(n) && n > 0 ? n : 1,
      });
    })();
  function n() {
    const n = Math.max(
        1,
        document.documentElement.clientWidth || window.innerWidth || e.width,
      ),
      i = Math.max(
        1,
        window.visualViewport?.height || window.innerHeight || e.height,
      ),
      o = n <= 560,
      s = n > i && i < 620,
      r = Math.min(n / e.width, 1),
      d = Math.min(n / e.width, i / e.height, 1),
      c = (o || s) && e.height * r + 24 > i,
      m = c ? r : d;
    (document.documentElement.classList.toggle("machine-scroll", c),
      document.body.classList.toggle("compact-canvas", c),
      document.documentElement.style.setProperty("--scale", String(m)),
      document.documentElement.style.setProperty(
        "--sound-hit-width",
        Math.max(26, 44 / (m * t.x)) + "px",
      ),
      document.documentElement.style.setProperty(
        "--sound-hit-height",
        Math.max(26, 44 / (m * t.y)) + "px",
      ));
    const a = document.getElementById("viewport");
    a &&
      (c
        ? ((a.style.position = "absolute"),
          (a.style.top = "12px"),
          (a.style.transform = "translateX(-50%) scale(" + m + ")"),
          (a.style.transformOrigin = "top center"),
          (document.body.style.minHeight = Math.ceil(e.height * m + 24) + "px"))
        : ((a.style.position = ""),
          (a.style.top = ""),
          (a.style.transform = ""),
          (a.style.transformOrigin = ""),
          (document.body.style.minHeight = "")));
  }
  (window.addEventListener("resize", n),
    window.addEventListener("orientationchange", n),
    window.visualViewport?.addEventListener("resize", n),
    n(),
    (window.JIHANKI_MACHINE_LAYOUT = Object.freeze({
      resize: n,
      dimensions: e,
    })));
})();
