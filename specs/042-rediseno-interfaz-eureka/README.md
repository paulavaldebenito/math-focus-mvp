# 042 · Rediseño de la interfaz coherente con la web Eureka

**Pedido (2026-11-29):** que la app tenga la misma estética que eurekalatam.com y una experiencia de
usuario coherente en tamaños, botones y espacios, pensada para niños de 1° a 6° básico. Paula autorizó
rediseñar libremente la interfaz.

## Principio

Cambio **solo de interfaz**. El servidor, la base de datos, la autenticación, los consentimientos, el PIN
familiar, los permisos escolares, las reglas adaptativas, las estrellas y el puntaje siguen siendo los
mismos y son la fuente de verdad. No se migraron ni importaron datos.

## Identidad visual

- Paleta de la web: marfil, azul petróleo, turquesa, coral y dorado.
- Tipografías: Fredoka para títulos y Nunito para lectura.
- Modo oscuro, foco visible y movimiento reducido respetados.

## Controles y medidas

- `client/src/components/ui/Button.tsx` es la base de todos los controles.
- `client/src/components/AnswerOption.tsx` es la única respuesta vertical compartida por práctica,
  diagnóstico, evaluación y revisión: así ninguna pantalla cambia de comportamiento.
- Botones principales de 56 px; alternativas de 60–64 px; el mismo efecto de presionar hacia abajo.
- Respuesta seleccionada visible mientras se envía y bloqueo de toques duplicados.

## Comportamientos pedidos

- **Escalera:** se muestra debajo de las alternativas, dentro de la actividad.
- **Ruleta:** vive en el inicio, no es una forma de responder. Al girarla elige la historia y abre la
  práctica con ese tema.
- **Coherencia del dibujo:** el objeto del enunciado manda sobre el adorno temático; una historia neutra
  no hereda animales, fútbol u otro interés. El emoticón corresponde al enunciado.

## Aventura personal

La gamificación está documentada en [`specs/041-aventura-personal/`](../041-aventura-personal/).

## Reglas de frontend

- Mantener `AnswerOption` como control vertical compartido para práctica, evaluación y revisión: evita
  que la interacción se desvíe entre modos de ejercicio.
- Mantener `Button` como base de interacción de las pantallas rediseñadas y de los colores semánticos del
  CSS global: da foco, feedback de presión y tematización consistentes.
- Los servicios externos, las cargas de los endpoints y la autorización no se tocan con cambios visuales:
  siguen siendo la fuente de verdad del aprendizaje y del acceso.

## Comprobación

- **248 pruebas automatizadas** aprobadas en 47 archivos, incluidas las de la escalera bajo las
  alternativas, la ruleta fuera de las opciones de respuesta y la coherencia entre enunciado y dibujo.
- TypeScript y compilación de producción sin errores; lint sin errores.
- Recorridos en navegador con servicios **simulados**, en celular y computador: la ruleta del inicio eligió
  una historia y abrió la actividad con ese tema; la escalera quedó bajo las alternativas; el enunciado y
  sus emoticones coincidieron. Sin errores de consola ni desbordamiento horizontal.
- No se usaron cuentas ni registros reales.

## Pendiente

Publicar en AWS (ver [`PUBLICAR-AWS.md`](../../PUBLICAR-AWS.md)) y comprobar el recorrido con el servidor
real y una cuenta de prueba.
