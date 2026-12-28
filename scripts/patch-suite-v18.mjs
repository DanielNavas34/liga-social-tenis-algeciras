import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** @type {Record<string, string[]>} */
const GROUPS_OFFICIAL = {
  "grupo-1": [
    "g1-manu-duran",
    "g1-daniel-hidalgo",
    "g1-carlos-sanchez",
    "g1-jose-melgar",
    "g1-dani-guerrero",
    "g1-david-holgado",
    "g1-manolo-diaz",
    "g1-ismael",
    "g1-jesus-gomez-jr",
    "g1-curro-rios",
    "g1-ale-ruzafa",
    "g1-antonio-pena",
  ],
  "grupo-2": [
    "g2-ruben-garrucho",
    "g2-fran-camacho",
    "g2-jesus-moraga",
    "g2-jaime-gonzalez",
    "g2-salvador-bordes",
    "g2-antonio-pelayo",
    "g2-alvaro-morales",
    "g2-ale-silva",
    "g2-juan-sandoval",
    "g2-rafael-oncala",
    "g2-elias-romero",
    "g2-ana-folgar",
  ],
  "grupo-3": [
    "g3-javi-fhima",
    "g3-manolo-luengo",
    "g3-jesus-gomez",
    "g3-andrea-fregossi",
    "g3-kata",
    "g3-javier-blanco",
    "g3-jose-l-sibaja",
    "g3-sergio-tinajero",
    "g3-javier-gallardo",
    "g3-jayro",
    "g3-cecilio-duarte",
    "g3-rufino-garcia",
  ],
  "grupo-4": [
    "g4-alberto-hurtado",
    "g4-salvador-vega",
    "g4-manolo-mariscal",
    "g4-jose-enrique-salvo",
    "g4-paco-marmol",
    "g4-ivan-millan",
    "g4-andy",
    "g4-emilio",
    "g4-daniel-hoyo",
    "g4-paco-contreras",
    "g4-jose-l-lopez",
    "g4-paco-pavon",
  ],
};

const GENERAL_ORDER = [
  "g4-alberto-hurtado",
  "g1-manu-duran",
  "g1-daniel-hidalgo",
  "g4-salvador-vega",
  "g3-javi-fhima",
  "g2-ruben-garrucho",
  "g4-manolo-mariscal",
  "g2-fran-camacho",
  "g2-jesus-moraga",
  "g4-jose-enrique-salvo",
  "g3-manolo-luengo",
  "g4-paco-marmol",
  "g1-carlos-sanchez",
  "g1-jose-melgar",
  "g1-dani-guerrero",
  "g3-jesus-gomez",
  "g4-ivan-millan",
  "g3-andrea-fregossi",
  "g3-kata",
  "g3-javier-blanco",
  "g4-andy",
  "g3-jose-l-sibaja",
  "g4-emilio",
  "g3-sergio-tinajero",
  "g1-david-holgado",
  "g2-jaime-gonzalez",
  "g3-javier-gallardo",
  "g1-manolo-diaz",
  "g2-salvador-bordes",
  "g4-daniel-hoyo",
  "g2-antonio-pelayo",
  "g1-ismael",
  "g4-paco-contreras",
  "g3-jayro",
  "g4-jose-l-lopez",
  "g3-cecilio-duarte",
  "g3-rufino-garcia",
  "g2-alvaro-morales",
  "g2-ale-silva",
  "g4-paco-pavon",
  "g2-juan-sandoval",
  "g2-rafael-oncala",
  "g2-elias-romero",
  "g1-jesus-gomez-jr",
  "g1-curro-rios",
  "g2-ana-folgar",
  "g1-ale-ruzafa",
  "g1-antonio-pena",
];

