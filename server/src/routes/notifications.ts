// Avisos por correo a la familia (specs/031): preferencias, vista previa y «dejar de recibir».
import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../auth/session.js";
import { getOwnedChild } from "./childAccess.js";
import { buildDailyEmail, buildInactivityEmail, ensureNotificationToken } from "../notifications/job.js";
import { localDayKey } from "../notifications/metrics.js";
import { mailerFromEnv } from "../notifications/mailer.js";
import { pushSenderFromEnv } from "../notifications/push.js";
import { sendPushToAdult } from "../notifications/job.js";

export const familyNotificationsRouter = Router();

const PREFS = { email: true, notifyDailyProgress: true, notifyInactivity: true, notifyReview: true, notifyByEmail: true, _count: { select: { pushSubscriptions: true } } } as const;
type PrefsRow = { email: string; notifyDailyProgress: boolean; notifyInactivity: boolean; notifyReview: boolean; notifyByEmail: boolean; _count: { pushSubscriptions: number } };
const prefsJson = ({ _count, ...rest }: PrefsRow) => ({
  ...rest,
  pushDevices: _count.pushSubscriptions,
  provider: mailerFromEnv().provider,
  // Clave pública para que el celular se suscriba; null = avisos al celular no configurados.
  pushPublicKey: pushSenderFromEnv().publicKey,
});

familyNotificationsRouter.get("/", requireAuth, async (req, res) => {
  res.json(prefsJson(await prisma.adultUser.findUniqueOrThrow({ where: { id: req.session.adultUserId! }, select: PREFS })));
});

const prefsSchema = z.object({ notifyDailyProgress: z.boolean().optional(), notifyInactivity: z.boolean().optional(), notifyReview: z.boolean().optional(), notifyByEmail: z.boolean().optional() }).strict();

familyNotificationsRouter.patch("/", requireAuth, async (req, res) => {
  const parsed = prefsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_payload" });
    return;
  }
  const adult = await prisma.adultUser.update({ where: { id: req.session.adultUserId! }, data: parsed.data, select: PREFS });
  await ensureNotificationToken(prisma, req.session.adultUserId!);
  res.json(prefsJson(adult));
});

// Avisos en el celular (specs/032): el navegador del celular manda su suscripción de Web Push.
const subscriptionSchema = z.object({
  endpoint: z.string().url().startsWith("https://"),
  keys: z.object({ p256dh: z.string().min(1).max(200), auth: z.string().min(1).max(100) }),
});

familyNotificationsRouter.post("/push", requireAuth, async (req, res) => {
  const parsed = subscriptionSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_subscription" });
    return;
  }
  const { endpoint, keys } = parsed.data;
  const adultUserId = req.session.adultUserId!;
  // Un celular es de una sola cuenta: si otra cuenta lo usaba en este navegador, pasa a esta.
  await prisma.pushSubscription.upsert({
    where: { endpoint },
    create: { adultUserId, endpoint, p256dh: keys.p256dh, auth: keys.auth },
    update: { adultUserId, p256dh: keys.p256dh, auth: keys.auth },
  });
  res.status(201).json(prefsJson(await prisma.adultUser.findUniqueOrThrow({ where: { id: adultUserId }, select: PREFS })));
});

familyNotificationsRouter.delete("/push", requireAuth, async (req, res) => {
  const endpoint = typeof req.body?.endpoint === "string" ? req.body.endpoint : "";
  await prisma.pushSubscription.deleteMany({ where: { endpoint, adultUserId: req.session.adultUserId! } });
  res.json(prefsJson(await prisma.adultUser.findUniqueOrThrow({ where: { id: req.session.adultUserId! }, select: PREFS })));
});

/** Aviso de prueba a los celulares de la familia, para confirmar que llegan. */
familyNotificationsRouter.post("/push/test", requireAuth, async (req, res) => {
  const delivered = await sendPushToAdult(prisma, pushSenderFromEnv(), req.session.adultUserId!, {
    title: "🔔 Así llegarán los avisos de Eureka",
    body: "El avance de cada día de práctica y un recordatorio si pasan 5 días sin practicar.",
    url: "/",
    tag: "prueba",
  });
  res.json({ delivered });
});

/** Vista previa del correo con los datos reales del niño (el último día que practicó). */
familyNotificationsRouter.get("/preview", requireAuth, async (req, res) => {
  const child = await getOwnedChild(String(req.query.childId ?? ""), req.session.adultUserId!);
  if (!child) {
    res.status(404).send("Niño no encontrado.");
    return;
  }
  const adult = await prisma.adultUser.findUniqueOrThrow({ where: { id: req.session.adultUserId! }, select: { email: true } });
  const token = await ensureNotificationToken(prisma, req.session.adultUserId!);
  let email;
  if (req.query.kind === "sin_practicar") {
    email = await buildInactivityEmail(prisma, adult.email, token, child, localDayKey(new Date()), true);
  } else {
    const last = await prisma.attempt.findFirst({
      where: { session: { childProfileId: child.id, kind: "practica" }, isSpotError: false },
      orderBy: { createdAt: "desc" },
      select: { createdAt: true },
    });
    email = last ? await buildDailyEmail(prisma, adult.email, token, child, localDayKey(last.createdAt)) : null;
  }
  if (!email) {
    res.status(200).type("html").send("<p style=\"font-family:sans-serif;padding:24px\">Todavía no hay una práctica para mostrar el ejemplo. Vuelve después de la primera práctica.</p>");
    return;
  }
  res.status(200).type("html").send(email.html);
});

export const notificationsUnsubscribeRouter = Router();

/** Enlace de cada correo: apaga ese tipo de aviso sin iniciar sesión (solo con el token del correo). */
notificationsUnsubscribeRouter.get("/unsubscribe", async (req, res) => {
  const token = typeof req.query.token === "string" ? req.query.token : "";
  const kind = req.query.kind === "sin_practicar" ? "sin_practicar" : "progreso_diario";
  const adult = token ? await prisma.adultUser.findUnique({ where: { notificationToken: token }, select: { id: true } }) : null;
  const page = (msg: string) =>
    `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Eureka</title></head><body style="margin:0;background:#FBF3E3;font-family:Arial,sans-serif;color:#134A63"><div style="max-width:480px;margin:48px auto;padding:24px;background:#fff;border-radius:18px;text-align:center"><h1 style="font-size:22px">Eureka</h1><p style="font-size:16px;line-height:1.5">${msg}</p></div></body></html>`;
  if (!adult) {
    res.status(404).type("html").send(page("Este enlace ya no es válido. Puedes cambiar los avisos desde el panel de familia."));
    return;
  }
  await prisma.adultUser.update({ where: { id: adult.id }, data: kind === "sin_practicar" ? { notifyInactivity: false } : { notifyDailyProgress: false } });
  res
    .status(200)
    .type("html")
    .send(page(kind === "sin_practicar" ? "Listo: ya no recibirás avisos cuando no practique. Puedes volver a activarlos en el panel de familia." : "Listo: ya no recibirás el avance diario. Puedes volver a activarlo en el panel de familia."));
});
