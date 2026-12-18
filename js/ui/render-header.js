import { SITE } from "../site-config.js";
import { escapeAttr, escapeHtml } from "./escape.js";

/** @param {string} ddMmYyyy */
function lastUpdatedIso(ddMmYyyy) {
  const parts = ddMmYyyy.split("/").map((n) => parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return "";
  const [day, month, year] = parts;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/**
 * @param {HTMLElement} root
 */
export function renderHeader(root) {
  const updated = SITE.lastUpdated?.trim();
  const updatedIso = updated ? lastUpdatedIso(updated) : "";
  const updatedBlock =
    updated &&
    `<p class="site-header__updated">Última actualización: <time${updatedIso ? ` datetime="${escapeAttr(updatedIso)}"` : ""}>${escapeHtml(updated)}</time></p>`;

  root.innerHTML = `
    <header class="site-header" data-animate="header">
      <div class="site-header__inner">
        <div class="site-header__brand">
          <img
            class="site-header__logo"
            src="${escapeAttr(SITE.logoSrc)}"
            alt="${escapeAttr(SITE.logoAlt)}"
            width="120"
            height="120"
            decoding="async"
          />
        </div>
        <div class="site-header__text">
          <p class="site-header__club">${escapeHtml(SITE.clubName)}</p>
          <h1 class="site-header__title">${escapeHtml(SITE.leagueTitle)}</h1>
          <p class="site-header__subtitle">${escapeHtml(SITE.subtitle)}</p>
          ${updatedBlock || ""}
          <span class="site-header__season" aria-label="Temporada">${escapeHtml(SITE.season)}</span>
        </div>
      </div>
      <div class="court-lines" aria-hidden="true"></div>
    </header>
  `;
}