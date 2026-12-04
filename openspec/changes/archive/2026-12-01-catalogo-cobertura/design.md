## Context

Motivación: ver `proposal.md`. Requisitos: ver `specs/catalogo-interfaz/spec.md` y `specs/guia-estilos/spec.md` (deltas sobre `openspec/specs/`).

Estado actual (después de archivar `2026-12-01-guia-estilos`):

- **Catálogo:** `client/src/styleguide/catalog.tsx`, con tipos en `types.ts`. Las entradas de componente se crean con `defineComponent(Comp)({ … })`, pero ninguna guarda la ruta de su archivo. Desde el componente en sí no se puede saber de qué archivo viene.
- **Componentes:** `client/src/components/` tiene 59 archivos de componente (excluidos los tests) en 4 carpetas (`/`, `games/`, `school/`, `ui/`). Hay 4 catalogados: `Button`, `AnswerOption`, `BalloonAnswer` y `MazeAnswer`.
- **Tokens globales:** 65 variables CSS en total. Las que no están catalogadas son `--interest-*` (7, en `index.css`), `--chart-*` (9, entre `unify.css` y `drawings.css`) y `--visual-ink` (`unify.css`). `--amp` es una variable local de una animación en `App.css`, no un token. `--interest-accent` no se declara en el CSS: lo define en línea `PracticeScreen.tsx` (y `InitialAssessmentScreen.tsx`).
- **Conflicto existente:** `--chart-category-green/blue/orange/red` se declara dos veces con valores distintos. En `unify.css` apunta a tokens semánticos y en `drawings.css` tiene valores `oklch` fijos. Como `drawings.css` carga después (la importa `ExerciseIllustration`), gana siempre, en claro y en oscuro (verificado en Chrome). Las 4 líneas de `unify.css` no tienen efecto.
- **Tests existentes:** `catalog.test.tsx` lee el CSS del disco con `node:fs`, porque Vitest entrega los `.css` vacíos.

## Goals / Non-Goals

**Goals:**
- Que la cobertura completa (todo componente y todo token global registrado) quede garantizada por tests, sin que haga falta documentar todo a fondo ahora.
- Que pasar un componente de "pendiente" a "documentado" sea un movimiento simple: sacarlo de un lugar y ponerlo en el otro.

**Non-Goals:**
- Documentar con props y ejemplos los 55 componentes pendientes.
- Cubrir `client/src/screens/`. Las pantallas no son piezas reutilizables.

## Decisions

### 1. Cada entrada de componente declara su archivo (`source`)
- `defineComponent(Comp)({ source: "components/AnswerOption.tsx", … })`. La ruta es relativa a `client/src`, y el campo es obligatorio en el tipo.
- **Por qué:** en tiempo de ejecución no hay forma confiable de saber de qué archivo viene un componente (`Comp.name` no da la ruta y puede repetirse). Si alguien escribe mal la ruta, el test lo detecta porque comprueba que el archivo exista.
- **Alternativa descartada:** deducir la ruta desde el nombre (`AnswerOption` → `components/AnswerOption.tsx`). Falla con las subcarpetas (`games/`, `ui/`) y con archivos que exportan más de un componente.

### 2. Inventario en un archivo propio: `styleguide/pending.ts`
- `export const PENDING: PendingComponent[] = [{ name, source, summary }]`, ordenado por ruta.
- **Por qué un archivo aparte:** el inventario es una lista larga (~55 líneas) que cambia seguido, cada vez que se agrega un componente o se documenta uno. Tenerla separada de `catalog.tsx` reduce los conflictos de git entre devs, que era la preocupación del punto E, y hace que el catálogo se lea mejor. La cabecera de `catalog.tsx` enlaza a `pending.ts`.
- **Granularidad: un elemento por archivo**, aunque el archivo exporte varios componentes (por ejemplo, `Fractions3D.tsx`). Coincide con lo que el test puede verificar.
- **Cómo se escribe `summary`:** a partir del comentario de cabecera del archivo, o de su componente principal si no hay comentario. Una línea, en español, sobre qué hace y dónde se usa. Sin inventar comportamiento: si no está claro, se lee el componente.

### 3. Test de cobertura de componentes
- Lista los archivos `.tsx` de `src/components/**` con `readdirSync(…, { recursive: true })`, igual que el test de CSS, excluyendo `*.test.tsx`.
- Comprueba tres cosas, y cada falla nombra el archivo:
  - todo archivo está en `CATALOG[].source` o en `PENDING[].source`
  - toda ruta de `source` existe
  - ningún archivo aparece en las dos listas

