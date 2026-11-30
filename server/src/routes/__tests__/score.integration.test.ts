import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Server } from "node:http";
import { app } from "../../index.js";
import { prisma } from "../../db/prisma.js";

describe("premio de puntaje y tabla de campeones del propio niño (specs/035)", () => {
  let server: Server;
  let baseUrl: string;
  let cookie: string;
  let otherCookie: string;
  let childId: string;
  let skillId: string;
  const email = `ficticia.puntaje.${Date.now()}@example.test`;
  const otherEmail = `ficticia.puntaje.otra.${Date.now()}@example.test`;
  const password = "clave-de-prueba-segura";
  const json = (method: string, path: string, body?: unknown, as = cookie) =>
    fetch(`${baseUrl}${path}`, { method, headers: { "Content-Type": "application/json", Cookie: as }, body: body === undefined ? undefined : JSON.stringify(body) });

  async function login(e: string) {
    await fetch(`${baseUrl}/api/auth/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: e, password }) });
    const res = await fetch(`${baseUrl}/api/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: e, password }) });
    return res.headers.get("set-cookie")!.split(";")[0]!;
  }

  beforeAll(async () => {
    await new Promise<void>((resolve) => {
      server = app.listen(0, () => resolve());
    });
    const address = server.address();
    baseUrl = `http://localhost:${typeof address === "object" && address ? address.port : 0}`;
    cookie = await login(email);
    otherCookie = await login(otherEmail);
    const { id: consentId } = (await (await json("POST", "/api/consent", { scope: "ficticio de prueba" })).json()) as { id: string };
    childId = ((await (await json("POST", "/api/children", { consentId, displayName: "Niña ficticia", grade: 3 })).json()) as { id: string }).id;
    skillId = (await prisma.mathSkill.findFirstOrThrow({ where: { grade: 3, oaCode: "MA03 OA11" } })).id;
  });

  afterAll(async () => {
    const child = await prisma.childProfile.findUnique({ where: { id: childId } });
    if (child) {
      await prisma.scoreRecord.deleteMany({ where: { childProfileId: childId } });
      await prisma.adaptiveDecision.deleteMany({ where: { session: { childProfileId: childId } } });
      await prisma.attempt.deleteMany({ where: { session: { childProfileId: childId } } });
      await prisma.starEvent.deleteMany({ where: { childProfileId: childId } });
      await prisma.session.deleteMany({ where: { childProfileId: childId } });
      await prisma.childProfile.delete({ where: { id: childId } });
      await prisma.consent.delete({ where: { id: child.consentId } });
    }
    await prisma.adultUser.deleteMany({ where: { email: { in: [email, otherEmail] } } });
    await new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
  });

  /// Una práctica con `right` aciertos seguidos sin pistas, terminada.
  async function practice(right: number, finish = true) {
    const { sessionId } = (await (await json("POST", `/api/children/${childId}/sessions`, { mathSkillId: skillId })).json()) as { sessionId: string };
    const exercises = await prisma.exercise.findMany({ where: { mathSkillId: skillId }, take: Math.max(right, 1) });
    for (let i = 0; i < right; i++) {
      await prisma.attempt.create({ data: { sessionId, exerciseId: exercises[i]!.id, isCorrect: true } });
    }
    if (finish) expect((await json("POST", `/api/sessions/${sessionId}/complete`)).status).toBe(200);
    return sessionId;
  }

  it("solo al terminar; el puntaje lo calcula el servidor y repetir no cambia nada", async () => {
    const open = await practice(1, false);
    expect((await json("POST", `/api/sessions/${open}/score`)).status).toBe(409);

    const s = await practice(2);
    const r1 = (await (await json("POST", `/api/sessions/${s}/score`, { points: 99999 })).json()) as Record<string, unknown>;
    expect(r1).toMatchObject({ points: 325, place: 1, inTable: true, newRecord: true, firstGame: true, canSign: true });
    const r2 = (await (await json("POST", `/api/sessions/${s}/score`)).json()) as Record<string, unknown>;
    expect(r2.points).toBe(325);
    expect(await prisma.scoreRecord.count({ where: { sessionId: s } })).toBe(1);
  });

  it("firma su nombre una sola vez, limpio; otra familia no puede ver ni firmar", async () => {
    const s = await practice(3);
    await json("POST", `/api/sessions/${s}/score`);
    expect((await json("POST", `/api/sessions/${s}/score`, undefined, otherCookie)).status).toBe(404);
    expect((await json("POST", `/api/sessions/${s}/score/name`, { name: "HACKER" }, otherCookie)).status).toBe(404);
    expect((await json("POST", `/api/sessions/${s}/score/name`, { name: "!!!" })).status).toBe(400);
    const signed = (await (await json("POST", `/api/sessions/${s}/score/name`, { name: " sofía <b> " })).json()) as {
      name: string;
      table: Array<{ name: string | null; mine: boolean; place: number }>;
    };
    expect(signed.name).toBe("SOFÍA B");
    expect(signed.table[0]).toMatchObject({ place: 1, name: "SOFÍA B", mine: true });
    expect((await json("POST", `/api/sessions/${s}/score/name`, { name: "OTRO" })).status).toBe(409);
  });

  it("si no entra a la tabla de 5, no firma y sabe cuánto le faltó", async () => {
    for (let i = 0; i < 4; i++) {
      const s = await practice(4);
      await json("POST", `/api/sessions/${s}/score`);
    }
    const low = await practice(1);
    const r = (await (await json("POST", `/api/sessions/${low}/score`)).json()) as Record<string, unknown> & { table: unknown[] };
    expect(r).toMatchObject({ points: 150, inTable: false, canSign: false, newRecord: false });
    expect(r.table).toHaveLength(5);
    expect(r.pointsToTable).toBe(525 - 150 + 1); // la 5ª de la tabla tiene 525
    expect((await json("POST", `/api/sessions/${low}/score/name`, { name: "YO" })).status).toBe(409);
  });
});
