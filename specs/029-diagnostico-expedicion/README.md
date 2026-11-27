# 029 · El diagnóstico como expedición

**Pedido (2026-11-27):** gamificar el diagnóstico (la evaluación de ubicación de specs/020).

## Principio: gamificar sin cambiar lo que se mide

El diagnóstico decide por dónde parte cada niño, así que la medición no se toca:
- las mismas preguntas;
- los mismos botones;
- sin juegos de respuesta, pistas ni comodines;
- el tiempo de respuesta se mide igual;
- «🤔 Todavía no lo sé» sigue disponible.

**Nunca se muestra si una respuesta estuvo bien o mal, ni puntaje al final.** Es un diagnóstico, no una
prueba, y mostrar errores al primer contacto con la app desanima.

## Cómo se vive

- **«¡Vamos de expedición!»:**
  - cada pregunta es un paso de la mascota del niño por un sendero de huellas 🐾;
  - la meta depende de su interés: 🌋 el volcán, 🏟️ el estadio, 🪐 el planeta de los anillos…
    (`GameScene.expedition` en `client/src/lib/gameScenes.ts`, 10 intereses más uno neutro).
- **Ánimo que no evalúa** después de cada paso, con frases que rotan: «¡Otra huella!», «¡Vamos bien!».
  «Todavía no lo sé» se celebra aparte: «¡Bien dicho! Decir "todavía no" también nos ayuda». Así se premia
  la honestidad y no adivinar, que es lo que hace preciso el diagnóstico.
- **⛺ Campamento a mitad de camino**, si el diagnóstico puede tener 10 preguntas o más:
  - ofrece una pausa de respiración o seguir caminando;
  - al volver, el tiempo de respuesta se reinicia.
- **«¡Mapa descubierto!»:**
  - confeti, el sendero completo y la insignia 🧭 de explorador;
  - «Diste N pasos hasta {meta}»;
  - si corresponde, el aviso de que su repaso está en el mapa.

## Código

- `client/src/components/ExpeditionTrail.tsx`
- `client/src/screens/InitialAssessmentScreen.tsx`: etapas `camp` y `camp-breathing`, y frases de ánimo.
- Textos en `i18n.ts` (es/en).
- Estilos `.expedition*` en `App.css`.

No se tocó el servidor.

## Pruebas

- `InitialAssessmentScreen.test.tsx`, 8 pruebas, 3 de ellas nuevas:
  - el paso con ánimo, sin decir nunca si estuvo bien o mal;
  - el campamento, y que «Seguir caminando» vuelve a la misma pregunta;
  - el final con insignia y sin puntaje.
- Recorrido real en el navegador, en celular (360 px) y tablet (1180 px): 15 respuestas, con
  «Todavía no lo sé» incluido. Pasó por el campamento y llegó a «¡Mapa descubierto!», sin errores de página.
- Las pruebas de punta a punta (`e2e/`) ahora esperan los títulos nuevos y pasan el campamento.

## Pendiente

- Guardar la insignia de explorador en el perfil y mostrarla en el inicio. Va con la gamificación
  general: la casa de la mascota y las insignias de estrategias.
