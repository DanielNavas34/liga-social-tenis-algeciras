/**
 * @param {HTMLElement} root
 * @param {{ onChange: (panelId: string) => void }} options
 */
export function renderTabs(root, { onChange }) {
  root.innerHTML = `
    <div class="nav-tabs" role="tablist" aria-label="Secciones de clasificación">
      <button
        type="button"
        role="tab"
        id="tab-general"
        class="nav-tabs__tab is-active"
        aria-selected="true"
        aria-controls="panel-general"
        data-panel="panel-general"
      >
        Clasificación general
      </button>
      <button
        type="button"
        role="tab"
        id="tab-grupos"
        class="nav-tabs__tab"
        aria-selected="false"
        aria-controls="panel-grupos"
        data-panel="panel-grupos"
        tabindex="-1"
      >
        Clasificación por grupos
      </button>
      <span class="nav-tabs__indicator" aria-hidden="true"></span>
    </div>
  `;

  const tablist = root.querySelector(".nav-tabs");
  const tabs = /** @type {NodeListOf<HTMLButtonElement>} */ (
    root.querySelectorAll('[role="tab"]')
  );
  const indicator = root.querySelector(".nav-tabs__indicator");

  function moveIndicator(tab) {
    if (!indicator || !tablist) return;
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  }

  function activate(tab) {
    const panelId = tab.dataset.panel;
    tabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
    });
    moveIndicator(tab);
    if (panelId) onChange(panelId);
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (e) => {
      const i = Array.from(tabs).indexOf(tab);
      let next = i;
      if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      else return;
      e.preventDefault();
      tabs[next].focus();
      activate(tabs[next]);
    });
  });

  requestAnimationFrame(() => {
    const active = root.querySelector(".nav-tabs__tab.is-active");
    if (active instanceof HTMLButtonElement) moveIndicator(active);
  });

  window.addEventListener("resize", () => {
    const active = root.querySelector(".nav-tabs__tab.is-active");
    if (active instanceof HTMLButtonElement) moveIndicator(active);
  });
}