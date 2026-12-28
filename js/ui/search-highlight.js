/**
 * @param {HTMLElement} row
 */
function flashRow(row) {
  row.classList.remove("standings-row--flash", "suite-row--flash");
  void row.offsetWidth;
  if (row.classList.contains("suite-row")) row.classList.add("suite-row--flash");
  else row.classList.add("standings-row--flash");
  window.setTimeout(() => {
    row.classList.remove("standings-row--flash", "suite-row--flash");
  }, 1100);
}

/**
 * @param {HTMLElement} row
 */
function ensureAccordionOpen(row) {
  const accordion = row.closest(".accordion");
  if (!accordion) return;
  const btn = accordion.querySelector(".accordion__trigger");
  if (!(btn instanceof HTMLButtonElement)) return;
  if (btn.getAttribute("aria-expanded") === "true") return;
  btn.setAttribute("aria-expanded", "true");
  btn.classList.add("is-open");
  const panelId = btn.getAttribute("aria-controls");
  const panel = panelId ? document.getElementById(panelId) : null;
  panel?.classList.add("is-open");
}

/**
 * Resalta la primera fila visible y hace scroll hasta ella.
 * @param {HTMLElement | null | undefined} scope
 * @param {{ behavior?: ScrollBehavior }} [options]
 * @returns {boolean}
 */
export function highlightFirstMatch(scope, options = {}) {
  if (!scope) return false;
  const row = scope.querySelector(
    ".general-lb__row:not(.is-hidden), .suite-row:not(.is-hidden), .standings-row:not(.is-hidden)",
  );
  if (!(row instanceof HTMLElement)) return false;

  ensureAccordionOpen(row);

  const behavior =
    options.behavior ??
    (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

  row.scrollIntoView({ behavior, block: "center" });
  flashRow(row);
  return true;
}