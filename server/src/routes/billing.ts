// Cobro del plan Familia (specs/033). Pagar y cancelar exigen el PIN de la familia: un niño nunca paga.
import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../auth/session.js";
import { requireFamilyUnlock } from "./family.js";
import { addDays, addMonths, normalizeCode, PERIOD_MONTHS, PRICES_CLP } from "../billing/plans.js";
import { billingProviderFromEnv, verifyMercadoPagoSignature } from "../billing/provider.js";
import { planFor, syncOne, syncSubscriptions } from "../billing/service.js";
import { webhookSecretMissing } from "../billing/webhookGuard.js";
import { apiUrl, appUrl } from "../notifications/job.js";

export const familyBillingRouter = Router();

async function statusFor(adultUserId: string) {
  const provider = billingProviderFromEnv();
  await syncSubscriptions(prisma, provider, adultUserId).catch((err) => console.error("[cobro] sincronizar:", String(err).slice(0, 200)));
  const subs = await prisma.subscription.findMany({ where: { adultUserId }, orderBy: { createdAt: "desc" } });
  const now = new Date();
  const current = subs.find((s) => (s.status === "activa" || s.status === "cancelada") && s.currentPeriodEnd && s.currentPeriodEnd > now) ?? null;
  return {
    plan: await planFor(prisma, adultUserId, now),
    subscription: current && { cycle: current.cycle, status: current.status, currentPeriodEnd: current.currentPeriodEnd, provider: current.provider },
    prices: PRICES_CLP,
    provider: provider.name,
  };
}

familyBillingRouter.get("/", requireAuth, async (req, res) => {
  res.json(await statusFor(req.session.adultUserId!));
});

const checkoutSchema = z.object({ cycle: z.enum(["mensual", "anual"]) });

familyBillingRouter.post("/checkout", requireAuth, requireFamilyUnlock, async (req, res) => {
  const parsed = checkoutSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_payload" });
    return;
  }
  const adultUserId = req.session.adultUserId!;
  const status = await statusFor(adultUserId);
  if (status.subscription && status.subscription.provider !== "codigo" && status.subscription.status === "activa") {
    res.status(409).json({ error: "already_active" });
    return;
  }
  const provider = billingProviderFromEnv();
  if (provider.name === "desactivado") {
    res.status(503).json({ error: "billing_disabled" });
    return;
  }
  const { cycle } = parsed.data;
  const adult = await prisma.adultUser.findUniqueOrThrow({ where: { id: adultUserId }, select: { email: true } });
  const sub = await prisma.subscription.create({ data: { adultUserId, cycle, provider: provider.name, amountClp: PRICES_CLP[cycle] } });
  try {
    const { url, providerRef } = await provider.createCheckout({
      subscriptionId: sub.id,
      cycle,
      amountClp: PRICES_CLP[cycle],
      payerEmail: adult.email,
      backUrl: `${appUrl()}/?pago=volver`,
      apiUrl: apiUrl(),
    });
    await prisma.subscription.update({ where: { id: sub.id }, data: { providerRef } });
    res.status(201).json({ url });
  } catch (err) {
    await prisma.subscription.delete({ where: { id: sub.id } });
    console.error("[cobro] crear pago:", String(err).slice(0, 300));
    res.status(502).json({ error: "checkout_failed" });
  }
});

const codeSchema = z.object({ code: z.string().min(1).max(64) });

familyBillingRouter.post("/code", requireAuth, requireFamilyUnlock, async (req, res) => {
  const parsed = codeSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_payload" });
    return;
  }
  const adultUserId = req.session.adultUserId!;
  const code = normalizeCode(parsed.data.code);
  const promo = await prisma.promoCode.findUnique({ where: { code } });
  const now = new Date();
  if (!promo || !promo.active || (promo.expiresAt && promo.expiresAt < now)) {
    res.status(404).json({ error: "code_invalid" });
    return;
  }
  if (promo.maxRedemptions !== null && (await prisma.subscription.count({ where: { promoCode: code } })) >= promo.maxRedemptions) {
    res.status(410).json({ error: "code_exhausted" });
    return;
  }
  const status = await statusFor(adultUserId);
  if (status.subscription && status.subscription.provider !== "codigo" && status.subscription.status === "activa") {
    res.status(409).json({ error: "already_active" });
    return;
  }
  try {
    await prisma.subscription.create({
      data: { adultUserId, cycle: "codigo", status: "activa", provider: "codigo", amountClp: 0, promoCode: code, currentPeriodEnd: addDays(now, promo.freeDays) },
    });
  } catch {
    // Clave única (adulto, código): ya lo canjeó.
    res.status(409).json({ error: "code_used" });
    return;
  }
  res.status(201).json(await statusFor(adultUserId));
});

