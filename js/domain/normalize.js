/** @param {import('./types.js').PlayerRaw[]} raw */
export function normalizePlayers(raw) {
  return raw.map((p) => ({
    ...p,
    setsBalance: p.setsGanados - p.setsPerdidos,
    juegosBalance: p.juegosGanados - p.juegosPerdidos,
  }));
}