# 031 · Sin repetir entre días y avisos por correo a la familia

**Pedido (2026-11-27):**
1. Que la app no repita problemas entre días, para que el mes de piloto se sienta nuevo de principio a fin.
2. Avisos a los padres cuando el niño lleva 5 días sin practicar, y refuerzo positivo de su avance
   diario con métricas.

## 1. Sin repetir entre días

Antes solo se evitaba repetir dentro de la misma práctica. Ahora `next-exercise`, dentro del pool ya
acotado a la habilidad y el nivel, aplica `preferUnseen` (`server/src/exercises/select.ts`):
- **primero los problemas que el niño nunca respondió.** Otra historia del mismo problema (`baseKey`)
  cuenta como vista;
- **si ya vio todos, los que vio hace más tiempo.** Nunca uno de ayer si hay uno más antiguo;
- **el nivel manda:** la novedad nunca lo sube ni lo baja de nivel;
- cuenta toda su historia: práctica y diagnóstico.

Pruebas: 4 unitarias de `preferUnseen` y una de integración (un problema respondido en una práctica no
vuelve en la siguiente).

## 2. Avisos por correo

| Aviso | Cuándo | Qué dice |
|---|---|---|
| **Avance del día** | Desde las 19:00 de Chile, solo los días que practicó | Lo destacado siempre en positivo: racha («lleva 3 días seguidos»), precisión («acertó 8 de 10») o esfuerzo («practicó 6 preguntas»), nunca un error. Métricas: preguntas, aciertos, estrellas de hoy, racha, estrellas totales y temas. Una idea para la familia: felicitar el esfuerzo, no solo los aciertos. |
| **Si deja de practicar** | Al quinto día sin practicar, **una sola vez** por racha sin práctica (vuelve a avisar solo después de que practique otra vez) | «Lleva 5 días sin practicar. ¡No pasa nada!» Su último tema, sus estrellas y una idea para practicar juntos hoy. Sin culpa. |

- **Apagados hasta que la familia los active** en el panel («📬 Avisos por correo»). Cada correo trae
  un enlace para dejar de recibirlo sin iniciar sesión (`/api/notifications/unsubscribe?token=…`).
- **Poco detalle:** solo cifras de práctica. Las emociones y las decisiones del motor quedan dentro del
  panel, porque los correos se reenvían y se guardan en muchos lugares (Ley 21.719).
- **«Ver ejemplo»** abre el correo armado con los datos reales del niño.
- **Sin duplicados:** antes de enviar se reclama una fila única (niño, tipo, día) en `NotificationLog`.
  Así nunca sale dos veces, aunque haya varias instancias del servidor.
- **Revisión cada 15 minutos** desde el servidor (`startNotificationScheduler`). `NOTIFICATIONS=off` la
  apaga.
- **Envío** (`server/src/notifications/mailer.ts`, `MAIL_PROVIDER`):
  - `archivo`, por defecto en desarrollo: guarda cada correo en `server/.correos/` (ignorado por git);
  - `resend`: necesita `RESEND_API_KEY` y `MAIL_FROM`;
  - `desactivado`: por defecto en producción mientras no se configure.

  El panel avisa «Modo de prueba» mientras no se envíen de verdad.
- **Español e inglés**, según el idioma del niño.

**Datos** (migración `20261127150000_avisos_familia`, solo agrega):
- `AdultUser.notifyDailyProgress`, `notifyInactivity` y `notificationToken`;
- tabla `NotificationLog`.

**Pruebas** (19 nuevas):
- unitarias: horario de Chile, racha, lo destacado siempre positivo, un solo aviso por racha sin
  práctica, correos sin emociones y sin HTML inyectable, inglés;
- de integración: el proceso completo con la base, sin duplicados en una segunda vuelta, nada antes de
  las 19:00 y nada con los avisos apagados; preferencias y enlace de baja.

Pantalla y correos probados en el navegador a 360 y 390 px.

## Para que lleguen de verdad (pendiente)

1. Elegir el hosting (Oracle o AWS) y publicar en `app.eurekalatam.com`.
2. Cuenta en Resend (gratis hasta 3.000 correos al mes) o Amazon SES, y los registros DNS (SPF, DKIM,
   DMARC) de `eurekalatam.com`.
3. Variables en el servidor:
   - `MAIL_PROVIDER=resend`
   - `RESEND_API_KEY`
   - `MAIL_FROM="Eureka <contacto@eurekalatam.com>"`
   - `APP_URL=https://app.eurekalatam.com`
4. Mencionar los avisos y el servicio de envío en la política de privacidad.
