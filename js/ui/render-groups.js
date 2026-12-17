import { rowHtml } from "./render-table-row.js";
import { escapeAttr, escapeHtml } from "./escape.js";

/**
 * @param {HTMLElement} root
 * @param {{ grupos: { id: string; label: string }[]; getStandings: (id: string) => import('../domain/types.js').RankedPlayer[] }} options
 */
export function renderGroupsPanel(root, { grupos, getStandings }) {
  const sections = grupos
    .map((g) => {
      const standings = getStandings(g.id);
      const accent = g.id.replace("grupo-", "");
      return `
        <section class="accordion accordion--${accent}" data-grupo-id="${escapeAttr(g.id)}">
          <h3 class="accordion__heading">
            <button
              type="button"
              class="accordion__trigger"
              aria-expanded="false"
              aria-controls="body-${escapeAttr(g.id)}"
              id="trigger-${escapeAttr(g.id)}"
            >
              <span class="accordion__label">${escapeHtml(g.label)}</span>
              <span class="accordion__count">${standings.length} jugadores</span>
              <span class="accordion__chevron" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </span>
            </button>
          </h3>
          <div
            id="body-${escapeAttr(g.id)}"
            class="accordion__panel"
            role="region"
            aria-labelledby="trigger-${escapeAttr(g.id)}"
          >
            <div class="accordion__panel-inner">
              <div class="table-scroll" data-scroll-hint>
                <p class="table-scroll__hint" aria-hidden="true">Desliza para ver más columnas →</p>
                <table class="standings-table standings-table--group">
                  <caption class="visually-hidden">${escapeHtml(g.label)} — clasificación</caption>
                  <thead>
                    <tr>
                      <th scope="col" class="sticky-col sticky-col--pos">POS</th>
                      <th scope="col" class="sticky-col sticky-col--pos-name sticky-col--name">JUGADOR</th>
                      <th scope="col">JG</th>
                      <th scope="col">JP</th>
                      <th scope="col">SG</th>
                      <th scope="col">SP</th>
                      <th scope="col" title="Puntos ganados">PG</th>
                      <th scope="col" title="Puntos participación">PP</th>
                      <th scope="col">PTS</th>
                    </tr>
                  </thead>
                  <tbody data-grupo-tbody="${g.id}">
                    ${standings.map((p, i) => rowHtml(p, "group", i)).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      `;
    })
    .join("");

  root.innerHTML = `
    <section
      id="panel-grupos"
      class="panel panel--grupos is-hidden"
      role="tabpanel"
      aria-labelledby="tab-grupos"
      hidden
    >
      <div class="panel__toolbar">
        <p class="panel__meta">${grupos.length} grupos de competición</p>
        <div id="search-slot-grupos"></div>
      </div>
      <div class="accordion-list">
        ${sections}
      </div>
      <p id="grupos-empty" class="panel__empty visually-hidden" role="status">
        No hay jugadores que coincidan con la búsqueda en los grupos visibles.
      </p>
    </section>
  `;

  bindAccordions(root);
}

const ACCORDION_OPEN_MS = 250;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** @param {HTMLElement} root */
function bindAccordions(root) {
  root.querySelectorAll(".accordion__trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      const open = !expanded;
      btn.setAttribute("aria-expanded", String(open));
      btn.classList.toggle("is-open", open);
      panel?.classList.toggle("is-open", open);

      if (open) {
        const accordion = btn.closest(".accordion");
        const delay = prefersReducedMotion() ? 0 : ACCORDION_OPEN_MS;
        window.setTimeout(() => {
          accordion?.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "nearest",
          });
        }, delay);
      }
    });
  });
}

/**
 * @param {HTMLElement} panel
 * @param {string} query
 * @param {(name: string, q: string) => boolean} matchFn
 */
export function filterGroupRows(panel, query, matchFn) {
  const bodies = panel.querySelectorAll("[data-grupo-tbody]");
  let visibleTotal = 0;
  bodies.forEach((tbody) => {
    const rows = tbody.querySelectorAll("tr");
    rows.forEach((row) => {
      const nameCell = row.querySelector(".standings-row__name");
      const name = nameCell?.textContent ?? "";
      const show = matchFn(name, query);
      row.classList.toggle("is-hidden", !show);
      if (show) visibleTotal++;
    });
  });
  const empty = panel.querySelector("#grupos-empty");
  empty?.classList.toggle("visually-hidden", visibleTotal > 0 || !query);
}