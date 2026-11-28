// Correos a la familia (specs/031): diseño Eureka, tono siempre positivo y poco detalle. No incluyen
// emociones ni decisiones del motor (eso queda dentro del panel, con contraseña): los correos se
// reenvían y se guardan en muchos lugares.
import type { DailyProgress } from "./metrics.js";
import type { Email } from "./mailer.js";

type Lang = "es" | "en";
const NAVY = "#134A63";
const TEAL = "#2BA6A4";
const CREAM = "#FBF3E3";
const YELLOW = "#F2B33D";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout(opts: { lang: Lang; title: string; body: string; cta: { label: string; url: string }; footer: string; unsubscribe: { label: string; url: string } }) {
  return `<!doctype html><html lang="${opts.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(opts.title)}</title></head>
<body style="margin:0;padding:0;background:${CREAM};font-family:'Comic Neue','Trebuchet MS',Arial,sans-serif;color:#3A2A1A">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM};padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:18px;overflow:hidden">
<tr><td style="background:${NAVY};padding:18px 24px;color:#ffffff;font-size:22px;font-weight:bold">Eureka</td></tr>
<tr><td style="padding:24px">
<h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:${NAVY}">${esc(opts.title)}</h1>
${opts.body}
<p style="margin:24px 0 0;text-align:center"><a href="${esc(opts.cta.url)}" style="display:inline-block;background:${TEAL};color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 24px;border-radius:12px">${esc(opts.cta.label)}</a></p>
</td></tr>
<tr><td style="padding:16px 24px;font-size:13px;line-height:1.5;color:#7A6650;background:#FAF6EE">${esc(opts.footer)}<br><a href="${esc(opts.unsubscribe.url)}" style="color:#7A6650">${esc(opts.unsubscribe.label)}</a></td></tr>
</table></td></tr></table></body></html>`;
}

function metric(value: string, label: string) {
  return `<td align="center" style="padding:10px 4px;background:${CREAM};border-radius:12px"><div style="font-size:22px;font-weight:bold;color:${NAVY}">${esc(value)}</div><div style="font-size:13px;color:#7A6650">${esc(label)}</div></td>`;
}

const T = {
  es: {
    dailySubject: (n: string) => `⭐ ${n} practicó hoy en Eureka`,
    racha: (n: string, d: number) => `¡${n} lleva ${d} días seguidos practicando!`,
    precision: (n: string, c: number, q: number) => `¡${n} acertó ${c} de ${q} preguntas hoy!`,
    esfuerzo: (n: string, q: number) => `¡${n} practicó ${q} ${q === 1 ? "pregunta" : "preguntas"} hoy!`,
    esfuerzoNote: "Cada práctica suma, también cuando hay preguntas difíciles: así se aprende.",
    questions: "preguntas", correct: "aciertos", stars: "estrellas hoy", streak: (d: number) => (d === 1 ? "día seguido" : "días seguidos"),
    total: (t: number) => `En total lleva ⭐ ${t} estrellas.`,
    topics: "Practicó:",
    idea: "Una idea: feliciten su esfuerzo, no solo los aciertos, y pregúntenle qué fue lo más entretenido.",
    seeProgress: "Ver su avance",
    footer: "Recibes este correo porque activaste los avisos en el panel de familia de Eureka.",
    unsubDaily: "Dejar de recibir el avance diario",
    inactSubject: (n: string) => `Una práctica de 5 minutos con ${n}`,
    inactTitle: (n: string) => `${n} te espera en Eureka`,
    inactBody: (n: string, d: number) => `${n} lleva ${d} días sin practicar. ¡No pasa nada! Una práctica dura unos 5 minutos y su mascota lo está esperando.`,
    inactLast: (topic: string) => `Su última práctica fue de ${topic}.`,
    inactStars: (t: number) => `Ya lleva ⭐ ${t} ${t === 1 ? "estrella" : "estrellas"}: ¡vamos por más!`,
    inactIdea: "Una idea: practiquen juntos hoy. Que elija el juego (globos, ruleta, laberinto o escalera) y ustedes acompañen.",
    practiceNow: "Practicar ahora",
    unsubInact: "Dejar de recibir avisos cuando no practica",
  },
  en: {
    dailySubject: (n: string) => `⭐ ${n} practiced on Eureka today`,
    racha: (n: string, d: number) => `${n} has practiced ${d} days in a row!`,
    precision: (n: string, c: number, q: number) => `${n} got ${c} of ${q} questions right today!`,
    esfuerzo: (n: string, q: number) => `${n} practiced ${q} ${q === 1 ? "question" : "questions"} today!`,
    esfuerzoNote: "Every practice counts, even when questions are hard: that's how we learn.",
    questions: "questions", correct: "correct", stars: "stars today", streak: (d: number) => (d === 1 ? "day in a row" : "days in a row"),
    total: (t: number) => `In total: ⭐ ${t} stars.`,
    topics: "Practiced:",
    idea: "An idea: praise the effort, not just the right answers, and ask what was most fun.",
    seeProgress: "See progress",
    footer: "You get this email because you turned on notifications in the Eureka family space.",
    unsubDaily: "Stop daily progress emails",
    inactSubject: (n: string) => `A 5-minute practice with ${n}`,
    inactTitle: (n: string) => `${n} is waiting for you on Eureka`,
    inactBody: (n: string, d: number) => `${n} hasn't practiced for ${d} days. That's okay! A practice takes about 5 minutes and their pet is waiting.`,
    inactLast: (topic: string) => `Their last practice was on ${topic}.`,
    inactStars: (t: number) => `They already have ⭐ ${t} ${t === 1 ? "star" : "stars"}: let's go for more!`,
    inactIdea: "An idea: practice together today. Let them pick the game (balloons, wheel, maze or climb) while you join in.",
    practiceNow: "Practice now",
    unsubInact: "Stop emails when they don't practice",
  },
} as const;

