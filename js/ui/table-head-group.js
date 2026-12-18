/**
 * Cabecera por grupos (POS, JUGADOR, JG…PTS) como en el cartel del club.
 */
export function groupTableHeadHtml() {
  return `
    <thead>
      <tr>
        <th scope="col" class="sticky-col sticky-col--pos">POS</th>
        <th scope="col" class="sticky-col sticky-col--pos-name sticky-col--name">JUGADOR</th>
        <th scope="col">JG</th>
        <th scope="col">JP</th>
        <th scope="col">SG</th>
        <th scope="col">SP</th>
        <th scope="col">PG</th>
        <th scope="col">PP</th>
        <th scope="col">PTS</th>
      </tr>
    </thead>
  `;
}