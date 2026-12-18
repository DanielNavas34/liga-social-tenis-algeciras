import { PLAYERS } from "./data/competition.js";
import { GRUPOS, SITE } from "./site-config.js";
import { GENERAL_OFFICIAL } from "./data/general-official.js";
import { GROUPS_OFFICIAL } from "./data/groups-official.js";
import { buildGeneralStandingsOfficial, buildGroupStandingsOfficial } from "./domain/standings.js";
import { renderHeader } from "./ui/render-header.js";
import { renderTabs } from "./ui/render-tabs.js";
import { renderGeneralPanel, filterGeneralRows } from "./ui/render-general.js";
import { renderGroupsPanel, filterGroupRows } from "./ui/render-groups.js";
import { renderSearch, matchesSearch } from "./ui/search.js";
import { initResponsiveTables } from "./ui/mobile-table.js";
import {
  initPageMotion,
  animateVisibleRows,
  prefersReducedMotion,
} from "./anim/motion.js";

function applySiteBackground() {
  if (SITE.backgroundImage) {
    document.documentElement.style.setProperty(
      "--hero-bg-image",
      `url("${SITE.backgroundImage}")`,
    );
    document.body.classList.add("has-hero-image");
  }
}

function setMeta() {
  document.title = `${SITE.leagueTitle} — ${SITE.clubName}`;
}

const generalStandings = buildGeneralStandingsOfficial(PLAYERS, GENERAL_OFFICIAL);

const headerRoot = document.getElementById("header-root");
const tabsRoot = document.getElementById("tabs-root");
const contentRoot = document.getElementById("content-root");

if (headerRoot) renderHeader(headerRoot);
if (contentRoot) {
  contentRoot.innerHTML =
    '<div class="panels-stage" id="panels-stage"><div id="mount-general"></div><div id="mount-grupos"></div></div>';
  const mountGeneral = document.getElementById("mount-general");
  const mountGrupos = document.getElementById("mount-grupos");
  if (mountGeneral) renderGeneralPanel(mountGeneral, generalStandings);
  if (mountGrupos) {
    renderGroupsPanel(mountGrupos, {
      grupos: [...GRUPOS].sort((a, b) => a.orden - b.orden),
      getStandings: (id) => buildGroupStandingsOfficial(PLAYERS, id, GROUPS_OFFICIAL[id] ?? []),
    });
  }
}

let searchQuery = "";
let activePanel = "panel-general";

function wireSearch() {
  const generalSlot = document.getElementById("search-slot-general");
  const gruposSlot = document.getElementById("search-slot-grupos");
  const generalPanel = document.getElementById("panel-general");
  const gruposPanel = document.getElementById("panel-grupos");

  const applyFilter = (q) => {
    searchQuery = q;
    if (generalPanel) filterGeneralRows(generalPanel, q, matchesSearch);
    if (gruposPanel) filterGroupRows(gruposPanel, q, matchesSearch);
  };

  const mountSearch = (slot, inputId) => {
    if (!slot) return;
    renderSearch(slot, { onQuery: applyFilter, inputId });
    const input = slot.querySelector(`#${CSS.escape(inputId)}`);
    if (input instanceof HTMLInputElement && searchQuery) {
      input.value = searchQuery;
    }
  };

  mountSearch(generalSlot, "player-search-general");
  mountSearch(gruposSlot, "player-search-grupos");
}

function afterPanelVisible(panel, isGeneral) {
  if (panel) animateVisibleRows(panel);
  initResponsiveTables();
  syncSearchInputs(isGeneral);
}

function showPanel(panelId) {
  if (panelId === activePanel) return;

  const general = document.getElementById("panel-general");
  const grupos = document.getElementById("panel-grupos");
  const isGeneral = panelId === "panel-general";
  const incoming = isGeneral ? general : grupos;
  const outgoing = isGeneral ? grupos : general;

  if (prefersReducedMotion() || !outgoing || !incoming) {
    activePanel = panelId;
    general?.classList.toggle("is-hidden", !isGeneral);
    general?.toggleAttribute("hidden", !isGeneral);
    grupos?.classList.toggle("is-hidden", isGeneral);
    grupos?.toggleAttribute("hidden", isGeneral);
    afterPanelVisible(incoming, isGeneral);
    return;
  }

  incoming.classList.remove("is-hidden");
  incoming.removeAttribute("hidden");
  incoming.classList.add("panel--enter");
  outgoing.classList.add("panel--leave");

  requestAnimationFrame(() => {
    incoming.classList.remove("panel--enter");
  });

  window.setTimeout(() => {
    outgoing.classList.remove("panel--leave");
    outgoing.classList.add("is-hidden");
    outgoing.setAttribute("hidden", "");
    activePanel = panelId;
    afterPanelVisible(incoming, isGeneral);
  }, 200);
}

function syncSearchInputs(isGeneral) {
  const activeInputId = isGeneral ? "player-search-general" : "player-search-grupos";
  const activeInput = document.getElementById(activeInputId);
  if (activeInput instanceof HTMLInputElement && searchQuery) {
    activeInput.value = searchQuery;
  }
}

if (tabsRoot) {
  renderTabs(tabsRoot, { onChange: showPanel });
}

wireSearch();
applySiteBackground();
setMeta();
initPageMotion();

const generalPanel = document.getElementById("panel-general");
if (generalPanel) animateVisibleRows(generalPanel);
initResponsiveTables();