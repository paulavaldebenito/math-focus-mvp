// Avisos en el celular con Web Push (specs/032). Funciona en Android (Chrome) y en iPhone con iOS 16.4+
// si la familia agregó Eureka a la pantalla de inicio. Textos cortos y sin detalle sensible: se ven en
// la pantalla bloqueada.
import webpush from "web-push";
import type { DailyProgress } from "./metrics.js";

export interface PushPayload {
  title: string;
  body: string;
  /** Adónde lleva el toque en la notificación (ruta de la app). */
  url: string;
  /** Agrupa: un aviso nuevo del mismo tipo reemplaza al anterior en vez de acumularse. */
  tag: string;
}

export interface PushTarget {
  endpoint: string;
  p256dh: string;
  auth: string;
}

export interface PushSender {
  provider: string;
  publicKey: string | null;
  /** "ok", o "gone" si el celular ya no existe (se borra la suscripción). */
  send(target: PushTarget, payload: PushPayload): Promise<"ok" | "gone">;
}

export function pushSenderFromEnv(env: NodeJS.ProcessEnv = process.env): PushSender {
  const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT } = env;
  if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) {
    return { provider: "desactivado", publicKey: null, send: async () => "ok" };
  }
  webpush.setVapidDetails(VAPID_SUBJECT ?? "mailto:contacto@eurekalatam.com", VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
  return {
    provider: "webpush",
    publicKey: VAPID_PUBLIC_KEY,
    async send(target, payload) {
      try {
        await webpush.sendNotification({ endpoint: target.endpoint, keys: { p256dh: target.p256dh, auth: target.auth } }, JSON.stringify(payload), {
          TTL: 12 * 3600,
        });
        return "ok";
      } catch (err) {
        const status = (err as { statusCode?: number }).statusCode;
        if (status === 404 || status === 410) return "gone";
        throw err;
      }
    },
  };
}

type Lang = "es" | "en";

export function dailyPush(name: string, p: DailyProgress, lang: Lang): PushPayload {
  const es = lang === "es";
  const title = es ? `⭐ ${name} practicó hoy` : `⭐ ${name} practiced today`;
  const lead =
    p.highlight === "racha"
      ? es
        ? `¡${p.streak} días seguidos practicando!`
        : `${p.streak} days in a row!`
      : p.highlight === "precision"
        ? es
          ? `¡Acertó ${p.correct} de ${p.questions}!`
          : `${p.correct} of ${p.questions} right!`
        : es
          ? `¡Practicó ${p.questions} ${p.questions === 1 ? "pregunta" : "preguntas"}!`
          : `Practiced ${p.questions} ${p.questions === 1 ? "question" : "questions"}!`;
  const tail = es ? `Ganó ⭐ ${p.starsToday} hoy. Feliciten su esfuerzo.` : `Earned ⭐ ${p.starsToday} today. Praise the effort.`;
  return { title, body: `${lead} ${tail}`, url: "/", tag: "progreso_diario" };
}

/** Recordatorio diario de repaso: texto amable y corto, sin datos de desempeño (se ve en la pantalla bloqueada). */
export function reviewPush(name: string, lang: Lang): PushPayload {
  return lang === "es"
    ? { title: `📚 Hora de repasar con ${name}`, body: "5 minutos de Eureka hoy ayudan a recordar lo aprendido. ¿Lo hacen juntos?", url: "/", tag: "repaso_diario" }
    : { title: `📚 Review time with ${name}`, body: "5 minutes of Eureka today helps remember what was learned. Do it together?", url: "/", tag: "repaso_diario" };
}

export function inactivityPush(name: string, days: number, lang: Lang): PushPayload {
  return lang === "es"
    ? { title: `${name} te espera en Eureka`, body: `Lleva ${days} días sin practicar. Una práctica dura 5 minutos: ¿la hacen juntos hoy?`, url: "/", tag: "sin_practicar" }
    : { title: `${name} is waiting on Eureka`, body: `${days} days without practice. A practice takes 5 minutes: do one together today?`, url: "/", tag: "sin_practicar" };
}
