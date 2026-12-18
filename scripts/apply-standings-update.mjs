import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

/** @type {Record<string, { pos: number; id: string; nombre: string; jg: number; jp: number; sg: number; sp: number; pg: number; pp: number; pts: number }[]>} */
const groups = {
  "grupo-1": [
    { pos: 1, id: "g1-manu-duran", nombre: "Manu Durán", jg: 77, jp: 37, sg: 12, sp: 1, pg: 12, pp: 6, pts: 18 },
    { pos: 2, id: "g1-daniel-hidalgo", nombre: "Daniel Hidalgo", jg: 67, jp: 46, sg: 10, sp: 4, pg: 10, pp: 6, pts: 16 },
    { pos: 3, id: "g1-jose-melgar", nombre: "Jose Melgar", jg: 45, jp: 37, sg: 5, sp: 4, pg: 4, pp: 4, pts: 8 },
    { pos: 4, id: "g1-carlos-sanchez", nombre: "Carlos Sánchez", jg: 35, jp: 51, sg: 3, sp: 6, pg: 2, pp: 4, pts: 6 },
    { pos: 5, id: "g1-david-holgado", nombre: "David Holgado", jg: 26, jp: 24, sg: 3, sp: 4, pg: 2, pp: 3, pts: 5 },
    { pos: 6, id: "g1-dani-guerrero", nombre: "Dani Guerrero", jg: 35, jp: 39, sg: 4, sp: 5, pg: 2, pp: 3, pts: 5 },
    { pos: 7, id: "g1-manolo-diaz", nombre: "Manolo Díaz", jg: 23, jp: 34, sg: 2, sp: 5, pg: 2, pp: 3, pts: 5 },
    { pos: 8, id: "g1-ismael", nombre: "Ismael", jg: 14, jp: 37, sg: 0, sp: 6, pg: 0, pp: 3, pts: 3 },
    { pos: 9, id: "g1-curro-rios", nombre: "Curro Rios", jg: 2, jp: 12, sg: 0, sp: 2, pg: 0, pp: 1, pts: 1 },
    { pos: 10, id: "g1-jesus-gomez-jr", nombre: "Jesús Gómez Jr", jg: 3, jp: 12, sg: 0, sp: 2, pg: 0, pp: 1, pts: 1 },
    { pos: 11, id: "g1-ale-ruzafa", nombre: "Ale Ruzafa", jg: 0, jp: 0, sg: 0, sp: 0, pg: 0, pp: 0, pts: 0 },
    { pos: 12, id: "g1-antonio-pena", nombre: "Antonio Peña", jg: 0, jp: 0, sg: 0, sp: 0, pg: 0, pp: 0, pts: 0 },
  ],
  "grupo-2": [
    { pos: 1, id: "g2-fran-camacho", nombre: "Fran Camacho", jg: 49, jp: 18, sg: 8, sp: 0, pg: 8, pp: 4, pts: 12 },
    { pos: 2, id: "g2-ruben-garrucho", nombre: "Rubén Garrucho", jg: 48, jp: 8, sg: 8, sp: 0, pg: 8, pp: 4, pts: 12 },
    { pos: 3, id: "g2-jesus-moraga", nombre: "Jesús Moraga", jg: 40, jp: 22, sg: 6, sp: 2, pg: 6, pp: 3, pts: 9 },
    { pos: 4, id: "g2-salvador-bordes", nombre: "Salvador Bordes", jg: 18, jp: 37, sg: 2, sp: 5, pg: 2, pp: 3, pts: 5 },
    { pos: 5, id: "g2-jaime-gonzalez", nombre: "Jaime Gonzalez", jg: 21, jp: 27, sg: 3, sp: 4, pg: 2, pp: 3, pts: 5 },
    { pos: 6, id: "g2-antonio-pelayo", nombre: "Antonio Pelayo", jg: 18, jp: 15, sg: 2, sp: 2, pg: 2, pp: 2, pts: 4 },
    { pos: 7, id: "g2-ale-silva", nombre: "Ale Silva", jg: 8, jp: 24, sg: 0, sp: 4, pg: 0, pp: 2, pts: 2 },
    { pos: 8, id: "g2-alvaro-morales", nombre: "Álvaro Morales", jg: 14, jp: 26, sg: 1, sp: 4, pg: 0, pp: 2, pts: 2 },
    { pos: 9, id: "g2-juan-sandoval", nombre: "Juan Sandoval", jg: 6, jp: 24, sg: 0, sp: 4, pg: 0, pp: 2, pts: 2 },
    { pos: 10, id: "g2-ana-folgar", nombre: "Ana Folgar", jg: 1, jp: 12, sg: 0, sp: 2, pg: 0, pp: 1, pts: 1 },
    { pos: 11, id: "g2-elias-romero", nombre: "Elías Romero", jg: 4, jp: 12, sg: 0, sp: 2, pg: 0, pp: 1, pts: 1 },
    { pos: 12, id: "g2-rafael-oncala", nombre: "Rafael Oncala", jg: 13, jp: 15, sg: 1, sp: 2, pg: 0, pp: 1, pts: 1 },
  ],
  "grupo-3": [
    { pos: 1, id: "g3-javi-fhima", nombre: "Javi Fhima", jg: 62, jp: 27, sg: 10, sp: 0, pg: 10, pp: 5, pts: 15 },
    { pos: 2, id: "g3-manolo-luengo", nombre: "Manolo Luengo", jg: 36, jp: 5, sg: 6, sp: 0, pg: 6, pp: 3, pts: 9 },
    { pos: 3, id: "g3-jesus-gomez", nombre: "Jesús Gómez", jg: 34, jp: 34, sg: 4, sp: 4, pg: 4, pp: 4, pts: 8 },
    { pos: 4, id: "g3-andrea-fregossi", nombre: "Andrea Fregossi", jg: 39, jp: 21, sg: 6, sp: 2, pg: 5, pp: 4, pts: 7 },
    { pos: 5, id: "g3-javier-blanco", nombre: "Javier Blanco", jg: 26, jp: 50, sg: 2, sp: 8, pg: 2, pp: 5, pts: 7 },
    { pos: 6, id: "g3-sergio-tinajero", nombre: "Sergio Tinajero", jg: 24, jp: 5, sg: 4, sp: 0, pg: 4, pp: 2, pts: 6 },
    { pos: 7, id: "g3-jose-l-sibaja", nombre: "Jose L Sibaja", jg: 24, jp: 2, sg: 4, sp: 0, pg: 4, pp: 2, pts: 6 },
    { pos: 8, id: "g3-javier-gallardo", nombre: "Javier Gallardo", jg: 18, jp: 28, sg: 2, sp: 4, pg: 2, pp: 3, pts: 5 },
    { pos: 9, id: "g3-kata", nombre: "Kata", jg: 33, jp: 15, sg: 4, sp: 2, pg: 4, pp: 3, pts: 5 },
    { pos: 10, id: "g3-jayro", nombre: "Jayro", jg: 14, jp: 37, sg: 0, sp: 6, pg: 0, pp: 3, pts: 3 },
    { pos: 11, id: "g3-rufino-garcia", nombre: "Rufino Garcia", jg: 2, jp: 36, sg: 0, sp: 6, pg: 0, pp: 3, pts: 3 },
    { pos: 12, id: "g3-cecilio-duarte", nombre: "Cecilio Duarte", jg: 4, jp: 36, sg: 0, sp: 6, pg: 0, pp: 3, pts: 3 },
  ],
  "grupo-4": [
    { pos: 1, id: "g4-alberto-hurtado", nombre: "Alberto Hurtado", jg: 60, jp: 19, sg: 10, sp: 0, pg: 10, pp: 5, pts: 15 },
    { pos: 2, id: "g4-manolo-mariscal", nombre: "Manolo Mariscal", jg: 54, jp: 22, sg: 8, sp: 2, pg: 8, pp: 5, pts: 13 },
    { pos: 3, id: "g4-salvador-vega", nombre: "Salvador Vega", jg: 49, jp: 16, sg: 8, sp: 0, pg: 8, pp: 4, pts: 12 },
    { pos: 4, id: "g4-paco-marmol", nombre: "Paco Mármol", jg: 40, jp: 14, sg: 6, sp: 1, pg: 6, pp: 3, pts: 9 },
    { pos: 5, id: "g4-jose-enrique-salvo", nombre: "Jose Enrique Salvo", jg: 48, jp: 63, sg: 5, sp: 8, pg: 4, pp: 6, pts: 9 },
    { pos: 6, id: "g4-andy", nombre: "Andy", jg: 18, jp: 31, sg: 2, sp: 4, pg: 2, pp: 3, pts: 5 },
    { pos: 7, id: "g4-ivan-millan", nombre: "Iván Millán", jg: 19, jp: 29, sg: 2, sp: 4, pg: 2, pp: 3, pts: 5 },
    { pos: 8, id: "g4-daniel-hoyo", nombre: "Daniel Hoyo", jg: 17, jp: 49, sg: 0, sp: 8, pg: 0, pp: 4, pts: 4 },
    { pos: 9, id: "g4-paco-contreras", nombre: "Paco Contreras", jg: 10, jp: 48, sg: 0, sp: 8, pg: 0, pp: 4, pts: 4 },
    { pos: 10, id: "g4-emilio", nombre: "Emilio", jg: 12, jp: 1, sg: 2, sp: 0, pg: 2, pp: 1, pts: 3 },
    { pos: 11, id: "g4-paco-pavon", nombre: "Paco Pavón", jg: 8, jp: 24, sg: 0, sp: 4, pg: 0, pp: 2, pts: 2 },
    { pos: 12, id: "g4-jose-l-lopez", nombre: "Jose L López", jg: 5, jp: 24, sg: 0, sp: 4, pg: 0, pp: 2, pts: 2 },
  ],
};

