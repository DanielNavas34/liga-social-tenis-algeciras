export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function initPageMotion() {
  if (prefersReducedMotion()) {
    document.documentElement.classList.add("reduce-motion");
    return;
  }
  requestAnimationFrame(() => {
    document.documentElement.classList.add("motion-ready");
  });
}

/** @param {HTMLElement} container */
export function animateVisibleRows(container) {
  if (prefersReducedMotion()) return;
  const rows = container.querySelectorAll(".standings-row:not(.is-hidden)");
  rows.forEach((row, i) => {
    if (i > 24) return;
    row.classList.add("row-animate");
  });
}