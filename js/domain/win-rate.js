/**
 * Barras de victorias al estilo Suite V18 (cartel ACT).
 * - % = partidos ganados (PG) / (PG + partidos perdidos, columna SP).
 * - 0 % si PG = 0 (aunque haya sets jugados).
 * - 8 segmentos en grupos, 10 en clasificación general.
 * - Segmentos encendidos = redondeo visual del % sobre el total de la barra.
 */

/** @param {'general' | 'group'} mode */
export function segmentCountForMode(mode) {
  return mode === "general" ? 10 : 8;
}

/**
 * @param {{ puntosGanados?: number; setsPerdidos?: number }} p
 */
export function computeCartelWinPct(p) {
  const pg = Math.max(0, p.puntosGanados ?? 0);
  if (pg === 0) return 0;

  const perdidos = Math.max(0, p.setsPerdidos ?? 0);
  const jugados = pg + perdidos;
  if (jugados <= 0) return 100;

  return Math.round((pg / jugados) * 100);
}

/**
 * @param {number} pct
 * @param {number} segmentCount
 */
export function filledSegmentsFromPct(pct, segmentCount) {
  if (pct >= 100) return segmentCount;
  if (pct <= 0) return 0;
  return Math.max(0, Math.min(segmentCount, Math.round((pct / 100) * segmentCount)));
}

/**
 * @param {'general' | 'group'} mode
 * @param {number} pos
 */
export function winBarTone(mode, pos) {
  if (mode === "group") {
    if (pos <= 6) return "green";
    if (pos <= 8) return "blue";
    return "muted";
  }
  if (pos <= 10) return "green";
  if (pos <= 29) return "blue";
  return "muted";
}

/**
 * @param {import('./types.js').RankedPlayer} p
 * @param {'general' | 'group'} mode
 */
export function winMetaHtml(p, mode) {
  const segmentCount = segmentCountForMode(mode);
  const pct = computeCartelWinPct(p);
  const filled = filledSegmentsFromPct(pct, segmentCount);
  const tone = winBarTone(mode, p.pos);

  const segments = Array.from({ length: segmentCount }, (_, i) => {
    const on = i < filled;
    return `<span class="win-bar__seg${on ? " is-on" : ""}" style="--seg-i: ${i}"></span>`;
  }).join("");

  return `
    <div class="standings-row__win" title="${pct}% de partidos ganados (PG / jugados)">
      <div class="win-bar win-bar--${tone}${mode === "general" ? " win-bar--general" : ""}" data-filled="${filled}" aria-hidden="true">
        ${segments}
      </div>
      <span class="win-bar__pct">${pct}%</span>
    </div>
  `;
}

/** Fila separadora entre pos. 6 y 7 en grupos. */
export function classificationZoneRowHtml() {
  return `
    <tr class="standings-zone-divider" data-zone-divider>
      <td colspan="9">
        <div class="zone-divider">
          <span class="zone-divider__line" aria-hidden="true"></span>
          <span class="zone-divider__label">Pasan los 6 primeros</span>
          <span class="zone-divider__line" aria-hidden="true"></span>
        </div>
      </td>
    </tr>
  `;
}