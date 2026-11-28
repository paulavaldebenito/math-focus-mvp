import { describe, expect, it } from "vitest";
import { dailyProgress, daysBetween, inactivityDue, localDayKey, localHour, streakEndingOn } from "../metrics.js";
import { dailyProgressEmail, inactivityEmail } from "../email.js";

describe("horario de Chile", () => {
  it("el día y la hora son los de Chile, no los de UTC", () => {
    // 2026-11-28 02:30 UTC = 2026-11-27 23:30 en Chile (verano, UTC−3).
    const d = new Date("2026-11-28T02:30:00Z");
    expect(localDayKey(d)).toBe("2026-11-27");
    expect(localHour(d)).toBe(23);
  });
});

describe("métricas del día", () => {
  it("racha de días seguidos que termina hoy", () => {
    expect(streakEndingOn(["2026-11-25", "2026-11-26", "2026-11-27"], "2026-11-27")).toBe(3);
    expect(streakEndingOn(["2026-11-24", "2026-11-26", "2026-11-27"], "2026-11-27")).toBe(2);
    expect(daysBetween("2026-11-22", "2026-11-27")).toBe(5);
  });

  it("lo destacado siempre es positivo: racha, precisión o esfuerzo (nunca un error)", () => {
    const base = { starsToday: 2, totalStars: 30, todayKey: "2026-11-27" };
    const tough = Array.from({ length: 6 }, (_, i) => ({ isCorrect: i < 2, skillName: "Fracciones" }));
    expect(dailyProgress({ ...base, attempts: tough, practiceDays: ["2026-11-27"] }).highlight).toBe("esfuerzo");
    const good = Array.from({ length: 6 }, (_, i) => ({ isCorrect: i < 5, skillName: "Fracciones" }));
    expect(dailyProgress({ ...base, attempts: good, practiceDays: ["2026-11-27"] }).highlight).toBe("precision");
    expect(dailyProgress({ ...base, attempts: tough, practiceDays: ["2026-11-25", "2026-11-26", "2026-11-27"] }).highlight).toBe("racha");
  });
});

describe("aviso de 5 días sin practicar", () => {
  it("llega al quinto día, y una sola vez por racha sin práctica", () => {
    expect(inactivityDue({ lastActivityKey: "2026-11-23", todayKey: "2026-11-27", lastNoticeKey: null })).toBeNull();
    expect(inactivityDue({ lastActivityKey: "2026-11-22", todayKey: "2026-11-27", lastNoticeKey: null })).toBe(5);
    // Ya se avisó después de su última práctica: no se repite.
    expect(inactivityDue({ lastActivityKey: "2026-11-22", todayKey: "2026-11-28", lastNoticeKey: "2026-11-27" })).toBeNull();
    // Volvió a practicar y otra vez lleva 5 días: se avisa de nuevo.
    expect(inactivityDue({ lastActivityKey: "2026-11-29", todayKey: "2026-12-04", lastNoticeKey: "2026-11-27" })).toBe(5);
  });
});

describe("correos", () => {
  const progress = { questions: 6, correct: 2, starsToday: 3, totalStars: 40, streak: 1, topics: ["Fracciones"], highlight: "esfuerzo" as const };

  it("el avance diario trae métricas, el enlace para dejar de recibir y un tono positivo", () => {
    const e = dailyProgressEmail({ to: "familia@example.test", childName: "Tomás", lang: "es", progress, appUrl: "https://app.example", unsubscribeUrl: "https://app.example/u?t=x" });
    expect(e.subject).toBe("⭐ Tomás practicó hoy en Eureka");
    expect(e.html).toContain("¡Tomás practicó 6 preguntas hoy!");
    expect(e.html).toContain("https://app.example/u?t=x");
    expect(e.text).toContain("6 preguntas · 2 aciertos");
    expect(e.html).not.toMatch(/error|fall[oó]|mal\b|incorrect/i);
  });

  it("no incluye emociones ni decisiones del motor", () => {
    const e = dailyProgressEmail({ to: "f@example.test", childName: "Ana", lang: "es", progress, appUrl: "x", unsubscribeUrl: "y" });
    expect(e.html).not.toMatch(/sinti[oó]|emoci|ánimo|nivel \d|regla/i);
  });

  it("el aviso de inactividad no culpa y propone practicar juntos", () => {
    const e = inactivityEmail({ to: "f@example.test", childName: "Ana", lang: "es", days: 5, lastTopic: "Sumar y restar", totalStars: 12, appUrl: "x", unsubscribeUrl: "y" });
    expect(e.html).toContain("Ana lleva 5 días sin practicar. ¡No pasa nada!");
    expect(e.html).toContain("Su última práctica fue de Sumar y restar.");
    expect(e.html).not.toMatch(/triste|abandon|olvid|culpa/i);
  });

  it("escapa el nombre (no se puede inyectar HTML)", () => {
    const e = dailyProgressEmail({ to: "f@example.test", childName: "<b>X</b>", lang: "es", progress, appUrl: "x", unsubscribeUrl: "y" });
    expect(e.html).not.toContain("<b>X</b>");
    expect(e.html).toContain("&lt;b&gt;X&lt;/b&gt;");
  });

  it("existe en inglés", () => {
    const e = dailyProgressEmail({ to: "f@example.test", childName: "Ana", lang: "en", progress, appUrl: "x", unsubscribeUrl: "y" });
    expect(e.subject).toBe("⭐ Ana practiced on Eureka today");
  });
});

describe("avisos en el celular (specs/032)", () => {
  it("son cortos, positivos y sin detalle sensible", async () => {
    const { dailyPush, inactivityPush } = await import("../push.js");
    const p = { questions: 6, correct: 5, starsToday: 3, totalStars: 40, streak: 1, topics: ["Fracciones"], highlight: "precision" as const };
    const d = dailyPush("Tomás", p, "es");
    expect(d.title).toBe("⭐ Tomás practicó hoy");
    expect(d.body).toBe("¡Acertó 5 de 6! Ganó ⭐ 3 hoy. Feliciten su esfuerzo.");
    expect(d.body.length).toBeLessThan(120);
    const i = inactivityPush("Ana", 5, "es");
    expect(i.body).toContain("Lleva 5 días sin practicar");
    expect(`${d.body} ${i.body}`).not.toMatch(/sinti[oó]|emoci|error|mal\b/i);
    expect(dailyPush("Ana", p, "en").title).toBe("⭐ Ana practiced today");
  });
});
