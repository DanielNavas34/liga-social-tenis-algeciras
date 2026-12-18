import { comparePlayers } from "./tiebreak.js";
import { normalizePlayers } from "./normalize.js";

/**
 * @param {import('./types.js').Player[]} players
 * @param {import('./types.js').TieBreakKey[]} tieBreakOrder
 * @returns {import('./types.js').RankedPlayer[]}
 */
export function rankPlayers(players, tieBreakOrder) {
  const sorted = [...players].sort((a, b) => comparePlayers(a, b, tieBreakOrder));
  return sorted.map((p, i) => ({ ...p, pos: i + 1 }));
}

/**
 * Clasificación general según el cuadro oficial (orden fijo + stats SETS del cartel).
 * @param {import('./types.js').PlayerRaw[]} raw
 * @param {{ playerId: string; setsGanados: number; setsCol2: number }[]} official
 */
export function buildGeneralStandingsOfficial(raw, official) {
  const byId = new Map(normalizePlayers(raw).map((p) => [p.id, p]));
  const missing = [];

  const ranked = official.map((row, index) => {
    const player = byId.get(row.playerId);
    if (!player) {
      missing.push(row.playerId);
      return null;
    }
    return {
      ...player,
      pos: index + 1,
      generalSetsGanados: row.setsGanados,
      generalSetsCol2: row.setsCol2,
    };
  });

  if (missing.length) {
    console.warn("Clasificación general: jugadores no encontrados:", missing);
  }

  return ranked.filter(Boolean);
}

/**
 * Clasificación de grupo según orden del cartel oficial.
 * @param {import('./types.js').PlayerRaw[]} raw
 * @param {string} grupoId
 * @param {string[]} officialOrder playerId en orden (pos 1 → N)
 */
export function buildGroupStandingsOfficial(raw, grupoId, officialOrder) {
  const byId = new Map(
    normalizePlayers(raw)
      .filter((p) => p.grupoId === grupoId)
      .map((p) => [p.id, p]),
  );
  const missing = [];

  const ranked = officialOrder.map((playerId, index) => {
    const player = byId.get(playerId);
    if (!player) {
      missing.push(playerId);
      return null;
    }
    return { ...player, pos: index + 1 };
  });

  if (missing.length) {
    console.warn(`Clasificación ${grupoId}: jugadores no encontrados:`, missing);
  }

  return ranked.filter(Boolean);
}

/**
 * @param {import('./types.js').PlayerRaw[]} raw
 * @param {string} grupoId
 * @param {import('./types.js').TieBreakKey[]} tieBreakOrder
 */
export function buildGroupStandings(raw, grupoId, tieBreakOrder) {
  const players = normalizePlayers(raw).filter((p) => p.grupoId === grupoId);
  return rankPlayers(players, tieBreakOrder);
}