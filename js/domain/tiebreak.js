/**
 * @param {import('./types.js').Player} a
 * @param {import('./types.js').Player} b
 * @param {import('./types.js').TieBreakKey[]} order
 * @returns {number} negativo si a va antes que b
 */
export function comparePlayers(a, b, order) {
  for (const key of order) {
    if (key === "nombre") {
      const cmp = a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" });
      if (cmp !== 0) return cmp;
      continue;
    }
    const diff = b[key] - a[key];
    if (diff !== 0) return diff;
  }
  return 0;
}