const general = [
  "g1-manu-duran",
  "g1-daniel-hidalgo",
  "g4-alberto-hurtado",
  "g3-javi-fhima",
  "g4-manolo-mariscal",
  "g2-fran-camacho",
  "g2-ruben-garrucho",
  "g4-salvador-vega",
  "g3-manolo-luengo",
  "g2-jesus-moraga",
  "g4-paco-marmol",
  "g4-jose-enrique-salvo",
  "g3-jesus-gomez",
  "g1-jose-melgar",
  "g3-andrea-fregossi",
  "g3-javier-blanco",
  "g1-carlos-sanchez",
  "g3-sergio-tinajero",
  "g3-jose-l-sibaja",
  "g1-david-holgado",
  "g1-dani-guerrero",
  "g4-andy",
  "g3-javier-gallardo",
  "g1-manolo-diaz",
  "g4-ivan-millan",
  "g2-salvador-bordes",
  "g2-jaime-gonzalez",
  "g3-kata",
  "g4-daniel-hoyo",
  "g4-paco-contreras",
  "g2-antonio-pelayo",
  "g1-ismael",
  "g3-jayro",
  "g3-rufino-garcia",
  "g4-emilio",
  "g3-cecilio-duarte",
  "g2-ale-silva",
  "g2-alvaro-morales",
  "g4-paco-pavon",
  "g2-juan-sandoval",
  "g4-jose-l-lopez",
  "g1-curro-rios",
  "g2-ana-folgar",
  "g2-elias-romero",
  "g2-rafael-oncala",
  "g1-jesus-gomez-jr",
  "g1-ale-ruzafa",
  "g1-antonio-pena",
];

