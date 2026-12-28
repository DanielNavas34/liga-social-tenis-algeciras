import { GRUPOS, SITE } from "./site-config.js";
import { renderHeader } from "./ui/render-header.js";
import { renderTabs } from "./ui/render-tabs.js";
import { renderGeneralPanel, filterGeneralRows } from "./ui/render-general.js";
import { renderGroupsPanel, filterGroupRows } from "./ui/render-groups.js";
import { renderSearch, matchesSearch } from "./ui/search.js";
import { highlightFirstMatch } from "./ui/search-highlight.js";
import { initResponsiveTables } from "./ui/mobile-table.js";
import {
  initPageMotion,
  initPageIntro,
  animateVisibleRows,
  prefersReducedMotion,
} from "./anim/motion.js";

/** Misma ruptura que las tablas: ≤639px móvil, ≥640px escritorio. */
const HERO_VIEW_MEDIA = "(max-width: 639px)";

/** @param {string} src */
function resolveAssetUrl(src) {
  return new URL(src, document.baseURI).href;
}

function getHeroImagePath() {
  const mobile = window.matchMedia(HERO_VIEW_MEDIA).matches;
  return mobile ? SITE.backgroundImageMobile : SITE.backgroundImageDesktop;
}

function isHeroEnabled() {
  return Boolean(getHeroImagePath());
}

function applySiteBackground() {
  document.body.classList.remove("has-hero-image", "hero-view--mobile", "hero-view--desktop");

  const path = getHeroImagePath();
  if (!path) {
    document.documentElement.style.removeProperty("--hero-bg-image");
    return;
  }

  const mobile = window.matchMedia(HERO_VIEW_MEDIA).matches;
  document.body.classList.add(mobile ? "hero-view--mobile" : "hero-view--desktop");

  const resolved = resolveAssetUrl(path);
  const bg = `url("${resolved}")`;
  document.documentElement.style.setProperty("--hero-bg-image", bg);

  const splashPhoto = document.getElementById("page-splash-photo");
  if (splashPhoto instanceof HTMLImageElement) {
    splashPhoto.src = resolved;
  }

  document.body.classList.add("has-hero-image");
}

applySiteBackground();

window.matchMedia(HERO_VIEW_MEDIA).addEventListener("change", applySiteBackground);

function setMeta() {
  document.title = `${SITE.leagueTitle} — ${SITE.clubName}`;
}

const headerRoot = document.getElementById("header-root");
const tabsRoot = document.getElementById("tabs-root");
const contentRoot = document.getElementById("content-root");

if (headerRoot) renderHeader(headerRoot);
if (contentRoot) {
  contentRoot.innerHTML =
    '<div class="panels-stage" id="panels-stage"><div id="mount-general"></div><div id="mount-grupos"></div></div>';
  const mountGeneral = document.getElementById("mount-general");
  const mountGrupos = document.getElementById("mount-grupos");
  if (mountGeneral) renderGeneralPanel(mountGeneral);
  if (mountGrupos) {
    renderGroupsPanel(mountGrupos, {
      grupos: [...GRUPOS].sort((a, b) => a.orden - b.orden),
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

  const afterSearch = (commit) => {
    if (!searchQuery) return;
    const isGeneral = activePanel === "panel-general";
    const scope = isGeneral ? generalPanel : gruposPanel;
    const visible =
      scope?.querySelectorAll(
        ".general-lb__row:not(.is-hidden), .standings-row:not(.is-hidden), .suite-row:not(.is-hidden)",
      ).length ??
      0;
    if (commit || visible === 1) highlightFirstMatch(scope);
  };

  const applyFilter = (q) => {
    searchQuery = q;
    if (generalPanel) filterGeneralRows(generalPanel, q, matchesSearch);
    if (gruposPanel) filterGroupRows(gruposPanel, q, matchesSearch);
  };

  const mountSearch = (slot, inputId) => {
    if (!slot) return;
    renderSearch(slot, {
      onQuery: (q) => {
        applyFilter(q);
        afterSearch(false);
      },
      onCommit: () => afterSearch(true),
      inputId,
    });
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
  if (!isGeneral) initResponsiveTables();
  syncSearchInputs(isGeneral);
}

function showPanel(panelId) {
  if (panelId === activePanel) return;

  const general = document.getElementById("panel-general");
  const grupos = document.getElementById("panel-grupos");
  const isGeneral = panelId === "panel-general";
  const incoming = isGeneral ? general : grupos;
  const outgoing = isGeneral ? grupos : general;
  const stage = document.getElementById("panels-stage");

  if (prefersReducedMotion() || !outgoing || !incoming) {
    activePanel = panelId;
    general?.classList.toggle("is-hidden", !isGeneral);
    general?.toggleAttribute("hidden", !isGeneral);
    grupos?.classList.toggle("is-hidden", isGeneral);
    grupos?.toggleAttribute("hidden", isGeneral);
    afterPanelVisible(incoming, isGeneral);
    return;
  }

  stage?.classList.remove("panels-stage--forward", "panels-stage--back");
  stage?.classList.add(isGeneral ? "panels-stage--back" : "panels-stage--forward");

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
setMeta();

initPageIntro(isHeroEnabled() ? getHeroImagePath() : null, () => {
  initPageMotion();
  const generalPanel = document.getElementById("panel-general");
  if (generalPanel) animateVisibleRows(generalPanel);
  initResponsiveTables();
});