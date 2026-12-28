import { GROUPS_SUITE_DISPLAY } from "../data/groups-suite-display.js";
import { groupLeaderboardListHtml } from "./render-leaderboard.js";
import { animateVisibleRows } from "../anim/motion.js";
import { escapeAttr, escapeHtml } from "./escape.js";

/**
 * @param {HTMLElement} root
 * @param {{ grupos: { id: string; label: string }[] }} options
 */
export function renderGroupsPanel(root, { grupos }) {
  const sections = grupos
    .map((g) => {
      const rows = GROUPS_SUITE_DISPLAY[g.id] ?? [];
      const accent = g.id.replace("grupo-", "");
      const letter = ["A", "B", "C", "D"][Number(accent) - 1] ?? accent.toUpperCase();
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
              <span class="accordion__count">${rows.length} jugadores · Grupo ${letter}</span>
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
              <ol
                class="general-lb general-lb--group"
                data-grupo-list="${escapeAttr(g.id)}"
                aria-label="${escapeHtml(g.label)}"
              >
                ${groupLeaderboardListHtml(g.id, rows)}
              </ol>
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
          const inner = panel?.querySelector(".accordion__panel-inner");
          if (inner) {
            inner.querySelectorAll(".general-lb__row.row-animate").forEach((row) => {
              row.classList.remove("row-animate");
            });
            inner.querySelectorAll(".suite-bar--animate").forEach((bar) => {
              bar.classList.remove("suite-bar--animate");
            });
            animateVisibleRows(inner);
          }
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
  const lists = panel.querySelectorAll("[data-grupo-list]");
  let visibleTotal = 0;
  lists.forEach((list) => {
    const rows = list.querySelectorAll(".general-lb__row");
    rows.forEach((row) => {
      const raw = row.querySelector(".general-lb__name")?.textContent ?? "";
      const name = raw.replace(/^\d+\.\s*/, "");
      const show = matchFn(name, query);
      row.classList.toggle("is-hidden", !show);
      if (show) visibleTotal++;
    });
    const divider = list.querySelector("[data-zone-divider]");
    if (divider) {
      const r6 = list.querySelector('.general-lb__row[data-pos="6"]:not(.is-hidden)');
      const r7 = list.querySelector('.general-lb__row[data-pos="7"]:not(.is-hidden)');
      divider.classList.toggle("is-hidden", Boolean(query) || !r6 || !r7);
    }
  });
  const empty = panel.querySelector("#grupos-empty");
  empty?.classList.toggle("visually-hidden", visibleTotal > 0 || !query);
}