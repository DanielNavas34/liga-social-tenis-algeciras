/**
 * @param {HTMLElement} root
 * @param {{
 *   onQuery: (query: string) => void;
 *   onCommit?: (query: string) => void;
 *   inputId?: string;
 * }} options
 */
export function renderSearch(root, { onQuery, onCommit, inputId = "player-search" }) {
  root.innerHTML = `
    <div class="search">
      <label class="search__label visually-hidden" for="${inputId}">Buscar jugador</label>
      <span class="search__icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="7"/>
          <path d="M20 20l-3-3"/>
        </svg>
      </span>
      <input
        type="search"
        id="${inputId}"
        class="search__input"
        placeholder="Buscar jugador…"
        autocomplete="off"
        enterkeyhint="search"
      />
      <button type="button" class="search__clear visually-hidden" aria-label="Limpiar búsqueda">×</button>
    </div>
  `;

  const input = /** @type {HTMLInputElement} */ (root.querySelector(`#${CSS.escape(inputId)}`));
  const clearBtn = root.querySelector(".search__clear");
  let timer = 0;

  const runQuery = (commit) => {
    const q = input.value.trim();
    onQuery(q);
    clearBtn?.classList.toggle("visually-hidden", !q);
    if (commit && q && onCommit) onCommit(q);
  };

  input.addEventListener("input", () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => runQuery(false), 150);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    window.clearTimeout(timer);
    runQuery(true);
  });

  clearBtn?.addEventListener("click", () => {
    input.value = "";
    onQuery("");
    clearBtn.classList.add("visually-hidden");
    input.focus();
  });
}

/** @param {string} haystack @param {string} needle */
export function matchesSearch(haystack, needle) {
  if (!needle) return true;
  const norm = (s) =>
    s
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase();
  return norm(haystack).includes(norm(needle));
}