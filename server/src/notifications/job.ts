// Avisos a la familia (specs/031): qué toca mandar hoy y a quién. Corre en el servidor cada 15 minutos
// (ver startNotificationScheduler); desde las SEND_HOUR de Chile manda:
// - el avance del día, a las familias con notifyDailyProgress cuyo niño practicó hoy;
// - un aviso amable, a las familias con notifyInactivity cuyo niño lleva INACTIVITY_DAYS sin practicar
//   (una sola vez por racha sin práctica: el siguiente aviso solo llega después de volver a practicar).
// Antes de enviar se «reclama» el aviso con una fila única (niño, tipo, día): nunca sale dos veces,
// aunque haya varias instancias del servidor.
import { randomBytes } from "node:crypto";
import type { PrismaClient } from "../generated/prisma/client.js";
import { dailyProgress, inactivityDue, localDayKey, localHour, REVIEW_HOUR, SEND_HOUR } from "./metrics.js";
import { dailyProgressEmail, inactivityEmail } from "./email.js";
import type { Email, Mailer } from "./mailer.js";
import { dailyPush, inactivityPush, reviewPush, type PushPayload, type PushSender } from "./push.js";

export type NotificationKind = "progreso_diario" | "sin_practicar" | "repaso_diario";

export function appUrl(env: NodeJS.ProcessEnv = process.env): string {
  return env.APP_URL ?? env.CLIENT_ORIGIN ?? "http://localhost:5173";
}
/** Dirección pública de la API (en producción, el mismo dominio de la app). */
export function apiUrl(env: NodeJS.ProcessEnv = process.env): string {
  return env.API_PUBLIC_URL ?? (env.NODE_ENV === "production" ? appUrl(env) : `http://localhost:${env.PORT ?? 4100}`);
}

export async function ensureNotificationToken(prisma: PrismaClient, adultUserId: string): Promise<string> {
  const adult = await prisma.adultUser.findUniqueOrThrow({ where: { id: adultUserId }, select: { notificationToken: true } });
  if (adult.notificationToken) return adult.notificationToken;
  const token = randomBytes(24).toString("base64url");
  await prisma.adultUser.update({ where: { id: adultUserId }, data: { notificationToken: token } });
  return token;
}

function unsubscribeUrl(token: string, kind: NotificationKind) {
  return `${apiUrl()}/api/notifications/unsubscribe?token=${encodeURIComponent(token)}&kind=${kind}`;
}

type Child = { id: string; displayName: string; language: string; createdAt: Date };
const lang = (l: string) => (l === "en" ? "en" : "es");

/** Intentos de práctica del niño (sin diagnóstico ni rondas de detectar el error), recientes primero. */
async function practiceAttempts(prisma: PrismaClient, childId: string, since: Date) {
  return prisma.attempt.findMany({
    where: { session: { childProfileId: childId, kind: "practica" }, isSpotError: false, createdAt: { gte: since } },
    select: { createdAt: true, isCorrect: true, exercise: { select: { mathSkill: { select: { name: true, nameEn: true } } } } },
    orderBy: { createdAt: "desc" },
  });
}

/** Un aviso listo para salir por cada canal: el correo y el texto corto del celular. */
export interface Notice {
  /** null = aviso solo para el celular (repaso diario). */
  email: Email | null;
  push: PushPayload;
}

/** Correo del avance de un día (AAAA-MM-DD en Chile), o null si ese día no practicó. */
export async function buildDailyEmail(prisma: PrismaClient, to: string, token: string, child: Child, dayKey: string): Promise<Email | null> {
  return (await buildDailyNotice(prisma, to, token, child, dayKey))?.email ?? null;
}

