# 039 · Seis pausas nuevas, guiadas paso a paso

**Pedido (2026-11-28):** la dueña del producto entregó 6 ejercicios para sumar a las pausas.

| Ejercicio | Duración en la app |
|---|---|
| 🚦 El semáforo | 60 s |
| 🐱 El gato que despierta | 39 s |
| 🌳 El árbol al viento | 40 s |
| 🦋 La respiración de mariposa | 42 s |
| 🐝 La abeja (reemplaza a la anterior) | 38 s |
| 🌈 El arcoíris | 39 s |

## Cómo se viven

- **Guiadas paso a paso:**
  - la app muestra una indicación a la vez, con un ícono grande (🟢🟡🔴, 🙆/😌, 🌬️/🐝…) y puntitos de avance;
  - cambia sola en cada fase;
  - antes, las pausas de respiración mostraban todas sus indicaciones juntas.
- **Le hablan a un solo niño:** «marcha», «quédate quieto». Los textos originales eran para un curso («marchen»,
  «quédense quietos»), y en la app cada niño practica solo.
- **En español e inglés.**
- **Turno con las demás:** se suman a la biblioteca de respiración y salen al azar sin repetirse en la misma
  práctica, igual que las de antes (flor y vela, estrella, mano, globo).

## Técnica

- `client/src/lib/pauses.ts`:
  - `visual: "cue"`;
  - `stepIcons`, con un ícono por fase;
  - `labels[i]` va con `phases[i]`.
- `BreathingPause.tsx` avanza de fase con un temporizador.
- Con movimiento reducido, el ícono no hace la animación de entrada.
- Pruebas:
  - `pauses.test.ts`: cada fase tiene su ícono y su texto en los dos idiomas, y la duración va de 30 a 65 s;
  - `BreathingPause.test.tsx`: el semáforo pasa de verde a amarillo solo y termina al final.
