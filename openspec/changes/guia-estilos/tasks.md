## 1. Base del catálogo

- [x] 1.1 Crear `client/src/styleguide/types.ts` con la unión `TokenEntry | ClassEntry | ComponentEntry<P>`, el estado `ok | legacy` (`legacy` exige `replacement`) y el ayudante `defineComponent<P>` con `PropDoc<P>` (`name: keyof P`). Verificar con `npm run typecheck`: un ejemplo con una prop inexistente debe fallar al compilar.
- [x] 1.2 Crear `client/src/styleguide/fixtures.ts` con datos ficticios para los juegos (`options`, `scene`, emojis) a partir de los tipos `ExerciseOptionPublic` y `GameScene`. Verificar con `npm run typecheck`.

## 2. Modo oscuro forzable

- [x] 2.1 En `client/src/index.css` y `unify.css`, declarar los tokens en `:root, [data-theme]`, cambiar la media query oscura a `:root:not([data-theme="light"])` y agregar el bloque `[data-theme="dark"]` (design, decisión 3). Verificar en `npm run dev` que la app se ve igual con el sistema operativo en modo claro y en modo oscuro.

## 3. Contenido del catálogo (v1)

- [x] 3.1 Contar los usos de cada clase `btn-*`, `.field` y `.badge-*` con `grep` y proponer la clasificación ✅/⚠️ con el criterio de la design (decisión 10). Entregable: una tabla de clasificación en el PR, para que el equipo la confirme.
- [x] 3.2 Agregar a `catalog.tsx` los tokens de color, tipografía, espacios, radios y sombras, con su uso previsto y la constante `STYLEGUIDE_MARKER`. Verificar con `npm run typecheck`.
- [x] 3.3 Agregar las primitivas: `Button`, botones (`.btn-*`) y campos (`.field`), con su estado, sus reemplazos y ejemplos `render`. Verificar con `npm run typecheck`.
- [x] 3.4 Agregar `AnswerOption` (normal, `selected`, `pending`, deshabilitado), `BalloonAnswer` y `MazeAnswer` (`phase` `question` y `feedback`, con y sin acierto), con sus props documentadas. Verificar con `npm run typecheck`.

## 4. Tests del catálogo

- [x] 4.1 Escribir `catalog.test.tsx` con: render de cada ejemplo, tokens existentes en el CSS, clases existentes en el CSS, cada reemplazo ⚠️ apuntando a una entrada ✅, bloques oscuros alineados, e imports de CSS iguales a los de `App.tsx`. Verificar que `npm test` pasa.
- [x] 4.2 Comprobar que los tests detectan errores: borrar un token del catálogo en el CSS, quitar un `replacement` y desalinear un valor oscuro deben hacer fallar `npm test` con un mensaje que nombre la pieza. Revertir los cambios después.

## 5. Página de la guía

- [x] 5.1 Crear `StyleGuide.tsx` y `StyleGuide.css`: navegación por categoría y una sección por entrada (nombre, estado ✅/⚠️ distinguible, uso, reemplazo, muestra en vivo y tabla de props). Debe importar las mismas hojas de estilos que `App.tsx`. Verificar en el navegador que aparecen todas las entradas del catálogo.
- [x] 5.2 Agregar los controles de modo (`data-theme` en el contenedor de muestras), idioma (estado propio más `LangReactContext.Provider`, sin `localStorage`) y acento (opciones derivadas de `INTERESTS` y agrupadas por color base, más "marca"). Verificar en el navegador que cada control cambia las muestras y que, después de usar la guía, el idioma guardado de la app no cambió.
- [x] 5.3 En `client/src/main.tsx`, resolver `/guia-estilos` con `import.meta.env.DEV` y `lazy(() => import(...))` antes de `<App />`, sin registrar el service worker en esa rama. Verificar que `http://localhost:5173/guia-estilos` abre la guía sin login y que `/` sigue abriendo la app.

## 6. Producción y CI

- [x] 6.1 Agregar al job `client` de `.github/workflows/ci.yml` un paso `npm run build` y un paso que falle si `client/dist` contiene `STYLEGUIDE_MARKER`. Verificar en local: `npm run build` más `grep -r` en `dist` no encuentran el marcador ni ningún chunk de la guía.
- [x] 6.2 Verificar con `npm run preview` que `/guia-estilos` muestra la app normal en el build de producción.

## 7. Adopción y documentación

- [x] 7.1 Agregar a `CLAUDE.md` la sección "Interfaz: catálogo y guía de estilos" con la regla de uso obligatorio y la ruta del catálogo. Verificar que el texto cubre los cuatro puntos de la spec: consultar, usar ✅, no usar ⚠️ y agregar lo que falte.
- [x] 7.2 Agregar la misma regla a `.claude/agents/juegos-de-respuesta.md`. Verificar con `grep` que el agente menciona `client/src/styleguide/catalog.tsx`.
- [x] 7.3 Agregar a `README.md` la sección "Guía de estilos" con la URL, el requisito de modo desarrollo y cómo agregar una entrada. Verificar que el enlace al catálogo funciona.

## 8. Cierre

- [x] 8.1 Correr `npm run lint`, `npm run typecheck` y `npm test` en `client/`, todos sin errores.
- [ ] 8.2 Confirmar con el equipo la clasificación ✅/⚠️ de la tarea 3.1 y ajustar el catálogo si cambia algo.
- [ ] 8.3 Avisarle al equipo que `AdminScreen` (specs/037) quedó sin punto de entrada desde el commit `031860b`. Queda fuera de este cambio.