/** Aviso del avance de un día (correo y celular), o null si ese día no practicó. */
export async function buildDailyNotice(prisma: PrismaClient, to: string, token: string, child: Child, dayKey: string): Promise<Notice | null> {
  const since = new Date(Date.parse(`${dayKey}T00:00:00Z`) - 60 * 86_400_000);
  const attempts = await practiceAttempts(prisma, child.id, since);
  const l = lang(child.language);
  const today = attempts.filter((a) => localDayKey(a.createdAt) === dayKey);
  if (today.length === 0) return null;
  const stars = await prisma.starEvent.findMany({ where: { childProfileId: child.id }, select: { createdAt: true } });
  const progress = dailyProgress({
    attempts: today.map((a) => ({ isCorrect: a.isCorrect, skillName: (l === "en" && a.exercise.mathSkill.nameEn) || a.exercise.mathSkill.name })),
    starsToday: stars.filter((s) => localDayKey(s.createdAt) === dayKey).length,
    totalStars: stars.length,
    practiceDays: [...new Set(attempts.map((a) => localDayKey(a.createdAt)))],
    todayKey: dayKey,
  });
  return {
    email: dailyProgressEmail({ to, childName: child.displayName, lang: l, progress, appUrl: appUrl(), unsubscribeUrl: unsubscribeUrl(token, "progreso_diario") }),
    push: dailyPush(child.displayName, progress, l),
  };
}

/** Correo de inactividad para hoy, o null si no corresponde. `force` lo arma igual (vista previa). */
export async function buildInactivityEmail(prisma: PrismaClient, to: string, token: string, child: Child, todayKey: string, force = false): Promise<Email | null> {
  return (await buildInactivityNotice(prisma, to, token, child, todayKey, force))?.email ?? null;
}

/** Aviso de inactividad (correo y celular) para hoy, o null si no corresponde. */
export async function buildInactivityNotice(prisma: PrismaClient, to: string, token: string, child: Child, todayKey: string, force = false): Promise<Notice | null> {
  const last = await prisma.attempt.findFirst({
    where: { session: { childProfileId: child.id, kind: "practica" } },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true, exercise: { select: { mathSkill: { select: { name: true, nameEn: true } } } } },
  });
  const lastNotice = await prisma.notificationLog.findFirst({
    where: { childProfileId: child.id, kind: "sin_practicar" },
    orderBy: { dayKey: "desc" },
    select: { dayKey: true },
  });
  const lastActivityKey = localDayKey(last?.createdAt ?? child.createdAt);
  const due = inactivityDue({ lastActivityKey, todayKey, lastNoticeKey: lastNotice?.dayKey ?? null });
  if (due === null && !force) return null;
  const l = lang(child.language);
  const totalStars = await prisma.starEvent.count({ where: { childProfileId: child.id } });
  const lastTopic = last ? (l === "en" && last.exercise.mathSkill.nameEn) || last.exercise.mathSkill.name : null;
  return {
    email: inactivityEmail({ to, childName: child.displayName, lang: l, days: due ?? 5, lastTopic, totalStars, appUrl: appUrl(), unsubscribeUrl: unsubscribeUrl(token, "sin_practicar") }),
    push: inactivityPush(child.displayName, due ?? 5, l),
  };
}

const noPush: PushSender = { provider: "desactivado", publicKey: null, send: async () => "ok" };

/** Manda un aviso al celular de la familia (todos sus dispositivos). Borra los que ya no existen. */
export async function sendPushToAdult(prisma: PrismaClient, push: PushSender, adultUserId: string, payload: PushPayload): Promise<number> {
  if (!push.publicKey) return 0;
  const subs = await prisma.pushSubscription.findMany({ where: { adultUserId } });
  let delivered = 0;
  for (const sub of subs) {
    try {
      if ((await push.send(sub, payload)) === "gone") await prisma.pushSubscription.delete({ where: { id: sub.id } });
      else delivered += 1;
    } catch (err) {
      console.error("[avisos] celular:", String(err).slice(0, 200));
    }
  }
  return delivered;
}

export interface RunReport {
  ran: boolean;
  sent: number;
  failed: number;
  skipped: number;
}

