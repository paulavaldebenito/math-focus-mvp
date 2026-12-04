## Why

El catálogo de interfaz (`openspec/specs/catalogo-interfaz`) es correcto en lo que contiene, pero cubre solo 4 de los 59 componentes de `client/src/components/` y 47 de los 65 tokens CSS. Con la regla actual ("si falta una pieza, agrégala al catálogo"), un agente no distingue entre "no existe" y "existe pero aún no está catalogada": puede crear un componente nuevo cuando ya había uno, que es justo lo que la guía quería evitar. Además, nada detecta que alguien agregue un componente o un token global sin registrarlo, así que el catálogo se puede desfasar sin aviso. Ya pasó con `AnswerOption`, que ganó props en un merge y solo se detectó revisando el diff.

## What Changes

- **Inventario de pendientes**: el catálogo incluye la lista de todos los componentes de `client/src/components/` que aún no están documentados, con su ruta y una línea sobre qué hacen. Así se sabe que existen aunque no tengan una entrada completa.
- **Cobertura verificada de componentes**: un test exige que cada componente de `client/src/components/` esté documentado en el catálogo **o** en el inventario de pendientes, y que ninguna entrada apunte a un archivo que ya no existe.
- **Cobertura completa de tokens globales**: se catalogan los tokens que faltan (`--interest-*`, `--chart-*`, `--visual-ink`) y el acento `--interest-accent`, que se define en línea desde el código. Un test exige que todo token global del CSS esté en el catálogo. Las variables locales de un componente, como `--amp` de una animación, no son tokens y quedan fuera.
- **Regla de "pieza faltante" corregida**: antes de crear una pieza, se busca en el catálogo, luego en el inventario de pendientes y en `client/src/components/`. Si existe, se cataloga y se usa; solo se crea una nueva si no existe en ningún lado. Aplica a `CLAUDE.md`, al agente `juegos-de-respuesta` y a la cabecera del catálogo.
- **La guía muestra el inventario**: `/guia-estilos` agrega una sección "Inventario", para que los devs también vean qué existe.
- **Tareas heredadas de `guia-estilos`**: confirmar con el equipo la clasificación ✅/⚠️ y avisar que `AdminScreen` (specs/037) quedó sin punto de entrada desde el commit `031860b`.
- **Conflicto de `--chart-category-*` resuelto**: se borran las 4 declaraciones de `unify.css` que nunca se aplican, y `drawings.css` queda como única fuente.
- **Fuera de alcance**: aviso por colores hexadecimales fijos en `.tsx`, dividir el catálogo en archivos por categoría y documentar a fondo (props y ejemplos) los componentes del inventario. Decidido el 2026-12-02: el inventario es un estado permanente, no una deuda; un componente pasa a entrada completa solo cuando alguien lo reutiliza.

## Capabilities

### New Capabilities
<!-- Ninguna. -->

### Modified Capabilities
- `catalogo-interfaz`: cambia la regla de uso ante una pieza faltante (buscar antes de crear) y se agregan el inventario de pendientes, la cobertura verificada de componentes y la cobertura completa de tokens globales.
- `guia-estilos`: la página muestra el inventario de componentes pendientes de documentar.

## Impact

- **Cliente**: `client/src/styleguide/` (tipos, catálogo, inventario, página y tests) y `client/src/unify.css`, donde se borran 4 declaraciones de `--chart-category-*` que hoy no se aplican nunca (sin cambio visible). Ningún componente cambia.
- **Documentación y agentes**: `CLAUDE.md` y `.claude/agents/juegos-de-respuesta.md` (texto de la regla).
- **CI**: sin pasos nuevos; los tests nuevos corren dentro de `npm test`.
- **Efecto en otros devs**: quien cree un componente nuevo en `client/src/components/` tendrá que registrarlo (como entrada completa o como pendiente) o `npm test` falla. Es intencional: es lo que mantiene el catálogo al día.
- **Servidor, base de datos, API, producción**: sin cambios.
