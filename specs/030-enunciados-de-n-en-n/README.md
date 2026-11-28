# 030 · Enunciados más simples: «de N en N» y saltos

**Pedido (2026-11-27):** muchos niños no entienden enunciados como «Cuenta de 10 en 10» o los de saltos
en la recta numérica.

**Decisión de la docente:** mantener el término del currículo (los OA dicen «contar de 2 en 2, de 5 en 5,
de 10 en 10») y **explicarlo al lado**. Además:
- frases cortas, en presente y con una idea por oración;
- sin cambiar ningún dato ni respuesta.

| Antes | Después |
|---|---|
| Cuenta de 10 en 10: 10, 20, 30, ... | Cuenta de 10 en 10 (suma 10 cada vez): 10, 20, 30, ... |
| Camila cuenta de 5 en 5 hacia atrás desde 50… | Camila cuenta de 5 en 5 hacia atrás (resta 5 cada vez) desde 50… |
| Estabas parado en el número 90 y diste saltos hacia atrás, de a uno, hasta quedar en el número 63. ¿Cuántos saltos hacia atrás diste? | Estás en el número 90. Saltas hacia atrás de 1 en 1 (cada salto resta 1). Llegas al 63. ¿Cuántos saltos diste? |

## Alcance

- **124 enunciados** (español e inglés) de 1° a 4° básico, en 10 OA. Son 51 problemas base y sus
  variantes temáticas, con el mismo criterio.
  - En `server/prisma/seed/traducciones/enunciados_editados.json` (texto anterior → nuevo): se aplican
    solo si la base tiene exactamente el texto anterior.
- **Fuera, a propósito:**
  - 4 que mencionan «saltar» sin ser conteo (delfines saltando, cuerda de saltar…);
  - 2 de fracciones en la recta.
- **Sin explicación, solo frases más cortas:** los 2 donde el tamaño del salto es la incógnita
  («¿de cuánto en cuánto salta?»). Explicarlo regalaría la respuesta.
- **Saltos sin tamaño dicho:** se verificó la respuesta correcta antes de escribir «cada salto suma 1».

## Control de calidad (dos capas)

1. **`bank:calidad`** en los 10 OA: 0 errores. Los avisos ya existían (alternativas sin feedback
   propio, ejercicios sin desarrollo paso a paso) y no vienen de este cambio.
2. **Revisión pedagógica independiente** de los 124. Encontró:
   - 4 «Corregir». El más importante: en el frasco de galletas, el texto nuevo permitía leer el 50 como
     «día 0», y la respuesta dejaba de ser única.
   - 8 «Aviso»: una idea por oración, el «más» que quedó suelto, «de 1.000 en 1.000», «cada vez» vs.
     «mes a mes».

   Se aplicaron los 12. Los otros 112 salieron sin hallazgos.

## Arreglo técnico

`applyClassroomEnglish.ts` buscaba 19 de estos ejercicios por su enunciado en español, que cambió. Ahora,
si una edición posterior aprobada reemplazó el enunciado, la corrección de inglés de aula cuenta como
aplicada. Una prueba verifica que la edición parte del inglés ya corregido, o termina en él, así que
ninguna corrección se pierde.
