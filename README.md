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
5. Espera unos minutos y abre la URL publicada:

   **https://danielnavas34.github.io/liga-social-tenis-algeciras/**

El archivo [`.nojekyll`](.nojekyll) evita que Jekyll ignore rutas con guiones bajos.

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
- **Clasificación por grupos:** orden fijo en [`js/data/groups-official.js`](js/data/groups-official.js) (como el cartel). Las cifras salen de `competition.js`.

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
- `lastUpdated`: fecha visible bajo el título, formato `"18/12/2026"`
- `clubName`, `leagueTitle`, `subtitle`

---

## Actualizar la clasificación general publicada

Si cambia el cartel de **CLASIFICACIÓN GENERAL**, edita el array `GENERAL_OFFICIAL` en [`js/data/general-official.js`](js/data/general-official.js): lista de `playerId` en orden (pos 1 → 48) y las dos cifras SETS que muestra el póster (`setsGanados`, `setsCol2`).

Los datos por jugador (juegos, PG, PP, etc.) siguen en `competition.js`.

---

## Actualizar clasificación por grupos (orden del cartel)

Si cambia el cuadro de un **GRUPO 1–4**, edita la lista de `playerId` en [`js/data/groups-official.js`](js/data/groups-official.js) y las cifras en [`js/data/competition.js`](js/data/competition.js).

El objeto `TIE_BREAK_ORDER` en `site-config.js` solo se usa internamente si en el futuro se vuelve a calcular el orden; **la web publicada sigue el cartel**, no un desempate inventado.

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
   backgroundImageMobile: "./assets/images/hero-court-mobile.jpg",
   backgroundImageDesktop: "./assets/images/hero-court-desktop.jpg",
   ```

Si ambas rutas son `null`, se usa solo el fondo claro sin imagen.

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