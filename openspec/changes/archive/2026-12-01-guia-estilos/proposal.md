## Why

El cliente no tiene una librería de componentes. Su sistema visual está repartido entre ~60 tokens CSS, clases sueltas (`.btn-primary` se usa 39 veces y `.btn-secondary` 52, además de `.btn-family`, `.btn-listen` y otras sin un propósito declarado) y 48 componentes de dominio, en más de 5.100 líneas de CSS. Los devs y los agentes del repositorio (`juegos-de-respuesta`, `curriculo-semanal` y otros) construyen interfaces sin saber qué pieza es la canónica. El resultado son duplicados, estilos en línea (35 `style={{`) y colores fijos fuera de los tokens. Una única fuente de verdad para crear interfaces evita que cada pantalla nueva vuelva a inventar sus piezas.

## What Changes

- Nuevo **catálogo de interfaz** en `client/src/styleguide/catalog.tsx`. Es tipado y es la única fuente de verdad. Para cada token y componente registra: nombre, estado (✅ usar / ⚠️ legado), reemplazo cuando es legado, cuándo usarlo, props y ejemplos.
- Nueva página **`/guia-estilos`**, construida a partir del catálogo. Muestra cada pieza en vivo, con controles de modo (claro/oscuro), idioma (ES/EN) y acento de interés (brand + 5 colores reales).
- La página existe **solo en desarrollo** (`import.meta.env.DEV`). No pide login y se carga con `import()`, así que nunca entra al bundle de producción.
- **Modo oscuro manual**: los tokens oscuros de `index.css` también quedan disponibles bajo `[data-theme="dark"]`, para que la guía pueda forzarlos. La app no cambia de comportamiento: sigue el sistema operativo.
- **Tests del catálogo** que lo comparan con el código (cada componente ✅ existe y renderiza sus ejemplos) y con el CSS (cada token existe y cada pieza ⚠️ declara su reemplazo).
- **Regla de adopción**: `CLAUDE.md` y los agentes que crean UI exigen leer el catálogo antes de crear o modificar interfaces, usar las piezas ✅ y nunca las ⚠️, y agregar al catálogo lo que falte en vez de inventarlo.
- **Alcance v1**: tokens (color, tipografía, espacios, radios, sombras), primitivas (botones, campos, `<Button>`) y componentes de respuesta (`AnswerOption`, `BalloonAnswer`, `MazeAnswer`).
- **Fuera de alcance** (v2 o después): badges y chips (hoy no hay uno genérico, solo de dominio, y `dash-chip`, `pause-chip` y `skill-name-chip` se repiten entre sí), visuales del banco, pausas, paneles de familia y colegio, refactor del CSS legado, reglas de lint, markdown generado.

## Capabilities

### New Capabilities
- `catalogo-interfaz`: catálogo tipado de tokens y componentes (✅/⚠️) como fuente de verdad para devs y agentes, sus tests de consistencia contra el código y el CSS, y la regla que lo hace obligatorio al crear UI.
- `guia-estilos`: la página `/guia-estilos`, disponible solo en desarrollo, que renderiza el catálogo en vivo con controles de modo, idioma y acento.

### Modified Capabilities
<!-- Ninguna: el repositorio aún no tiene specs en openspec/specs/. -->

## Impact

- **Cliente**: nuevo `client/src/styleguide/` (catálogo, página, tests); detección de la ruta en `App.tsx` o `main.tsx`; `index.css` gana el selector `[data-theme="dark"]`.
- **Documentación y agentes**: `CLAUDE.md`, `.claude/agents/juegos-de-respuesta.md` (y cualquier otro agente que cree UI) y una sección "Guía de estilos" en `README.md`.
- **Producción**: sin cambios. La guía no está en el bundle, y ni CloudFront ni nginx necesitan una ruta nueva.
- **Servidor, base de datos, API**: sin cambios.
- **Dependencias**: ninguna nueva.
- **Detectado, pero fuera de este cambio**: `AdminScreen` (specs/037) perdió su punto de entrada en el commit `031860b` y ya nada lo abre. Hay que avisarle al equipo.
