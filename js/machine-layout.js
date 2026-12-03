/* Responsive geometry for the original 904 × 1656 JIHANKI artboard.
   Owns viewport scaling only; it does not own game, archive or transaction state. */
(function () {
  "use strict";
  const MACHINE = Object.freeze({ width: 904, height: 1656 });
  const SCREEN_UI_SCALE = (() => {
    const tokens = getComputedStyle(document.documentElement);
    const x = Number.parseFloat(tokens.getPropertyValue("--jhk-crt-scale-x"));
    const y = Number.parseFloat(tokens.getPropertyValue("--jhk-crt-scale-y"));
    return Object.freeze({
      x: Number.isFinite(x) && x > 0 ? x : 1,
      y: Number.isFinite(y) && y > 0 ? y : 1,
    });
  })();

  function resizeJihanki() {
    const width = Math.max(
      1,
      document.documentElement.clientWidth ||
        window.innerWidth ||
        MACHINE.width,
    );
    const height = Math.max(
      1,
      window.visualViewport?.height || window.innerHeight || MACHINE.height,
    );
    const narrowPhone = width <= 560;
    const shortLandscape = width > height && height < 620;
    const widthScale = Math.min(width / MACHINE.width, 1);
    const fitScale = Math.min(
      width / MACHINE.width,
      height / MACHINE.height,
      1,
    );
    const scrollable =
      (narrowPhone || shortLandscape) &&
      MACHINE.height * widthScale + 24 > height;
    const scale = scrollable ? widthScale : fitScale;

    document.documentElement.classList.toggle("machine-scroll", scrollable);
    document.body.classList.toggle("compact-canvas", scrollable);
    document.documentElement.style.setProperty("--scale", String(scale));
    document.documentElement.style.setProperty(
      "--sound-hit-width",
      Math.max(26, 44 / (scale * SCREEN_UI_SCALE.x)) + "px",
    );
    document.documentElement.style.setProperty(
      "--sound-hit-height",
      Math.max(26, 44 / (scale * SCREEN_UI_SCALE.y)) + "px",
    );

    const viewport = document.getElementById("viewport");
    if (!viewport) return;
    if (scrollable) {
      viewport.style.position = "absolute";
      viewport.style.top = "12px";
      viewport.style.transform = "translateX(-50%) scale(" + scale + ")";
      viewport.style.transformOrigin = "top center";
      document.body.style.minHeight =
        Math.ceil(MACHINE.height * scale + 24) + "px";
    } else {
      viewport.style.position = "";
      viewport.style.top = "";
      viewport.style.transform = "";
      viewport.style.transformOrigin = "";
      document.body.style.minHeight = "";
    }
  }

  window.addEventListener("resize", resizeJihanki);
  window.addEventListener("orientationchange", resizeJihanki);
  window.visualViewport?.addEventListener("resize", resizeJihanki);
  resizeJihanki();
  window.JIHANKI_MACHINE_LAYOUT = Object.freeze({
    resize: resizeJihanki,
    dimensions: MACHINE,
  });
})();
