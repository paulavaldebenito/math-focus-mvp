## Context

Motivación y alcance: ver `proposal.md`. Requisitos: ver `specs/catalogo-interfaz/spec.md` y `specs/guia-estilos/spec.md`.

Estado actual que condiciona el diseño:

- **No hay router.** `App.tsx` cambia de pantalla con `useState` (`reviewing`, `inSchool`…). `main.tsx` monta `<App />` y registra el service worker.
- **El CSS se carga en dos lugares.** `main.tsx` importa `index.css` y `gamification.css`; `App.tsx` importa `App.css`, `eureka.css`, `unify.css` y `games.css`. `drawings.css` y `billing.css` se importan desde los componentes que los usan.
- **Modo oscuro.** Hay un único bloque `@media (prefers-color-scheme: dark) { :root { … } }`, en `index.css:56`. Ninguna otra hoja de estilos tiene reglas de modo oscuro.
- **Acento de interés.** `PracticeScreen.tsx:943` define en línea `--interest-accent: interest.color`. Los 10 intereses (`lib/interests.ts`) apuntan a 7 variables `--interest-*`, que a su vez resuelven a 5 colores base (`--secondary`, `--success`, `--star`, `--info`, `--coral`). Sin interés, el respaldo es `--brand`.
- **Idioma.** `LangProvider` (`context/LangContext.tsx`) guarda el idioma en `localStorage`. `BalloonAnswer` y `MazeAnswer` reciben `lang` por props.
- **Componentes v1.** `Button` es un envoltorio de `<button>` con la clase `eureka-button`. `AnswerOption` agrega `selected` y `pending` sobre `ButtonHTMLAttributes`. `BalloonAnswer` y `MazeAnswer` necesitan `options`, `phase`, `selectedOptionId`, `isCorrect`, `scene` y `onAnswer`.
- **CI del cliente.** Corre `lint`, `typecheck` y `test`, pero no `build`.

## Goals / Non-Goals

**Goals:**
- Que los ejemplos del catálogo los verifique TypeScript contra las props reales de cada componente, de modo que un ejemplo inválido falle al compilar, antes de llegar al test.
- Que la guía no altere el estado de la app: ni el idioma guardado, ni la sesión, ni el modo de color de la app.
- Que ninguna línea de la guía llegue al build de producción, y que CI lo compruebe.

**Non-Goals:**
- Extraer documentación de props automáticamente desde los tipos (react-docgen o similar).
- Ordenar o refactorizar el CSS legado. Las piezas ⚠️ solo se marcan.
- Un modo oscuro elegible por el usuario dentro de la app.

## Decisions

### 1. La ruta se resuelve en `main.tsx`, antes de `<App />`
```
main.tsx
  if (import.meta.env.DEV && location.pathname === "/guia-estilos")
      render(<Suspense><StyleGuide/></Suspense>)   // lazy(() => import("./styleguide/StyleGuide"))
  else
      render(<App/>)                                // + registerServiceWorker()
```
- **Por qué:** la guía no debe pasar por `AuthProvider` ni por el flujo de login de `App.tsx`. Resolver la ruta antes evita tocar `App.tsx` (casi 1.000 líneas con estado de sesión). Como `import.meta.env.DEV` se reemplaza por `false` en el build, la rama completa y el `import()` desaparecen: Vite no genera el chunk.
- **Tampoco se registra el service worker** en la guía: no lo necesita, y así no interfiere con su caché.
- **Alternativas descartadas:** `react-router` (obliga a reestructurar toda la navegación por una sola página) y una condición dentro de `App.tsx` (mezcla la guía con el estado de autenticación).

### 2. El catálogo es TypeScript tipado, con ayudantes que atan los ejemplos a las props
```
client/src/styleguide/
  catalog.tsx          ← fuente de verdad (datos + referencias a componentes)
  types.ts            ← TokenEntry | ClassEntry | ComponentEntry<P>
  fixtures.ts         ← datos ficticios: options, scene… para los juegos
  StyleGuide.tsx      ← página: controles + navegación + secciones
  StyleGuide.css
  catalog.test.tsx    ← consistencia con el código y el CSS
```
- Las entradas forman una unión discriminada por `kind`:
  - `token`: nombre de la variable CSS, grupo (color, tipografía, espacio, radio, sombra), uso.
  - `class`: clase CSS más un `render` de ejemplo con JSX. Cubre las primitivas que hoy son solo clases (`.btn-primary`, `.field`).
  - `component`: componente React, documentación de props y ejemplos.
