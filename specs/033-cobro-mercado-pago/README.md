# 033 · Cobro del plan Familia con Mercado Pago

**Pedido (2026-11-28):** cobrar el plan Familia con Mercado Pago.
- $10.000 al mes.
- Anual con 20 % de descuento: $96.000, equivale a $8.000 al mes.
- Código **aprendeconEureka**: un mes gratis.

## Qué incluye cada plan

- **Gratis, para todos:**
  - toda la práctica, los juegos, las pausas, el diagnóstico y el mapa;
  - el panel básico, «Con los demás» (una señal de acoso nunca va detrás de un pago) y la transparencia
    del motor;
  - los avisos.
- **Plan Familia:** los extras del panel, como ya estaban marcados (`paid` en `FamilyDashboardScreen`):
  - aprendizaje por tema y errores frecuentes con consejos;
  - cómo se siente al practicar;
  - juegos para la casa;
  - bienestar.

## Cómo funciona

1. **Panel de familia → «⭐ Plan Familia»:**
   - eligir mensual o anual (el anual viene marcado y muestra el ahorro);
   - «Pagar con Mercado Pago»;
   - «¿Tienes un código?».
2. **Pagar, canjear y cancelar exigen el PIN de la familia** (`requireFamilyUnlock`), así que un niño
   nunca paga.
3. **El pago** es una suscripción automática de Mercado Pago (preapproval). La familia paga en la página
   de Mercado Pago: **Eureka nunca ve ni guarda datos de tarjeta.**
   - mensual: `frequency 1 month`, $10.000;
   - anual: `frequency 12 months`, $96.000.
4. **Activación:**
   - Mercado Pago avisa por webhook (`POST /api/billing/webhook/mercadopago`, firma `x-signature`
     verificada con `MP_WEBHOOK_SECRET`).
   - Eureka **vuelve a consultar el estado** a Mercado Pago antes de cambiar nada: un aviso falso nunca
     activa un plan.
   - También se sincroniza cada vez que la familia abre el panel.
5. **Cancelar la renovación:** se avisa a Mercado Pago y la familia conserva el plan hasta el fin del
   período pagado; después vuelve sola al plan gratis.
6. **Código:**
   - **30 días gratis sin tarjeta**, una vez por familia (clave única adulto + código);
   - no distingue mayúsculas ni espacios;
   - si ya hay un pago activo, se rechaza.
   - Los códigos están en la tabla `PromoCode`; `aprendeconeureka` lo crea la migración.

**Plan efectivo** (`server/src/billing/plans.ts`, `effectivePlan`). Una familia tiene el plan Familia si
se cumple cualquiera de estas condiciones:
- se le concedió a mano (`AdultUser.plan = "familia"`: las familias creadas antes del cobro, o un colegio);
- la variable `PLAN_PILOTO=familia` está encendida (todos lo tienen);
- tiene una suscripción activa, o cancelada pero todavía vigente;
- tiene un código vigente.

**Las familias nuevas parten en «gratis».** La migración cambia el valor por defecto; las existentes no
cambian.

## Medio de pago (`BILLING_PROVIDER`)

| Valor | Cuándo | Qué hace |
|---|---|---|
| `simulado` | Por defecto fuera de producción | Página de pago falsa de la propia API: «Pagar (simulado)», sin dinero. **Nunca en producción**, aunque se pida (prueba unitaria). |
| `mercadopago` | Producción, con credenciales | Necesita `MP_ACCESS_TOKEN` y `MP_WEBHOOK_SECRET`. |
| `desactivado` | Por defecto en producción sin credenciales | El panel dice «los pagos estarán disponibles muy pronto»; el código sí funciona. |

## Código

- **Servidor:**
  - `server/src/billing/` (`plans.ts`, `provider.ts` con Mercado Pago por fetch y sin SDK, `service.ts`);
  - `server/src/routes/billing.ts`;
  - migración `20261128120000_suscripciones` (solo agrega: tablas `Subscription` y `PromoCode`, el
    código y el default `gratis`).
- **Cliente:**
  - `client/src/components/PlanPanel.tsx` (con `ConsentLock` y textos propios);
  - `endpoints.ts` e `i18n.ts`.

## Verificación

- Servidor 346 ✅, con 14 pruebas nuevas:
  - precios y descuento;
  - el código no distingue mayúsculas;
  - plan efectivo;
  - estados de Mercado Pago;
  - el cuerpo de la suscripción no lleva datos de tarjeta;
  - la firma del webhook, válida y falsa;
  - nunca simulado en producción;
  - de punta a punta: PIN exigido, código una vez, pago anual, un segundo pago rechazado, cancelación
    que conserva el período.
- Cliente 204 ✅: precios, PIN, pago, código, código usado y cancelación.
- **Navegador (390 px, local, pago simulado):**
  - el código da el plan hasta 30 días después;
  - el pago anual lo deja activo un año;
  - al cancelar, se conserva hasta el fin del período.

## Para cobrar de verdad (pendiente)

1. **Empresa con RUT** (por ejemplo SpA) y cuenta bancaria.
2. **Cuenta de Mercado Pago de la empresa** → Tus integraciones → crear aplicación («Suscripciones»):
   - credenciales de **prueba** primero, con usuarios de prueba de Mercado Pago, y luego de **producción**;
   - webhook en `https://app.eurekalatam.com/api/billing/webhook/mercadopago`, evento «Planes y
     suscripciones», con su clave secreta.
3. **En AWS:**
   - `MP_ACCESS_TOKEN` y `MP_WEBHOOK_SECRET` como secretos (igual que `VAPID_PRIVATE_KEY`);
   - `BILLING_PROVIDER=mercadopago`;
   - desplegar.
4. **Boletas electrónicas del SII** por cada pago (verlo con contador: Mercado Pago o un servicio externo).
5. **Términos de servicio** (precio, renovación automática, cómo cancelar) y política de privacidad, con
   la revisión legal.
6. **Probar de punta a punta** con las credenciales de prueba antes de activar las de producción.

**Ojo al desplegar esta versión a producción:**
- las familias nuevas quedarán en «gratis», y con el cobro desactivado solo podrán usar el código;
- si el piloto debe tenerlo todo, poner `PLAN_PILOTO=familia` hasta que el cobro esté listo.