### 4. Cobertura de tokens globales
- **Token global** = variable declarada dentro de una regla cuyo selector contiene `:root` o `[data-theme`. El test extrae las reglas más internas con una regex `([^{}]+)\{([^{}]*)\}`. Así también entran las que están dentro de `@media`, y las variables locales como `--amp` quedan fuera.
- **Tokens en línea:** `TokenEntry` gana `definedIn?: "css" | "inline"` (por defecto `"css"`). Para `"inline"`, el test busca el nombre del token en algún `.tsx` de `src` en vez de en el CSS. Se aplica solo a `--interest-accent`.
- **Grupos nuevos** en `TokenGroup`: `interes` (los 7 `--interest-*` más `--interest-accent`) y `grafico` (los 7 `--chart-category-*` más `--chart-unit-height` y `--chart-axis-width`). `--visual-ink` va en `color`.
- **Muestra en la guía:** los grupos de color se ven como un recuadro de color. En `grafico`, los tokens de tamaño (`--chart-unit-height`, `--chart-axis-width`) se ven como una barra de longitud, según el nombre del token.

### 5. Conflicto de `--chart-category-*`: se borran las líneas muertas
- Se quitan de `unify.css` las 4 declaraciones `--chart-category-green/blue/orange/red`, y `drawings.css` queda como única fuente.
- **Por qué:** hoy no se aplican nunca, así que borrarlas no cambia nada visible y el catálogo documenta un solo valor por token. Los valores fijos son intencionales: los gráficos de barras necesitan 4 tonos bien distintos (con los semánticos, `orange` sería igual a `second`, porque los dos apuntan a `--coral`), y se dibujan sobre `--illustration-surface`, que es blanco en ambos modos.
- **Alternativas descartadas:** usar los tokens semánticos (cambia los gráficos, repite un color y en modo oscuro cambian de tono sobre un fondo blanco) o dejar ambas declaraciones (el catálogo tendría que explicar un conflicto).
- **Verificación:** los valores calculados de los 4 tokens en Chrome, en claro y en oscuro, son los mismos antes y después del cambio.
- **Hallazgo al implementar:** las líneas no estaban del todo muertas. `unify.css` declara sus tokens en `:root, [data-theme]` (cambio `guia-estilos`), así que dentro del contenedor de la guía ganaban los semánticos y la guía mostraba colores de gráficos distintos de la app. Al borrarlas, la guía y la app coinciden (verificado en Chrome); en la app no cambia nada.

### 6. Regla de "pieza faltante": el mismo texto en tres lugares
- Se actualizan `CLAUDE.md` (sección "Interface: catalog and style guide"), `.claude/agents/juegos-de-respuesta.md` y la cabecera de `catalog.tsx`, con la secuencia: catálogo → `pending.ts` → `client/src/components/` → crear solo si no existe en ningún lado.
- **Por qué en la cabecera de `catalog.tsx`:** es lo primero que lee un agente o un dev que llega al archivo sin haber leído `CLAUDE.md`, por ejemplo un dev que no usa Claude.

### 8. Clasificación ✅/⚠️ confirmada (2026-12-01)
- **Radios:** `--radius-md` ✅ y `--control-radius` ⚠️ → `--radius-md`. Valen lo mismo (`--radius-md` es un alias), y lo que manda es la escala única `sm/md/lg/pill` que introdujo `unify.css`. Los 7 usos de `--control-radius` en `eureka.css` quedan como legado: la regla impide usarlo en código nuevo, pero no obliga a migrar ahora.
- **`.btn-family`:** se mantiene ⚠️ → `.btn-link`. Su único uso (`HomeScreen`) no se migra en este cambio: reemplazarlo cambia un poco su aspecto (subrayado, color), y el punto `.family-alert-dot` necesita `position: relative`. El uso del catálogo lo explica, para quien haga la migración.

### 7. Sección "Inventario" en la guía
- Se agrega después de las categorías del catálogo y aparece en la navegación. Muestra el conteo de documentados y del inventario, y una tabla con nombre, ruta y descripción.
- No renderiza los componentes pendientes: muchos necesitan datos o contexto (sesión, ejercicio), y esa es justamente la documentación que todavía falta.

## Risks / Trade-offs

- [El test de cobertura bloquea a un dev que crea un componente y no conoce la regla] → El mensaje del test dice qué hacer: agregar el archivo a `pending.ts` con una línea de descripción, o a `catalog.tsx`. El costo es una línea.
- [Las descripciones de `pending.ts` pueden quedar desactualizadas] → Son de una línea y describen el propósito, no las props, así que cambian poco. Cuando el componente se documenta a fondo, la descripción se reemplaza.
- [La regex de CSS es un parser simplificado] → Basta para el CSS actual (sin anidación más allá de `@media`). Si se adopta CSS anidado, el test lo mostraría como tokens faltantes o sobrantes, y habría que pasar a un parser real.
- [El inventario hace parecer "listo" un catálogo que en el fondo está 7 % documentado] → La guía muestra el conteo de documentados y pendientes, así se ve cuánto falta.

## Migration Plan

Sin migración. Los cambios son en `client/src/styleguide/` y en la documentación. Para revertir: quitar `pending.ts`, el campo `source`, los tests nuevos y los tokens agregados, y restaurar las 4 líneas de `unify.css`.