- `defineComponent(Componente)({ props, examples })` fija `P` desde el componente en un primer paso (si fuera una sola llamada, TS inferiría `P` desde los ejemplos y ensancharía sus literales). Los ejemplos usan `props` fijas o `propsFor(ctx)`, cuando dependen del idioma de la guía. Si cambian las props, `npm run typecheck` falla en `catalog.tsx`. `PropDoc<P>` usa `name: keyof P`, así que no se puede documentar una prop que no existe.
- El estado es `status: "ok" | "legacy"`. `legacy` exige `replacement: string` en el tipo (unión discriminada), y el test además comprueba que el reemplazo apunte a una entrada `ok` que exista.
- **Por qué TS y no JSON o markdown:** la guía lo importa directamente, el compilador verifica los ejemplos y un agente lo lee como cualquier archivo fuente. Un markdown generado queda para después, si hace falta.
- **Límite aceptado:** la descripción de cada prop se escribe a mano. TypeScript asegura que el nombre exista, pero no que la descripción esté al día.

### 3. Modo oscuro forzable con `[data-theme]` sobre un contenedor
- En `index.css` (y en el bloque de tokens derivados de `unify.css`):
  ```
  :root, [data-theme] { …claros y derivados… }                        // derivados se recalculan en el contenedor
  @media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { …oscuros… } }
  [data-theme="dark"] { …oscuros… }
  ```
  La guía pone `data-theme` en el contenedor de las muestras. Las variables CSS se heredan, así que todo lo que está dentro usa ese juego de tokens, sin importar el sistema operativo. La app nunca define `data-theme` y su comportamiento queda igual (verificado con Chrome en ambos esquemas).
- **Por qué `:root, [data-theme]` y no solo `[data-theme="dark"]`:** los tokens derivados (`--shadow-subtle: … var(--ink)`, `--interest-sport: var(--secondary)`, `--visual-surface`) se resuelven en el elemento donde se declaran. Si solo se declaran en `:root`, dentro de un contenedor oscuro seguirían calculados con los colores claros. Repetir el bloque claro en `[data-theme]` los recalcula ahí, y de paso sirve para forzar el modo claro sin duplicar valores.
- **Costo:** los valores oscuros base quedan escritos dos veces (en la media query y en `[data-theme="dark"]`). El test del catálogo compara ambos bloques y falla si se desalinean.
- **Alternativas descartadas:**
  - Mover el modo a JavaScript (`matchMedia` + `data-theme` en `<html>`): cambia la app real y la hace depender de JS para elegir el tema.
  - Renderizar las muestras en un `<iframe>`: aísla bien, pero exige reinyectar todo el CSS, y los ejemplos ya no comparten el contexto de React.
  - Usar `light-dark()`: obliga a reescribir los ~30 tokens, un cambio mayor de lo que este trabajo justifica.

### 4. Acento: mismo mecanismo que la práctica
- El contenedor de muestras recibe `style={{ "--interest-accent": color }}`, igual que en `PracticeScreen`.
- Las opciones se derivan de `INTERESTS` en `lib/interests.ts`, agrupadas por el color base al que resuelven, más la opción "marca" (sin acento). Cada opción muestra qué intereses la usan (ej. "secondary: fútbol, videojuegos, deportes"). Si mañana un interés cambia de color, la guía lo refleja sola.

### 5. Idioma sin tocar el idioma guardado
- La guía tiene su propio estado `lang`. Envuelve las muestras en `LangReactContext.Provider` con ese valor y se lo pasa como prop a los ejemplos que reciben `lang`. No usa `LangProvider`, porque escribe en `localStorage` y cambiaría el idioma de la app.
- En el catálogo, los ejemplos que dependen del idioma usan `propsFor: ({ lang }) => …` (o `render: ({ lang }) => …` en las clases), y la guía les entrega su `lang`.

### 6. Mismo CSS que la app
- `StyleGuide.tsx` importa las mismas hojas de estilos que `App.tsx`; `index.css` y `gamification.css` ya llegan desde `main.tsx`.
- **Riesgo de desfase:** si `App.tsx` agrega una hoja nueva, la guía no la tendría. Se mitiga con un comentario cruzado en ambos lugares y un test que compara la lista de `import "./*.css"` de `App.tsx` con la de `StyleGuide.tsx`.

