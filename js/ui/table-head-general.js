/**
 * Cabecera general alineada con el cartel: JUEGOS / SETS / PUNTOS + TOTALES.
 */
export function generalTableHeadHtml() {
  return `
    <thead>
      <tr class="standings-thead__bands">
        <th scope="col" rowspan="2" class="sticky-col sticky-col--pos">POS</th>
        <th scope="col" rowspan="2" class="sticky-col sticky-col--pos-name sticky-col--name">JUGADOR</th>
        <th scope="col" colspan="2">JUEGOS</th>
        <th scope="col" colspan="2">SETS</th>
        <th scope="col" colspan="3">PUNTOS</th>
      </tr>
      <tr class="standings-thead__subs">
        <th scope="col">JG</th>
        <th scope="col">JP</th>
        <th scope="col">SG</th>
        <th scope="col">SP</th>
        <th scope="col">PG</th>
        <th scope="col">PP</th>
        <th scope="col">TOTALES</th>
      </tr>
    </thead>
  `;
}