export async function runNotifications(prisma: PrismaClient, mailer: Mailer, now: Date = new Date(), push: PushSender = noPush): Promise<RunReport> {
  const report: RunReport = { ran: false, sent: 0, failed: 0, skipped: 0 };
  const hour = localHour(now);
  if (hour < Math.min(SEND_HOUR, REVIEW_HOUR)) return report;
  const familyHour = hour >= SEND_HOUR;
  report.ran = true;
  const todayKey = localDayKey(now);
  const adults = await prisma.adultUser.findMany({
    where: { OR: [{ notifyDailyProgress: true }, { notifyInactivity: true }, { notifyReview: true }] },
    select: {
      id: true,
      email: true,
      notifyDailyProgress: true,
      notifyInactivity: true,
      notifyReview: true,
      notifyByEmail: true,
      _count: { select: { pushSubscriptions: true } },
      children: { select: { id: true, displayName: true, language: true, createdAt: true } },
    },
  });
  for (const adult of adults) {
    // Canales: correo (si lo quiere) y celular (si activó alguno y el envío está configurado).
    const byPush = Boolean(push.publicKey) && adult._count.pushSubscriptions > 0;
    if (!adult.notifyByEmail && !byPush) continue;
    const token = await ensureNotificationToken(prisma, adult.id);
    for (const child of adult.children) {
      const jobs: Array<[NotificationKind, () => Promise<Notice | null>]> = [];
      if (familyHour && adult.notifyDailyProgress) jobs.push(["progreso_diario", () => buildDailyNotice(prisma, adult.email, token, child, todayKey)]);
      if (familyHour && adult.notifyInactivity) jobs.push(["sin_practicar", () => buildInactivityNotice(prisma, adult.email, token, child, todayKey)]);
      // Repaso: solo al celular, todos los días a REVIEW_HOUR, haya practicado o no.
      if (adult.notifyReview && byPush) jobs.push(["repaso_diario", async () => ({ email: null, push: reviewPush(child.displayName, lang(child.language)) })]);
      for (const [kind, build] of jobs) {
        const notice = await build();
        if (!notice) continue;
        const viaEmail = adult.notifyByEmail && notice.email !== null;
        // Reclamo atómico: si otra instancia (u otra vuelta) ya lo reclamó, no se manda de nuevo.
        let logId: string;
        try {
          const provider = [viaEmail ? mailer.provider : null, byPush ? push.provider : null].filter(Boolean).join("+");
          logId = (await prisma.notificationLog.create({ data: { adultUserId: adult.id, childProfileId: child.id, kind, dayKey: todayKey, provider } })).id;
        } catch {
          report.skipped += 1;
          continue;
        }
        try {
          if (viaEmail && notice.email) await mailer.send(notice.email);
          if (byPush) await sendPushToAdult(prisma, push, adult.id, notice.push);
          await prisma.notificationLog.update({ where: { id: logId }, data: { status: "enviado" } });
          report.sent += 1;
        } catch (err) {
          await prisma.notificationLog.update({ where: { id: logId }, data: { status: "error", error: String(err).slice(0, 500) } });
          report.failed += 1;
        }
      }
    }
  }
  return report;
}

/** Revisa cada 15 minutos. Devuelve una función para detenerlo (apagado ordenado). */
export function startNotificationScheduler(prisma: PrismaClient, mailer: Mailer, push: PushSender = noPush, everyMs = 15 * 60 * 1000): () => void {
  let running = false;
  const tick = async () => {
    if (running) return;
    running = true;
    try {
      const r = await runNotifications(prisma, mailer, new Date(), push);
      if (r.sent || r.failed) console.log(`[avisos] enviados ${r.sent}, con error ${r.failed}`);
    } catch (err) {
      console.error("[avisos] la revisión falló:", err);
    } finally {
      running = false;
    }
  };
  const id = setInterval(() => void tick(), everyMs);
  id.unref();
  void tick();
  return () => clearInterval(id);
}