### 7. Tests del catálogo
Corren en `catalog.test.tsx`, con Vitest + Testing Library en jsdom, como el resto del cliente:
- **Render:** cada ejemplo de cada `component` y de cada `class` se monta sin lanzar errores.
- **Tokens:** se leen con `fs` los `.css` de `client/src`, se extraen las definiciones `--nombre:` y cada token del catálogo debe estar entre ellas.
- **Clases:** cada clase catalogada aparece como selector en algún `.css`.
- **Legado:** cada `legacy.replacement` apunta a una entrada `ok` que existe.
- **Modo oscuro:** el bloque de la media query y el de `[data-theme="dark"]` definen los mismos tokens con los mismos valores.
- **CSS de la guía:** la lista de imports de CSS coincide con la de `App.tsx` (decisión 6).

### 8. Verificación del bundle en CI
- Se agrega `npm run build` al job `client` y luego un paso que falla si `client/dist` contiene una cadena exclusiva de la guía, como una constante `STYLEGUIDE_MARKER` exportada por `catalog.tsx`. Hoy CI no compila el cliente, así que esto además detecta errores de build que hoy pasan sin aviso.

### 9. Regla de adopción
- `CLAUDE.md` gana una sección "Interfaz: catálogo y guía de estilos" con la regla de la spec y la ruta `client/src/styleguide/catalog.tsx`.
- `.claude/agents/juegos-de-respuesta.md` recibe la misma regla. Los otros agentes (`banco-*`, `curriculo-semanal`, `variantes-tematicas`) escriben datos del banco y no interfaz, así que no se tocan.
- `README.md` gana una sección "Guía de estilos" con la URL y cómo agregar una entrada.

### 10. Clasificación ✅/⚠️
- Criterio: es ✅ la pieza con más usos para un propósito dado, o la que ya está envuelta en un componente (`Button`, `AnswerOption`). Es ⚠️ la que repite visualmente a una ✅ con otro nombre.
- La clasificación inicial se arma al implementar, a partir de un conteo de usos (`grep`), y se revisa con el equipo antes de cerrar el cambio. La spec obliga a que cada ⚠️ tenga reemplazo, pero no fija qué piezas son ⚠️.

## Risks / Trade-offs

- [Las descripciones de props se desactualizan, porque TS solo valida los nombres] → La regla de adopción pide actualizar la entrada en el mismo cambio que modifica el componente, y quien revisa el código lo comprueba.
- [Tokens oscuros duplicados en `index.css`] → El test compara los bloques; un desalineamiento falla en CI.
- [`BalloonAnswer` y `MazeAnswer` tienen animaciones o estado que en jsdom pueden comportarse distinto] → Los ejemplos usan `phase: "question"` y `"feedback"` con datos fijos; el test solo exige que se monten sin error, no valida su aspecto.
- [Alguien crea un componente nuevo sin agregarlo al catálogo] → No se detecta automáticamente en la v1; queda en la regla de `CLAUDE.md` y en la revisión de código. Una regla de lint queda como posible v2.
- [La guía aparece en el modo desarrollo de cualquier dev, incluso en una demo grabada desde local] → Solo existe si se escribe la URL; no hay enlaces desde la app.
- [Agregar `npm run build` a CI suma tiempo] → Es un costo aceptable: además de verificar el bundle, detecta errores de build que hoy CI no ve.

## Migration Plan

No hay migración. Es código nuevo, solo de desarrollo, más un cambio de CSS que no altera el comportamiento de la app. Para revertir basta con quitar la rama en `main.tsx` y la carpeta `client/src/styleguide/`; los selectores `[data-theme]` sobrantes no tienen efecto si nadie los usa.

## Open Questions

- Clasificación final ✅/⚠️: la propuesta inicial (tarea 3.1) marca ✅ `Button`, `.btn-primary`, `.btn-secondary`, `.btn-link`, `.btn-listen` y `.field`, y ⚠️ `.btn-family` → `.btn-link`. Falta que el equipo la confirme. No cambia las specs ni las tareas.
- Badges y chips quedan fuera de la v1: no existe uno genérico. Unificar `dash-chip`, `pause-chip` y `skill-name-chip` en una primitiva es candidato para la v2.
