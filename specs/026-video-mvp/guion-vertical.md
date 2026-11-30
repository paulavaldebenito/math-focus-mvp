# Guion · Video MVP Eureka, vertical (120 s)

**Formato:** vertical 9:16 (1080×1920) · **Voz:** Paula, grabada al final sobre el video editado ·
**Tipografía:** una sola (Arial Rounded Bold), mismo tamaño en todo el video.

Este guion parte del que escribió Paula (2026-11-13) y se ajustó para que **todo lo que se ve en
pantalla exista en la app**. Cambios respecto del original:

- Se quitaron las cifras (500 estudiantes, 3 colegios, 200 familias): no hay respaldo en la app.
- La respiración de la app es «La mano que respira» (recorrer los dedos) y el movimiento es un
  desafío matemático para el cuerpo. El texto en pantalla ya no dice «Inhala 1-2-3-4».
- Se agregaron a la app, para este video: el ejercicio de la posesión del balón, con su mensaje
  propio, la cancha partida en 2 y en 4 en el paso a paso, el material concreto 3D (cilindro y
  cubo, piezas que se arrastran) y el tip de la marraqueta en el juego para la casa.
- «✔ Regla dominada» no existe en la app; esa escena muestra el acierto y el avance de la práctica.

| Tiempo | Escena | En pantalla | Voz |
|---|---|---|---|
| 0:00 | Testimonio | Video de la apoderada (sus mejores ~15 s) | (su voz) |
| ~0:15 | Puente | Tarjeta «¿Y cómo se ve?» | «¿Y cómo se ve?» |
| | Elige su interés | Tomás toca ⚽ Fútbol | «Primero, Tomás elige lo que le gusta.» |
| | Respira y se mueve | App: respiración · niños meditando · app: movimiento · niños moviéndose | «Antes de empezar, un momento para llegar: respira… y muévete.» |
| | Pregunta y error | «En el partido, mi equipo tuvo la pelota 1/4 del tiempo y el otro equipo la tuvo 1/2. ¿Quién tuvo más rato la pelota?» Toca «Mi equipo». La app: «Veo que comparas los números de abajo: 4 es más que 2. Pero el 4 dice en cuántas partes se parte el entero. Revisemos eso juntos.» | «Tomás piensa que un cuarto es más que un medio, porque 4 es más que 2. Se equivoca, pero Eureka no le dice "incorrecto": entiende por qué se equivocó.» |
| | La regla | Paso a paso con la cancha partida en 2 y en 4 | «Le muestra la regla que le faltaba: mientras más partes, más pequeña es cada una.» |
| | Ejercicio 3D | Gira el cilindro, arrastra 1/2 y 1/4 sobre el mismo entero, lo ve como cubo y responde 1/2 | «Ahora lo comprueba con sus manos. Gira, compara… y ve la diferencia.» |
| | Resultado | Acierto y avance de la práctica | «Un error, una regla, un ejercicio. Y lo entendió.» |
| | Para la familia | Juego para la casa: «En la once, pregúntale: ¿prefieres 1/2 o 1/4 de marraqueta?» | «Y en la casa, la familia sabe cómo seguir.» |
| | Evidencia | Otras apps → correcto o incorrecto · Videos → la misma explicación para todos · Eureka → entiende por qué te equivocaste | «Otras apps te dicen si está bien o mal. Eureka entiende por qué te equivocaste.» |
| 1:52 | Cierre | Paula a cámara · «Eureka. Matemáticas que entienden cómo piensas» · eurekalatam.com | «Eureka. Matemáticas que entienden cómo piensas.» |

Los tiempos exactos de cada escena los imprime `montar-vertical.py`. Dependen de cuánto dure el
testimonio: el resto se ajusta solo para que el total sea 2:00.

## Cómo se genera

```bash
cd server   # con DEMO_URL = la base de demo (ver README.md)
DATABASE_URL="$DEMO_URL" PG_POOL_MAX=1 DOTENV_CONFIG_PATH=/dev/null npx tsx prisma/demo/tomas-demo.ts --guion-vertical
cd ../e2e
E2E_AISLADO=1 E2E_SERVER_PORT=4310 E2E_CLIENT_PORT=5310 DATABASE_URL="$DEMO_URL" DEMO_DATABASE_URL="$DEMO_URL" \
  PG_POOL_MAX=1 PW_CHANNEL=chrome npx playwright test -c playwright.video.config.ts demo/video-vertical.spec.ts
cd .. && python3 specs/026-video-mvp/montar-vertical.py \
  --testimonio ~/ruta/testimonio.mp4 --desde 12 --hasta 27 \
  --meditacion ~/ruta/ninos-meditando.mp4 --movimiento ~/ruta/ninos-movimiento.mp4 --cierre ~/ruta/paula.mp4
```

`--guion-vertical` retira en la base de demo los demás ejercicios de nivel 1 de Fracciones de 4°,
para que la primera pregunta sea la de la posesión del balón. La toma habilita el 3D después de la
primera respuesta. La siguiente corrida de `demo:tomas` deja el banco como estaba.
