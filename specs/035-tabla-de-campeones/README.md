# 035 · Premio de puntaje y tabla de campeones

**Pedido (2026-11-28):** «que al final le dé un premio de puntaje, que tenga que escribir su nombre como campeón
de la tabla».

Decisiones de la dueña del producto:
- el niño compite **contra sus propios récords**, nunca contra otros niños;
- el premio aparece **al terminar cada práctica**. El diagnóstico no tiene puntaje: es para ubicar, no para
  ganar (specs/029 y 034).

## Por qué solo contra sí mismo

Una tabla con niños de otras familias mostraría el nombre de un menor a desconocidos:
- choca con la Ley 21.719 y con la promesa a los padres;
- obligaría a moderar apodos.

Con la tabla propia, el nombre que escribe el niño queda solo en su cuenta.

## Puntaje

Lo calcula el servidor con los intentos guardados, así que no se puede inventar desde el navegador.
La fórmula está en `server/src/domain/sessionScore.ts`:

- **100** por acierto;
- **+50** si lo resolvió sin pistas;
- **combo**: cada acierto seguido suma 25 más que el anterior (0, 25, 50, 75, 100, 100…);
- equivocarse da 0 en esa pregunta y corta el combo, pero **nunca resta**;
- con 6 aciertos seguidos sin pistas son 1.250 puntos.

No hay puntos por rapidez, para no presionar.

## Tabla de campeones

- Son sus **5 mejores** prácticas. En un empate, conserva el lugar la más antigua.
- Al terminar, los puntos suben como en un marcador. Con movimiento reducido aparecen de una vez.
- Mensajes según el resultado:
  - 🏆 «¡Tu primera marca en la tabla!»;
  - 🏆 «¡Nuevo récord!», con efecto de salto;
  - ⭐ «¡Entraste a tu tabla de campeones!».
- **Si entra a la tabla**, escribe su nombre o apodo de campeón:
  - mayúsculas estilo arcade, hasta 12 letras o números;
  - se eliminan símbolos y enlaces;
  - se firma una sola vez por práctica.
- **Si no entra**: «Te faltaron N puntos para entrar a tu tabla. ¡La próxima lo logras!».
- Si algo falla, el premio no aparece y nunca bloquea «Volver al inicio».

## Técnica

- **Tabla nueva** `ScoreRecord`: una fila por práctica (`sessionId` único), `points` y `name` VARCHAR(12).
  - Borrado en cascada con el niño o la práctica.
  - Migración `20261128180000_tabla_campeones`, que solo agrega.
- **`POST /api/sessions/:sessionId/score`**:
  - solo para prácticas terminadas (409 si no) y de la familia dueña (404 si no);
  - idempotente: repetirlo no cambia el puntaje;
  - ignora cualquier puntaje que envíe el cliente.
- **`POST /api/sessions/:sessionId/score/name`**:
  - 400 si el nombre no tiene nada válido;
  - 409 si no entró a la tabla o ya firmó.
- **Cliente**: `client/src/components/ChampionBoard.tsx`, en la pantalla «¡Práctica terminada!».

## Pruebas

- `sessionScore.test.ts`: fórmula, orden de la tabla y limpieza del nombre.
- `score.integration.test.ts`:
  - solo al terminar;
  - idempotente;
  - otra familia no ve ni firma;
  - firma una vez;
  - fuera de la tabla, no firma y sabe cuánto le faltó.
- `PracticeScreen.test.tsx`: récord, tabla y firma del nombre.
