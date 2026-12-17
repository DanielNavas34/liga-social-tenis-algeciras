/**
 * @typedef {Object} PlayerRaw
 * @property {string} id
 * @property {string} nombre
 * @property {string} grupoId
 * @property {number} juegosGanados
 * @property {number} juegosPerdidos
 * @property {number} setsGanados
 * @property {number} setsPerdidos
 * @property {number} puntosGanados
 * @property {number} puntosParticipacion
 * @property {number} puntos
 */

/**
 * @typedef {PlayerRaw & {
 *   setsBalance: number;
 *   juegosBalance: number;
 * }} Player
 */

/**
 * @typedef {Player & {
 *   pos: number;
 *   generalSetsGanados?: number;
 *   generalSetsCol2?: number;
 * }} RankedPlayer
 */

/**
 * @typedef {'puntos' | 'setsBalance' | 'juegosBalance' | 'setsGanados' | 'nombre'} TieBreakKey
 */

export {};