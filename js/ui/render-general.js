import { GENERAL_SUITE_DISPLAY } from "../data/general-suite-display.js";
import { generalLeaderboardListHtml } from "./render-suite-general.js";
import { podiumHtml } from "./render-podium.js";

/** @param {HTMLElement} root */
export function renderGeneralPanel(root) {
  const count = GENERAL_SUITE_DISPLAY.length;
  const topThree = GENERAL_SUITE_DISPLAY.slice(0, 3).map((p, i) => ({
    ...p,
    pos: i + 1,
  }));
  root.innerHTML = `
    <section
      id="panel-general"
      class="panel panel--general"
      role="tabpanel"
      aria-labelledby="tab-general"
    >
      ${podiumHtml(topThree)}
      <div class="panel__toolbar">
        <p class="panel__meta">${count} jugadores · clasificación global (todos)</p>
        <div id="search-slot-general"></div>
      </div>
      <ol class="general-lb" id="general-suite-list" aria-label="Clasificación general">
        ${generalLeaderboardListHtml(GENERAL_SUITE_DISPLAY)}
      </ol>
      <p id="general-empty" class="panel__empty visually-hidden" role="status">
        No hay jugadores que coincidan con la búsqueda.
      </p>
    </section>
  `;
}

/**
 * @param {HTMLElement} panel
 * @param {string} query
 * @param {(name: string, q: string) => boolean} matchFn
 */
export function filterGeneralRows(panel, query, matchFn) {
  const rows = panel.querySelectorAll("#general-suite-list .general-lb__row");
  let visible = 0;
  rows.forEach((row) => {
    const name = row.querySelector(".general-lb__name")?.textContent ?? "";
    const clean = name.replace(/^\d+\.\s*/, "");
    const show = matchFn(clean, query);
    row.classList.toggle("is-hidden", !show);
    if (show) visible++;
  });
  const empty = panel.querySelector("#general-empty");
  empty?.classList.toggle("visually-hidden", visible > 0 || !query);
}