export function dailyProgressEmail(o: { to: string; childName: string; lang: Lang; progress: DailyProgress; appUrl: string; unsubscribeUrl: string }): Email {
  const t = T[o.lang];
  const p = o.progress;
  const name = o.childName;
  const title = p.highlight === "racha" ? t.racha(name, p.streak) : p.highlight === "precision" ? t.precision(name, p.correct, p.questions) : t.esfuerzo(name, p.questions);
  const body = `
${p.highlight === "esfuerzo" ? `<p style="margin:0 0 16px;font-size:16px;line-height:1.5">${esc(t.esfuerzoNote)}</p>` : ""}
<table role="presentation" width="100%" cellpadding="0" cellspacing="6"><tr>
${metric(String(p.questions), t.questions)}${metric(`${p.correct}`, t.correct)}${metric(`⭐ ${p.starsToday}`, t.stars)}${metric(`🔥 ${p.streak}`, t.streak(p.streak))}
</tr></table>
<p style="margin:16px 0 0;font-size:16px;line-height:1.5">${esc(t.total(p.totalStars))}</p>
${p.topics.length ? `<p style="margin:8px 0 0;font-size:16px;line-height:1.5"><b>${esc(t.topics)}</b> ${esc(p.topics.join(", "))}</p>` : ""}
<p style="margin:16px 0 0;padding:12px 14px;background:#FFF5DA;border-left:4px solid ${YELLOW};border-radius:8px;font-size:15px;line-height:1.5">💡 ${esc(t.idea)}</p>`;
  const text = [title, p.highlight === "esfuerzo" ? t.esfuerzoNote : "", `${p.questions} ${t.questions} · ${p.correct} ${t.correct} · ${p.starsToday} ${t.stars} · ${p.streak} ${t.streak(p.streak)}`, t.total(p.totalStars), p.topics.length ? `${t.topics} ${p.topics.join(", ")}` : "", t.idea, `${t.seeProgress}: ${o.appUrl}`, "", t.footer, `${t.unsubDaily}: ${o.unsubscribeUrl}`].filter(Boolean).join("\n");
  return {
    to: o.to,
    subject: t.dailySubject(name),
    html: layout({ lang: o.lang, title, body, cta: { label: t.seeProgress, url: o.appUrl }, footer: t.footer, unsubscribe: { label: t.unsubDaily, url: o.unsubscribeUrl } }),
    text,
  };
}

export function inactivityEmail(o: { to: string; childName: string; lang: Lang; days: number; lastTopic: string | null; totalStars: number; appUrl: string; unsubscribeUrl: string }): Email {
  const t = T[o.lang];
  const title = t.inactTitle(o.childName);
  const lines = [t.inactBody(o.childName, o.days), o.lastTopic ? t.inactLast(o.lastTopic) : null, o.totalStars > 0 ? t.inactStars(o.totalStars) : null].filter((x): x is string => Boolean(x));
  const body = `${lines.map((l) => `<p style="margin:0 0 12px;font-size:16px;line-height:1.5">${esc(l)}</p>`).join("")}
<p style="margin:16px 0 0;padding:12px 14px;background:#FFF5DA;border-left:4px solid ${YELLOW};border-radius:8px;font-size:15px;line-height:1.5">💡 ${esc(t.inactIdea)}</p>`;
  return {
    to: o.to,
    subject: t.inactSubject(o.childName),
    html: layout({ lang: o.lang, title, body, cta: { label: t.practiceNow, url: o.appUrl }, footer: t.footer, unsubscribe: { label: t.unsubInact, url: o.unsubscribeUrl } }),
    text: [title, ...lines, t.inactIdea, `${t.practiceNow}: ${o.appUrl}`, "", t.footer, `${t.unsubInact}: ${o.unsubscribeUrl}`].join("\n"),
  };
}
