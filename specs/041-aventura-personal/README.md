# 041 · Aventura personal: misión, regalos e insignias

**Pedido (2026-11-29):** ayudar con la gamificación. Paula confirmó una mezcla equilibrada de misiones,
recompensas, progreso y personalización, sin rankings entre niños.

## Principio

La interfaz presenta el progreso que ya confirma el servidor. No crea otra contabilidad en el navegador,
no otorga estrellas, no cambia el puntaje ni modifica el motor adaptativo. No hay competencia entre niños,
puntos por rapidez, castigos por no completar una meta ni recompensas comprables.

## Misión diaria

- Meta: **5 estrellas hoy**, usando `HomeSummary.starsToday`.
- Antes de lograrla muestra el avance actual y cuántas faltan; desde 5 queda cumplida.
- Si el resumen no carga, el botón de practicar sigue disponible.

## Regalos de la mascota

Se conservan los umbrales existentes de estrellas acumuladas: **3, 6, 10, 15 y 20**.
`client/src/lib/rewards.ts` es la fuente única para el hábitat, la tarjeta de próximo regalo y el cierre.
Cada especie mantiene su propio dibujo en `CompanionGift.tsx`.

## Insignias

Se calculan con el resumen real, sin almacenamiento adicional:

- **Primera chispa:** 1 estrella acumulada.
- **Constancia:** 3 días seguidos.
- **Coleccionista:** los 5 regalos.

Las pendientes muestran su avance; ninguna insignia implica comparación con otros niños.

## Cierre de práctica

- Se conserva el resumen inicial antes de practicar.
- Después de `completeSession`, se vuelve a pedir `getHomeSummary`.
- Solo se celebra la misión si esta práctica cruzó la meta, y los regalos cuyos umbrales cruzó.
- Si la actualización falla, el puntaje y «Volver al inicio» siguen funcionando.

## Archivos principales

- `client/src/lib/rewards.ts` y `rewards.test.ts`
- `client/src/components/AdventurePanel.tsx` y su prueba
- `client/src/components/SessionRewards.tsx` y su prueba
- `client/src/components/CompanionGift.tsx`
- Integración en `HomeScreen`, `SceneHabitat`, `PracticeScreen`, `i18n.ts`, `main.tsx` y `gamification.css`