/** Puntos según Suite V18 (dic 2026) */
const PUNTOS = {
  "g1-manu-duran": 18,
  "g1-daniel-hidalgo": 16,
  "g1-carlos-sanchez": 9,
  "g1-jose-melgar": 8,
  "g1-dani-guerrero": 8,
  "g1-david-holgado": 6,
  "g1-manolo-diaz": 5,
  "g1-ismael": 4,
  "g1-jesus-gomez-jr": 1,
  "g1-curro-rios": 1,
  "g1-ale-ruzafa": 0,
  "g1-antonio-pena": 0,
  "g2-ruben-garrucho": 15,
  "g2-fran-camacho": 12,
  "g2-jesus-moraga": 10,
  "g2-jaime-gonzalez": 5,
  "g2-salvador-bordes": 5,
  "g2-antonio-pelayo": 4,
  "g2-alvaro-morales": 2,
  "g2-ale-silva": 2,
  "g2-juan-sandoval": 2,
  "g2-rafael-oncala": 1,
  "g2-elias-romero": 1,
  "g2-ana-folgar": 1,
  "g3-javi-fhima": 15,
  "g3-manolo-luengo": 9,
  "g3-jesus-gomez": 8,
  "g3-andrea-fregossi": 8,
  "g3-kata": 7,
  "g3-javier-blanco": 7,
  "g3-jose-l-sibaja": 6,
  "g3-sergio-tinajero": 6,
  "g3-javier-gallardo": 5,
  "g3-jayro": 3,
  "g3-cecilio-duarte": 3,
  "g3-rufino-garcia": 3,
  "g4-alberto-hurtado": 18,
  "g4-salvador-vega": 15,
  "g4-manolo-mariscal": 13,
  "g4-jose-enrique-salvo": 10,
  "g4-paco-marmol": 9,
  "g4-ivan-millan": 8,
  "g4-andy": 7,
  "g4-emilio": 6,
  "g4-daniel-hoyo": 5,
  "g4-paco-contreras": 4,
  "g4-jose-l-lopez": 3,
  "g4-paco-pavon": 2,
};

const NOMBRES = {
  "g4-andy": "Andi",
  "g4-emilio": "Emilio Saez",
};

const compPath = join(root, "js/data/competition.js");
let comp = readFileSync(compPath, "utf8");

for (const [id, pts] of Object.entries(PUNTOS)) {
  comp = comp.replace(new RegExp(`(id: "${id}"[\\s\\S]*?puntos: )\\d+`, "m"), `$1${pts}`);
  if (NOMBRES[id]) {
    comp = comp.replace(
      new RegExp(`(id: "${id}"[\\s\\S]*?nombre: ")([^"]+)(")`, "m"),
      `$1${NOMBRES[id]}$3`,
    );
  }
}

writeFileSync(compPath, comp);

const oldGeneral = readFileSync(join(root, "js/data/general-official.js"), "utf8");
const setsById = new Map();
for (const m of oldGeneral.matchAll(
  /playerId: "(g\d-[^"]+)", setsGanados: (\d+), setsCol2: (\d+)/g,
)) {
  setsById.set(m[1], { setsGanados: Number(m[2]), setsCol2: Number(m[3]) });
}

const generalJs = `/**
 * Clasificación general publicada (cuadro oficial).
 * Orden y columnas SETS (SG/SP) tal como en el cartel — no se recalcula por desempate.
 */

/** @type {{ playerId: string; setsGanados: number; setsCol2: number }[]} */
export const GENERAL_OFFICIAL = [
${GENERAL_ORDER.map((id) => {
  const s = setsById.get(id) ?? { setsGanados: 0, setsCol2: 0 };
  return `  { playerId: "${id}", setsGanados: ${s.setsGanados}, setsCol2: ${s.setsCol2} },`;
}).join("\n")}
];
`;

writeFileSync(join(root, "js/data/general-official.js"), generalJs);

const groupsJs = `/**
 * Orden de clasificación por grupo tal como en el cartel oficial (pos 1 → 12).
 * No se recalcula por desempate automático.
 */

/** @type {Record<string, string[]>} */
export const GROUPS_OFFICIAL = {
${Object.entries(GROUPS_OFFICIAL)
  .map(
    ([grupoId, list]) =>
      `  "${grupoId}": [\n${list.map((id) => `    "${id}",`).join("\n")}\n  ],`,
  )
  .join("\n")}
};
`;

writeFileSync(join(root, "js/data/groups-official.js"), groupsJs);

console.log("Actualizado: competition.js, general-official.js, groups-official.js");