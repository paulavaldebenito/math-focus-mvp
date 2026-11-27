# 028 · Celular, tablet y computador

**Pedido (2026-11-27):** adaptar la app a celular, tablet y computador.

## Diagnóstico

Toda la app era una columna de máximo 448 px (28rem). En tablet y computador usaba entre el 37 % y el
66 % del ancho, y en la práctica **había que bajar para responder en todos los tamaños**. El encabezado
ocupaba la primera pantalla del celular: mascota, tema, nivel, avance y el selector de juego en 3 filas.

Medición con `scratchpad/resp/auditar.mjs` (recorrido real con Playwright): alto de la pantalla de pregunta
vs. alto visible.

| Tamaño | Antes | Después |
|---|---|---|
| Celular 360 × 740 | 1.520 px | 1.017 px; la pregunta y las alternativas cortas casi enteras a la vista |
| Tablet vertical 820 × 1180 | 1.391 px, 66 % del ancho | 1.180 px: todo a la vista, alternativas en 2 columnas, 94 % del ancho |
| Tablet horizontal 1180 × 820 | 1.606 px, 46 % del ancho | ~830–940 px: pregunta a la izquierda y respuestas a la derecha |
| Computador 1440 × 900 | 1.568 px, 37 % del ancho | 900 px: todo a la vista, sin bajar |

Ningún tamaño tenía desborde lateral ni botones chicos, y tampoco los tiene ahora.

## Qué cambió (`PracticeScreen.tsx`, `App.css`, `ExerciseImage.tsx`)

- **Encabezado compacto** (`.practice-header`): la mascota a la izquierda y el tema, el nivel y el avance a
  su derecha, en una sola franja.
- **Selector de juego en una fila.** En celular se desliza de lado.
- **Pregunta y respuestas separadas** (`.practice-question` / `.practice-answer`). Desde 960 px van en dos
  columnas, y la pregunta queda fija mientras se lee la ayuda.
- **«Continuar» junto a la respuesta.** En celular queda pegado abajo (`position: sticky`), siempre a mano.
- **Alternativas cortas** (≤ 12 caracteres: números, fracciones, palabras sueltas) en 2 columnas en todos
  los tamaños (`.short-options`).
- **Tope de alto del dibujo por pantalla** (`--img-max-h`): 22 % del alto en celular, 30 % en tablet
  vertical y 46 % en pantallas anchas. Se puede ampliar como siempre.
- **Letra más grande en pantallas grandes:** `html` pasa a 1,3rem desde 960 px y a 1,4rem desde 1400 px.
  Toda la escala está en rem, así crece junta.
- **Columna general de 40rem desde 640 px.** Los formularios y listas siguen centrados, que es lo cómodo
  para leerlos.

## Verificación

- Pruebas: servidor 308 y cliente 190 ✅, con lint y tipos.
- Juegos en tablet horizontal (1° y 6°, práctica completa cambiando de juego): 0 problemas.
- La medición de todo el banco en globos y laberinto (specs/027) sigue con 0 problemas a 320, 360 y 768 px.

## Pendiente

- Revisar con el mismo detalle el inicio (Home), el panel de familia y los paneles del colegio en tablet
  y computador. La auditoría automática no llegó a esas pantallas en todos los tamaños.
- `PracticeScreen.tsx` quedó reformateado completo por un formateador (prettier) que el proyecto no usa.
  Fue un error de esta sesión. No cambia el comportamiento (pasan las pruebas y el lint), pero el diff de
  ese archivo es grande.
