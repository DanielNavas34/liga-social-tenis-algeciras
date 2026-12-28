/**
 * Configuración del sitio, grupos y criterios de desempate.
 * Criterio de desempate PROVISIONAL hasta reglamento oficial.
 */

export const SITE = {
  clubName: "ALGECIRAS CLUB DE TENIS",
  leagueTitle: "LIGA SOCIAL",
  subtitle: "CLASIFICACIÓN GENERAL",
  /** Fecha de la última subida de datos (formato DD/MM/AAAA) */
  lastUpdated: "28/12/2026",
  season: "2026/2027",
  /** Fondos ilustrados: vertical (móvil ≤639px) y horizontal (escritorio) */
  backgroundImageMobile: "./assets/images/hero-court-mobile.jpg",
  backgroundImageDesktop: "./assets/images/hero-court-desktop.jpg",
  logoSrc: "./assets/logos/club-logo.png",
  logoAlt: "Algeciras Club de Tenis",
  description:
    "Clasificación oficial de la Liga Social del Algeciras Club de Tenis. Consulta la clasificación general y por grupos.",
};

/** @type {{ id: string; label: string; orden: number }[]} */
export const GRUPOS = [
  { id: "grupo-1", label: "GRUPO 1", orden: 1 },
  { id: "grupo-2", label: "GRUPO 2", orden: 2 },
  { id: "grupo-3", label: "GRUPO 3", orden: 3 },
  { id: "grupo-4", label: "GRUPO 4", orden: 4 },
];

/**
 * Orden de desempate (mayor valor gana en comparaciones numéricas).
 * @type {import('./domain/types.js').TieBreakKey[]}
 */
export const TIE_BREAK_ORDER = [
  "puntos",
  "setsBalance",
  "juegosBalance",
  "setsGanados",
  "nombre",
];