import { escapeAttr, escapeHtml } from "./escape.js";
import { classificationZoneRowHtml, winMetaHtml } from "../domain/win-rate.js";

const MEDAL_SVG = {
  1: `<span class="medal medal--gold medal--shine" title="1º puesto" aria-label="Primera posición"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="14" r="6" fill="currentColor"/><path d="M8 3l4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></span>`,
  2: `<span class="medal medal--silver medal--shine" title="2º puesto" aria-label="Segunda posición"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="14" r="6" fill="currentColor"/><path d="M8 3l4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></span>`,
  3: `<span class="medal medal--bronze medal--shine" title="3º puesto" aria-label="Tercera posición"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="14" r="6" fill="currentColor"/><path d="M8 3l4 5 4-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></span>`,
};

function nameCellHtml(p, mode) {
  const win = winMetaHtml(p, mode);
  return `<span class="standings-row__name-text">${escapeHtml(p.nombre)}</span>${win}`;
}

/**
 * @param {import('../domain/types.js').RankedPlayer} p
 * @param {'general' | 'group'} mode
 * @param {number} rowIndex
 */
export function rowHtml(p, mode, rowIndex) {
  const topClass = p.pos <= 3 ? ` standings-row--top-${p.pos}` : "";
  const qualifiedClass = mode === "group" && p.pos <= 6 ? " standings-row--qualified" : "";
  const medal = p.pos <= 3 ? MEDAL_SVG[p.pos] : "";
  const posCell = `${medal}<span class="standings-row__pos-num">${p.pos}</span>`;

  if (mode === "general") {
    const sg = p.generalSetsGanados ?? p.setsGanados;
    const sp = p.generalSetsCol2 ?? p.setsPerdidos;
    return `
      <tr class="standings-row${topClass}" data-player-id="${escapeAttr(p.id)}" data-pos="${p.pos}" style="--row-index: ${rowIndex}">
        <th scope="row" class="standings-row__pos sticky-col sticky-col--pos">${posCell}</th>
        <td class="standings-row__name sticky-col sticky-col--pos-name sticky-col--name">${nameCellHtml(p, "general")}</td>
        <td class="num">${p.juegosGanados}</td>
        <td class="num">${p.juegosPerdidos}</td>
        <td class="num">${sg}</td>
        <td class="num">${sp}</td>
        <td class="num">${p.puntosGanados}</td>
        <td class="num">${p.puntosParticipacion}</td>
        <td class="num standings-row__pts"><strong>${p.puntos}</strong></td>
      </tr>
    `;
  }

  return `
    <tr class="standings-row${topClass}${qualifiedClass}" data-player-id="${escapeAttr(p.id)}" data-pos="${p.pos}" style="--row-index: ${rowIndex}">
      <th scope="row" class="standings-row__pos sticky-col sticky-col--pos">${posCell}</th>
      <td class="standings-row__name sticky-col sticky-col--pos-name sticky-col--name">${nameCellHtml(p, "group")}</td>
      <td class="num">${p.juegosGanados}</td>
      <td class="num">${p.juegosPerdidos}</td>
      <td class="num">${p.setsGanados}</td>
      <td class="num">${p.setsPerdidos}</td>
      <td class="num">${p.puntosGanados}</td>
      <td class="num">${p.puntosParticipacion}</td>
      <td class="num standings-row__pts"><strong>${p.puntos}</strong></td>
    </tr>
  `;
}

/**
 * @param {import('../domain/types.js').RankedPlayer[]} standings
 */
export function groupStandingsBodyHtml(standings) {
  const parts = [];
  standings.forEach((p, i) => {
    parts.push(rowHtml(p, "group", i));
    if (p.pos === 6) parts.push(classificationZoneRowHtml());
  });
  return parts.join("");
}