# 036 · Mes de prueba: quitar lo que no es atractivo

**Pedido (2026-11-28):** «quita todo lo que visualmente no sea atractivo en este mes de prueba, que siempre
parezca una experiencia nueva cuando ingresa». Ejemplo que mostró la dueña del producto: la pregunta «Hay 15
camisetas: 8 son rojas…» con un esquema de cajas «15 → 8 y ?».

## 1. Esquemas que repiten el enunciado: fuera de la pregunta, disponibles como ayuda

Hay 4 tipos de imagen del banco visual que solo copian los números del enunciado en cajas con un «?»
(revisados con una hoja de muestras de cada tipo):

| Tipo | Ejemplo | Ejercicios activos |
|---|---|---|
| `part_whole` | 15 arriba; 8 y ? abajo | 54 |
| `sharing` | 435 → «5 × ?», o puntos y cajas vacías | 165 |
| `repeated_quantity` | «950 950 950» | 42 |
| `components` | «7 × 1, 4 × 100, 9 × 10» | 47 |

- **Junto a la pregunta, en la práctica y en el diagnóstico:** ya no aparecen.
  - Si el ejercicio tiene un dibujo de emojis (`visual`), aparece ese.
  - Si no, queda solo el enunciado.
- **Al pedir pista o al equivocarse:** aparece el esquema, más chico. Ahí sí sirve como modelo de barras (método
  Singapur), sin ensuciar la primera impresión.
- **En la revisión para docentes** se sigue viendo igual.
- **Se quedan como están** las imágenes que muestran algo que el texto no dice: figuras, gráficos, relojes,
  fracciones, plano cartesiano, pictogramas y cuerpos geométricos.

Código:
- la lista de tipos está en `client/src/lib/schemaImages.ts`, y se cambia ahí;
- prueba en `PracticeScreen.test.tsx`: el esquema no aparece con la pregunta y sí al pedir pista.
