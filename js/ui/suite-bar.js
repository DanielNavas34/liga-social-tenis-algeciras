const GENERAL_SEGMENTS = 10;
const GROUP_SEGMENTS = 8;

/**
 * @param {number} pos
 */
export function suiteZoneFromPos(pos) {
  if (pos <= 10) return "green";
  if (pos <= 29) return "blue";
  return "muted";
}

/**
 * Color de barra en grupos (según capturas Suite V18).
 * @param {string} grupoId
 * @param {number} pos
 */
export function groupBarZone(grupoId, pos) {
  if (pos <= 6) return "green";
  if (grupoId === "grupo-2") return "muted";
  if (grupoId === "grupo-3" && pos <= 9) return "blue";
  if (grupoId === "grupo-1" && pos === 7) return "blue";
  if (grupoId === "grupo-4" && pos <= 8) return "blue";
  return "muted";
}

/**
 * Estilo de fila (borde / puntos) en grupos.
 * @param {string} grupoId
 * @param {number} pos
 */
export function groupRowTone(grupoId, pos) {
  if (pos <= 6) return "green";
  return groupBarZone(grupoId, pos);
}

/**
 * @param {number} winPct
 * @param {number} segmentCount
 */
export function filledSegmentsFromPct(winPct, segmentCount) {
  if (winPct >= 100) return segmentCount;
  if (winPct <= 0) return 0;
  return Math.max(0, Math.min(segmentCount, Math.round((winPct / 100) * segmentCount)));
}

/**
 * @param {number} winPct
 * @param {number} segmentCount
 * @param {string} zone
 */
function segmentsHtml(winPct, segmentCount, zone) {
  const filled = filledSegmentsFromPct(winPct, segmentCount);
  const segments = Array.from({ length: segmentCount }, (_, i) => {
    const on = i < filled;
    return `<span class="suite-bar__seg${on ? " is-on" : ""}" style="--seg-i: ${i}"></span>`;
  }).join("");
  return `<span class="suite-bar suite-bar--${zone}" aria-hidden="true">${segments}</span>`;
}

/**
 * @param {number} winPct
 * @param {number} pos
 */
export function suiteWinBarHtml(winPct, pos) {
  return segmentsHtml(winPct, GENERAL_SEGMENTS, suiteZoneFromPos(pos));
}

/**
 * @param {number} winPct
 * @param {string} grupoId
 * @param {number} pos
 */
export function groupWinBarHtml(winPct, grupoId, pos) {
  return segmentsHtml(winPct, GROUP_SEGMENTS, groupBarZone(grupoId, pos));
}