export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function initPageMotion() {
  if (prefersReducedMotion()) {
    document.documentElement.classList.add("reduce-motion");
    document.documentElement.classList.add("app-revealed");
    return;
  }
  requestAnimationFrame(() => {
    document.documentElement.classList.add("motion-ready");
  });
}

/**
 * Pantalla inicial con la foto de fondo; luego fundido del contenido.
 * @param {string | null | undefined} imageSrc
 * @param {(reason: string) => void} onDone
 */
export function initPageIntro(imageSrc, onDone) {
  const finish = (reason) => {
    document.documentElement.classList.add("app-revealed");
    document.body.classList.add("app-revealed");
    onDone(reason);
  };

  if (prefersReducedMotion() || !imageSrc) {
    finish("skip");
    return;
  }

  document.body.classList.add("has-page-intro");

  const started = Date.now();
  const minVisibleMs = 700;
  const maxWaitMs = 4000;
  let settled = false;

  const reveal = (reason) => {
    if (settled) return;
    settled = true;
    const elapsed = Date.now() - started;
    const delay = Math.max(0, minVisibleMs - elapsed);
    window.setTimeout(() => finish(reason), delay);
  };

  const img = new Image();
  img.decoding = "async";
  img.src = new URL(imageSrc, document.baseURI).href;
  if (img.complete) reveal("cached");
  else {
    img.onload = () => reveal("load");
    img.onerror = () => reveal("error");
  }

  window.setTimeout(() => reveal("timeout"), maxWaitMs);
}

/** @param {HTMLElement} container */
export function animateWinBars(container) {
  container.querySelectorAll(".win-bar, .suite-bar").forEach((bar) => {
    bar.classList.add(bar.classList.contains("suite-bar") ? "suite-bar--animate" : "win-bar--animate");
  });
}

/** @param {HTMLElement} container */
export function animateVisibleRows(container) {
  const rows = container.querySelectorAll(
    ".general-lb__row:not(.is-hidden), .standings-row:not(.is-hidden), .suite-row:not(.is-hidden)",
  );
  if (!prefersReducedMotion()) {
    rows.forEach((row, i) => {
      if (i > 24) return;
      row.classList.add("row-animate");
    });
  }
  animateWinBars(container);
}