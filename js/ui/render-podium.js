import { escapeAttr, escapeHtml } from "./escape.js";
import { playerInitials } from "./player-initials.js";
import { winMetaHtml } from "../domain/win-rate.js";

/**
 * @param {import('../domain/types.js').RankedPlayer[]} topThree — pos 1, 2, 3
 */
export function podiumHtml(topThree) {
  const ordered = [
    topThree.find((p) => p.pos === 2),
    topThree.find((p) => p.pos === 1),
    topThree.find((p) => p.pos === 3),
  ].filter((p) => p != null);

  if (ordered.length === 0) return "";

  const cards = ordered
    .map((p) => {
      const place = p.pos;
      const medal =
        place === 1 ? "gold" : place === 2 ? "silver" : place === 3 ? "bronze" : "";
      return `
        <article class="podium-card podium-card--${place}" data-player-id="${escapeAttr(p.id)}">
          <div class="podium-card__avatar podium-card__avatar--${medal}" aria-hidden="true">
            ${escapeHtml(playerInitials(p.nombre))}
          </div>
          <p class="podium-card__place">${place}º</p>
          <h3 class="podium-card__name">${escapeHtml(p.nombre)}</h3>
          <p class="podium-card__pts"><strong>${p.puntos}</strong> pts</p>
          ${winMetaHtml(p, "general")}
        </article>
      `;
    })
    .join("");

  return `
    <section class="podium" aria-label="Primeros tres de la clasificación general">
      ${cards}
    </section>
  `;
}