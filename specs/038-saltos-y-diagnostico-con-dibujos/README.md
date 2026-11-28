# 038 · Saltos más fáciles de entender y diagnóstico con dibujos

**Pedido (2026-11-28):** «quiero que la prueba de diagnóstico también tenga emoticones para facilitar las operaciones».
Además: «Un sapito está en el número 20. Da 5 saltos hacia atrás, de 2 en 2 (cada salto resta 2). ¿En qué número
queda? Esto está difícil de entender».

## 1. El diagnóstico prefiere preguntas con dibujo

- El banco ya tiene dibujos en la mayoría de las preguntas, por ejemplo 460 de 554 en 1°. Pero el diagnóstico
  elegía la pregunta sin mirarlos.
- Ahora, entre las preguntas posibles de cada habilidad, elige primero las que traen un dibujo que ayuda.
  Cuentan:
  - emojis;
  - saltos en la recta;
  - fracciones;
  - imágenes del banco visual.
- No cuentan los esquemas que solo repiten el enunciado (specs/036).
- Si la habilidad no tiene ninguna con dibujo, elige como antes.
- Código: `hasHelpfulVisual` en `server/src/exercises/select.ts`, usado en `initialAssessment.ts`.

## 2. Las 33 preguntas de saltos (1° a 4°): frases cortas y dibujo

**Enunciado.** Una idea por frase, en lugar de un paréntesis. Ejemplo:

> **Antes:** «Un sapito está en el número 20. Da 5 saltos hacia atrás, de 2 en 2 (cada salto resta 2). ¿En qué número
> queda?»
> **Ahora:** «Un sapito está en el 20. Da 5 saltos hacia atrás. Cada salto es de 2. ¿En qué número queda?»

**Dibujo.** Un nuevo tipo de dibujo, `visual.kind = "saltos"` (`client/src/components/JumpsTrack.tsx`):
- Quien salta (🐸, 🦘, 🦗, 🚀, 👧 o 🧒 cuando el enunciado dice «estás») aparece sobre el número de partida.
- Cada salto es un arco con su tamaño: verde «+2» hacia adelante, rojo «−2» hacia atrás.
- Lo que se pregunta se dibuja «?»: el número de llegada, cuántos saltos o de cuánto es cada salto. **Nunca la
  respuesta.**
- Con más de 6 saltos, o si no se sabe cuántos, va un solo arco: «15 saltos de −1». No se usa «×», porque en 1°
  aún no se conoce.
- Si hay un solo tramo hacia atrás, la recta se lee de derecha a izquierda, como una recta de verdad.

**Lo que no cambia.** Las respuestas, las alternativas y las pistas. El término «de 2 en 2» sigue en las pistas.

**Verificación aritmética.** Se comprobó, con un script de una sola vez, que en los 31 dibujos lo que se ve
calza con la respuesta correcta de cada pregunta.

**Preguntas sin dibujo.** Dos quedan solo con el enunciado más corto, porque ya muestran la serie de números
(Sara de 10 en 10; el niño de 3 en 3). Las otras tres de la búsqueda no se tocaron: la rana (50, 43, 36…) ya era
clara, y las dos de fracciones en la recta de 4° son otro tema.

**Técnica.**
- Las ediciones viven en `enunciados_editados.json`.
- El aplicador (`applyPromptEdits.ts`) aprendió dos cosas:
  - `alsoFrom`: también reemplaza la versión intermedia ya publicada de specs/030;
  - `visual`: escribe el dibujo en cada siembra.
- Es idempotente: una segunda corrida no escribe nada.

## Revisión pedagógica independiente (2026-11-28)

**Resultado:** sin correcciones obligatorias. Los 33 mantienen datos y respuesta, ninguno tiene doble lectura, el
«?» siempre va en lo que se pregunta y las pistas siguen calzando.

**Sugerencias aplicadas:**
- Martina: la frase con «y cada salto es…» se separó en frases cortas.
- 50 → +20 → −8: «Cada salto es de 1» va antes de los dos tramos.
- Inglés: «Each jump moves 2.» en lugar de «Each jump is 2.».
- Canguro bebé: «parte en el 0», para que calce con el dibujo.

**«de N en N».** El revisor recomienda no volver a ponerlo en el enunciado: lo difícil era juntar en una sola
frase el término, el sentido y el paréntesis. El término sigue en las pistas y en las preguntas de series.

**Notas para más adelante:**
- Las dos preguntas de 4° del 2.000 son casi duplicadas: solo cambian el personaje y el emoji.
- Dos pistas dicen «pasos» y no «saltos».
