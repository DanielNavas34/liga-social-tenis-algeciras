import { escapeAttr, escapeHtml } from "./escape.js";
import { groupRowTone, groupWinBarHtml, suiteWinBarHtml, suiteZoneFromPos } from "./suite-bar.js";

/**
 * @typedef {{ playerId: string; nombre: string; winPct: number; puntos: number }} LeaderboardRow
 */

function leaderboardRowHtml(p, pos, tone, barHtml, extraClass = "") {
  return `
    <li
      class="general-lb__row general-lb__row--${tone}${extraClass} standings-row suite-row"
      data-player-id="${escapeAttr(p.playerId)}"
      data-pos="${pos}"
      style="--row-index: ${pos - 1}"
    >
      <span class="general-lb__name standings-row__name-text suite-row__name">${pos}. ${escapeHtml(p.nombre)}</span>
      <span class="general-lb__mid suite-row__mid">
        ${barHtml}
        <span class="general-lb__pct suite-row__pct">${p.winPct}%</span>
      </span>
      <span class="general-lb__pts suite-row__pts">${p.puntos} pts</span>
    </li>
  `;
}

function zoneDividerLiHtml() {
  return `
    <li class="general-lb__divider" data-zone-divider aria-hidden="true">
      <div class="zone-divider">
        <span class="zone-divider__line" aria-hidden="true"></span>
        <span class="zone-divider__label">Pasan los 6 primeros</span>
        <span class="zone-divider__line" aria-hidden="true"></span>
      </div>
    </li>
  `;
}

/**
 * @param {LeaderboardRow[]} rows
 */
export function generalLeaderboardListHtml(rows) {
  const parts = [];
  rows.forEach((p, i) => {
    const pos = i + 1;
    const tone = suiteZoneFromPos(pos);
    const cutoff = pos === 10 ? " general-lb__row--cutoff" : "";
    parts.push(
      leaderboardRowHtml(p, pos, tone, suiteWinBarHtml(p.winPct, pos), cutoff),
    );
  });
  return parts.join("");
}

/**
 * @param {string} grupoId
 * @param {LeaderboardRow[]} rows
 */
export function groupLeaderboardListHtml(grupoId, rows) {
  const parts = [];
  rows.forEach((p, i) => {
    const pos = i + 1;
    const tone = groupRowTone(grupoId, pos);
    parts.push(
      leaderboardRowHtml(p, pos, tone, groupWinBarHtml(p.winPct, grupoId, pos), ""),
    );
    if (pos === 6) parts.push(zoneDividerLiHtml());
  });
  return parts.join("");
}