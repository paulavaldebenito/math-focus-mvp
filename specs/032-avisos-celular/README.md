# 032 · Avisos en el celular

**Pedido (2026-11-27):** que los dos avisos de la familia (avance del día y 5 días sin practicar,
specs/031) lleguen al celular.

## Cómo

Con **Web Push**, sin app de tienda: Eureka ya es una app web instalable (manifest).

| Celular | ¿Funciona? |
|---|---|
| Android con Chrome | Sí, desde el navegador. |
| iPhone con iOS 16.4 o superior | Sí, solo si Eureka está en la pantalla de inicio (Compartir → «Agregar a inicio»). El panel lo explica. |
| iPhone más antiguo | No. Le queda el correo. |
| Chrome en computador | Sí (sirve para probar). |

- **Canales a elección de la familia**, en el panel «🔔 Avisos para la familia»:
  - «📱 Activar avisos en este celular» pide permiso al teléfono;
  - «✉️ También por correo» (`AdultUser.notifyByEmail`, encendido por defecto).

  Los mismos dos avisos salen por los canales que elija. El registro sin duplicados (`NotificationLog`)
  cubre ambos.
- **Textos cortos y sin detalle sensible**, porque se ven en la pantalla bloqueada:
  - «⭐ Tomás practicó hoy · ¡Acertó 5 de 6! Ganó ⭐ 3 hoy. Feliciten su esfuerzo.»
  - «Ana te espera en Eureka · Lleva 5 días sin practicar. Una práctica dura 5 minutos: ¿la hacen juntos
    hoy?»

  Un aviso nuevo del mismo tipo reemplaza al anterior. Al tocarlo, abre la app.
- **«Enviar un aviso de prueba»** confirma que llega.
- **Un celular que ya no existe** se borra solo: el servicio de avisos responde 404/410.

## Código

- **Servidor:**
  - `server/src/notifications/push.ts`: envío con la librería `web-push` 3.6.7 y textos;
  - `job.ts`: cada aviso arma su correo y su texto de celular;
  - rutas `POST/DELETE /api/family/notifications/push` y `POST /push/test`;
  - modelo `PushSubscription` (migración `20261127160000_avisos_celular`, solo agrega).
- **Cliente:**
  - `client/public/sw.js`: service worker que solo muestra el aviso y abre la app; no guarda caché;
  - `client/src/lib/push.ts`;
  - panel `FamilyEmailPanel.tsx`.
- **Claves VAPID** (identifican a Eureka ante el servicio de avisos):
  - las de desarrollo están en `server/.env`, que git ignora;
  - en producción se generan otras con `npx web-push generate-vapid-keys` y van como variables
    `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` y `VAPID_SUBJECT`;
  - sin ellas, el panel dice «se activarán cuando la app esté publicada».

## Verificación

- **Pruebas:** servidor 331 ✅ y cliente 198 ✅.
  - Nuevas del servidor: textos cortos y positivos; el aviso va solo al celular si el correo está
    apagado; se borra el celular que ya no existe; registro y baja del celular, sin duplicados y
    rechazando lo inválido.
  - Nuevas del cliente: activar con permiso, permiso negado, iPhone sin instalar, servidor sin claves,
    aviso de prueba.
- **Límite:** el Chrome automatizado de las pruebas no permite suscribirse a avisos («permission denied»),
  con o sin ventana. La entrega real al dispositivo se prueba a mano: en Chrome del computador, en
  localhost, «Activar avisos en este celular» → «Enviar un aviso de prueba».

## Pendiente para producción

- Generar las claves VAPID de producción.
- `Cache-Control: no-cache` para `/sw.js` en CloudFront, para que un service worker nuevo llegue de
  inmediato.
- Probar en un Android y un iPhone reales con la app publicada: los avisos exigen HTTPS, y el celular no
  alcanza el localhost.
- `npm audit` muestra 5 vulnerabilidades altas, todas de Prisma y sus dependencias (`prisma`,
  `@prisma/config`, `effect`, `deepmerge-ts`, `mysql2`). Ya estaban antes de este cambio; revisarlas
  al actualizar Prisma.
