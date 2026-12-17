import { rowHtml } from "./render-table-row.js";

/**
 * @param {HTMLElement} root
 * @param {import('../domain/types.js').RankedPlayer[]} standings
 */
export function renderGeneralPanel(root, standings) {
  root.innerHTML = `
    <section
      id="panel-general"
      class="panel panel--general"
      role="tabpanel"
      aria-labelledby="tab-general"
    >
      <div class="panel__toolbar">
        <p class="panel__meta">${standings.length} jugadores · clasificación global</p>
        <div id="search-slot-general"></div>
      </div>
      <div class="table-scroll" data-scroll-hint>
        <p class="table-scroll__hint" aria-hidden="true">Desliza para ver más columnas →</p>
        <table class="standings-table">
          <caption class="visually-hidden">Clasificación general de la Liga Social</caption>
          <thead>
            <tr>
              <th scope="col" class="sticky-col sticky-col--pos">POS</th>
              <th scope="col" class="sticky-col sticky-col--pos-name sticky-col--name">JUGADOR</th>
              <th scope="col">JUEGOS GAN</th>
              <th scope="col">JUEGOS PER</th>
              <th scope="col">SETS GAN</th>
              <th scope="col" title="Segunda cifra del cuadro oficial (ver README)">SETS PER</th>
              <th scope="col">PUNTOS TOTALES</th>
            </tr>
          </thead>
          <tbody id="general-tbody">
            ${standings.map((p, i) => rowHtml(p, "general", i)).join("")}
          </tbody>
        </table>
      </div>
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
  const rows = panel.querySelectorAll("#general-tbody tr");
  let visible = 0;
  rows.forEach((row) => {
    const nameCell = row.querySelector(".standings-row__name");
    const name = nameCell?.textContent ?? "";
    const show = matchFn(name, query);
    row.classList.toggle("is-hidden", !show);
    if (show) visible++;
  });
  const empty = panel.querySelector("#general-empty");
  empty?.classList.toggle("visually-hidden", visible > 0 || !query);
}