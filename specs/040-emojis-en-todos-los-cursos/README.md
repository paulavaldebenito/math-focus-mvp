# 040 · Emojis en las preguntas de todos los cursos

**Pedido (2026-11-28):** «quiero que la prueba de diagnóstico también tenga emoticones para facilitar las operaciones»,
«entendiendo que emoticón es distinto a imagen PNG y JPG» y «que siga para todos los cursos los emoticones».

## Antes y después

Antes, los emojis estaban casi solo en las sumas y restas de 1° y 2°. Ahora hay **398 preguntas más con un dibujo de
emojis**, en las habilidades que pregunta el diagnóstico. Las mismas preguntas también aparecen en la práctica.

| Curso | Preguntas del diagnóstico con emojis |
|---|---|
| 1° | 297 de 366 (81 %) |
| 2° | 140 de 236 (59 %) |
| 3° | 155 de 307 (50 %) |
| 4° | 55 de 203 (27 %) |
| 5° | 32 de 150 (21 %) |
| 6° | 57 de 196 (29 %) |

## Los dibujos (`client/src/components/EmojiModel.tsx`)

Ninguno muestra la respuesta: lo que se pregunta va como «❓». El 🔵 neutro se cambia por el emoji del interés del
niño, igual que en las sumas y restas de siempre.

| Tipo | Para qué | Ejemplo |
|---|---|---|
| `combine` / `takeaway` | sumar y restar hasta 20 (ya existían) | 🍎🍎🍎 + 🍎🍎 = ❓ |
| `faltante` | «¿cuántos faltan?», «los demás son…» | 🔵×8 + ❓ = 15 |
| `grupos` | multiplicar, repartir («entre 4 niños») y agrupar («cajas de 6») | 4 🧒 con ❓ bajo un montón de 20 |
| `bloques` | sumas, restas, multiplicaciones y divisiones con números grandes | 💯💯💯 🔟🔟🔟🔟🔟🔟🔟🔟 🔵🔵🔵🔵🔵 (385) + … = ❓ |
| `dosgrupos` | comparar (1°) y razones (6°), con el nombre de cada grupo | balones rojos 🔴🔴🔴 / balones azules 🔵🔵🔵🔵🔵 |
| `porcentaje` | «el 25 % de 60», descuentos | 🟩⬜⬜⬜ · 100 % = 60 |
| `fraccion` | «se divide en 8 partes iguales y come 3» | 🟧🟧🟧⬜⬜⬜⬜⬜ |

En la práctica, un dibujo con emojis va **antes** que una imagen PNG del banco. En el diagnóstico, al elegir la
pregunta, primero se buscan las que tienen emojis, después las que tienen un dibujo útil y al final cualquiera.

## Cómo se generaron (y por qué se puede confiar)

- **Origen de los números.** El generador (`generador/`) lee los números del enunciado: también los escritos con
  palabras («ocho») y los separadores de miles.
- **Comprobación.** Solo dibuja si la operación con esos números da **exactamente la respuesta correcta**. Incluye
  los casos de resto y «como mínimo».
- **Repartir o agrupar.** Se decide por la historia: «entre 4 niños» y «partes iguales» son reparto; «cajas de 6» y
  «vans de 8» son agrupar. Sin una señal clara no se dibuja (10 casos).
- **Lo que no se dibuja:**
  - el **valor posicional**, porque los bloques 🔟 regalarían la respuesta a «¿cuántas decenas tiene 34?»;
  - **comparar u ordenar fracciones**, porque las barras resolverían la comparación;
  - los problemas de **varios pasos**.
- **Al sembrar** (`server/prisma/seed/emojis/`):
  - solo se dibuja sobre el enunciado exacto con que se comprobó;
  - nunca se pisa otro dibujo;
  - es idempotente.
- **Prueba de datos** (`dibujosEmoji.test.ts`): cada número del dibujo sale del enunciado, nunca de la respuesta.

## Revisión pedagógica independiente (2026-11-28)

El revisor miró los 466 dibujos del primer borrador.

- **Resultado:** 341 OK, 77 «Corregir» y 48 sugerencias. Los «Corregir» siguen 7 patrones del generador, así que
  se arreglaron con reglas y no ítem por ítem.
- **Al final quedan 398 dibujos.**

| Patrón | Arreglo |
|---|---|
| Razón dibujada en el orden inverso al que pide la pregunta | Los grupos van en el orden que nombra la pregunta; si no se puede saber, no se dibuja. |
| Razón parte : total | Sin dibujo. |
| 🔵 como color «azul» reemplazado por el emoji del interés | En «dos grupos» los emojis nunca se reemplazan. |
| «¿Cuántos sobran?» y «cociente y resto» con el ❓ en el cociente | Sin dibujo. |
| «Como mínimo» / «para que nadie quede sin lugar» (redondear hacia arriba) | Sin dibujo. |
| Dos enteros iguales («Dos planetas iguales… del otro») en una sola barra | Una barra por entero. |
| Precio de $10 dibujado como 10 objetos | Con dinero, bloques 🔟 por grupo. |

**Sugerencias aplicadas:**
- grupos de hasta 9 (nada de 70 emojis sueltos);
- las divisiones de las tablas (63 ÷ 9) como montón y grupos, no como bloques 💯;
- las longitudes (cm, km) no se dibujan como objetos sueltos.

**Errores del banco** que encontró el revisor, corregidos con `enunciados_editados.json`:
- «157 metros en cada mapa» tenía las alternativas en km: ahora son «942 metros», etc.;
- «78 unidades» tenía las alternativas en cm: ahora son «13 unidades», etc.

**Pendientes (sugerencias no aplicadas):**
- «tenía 9, regala algunos, se queda con 4» se dibuja como «4 + ❓ = 9». Es válido, pero la historia es de quitar.
- Ema 2 partes y Leo 1 de una misma pista: una barra con dos colores, sin leyenda.
- Recetas a escala: el dibujo muestra la razón base, sin la fila escalada.
