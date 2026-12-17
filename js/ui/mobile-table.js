/**
 * Scroll horizontal + columnas POS/JUGADOR fijas sin solaparse en móvil.
 */

/** @param {HTMLElement} table */
function measureTextWidth(table, text, referenceCell) {
  const probe = document.createElement("span");
  probe.textContent = text;
  probe.style.cssText =
    "position:absolute;left:-9999px;top:0;white-space:nowrap;visibility:hidden;";
  if (referenceCell) {
    const style = getComputedStyle(referenceCell);
    probe.style.font = style.font;
    probe.style.letterSpacing = style.letterSpacing;
  }
  table.appendChild(probe);
  const w = probe.offsetWidth;
  probe.remove();
  return w;
}

/** @param {HTMLElement} table @param {number} posW */
function syncStickyNameWidth(table, posW) {
  const bodyNames = table.querySelectorAll("tbody .sticky-col--name");
  const headName = table.querySelector("thead .sticky-col--name");
  if (!bodyNames.length) return;

  const isGroup = table.classList.contains("standings-table--group");
  const mobile = window.matchMedia("(max-width: 639px)").matches;
  const ref = bodyNames[0];

  let maxContent = 0;
  bodyNames.forEach((cell) => {
    const text = cell.textContent?.trim() ?? "";
    maxContent = Math.max(maxContent, measureTextWidth(table, text, ref));
  });

  if (headName) {
    const headerText = headName.textContent?.trim() ?? "JUGADOR";
    maxContent = Math.max(maxContent, measureTextWidth(table, headerText, headName));
  }

  const padding = mobile ? 16 : 20;
  let cap;
  if (!mobile) {
    cap = isGroup ? 190 : 256;
  } else {
    const scroll = table.closest(".table-scroll");
    const viewW = scroll?.clientWidth ?? window.innerWidth;
    const minStatsPeek = isGroup ? 76 : 84;
    const maxByViewport = viewW - posW - minStatsPeek;
    const identityBudget = Math.floor(viewW * (isGroup ? 0.56 : 0.58));
    cap = Math.max(108, Math.min(identityBudget - posW, maxByViewport));
  }

  const w = Math.max(48, Math.min(Math.ceil(maxContent + padding), cap));
  table.style.setProperty("--sticky-name-w", `${w}px`);
}

/** @param {HTMLElement} table */
function syncStickyOffsets(table) {
  const posCells = table.querySelectorAll(".sticky-col--pos");
  if (!posCells.length) return;

  let maxPos = 0;
  posCells.forEach((cell) => {
    maxPos = Math.max(maxPos, cell.getBoundingClientRect().width);
  });

  const posW = Math.ceil(maxPos) || 44;
  table.style.setProperty("--sticky-pos-w", `${posW}px`);

  syncStickyNameWidth(table, posW);
}

/** @param {HTMLElement} container */
function wireScrollContainer(container) {
  const table = container.querySelector(".standings-table");
  if (!table) return;

  const updateScrollState = () => {
    const needsScroll = container.scrollWidth > container.clientWidth + 2;
    container.classList.toggle("can-scroll", needsScroll);
    container.classList.toggle("is-scrolled", container.scrollLeft > 4);
  };

  const remeasure = () => {
    syncStickyOffsets(table);
    updateScrollState();
  };

  remeasure();
  container.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", remeasure);

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(remeasure);
    ro.observe(table);
    posCellsObserve(table, ro);
  }
}

/** @param {HTMLElement} table @param {ResizeObserver} ro */
function posCellsObserve(table, ro) {
  table.querySelectorAll(".sticky-col--pos, .sticky-col--name").forEach((el) => {
    ro.observe(el);
  });
}

export function initResponsiveTables() {
  document.querySelectorAll("[data-scroll-hint]").forEach((container) => {
    if (container.dataset.tableWired === "1") {
      const table = container.querySelector(".standings-table");
      if (table) syncStickyOffsets(table);
      return;
    }
    container.dataset.tableWired = "1";
    wireScrollContainer(container);
  });
}

document.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest(".accordion__trigger")) {
    window.requestAnimationFrame(() => {
      window.setTimeout(initResponsiveTables, 280);
    });
  }
});

/** @deprecated alias */
export const initScrollHints = initResponsiveTables;