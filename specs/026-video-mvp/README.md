# 026 · Video del MVP: «El caso de Tomás» (2:00)

**Pedido (2026-11-12):** el mejor video posible de 120 s para la postulación a Start-Up Chile. El
evaluador pidió ver un recorrido real error → regla → siguiente ejercicio, entender que el motor
decide con reglas explícitas y auditables, y que nada de lo que se muestre sea inventado. También
debía mostrar la personalización, la respiración, el movimiento y el feedback.

## Qué se cambió en la app

- **Panel de familia: «Cómo se ajustó su práctica y por qué»** (`client/src/components/EngineDecisions.tsx`).
  Muestra las últimas 6 decisiones del motor (`AdaptiveDecision`) explicadas en lenguaje simple,
  con la fecha, el tema, el código de la regla y el nivel antes y después. Está en todos los
  planes. El servidor las entrega en `GET /api/children/:id/progress` (`decisions`).
- **Mensaje al niño cuando cambia de nivel** (`PracticeScreen.tsx`). «Subes al nivel N», «Vamos
  un pasito más despacio…» o «Sumamos a Tu repaso una base…». Nunca muestra porcentajes.
- Pruebas: `EngineDecisions.test.tsx` y un caso nuevo en `progress.integration.test.ts`.

## Datos: caso Tomás, en una base de demo aparte

`npm run demo:tomas` (`server/prisma/demo/tomas-demo.ts`) crea a Tomás (4° básico, fútbol y
dinosaurios) con 3 semanas de práctica de Fracciones, ánimo y confianza antes de cada práctica,
y emociones al terminar. **Ninguna decisión se escribe a mano**: el script pasa cada intento por
`evaluateAdaptiveRules`, el mismo motor de producción. El script se niega a correr contra la base
de desarrollo (puerto 51214) o en producción.

Cuenta ficticia: `demo.tomas@example.test` · clave `demo-tomas-1234` · PIN familia `2468`.

En la toma, Tomás actúa un guion fijo: se equivoca dos veces eligiendo la alternativa que el banco
clasifica como error conceptual y después acierta todo. Lo que pasa en pantalla lo decide el
servidor real: la retroalimentación de esa alternativa, el paso a paso con su error marcado, la
regla `TWO_CONCEPTUAL_ERRORS` (baja de 3 a 2), la ronda «¿en qué paso se equivocó?», la regla
`THREE_CORRECT_NO_HELP` (vuelve a 3) y el registro que después ve la familia.

## Cómo se genera

```bash
cd server
# 1. Base de demo aislada (una vez): imprime su URL postgres://…
env -u PORT DOTENV_CONFIG_PATH=/dev/null npx prisma dev --name eureka-demo -d
export DEMO_URL='postgres://…'   # la que imprimió (nunca la de server/.env)
DATABASE_URL="$DEMO_URL" PG_POOL_MAX=1 DOTENV_CONFIG_PATH=/dev/null npx prisma migrate deploy
DATABASE_URL="$DEMO_URL" PG_POOL_MAX=1 DOTENV_CONFIG_PATH=/dev/null npx tsx prisma/seed.ts   # ~4 min

# 2. Antes de cada grabación: Tomás desde cero
DATABASE_URL="$DEMO_URL" PG_POOL_MAX=1 DOTENV_CONFIG_PATH=/dev/null npm run demo:tomas

# 3. Grabar (~3 min; levanta su propio servidor y cliente en 4310/5310)
cd ../e2e
E2E_AISLADO=1 E2E_SERVER_PORT=4310 E2E_CLIENT_PORT=5310 DATABASE_URL="$DEMO_URL" DEMO_DATABASE_URL="$DEMO_URL" \
  PG_POOL_MAX=1 PW_CHANNEL=chrome npx playwright test -c playwright.video.config.ts demo/video-tomas.spec.ts

# 4. Montar → ~/Desktop/Eureka-video/eureka-caso-tomas.mp4 (1920×1080, 2:00)
cd .. && python3 specs/026-video-mvp/montar.py
```

Para cambiar un título o un texto, se edita `CUTS` en `montar.py` y se vuelve a montar, sin grabar
de nuevo. La duración total se ajusta sola a 120 s.

## Guion de voz (unas 260 palabras, ritmo tranquilo)

Escrito para la grabación del 2026-11-12. El servidor elige los ejercicios, así que si se vuelve a
grabar pueden cambiar: hay que revisar las frases de 0:25 y 1:10.

| Tiempo | En pantalla | Voz |
|---|---|---|
| 0:00 | Portada | Este es Tomás, de cuarto básico, practicando fracciones en Eureka. |
| 0:04 | Elige lo que le gusta | A Tomás le gustan el fútbol y los dinosaurios, y sus problemas hablan de eso. |
| 0:09 | Cuenta cómo llega | Antes de empezar cuenta cómo se siente y cuánta confianza tiene con las matemáticas. |
| 0:13 | Respira | Una pausa breve de respiración, para llegar con calma. |
| 0:25 | Se equivoca | Tomás elige 4/8: compara con el resto, no con el total. Ese es un error típico, y Eureka le muestra justo ese error, paso a paso. |
| 0:37 | El motor decide | Es su segundo error conceptual seguido. Una regla explícita baja un nivel para afirmar la idea. No hay una caja negra: es una regla que se puede leer. |
| 0:47 | Movimiento | A mitad de la práctica, una pausa de movimiento. |
| 0:58 | Encuentra el paso equivocado | Ahora Tomás revisa el desarrollo de un amigo y encuentra dónde se equivocó. |
| 1:10 | Acierta y vuelve a subir | Con sus dinosaurios acierta tres seguidas sin pistas, y otra regla lo vuelve a subir. |
| 1:20 | Las 5 reglas | El motor tiene cinco reglas fijas. Cada decisión queda guardada con su regla, su motivo y el nivel antes y después. Ninguna la toma una IA. |
| 1:29 | La familia: qué se ajustó y por qué | La familia ve cada ajuste explicado en palabras simples, con la regla que lo decidió. |
| 1:43 | Progreso y confianza | Y ve cómo avanza en cada tema, cómo se ha sentido y un juego para hacer en casa. |
| 1:55 | Cierre | Eureka personaliza con lo que le gusta a cada niño, decide con reglas claras y le cuenta a la familia por qué. |

## Qué es real y qué no

- Todo lo que se ve sale de la app funcionando sobre la base de demo: los porcentajes del panel,
  las decisiones y las fechas. Los datos son ficticios (Tomás no existe); el motor y la app son
  los reales.
- Las variantes por interés (fútbol, dinosaurios…) están escritas y revisadas de antemano en
  `server/prisma/seed/themes/`. La app no llama a ninguna IA mientras se usa.
- El video no muestra cifras de usuarios, colegios ni resultados del piloto.
