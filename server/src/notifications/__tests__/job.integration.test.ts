import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "../../db/prisma.js";
import { runNotifications } from "../job.js";
import type { Email, Mailer } from "../mailer.js";
import type { PushPayload, PushSender } from "../push.js";

// 20:00 en Chile (verano, UTC−3) del 27-11-2026, y el mismo día a las 10:00 (antes de la hora de envío).
const EVENING = new Date("2026-11-27T23:00:00Z");
const MORNING = new Date("2026-11-27T13:00:00Z");
const daysAgo = (n: number) => new Date(EVENING.getTime() - n * 86_400_000);

function memoryMailer(): Mailer & { sent: Email[] } {
  const sent: Email[] = [];
  return { provider: "memoria", sent, send: async (e) => void sent.push(e) };
}

describe("avisos a la familia (specs/031)", () => {
  const tag = Date.now();
  let adultId: string;
  let activeChild: string;
  let idleChild: string;

  beforeAll(async () => {
    const adult = await prisma.adultUser.create({
      data: { email: `ficticio.avisos.${tag}@example.test`, passwordHash: "x", notifyDailyProgress: true, notifyInactivity: true },
    });
    adultId = adult.id;
    const exercise = await prisma.exercise.findFirstOrThrow({ where: { retired: false } });
    const mkChild = async (name: string, createdAt: Date) => {
      const consent = await prisma.consent.create({ data: { adultUserId: adultId, scope: "datos ficticios de prueba" } });
      return (await prisma.childProfile.create({ data: { adultUserId: adultId, consentId: consent.id, displayName: name, grade: 3, createdAt } })).id;
    };
    activeChild = await mkChild("Activa", daysAgo(30));
    idleChild = await mkChild("Quieta", daysAgo(30));
    const practice = async (childId: string, at: Date, n: number) => {
      const s = await prisma.session.create({ data: { childProfileId: childId, startedAt: at } });
      for (let i = 0; i < n; i++) await prisma.attempt.create({ data: { sessionId: s.id, exerciseId: exercise.id, isCorrect: i % 2 === 0, createdAt: at } });
      await prisma.starEvent.create({ data: { childProfileId: childId, reason: "practica", createdAt: at } });
    };
    await practice(activeChild, daysAgo(1), 4);
    await practice(activeChild, new Date(EVENING.getTime() - 3 * 3600_000), 6); // hoy, 17:00
    await practice(idleChild, daysAgo(6), 5); // última práctica hace 6 días
  });

  afterAll(async () => {
    const ids = [activeChild, idleChild];
    await prisma.notificationLog.deleteMany({ where: { adultUserId: adultId } });
    await prisma.pushSubscription.deleteMany({ where: { adultUserId: adultId } });
    await prisma.attempt.deleteMany({ where: { session: { childProfileId: { in: ids } } } });
    await prisma.starEvent.deleteMany({ where: { childProfileId: { in: ids } } });
    await prisma.session.deleteMany({ where: { childProfileId: { in: ids } } });
    await prisma.childProfile.deleteMany({ where: { id: { in: ids } } });
    await prisma.consent.deleteMany({ where: { adultUserId: adultId } });
    await prisma.adultUser.delete({ where: { id: adultId } });
  });

  it("antes de las 19:00 de Chile no manda nada", async () => {
    const mailer = memoryMailer();
    expect((await runNotifications(prisma, mailer, MORNING)).ran).toBe(false);
    expect(mailer.sent).toHaveLength(0);
  });

  it("manda el avance a quien practicó hoy y el aviso a quien lleva 5+ días sin practicar, una sola vez", async () => {
    const mailer = memoryMailer();
    const r = await runNotifications(prisma, mailer, EVENING);
    expect(r.sent).toBe(2);
    const daily = mailer.sent.find((e) => e.subject.includes("Activa"))!;
    expect(daily.subject).toBe("⭐ Activa practicó hoy en Eureka");
    expect(daily.text).toContain("6 preguntas · 3 aciertos");
    expect(daily.text).toMatch(/2 días seguidos/);
    const idle = mailer.sent.find((e) => e.subject.includes("Quieta"))!;
    expect(idle.text).toContain("Quieta lleva 6 días sin practicar");
    // Nadie recibe un aviso de inactividad si practicó hoy, ni el avance si no practicó.
    expect(mailer.sent.filter((e) => e.subject.includes("Activa"))).toHaveLength(1);

    // Otra vuelta del mismo día (u otra instancia del servidor): no se repite.
    const again = memoryMailer();
    expect((await runNotifications(prisma, again, new Date(EVENING.getTime() + 15 * 60_000))).sent).toBe(0);
    // Al día siguiente, la niña quieta no recibe otro aviso hasta volver a practicar.
    const nextDay = memoryMailer();
    await runNotifications(prisma, nextDay, new Date(EVENING.getTime() + 86_400_000));
    expect(nextDay.sent.filter((e) => e.subject.includes("Quieta"))).toHaveLength(0);
  });

  it("con el correo apagado, el aviso llega solo al celular; un celular que ya no existe se borra (specs/032)", async () => {
    await prisma.adultUser.update({ where: { id: adultId }, data: { notifyByEmail: false } });
    await prisma.pushSubscription.createMany({
      data: [
        { adultUserId: adultId, endpoint: `https://push.example/vivo-${tag}`, p256dh: "p", auth: "a" },
        { adultUserId: adultId, endpoint: `https://push.example/borrado-${tag}`, p256dh: "p", auth: "a" },
      ],
    });
    const pushed: Array<{ endpoint: string; payload: PushPayload }> = [];
    const push: PushSender = {
      provider: "memoria",
      publicKey: "clave",
      send: async (target, payload) => {
        pushed.push({ endpoint: target.endpoint, payload });
        return target.endpoint.includes("borrado") ? "gone" : "ok";
      },
    };
    // La niña activa vuelve a practicar 3 días después: aviso del día solo al celular.
    const later = new Date(EVENING.getTime() + 3 * 86_400_000);
    const s = await prisma.session.create({ data: { childProfileId: activeChild, startedAt: later } });
    const ex = await prisma.exercise.findFirstOrThrow({ where: { retired: false } });
    await prisma.attempt.create({ data: { sessionId: s.id, exerciseId: ex.id, isCorrect: true, createdAt: new Date(later.getTime() - 3600_000) } });
    const mailer = memoryMailer();
    await runNotifications(prisma, mailer, later, push);
    expect(mailer.sent).toHaveLength(0);
    const titles = pushed.map((p) => p.payload.title);
    expect(titles).toContain("⭐ Activa practicó hoy");
    expect(await prisma.pushSubscription.count({ where: { adultUserId: adultId } })).toBe(1);
    await prisma.pushSubscription.deleteMany({ where: { adultUserId: adultId } });
    await prisma.adultUser.update({ where: { id: adultId }, data: { notifyByEmail: true } });
  });

  it("con los avisos apagados no manda nada", async () => {
    await prisma.adultUser.update({ where: { id: adultId }, data: { notifyDailyProgress: false, notifyInactivity: false } });
    const mailer = memoryMailer();
    await runNotifications(prisma, mailer, new Date(EVENING.getTime() + 2 * 86_400_000));
    expect(mailer.sent).toHaveLength(0);
  });
});