familyBillingRouter.post("/cancel", requireAuth, requireFamilyUnlock, async (req, res) => {
  const adultUserId = req.session.adultUserId!;
  const sub = await prisma.subscription.findFirst({
    where: { adultUserId, status: "activa", provider: { in: ["mercadopago", "simulado"] } },
    orderBy: { createdAt: "desc" },
  });
  if (!sub) {
    res.status(404).json({ error: "no_active_subscription" });
    return;
  }
  const provider = billingProviderFromEnv();
  if (sub.provider === "mercadopago" && sub.providerRef) await provider.cancel(sub.providerRef);
  // Conserva el plan hasta el fin del período ya pagado.
  await prisma.subscription.update({ where: { id: sub.id }, data: { status: "cancelada", cancelledAt: new Date() } });
  res.json(await statusFor(adultUserId));
});

export const billingRouter = Router();

/** Aviso (webhook) de Mercado Pago. Siempre se vuelve a consultar el estado: el aviso solo dice «revisa». */
billingRouter.post("/webhook/mercadopago", async (req, res) => {
  const dataId = String(req.body?.data?.id ?? req.query["data.id"] ?? req.query.id ?? "");
  const type = String(req.body?.type ?? req.query.type ?? "");
  const secret = process.env.MP_WEBHOOK_SECRET;
  if (webhookSecretMissing(secret, process.env.NODE_ENV)) {
    console.error("[cobro] webhook rechazado: falta MP_WEBHOOK_SECRET en producción");
    res.status(503).json({ error: "webhook_not_configured" });
    return;
  }
  if (secret && !verifyMercadoPagoSignature({ secret, signature: req.get("x-signature"), requestId: req.get("x-request-id"), dataId })) {
    res.status(401).json({ error: "invalid_signature" });
    return;
  }
  if (dataId && type.startsWith("subscription_preapproval")) {
    const provider = billingProviderFromEnv();
    if (provider.name === "mercadopago") await syncOne(prisma, provider, dataId).catch((err) => console.error("[cobro] webhook:", String(err).slice(0, 200)));
  }
  res.status(200).json({ received: true });
});

// Página de pago SIMULADA (solo fuera de producción): para probar el flujo sin dinero.
const page = (body: string) =>
  `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pago simulado</title></head><body style="margin:0;background:#FBF3E3;font-family:Arial,sans-serif;color:#134A63"><div style="max-width:440px;margin:40px auto;padding:24px;background:#fff;border-radius:18px;text-align:center">${body}</div></body></html>`;

billingRouter.get("/simulado/:id", async (req, res) => {
  if (billingProviderFromEnv().name !== "simulado") {
    res.status(404).send("No disponible.");
    return;
  }
  const sub = await prisma.subscription.findUnique({ where: { id: String(req.params.id) } });
  if (!sub || sub.provider !== "simulado" || sub.status !== "pendiente") {
    res.status(404).type("html").send(page("<p>Este pago ya no está pendiente.</p>"));
    return;
  }
  // El formulario vuelve a la app, que en desarrollo está en otro puerto: la CSP debe permitir esa vuelta.
  res.setHeader("Content-Security-Policy", `default-src 'none'; style-src 'unsafe-inline'; form-action 'self' ${appUrl()}; base-uri 'none'; frame-ancestors 'none'`);
  res.type("html").send(
    page(`<p style="font-size:13px;color:#C9653F;font-weight:bold">PAGO SIMULADO · no se cobra nada</p>
<h1 style="font-size:22px">Eureka — Plan Familia ${sub.cycle}</h1>
<p style="font-size:28px;font-weight:bold">$${sub.amountClp.toLocaleString("es-CL")}${sub.cycle === "anual" ? " al año" : " al mes"}</p>
<form method="post" action="/api/billing/simulado/${sub.id}/pagar"><button style="font-size:18px;padding:12px 24px;border:0;border-radius:12px;background:#2BA6A4;color:#fff">Pagar (simulado)</button></form>
<p><a href="${appUrl()}/?pago=volver" style="color:#7A6650">Volver sin pagar</a></p>`),
  );
});

billingRouter.post("/simulado/:id/pagar", async (req, res) => {
  if (billingProviderFromEnv().name !== "simulado") {
    res.status(404).send("No disponible.");
    return;
  }
  const sub = await prisma.subscription.findUnique({ where: { id: String(req.params.id) } });
  if (sub && sub.provider === "simulado" && sub.status === "pendiente" && (sub.cycle === "mensual" || sub.cycle === "anual")) {
    await prisma.subscription.update({ where: { id: sub.id }, data: { status: "activa", currentPeriodEnd: addMonths(new Date(), PERIOD_MONTHS[sub.cycle]) } });
  }
  res.redirect(303, `${appUrl()}/?pago=volver`);
});
