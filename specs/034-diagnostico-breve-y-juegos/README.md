# 034 · Diagnóstico más breve y con formas divertidas de responder

**Pedido (2026-11-28):** «que la prueba de diagnóstico también tenga formas divertidas de contestar y que sea
más breve», «y que diga partimos con una prueba inicial».

Decisiones de la dueña del producto:
- largo: **hasta 8 preguntas (~5 min)**;
- forma de responder: **variedad automática**.

## Qué cambia

- **Tope de 8 preguntas** (antes 15): `PLACEMENT_MAX_QUESTIONS` en `server/src/assessment/placement.ts`.
  - Se parte igual que en specs/020: por su curso, y se baja si falla.
  - **La regla de veredicto cambió** para que 8 preguntas alcancen (`verdict`). Con la regla anterior, de 2
    respuestas por habilidad, un niño de 5° gastaba las 8 en su curso y no llegaba a las tablas de 3°:
    - en su curso, un acierto a la primera basta;
    - en su curso, un error se confirma con otra pregunta;
    - bajando por las bases de algo que ya falló, un error basta, porque ya hay evidencia en contra;
    - si un acierto fue suerte, la práctica diaria lo corrige (flagPrerequisitesFromPractice).
  - Ejemplo: el niño de 5° que no sabe las tablas pasa por 5° → división de 4° → división de 3° → tablas de 3°
    → tablas del 2, 5 y 10 en 8 preguntas (`initial-assessment.integration.test.ts`).
  - Si el tope corta antes de un veredicto, la habilidad que falló queda en «reforzar», nunca en «dominada».
  - Test: `placement.test.ts`, «con el tope de 8…».
- **Formas de responder que se alternan solas**, en `InitialAssessmentScreen.tsx`:
  - orden: 🎈 globos → 🧭 laberinto → botones, y vuelve a empezar;
  - una alternativa que no cabe en el juego (`fitsGame`) se muestra con botones, igual que en la práctica;
  - el servidor entrega `gameLabel`, el texto corto de cada alternativa para los juegos.
- **Lo que no cambia de specs/029:**
  - nunca se muestra si la respuesta estuvo bien o mal: en el diagnóstico los juegos no revientan en
    verde o rojo, solo avanzan;
  - «🤔 Todavía no lo sé» sigue siempre visible;
  - el tiempo de respuesta se mide igual;
  - la expedición, el ánimo y «¡Mapa descubierto!» siguen igual.
  - El campamento (desde 10 preguntas) ya no aparece, porque el diagnóstico es más corto.
- **Bienvenida:** el título dice «¡Partimos con una prueba inicial!» y explica que son pocas preguntas,
  a veces con globos y a veces con un laberinto.

## Pruebas

- Servidor: 19 pruebas en `placement.test.ts`.
- Cliente: `InitialAssessmentScreen.test.tsx` verifica que la 1ª pregunta trae globos, la 2ª laberinto, la
  3ª botones, «Todavía no lo sé» siempre presente y nunca una marca de correcto o incorrecto.
- Navegador (e2e):
  - los recorridos responden con botones, globos o letreros del laberinto;
  - Playwright corre con movimiento reducido, porque los globos flotan sin parar.