const byId = new Map();
for (const grupoId of ["grupo-1", "grupo-2", "grupo-3", "grupo-4"]) {
  for (const p of groups[grupoId]) {
    byId.set(p.id, { ...p, grupoId });
  }
}

const playersJs = `/**
 * Datos oficiales — Liga Social ACT (transcritos desde clasificación por grupos).
 * PG = puntos ganados · PP = puntos participación · PTS = puntos totales
 */

/** @type {import('../domain/types.js').PlayerRaw[]} */
export const PLAYERS = [
${["grupo-1", "grupo-2", "grupo-3", "grupo-4"]
  .flatMap((grupoId) => groups[grupoId].map((p) => ({ ...p, grupoId })))
  .map(
    (p) => `  {
    id: "${p.id}",
    nombre: "${p.nombre}",
    grupoId: "${p.grupoId}",
    juegosGanados: ${p.jg},
    juegosPerdidos: ${p.jp},
    setsGanados: ${p.sg},
    setsPerdidos: ${p.sp},
    puntosGanados: ${p.pg},
    puntosParticipacion: ${p.pp},
    puntos: ${p.pts},
  },`,
  )
  .join("\n")}
];
`;

const generalJs = `/**
 * Clasificación general publicada (cuadro oficial).
 * Orden y columnas SETS (SG/SP) tal como en el cartel — no se recalcula por desempate.
 */

/** @type {{ playerId: string; setsGanados: number; setsCol2: number }[]} */
export const GENERAL_OFFICIAL = [
${general
  .map((id) => {
    const p = byId.get(id);
    return `  { playerId: "${id}", setsGanados: ${p.sg}, setsCol2: ${p.sp} },`;
  })
  .join("\n")}
];
`;

const groupsOfficialJs = `/**
 * Orden de clasificación por grupo tal como en el cartel oficial (pos 1 → 12).
 * No se recalcula por desempate automático.
 */

/** @type {Record<string, string[]>} */
export const GROUPS_OFFICIAL = {
${Object.entries(groups)
  .map(
    ([grupoId, list]) =>
      `  "${grupoId}": [\n${list.map((p) => `    "${p.id}",`).join("\n")}\n  ],`,
  )
  .join("\n")}
};
`;

writeFileSync(join(root, "js/data/competition.js"), playersJs);
writeFileSync(join(root, "js/data/general-official.js"), generalJs);
writeFileSync(join(root, "js/data/groups-official.js"), groupsOfficialJs);
console.log("Updated competition.js, general-official.js and groups-official.js");