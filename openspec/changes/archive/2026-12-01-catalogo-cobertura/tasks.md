## 1. Tipos

- [x] 1.1 En `client/src/styleguide/types.ts`, agregar `source` obligatorio a las entradas de componente, `definedIn?: "css" | "inline"` a `TokenEntry`, los grupos `interes` y `grafico` a `TokenGroup` y el tipo `PendingComponent { name, source, summary }`. Verificar con `npm run typecheck`, que debe fallar en `catalog.tsx` hasta completar la tarea 2.1.

## 2. Catálogo e inventario

- [x] 2.1 Agregar `source` a las 4 entradas de componente de `catalog.tsx` (`Button`, `AnswerOption`, `BalloonAnswer`, `MazeAnswer`). Verificar con `npm run typecheck`.
- [x] 2.2 Catalogar los tokens que faltan: los 7 `--interest-*` y `--interest-accent` (`definedIn: "inline"`) en `interes`, los 9 `--chart-*` en `grafico` y `--visual-ink` en `color`. Verificar con `npm run typecheck`.
- [x] 2.3 Crear `client/src/styleguide/pending.ts` con los 55 componentes no documentados, cada uno con su nombre, su ruta y una descripción de una línea tomada del comentario de cabecera del archivo o de la lectura del componente. Verificar con `npm run typecheck` y revisando que ninguna descripción afirme algo que el código no hace.
- [x] 2.4 Borrar de `client/src/unify.css` las 4 declaraciones muertas `--chart-category-green/blue/orange/red` (design, decisión 5). Verificar en Chrome que los valores calculados de los 4 tokens son los mismos de antes, en claro y en oscuro: green `oklch(0.58 0.14 145)`, blue `oklch(0.52 0.14 245)`, orange `oklch(0.7 0.15 55)` y red `oklch(0.58 0.2 25)`.

## 3. Tests de cobertura

- [x] 3.1 En `catalog.test.tsx`, agregar el test de cobertura de componentes (todo archivo en `CATALOG` o `PENDING`, toda ruta existe, ningún archivo en las dos listas) y el de tokens globales (todo token de `:root`/`[data-theme]` catalogado, los `inline` presentes en algún `.tsx`, y la comprobación de existencia en CSS solo para los `definedIn: "css"`). Verificar que `npm test` pasa.
- [x] 3.2 Comprobar que los tests detectan errores: un componente nuevo sin registrar, una ruta de `source` inexistente, un componente en las dos listas, un token nuevo en `:root` sin catalogar y un `--amp` local que no se exige. Cada caso debe fallar (o pasar, en el de `--amp`) nombrando la pieza. Revertir los cambios después.

## 4. Guía

- [x] 4.1 Mostrar en `StyleGuide.tsx` los grupos de tokens `interes` y `grafico` (los de tamaño como una barra de longitud) y la sección "Inventario", con el conteo y una tabla de nombre, ruta y descripción, enlazada desde la navegación. Verificar en el navegador con `npm run dev`, en modo claro y oscuro.

## 5. Regla de uso

- [x] 5.1 Actualizar la regla de "pieza faltante" (catálogo → `pending.ts` → `client/src/components/` → crear solo si no existe) en `CLAUDE.md`, en `.claude/agents/juegos-de-respuesta.md` y en la cabecera de `catalog.tsx`. Verificar con `grep` que los tres mencionan `pending.ts`.
- [x] 5.2 Actualizar la sección "Guía de estilos" de `README.md` con `pending.ts` y qué hacer al crear un componente. Verificar que los enlaces funcionan.

## 6. Cierre

- [x] 6.1 Correr `npm run lint`, `npm run typecheck` y `npm test` en `client/`, todos sin errores.
- [x] 6.2 Aplicar la clasificación decidida el 2026-12-01 (heredada de `guia-estilos` 8.2): `--control-radius` pasa a ⚠️ con reemplazo `--radius-md` (escala única `sm/md/lg/pill` de `unify.css`; sus 7 usos actuales no se tocan), y `.btn-family` sigue ⚠️ → `.btn-link`, agregando a su uso que el punto de alerta (`.family-alert-dot`) requiere `position: relative`. Verificar con `npm test` (el reemplazo apunta a una entrada ✅) y viendo las dos entradas ⚠️ en la guía.
- [x] 6.3 Felipe avisa en persona que `AdminScreen` (specs/037) quedó sin punto de entrada desde el commit `031860b` (heredada de `guia-estilos` 8.3). Al parecer fue accidental: el backend (`/api/admin`, `isAdmin`) sigue intacto y faltan unas 10 líneas en `App.tsx`. Se marca cuando Felipe confirme que avisó. Este cambio no toca `App.tsx`.
