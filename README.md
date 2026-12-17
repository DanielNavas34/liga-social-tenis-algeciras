# Liga Social — Algeciras Club de Tenis

Web estática de clasificaciones para la Liga Social del Algeciras Club de Tenis. Diseñada para **GitHub Pages** (HTML, CSS y JavaScript modular, sin backend).

## Vista local

Sirve la carpeta con cualquier servidor estático (los módulos ES no funcionan abriendo `index.html` con `file://`):

```bash
npx --yes serve .
```

Abre la URL que indique el comando (normalmente `http://localhost:3000`).

## Publicar en GitHub Pages

1. Sube el repositorio a GitHub.
2. **Settings → Pages → Build and deployment**
3. Source: **Deploy from a branch**
4. Branch: `main` (o la rama principal) — carpeta **`/ (root)`**
5. Espera unos minutos y abre la URL publicada (`https://<usuario>.github.io/<repo>/`).

El archivo [`.nojekyll`](.nojekyll) evita que Jekyll ignore rutas con guiones bajos.

Actualiza en [`index.html`](index.html) la meta `og:url` con la URL final del sitio.

---

## Actualizar datos de jugadores

**Única fuente de verdad:** [`js/data/competition.js`](js/data/competition.js)

Cada jugador tiene esta forma:

```javascript
{
  id: "identificador-unico",
  nombre: "Apellidos, Nombre",
  grupoId: "grupo-1",   // debe existir en js/site-config.js → GRUPOS
  juegosGanados: 0,
  juegosPerdidos: 0,
  setsGanados: 0,
  setsPerdidos: 0,
  puntosGanados: 0,        // PG en tablas de grupo
  puntosParticipacion: 0,  // PP en tablas de grupo
  puntos: 0,
}
```

- **Clasificación general:** orden y columnas SETS según el **cuadro oficial** en [`js/data/general-official.js`](js/data/general-official.js) (48 posiciones fijas). Los juegos y puntos totales salen de `competition.js`.
- **Clasificación por grupos:** se filtra por `grupoId` y se ordena por puntos y desempate (`TIE_BREAK_ORDER`).

No hace falta editar el HTML para cambiar nombres ni puntuaciones.

Los datos en `competition.js` corresponden a la clasificación oficial transcrita de las tablas del club (48 jugadores, 4 grupos).

---

## Añadir o modificar grupos

Edita [`js/site-config.js`](js/site-config.js):

```javascript
export const GRUPOS = [
  { id: "grupo-1", label: "GRUPO 1", orden: 1 },
  { id: "grupo-5", label: "GRUPO 5", orden: 5 }, // nuevo
];
```

Asigna `grupoId: "grupo-5"` a los jugadores correspondientes en `competition.js`.

Opcional: añade estilo de acento en [`css/components/accordion.css`](css/components/accordion.css) (`.accordion--5`).

---

## Temporada y textos

En [`js/site-config.js`](js/site-config.js) → objeto `SITE`:

- `season`: por ejemplo `"2026/2027"`
- `clubName`, `leagueTitle`, `subtitle`

---

## Actualizar la clasificación general publicada

Si cambia el cartel de **CLASIFICACIÓN GENERAL**, edita el array `GENERAL_OFFICIAL` en [`js/data/general-official.js`](js/data/general-official.js): lista de `playerId` en orden (pos 1 → 48) y las dos cifras SETS que muestra el póster (`setsGanados`, `setsCol2`).

Los datos por jugador (juegos, PG, PP, etc.) siguen en `competition.js`.

---

## Criterio de desempate (solo grupos)

En [`js/site-config.js`](js/site-config.js) → `TIE_BREAK_ORDER`:

Orden actual (de mayor a menor prioridad):

1. `puntos`
2. `setsBalance` (sets ganados − sets perdidos)
3. `juegosBalance`
4. `setsGanados`
5. `nombre` (alfabético)

**Sustituye este orden cuando exista el reglamento oficial** de la liga.

---

## Logotipo oficial

1. Coloca el archivo en [`assets/logos/`](assets/logos/) (SVG o PNG recomendado).
2. Actualiza `SITE.logoSrc` en `site-config.js`, por ejemplo:

   ```javascript
   logoSrc: "./assets/logos/logo-oficial.svg",
   ```

El logo oficial está en [`assets/logos/club-logo.png`](assets/logos/club-logo.png).

---

## Imagen de fondo

1. Añade tu imagen en [`assets/images/`](assets/images/) (JPG/WebP, recomendado &lt; 300 KB).
2. En `site-config.js`:

   ```javascript
   backgroundImage: "./assets/images/hero-background.jpg",
   ```

Si `backgroundImage` es `null`, se usa solo el degradado animado.

---

## Arquitectura (ampliación futura)

- **Dominio:** [`js/domain/`](js/domain/) — normalización, ordenación y desempates.
- **UI:** [`js/ui/`](js/ui/) — renderizado; puede consumir otro origen de datos.
- Para una API o JSON remoto más adelante, sustituye la importación de `PLAYERS` en [`js/main.js`](js/main.js) por un `fetch()` que devuelva el mismo formato de objetos.

---

## Estructura del proyecto

```
index.html
css/
js/
  data/competition.js
  site-config.js
  domain/
  ui/
  anim/
assets/
  images/
  logos/
```