import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Server } from "node:http";
import { app } from "../../index.js";
import { prisma } from "../../db/prisma.js";

describe("Panel Eureka: solo administración, sin nombres de niños (specs/037)", () => {
  let server: Server;
  let baseUrl: string;
  let adminCookie: string;
  let familyCookie: string;
  let childId: string;
  const ts = Date.now();
  const adminEmail = `ficticia.admin.${ts}@example.test`;
  // Una familia «real» para las métricas: las de @example.test quedan fuera a propósito.
  const familyEmail = `ficticia.panel.${ts}@ficticio.invalid`;
  const password = "clave-de-prueba-segura";
  const previous = process.env.ADMIN_EMAILS;

  async function login(email: string) {
    await fetch(`${baseUrl}/api/auth/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const res = await fetch(`${baseUrl}/api/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    return res.headers.get("set-cookie")!.split(";")[0]!;
  }
  const get = (path: string, cookie: string) => fetch(`${baseUrl}${path}`, { headers: { Cookie: cookie } });

  beforeAll(async () => {
    process.env.ADMIN_EMAILS = ` ${adminEmail.toUpperCase()} , otra@ficticio.invalid`;
    await new Promise<void>((resolve) => {
      server = app.listen(0, () => resolve());
    });
    const address = server.address();
    baseUrl = `http://localhost:${typeof address === "object" && address ? address.port : 0}`;
    adminCookie = await login(adminEmail);
    familyCookie = await login(familyEmail);
    const post = (path: string, body: unknown) =>
      fetch(`${baseUrl}${path}`, { method: "POST", headers: { "Content-Type": "application/json", Cookie: familyCookie }, body: JSON.stringify(body) });
    const { id: consentId } = (await (await post("/api/consent", { scope: "ficticio de prueba" })).json()) as { id: string };
    childId = ((await (await post("/api/children", { consentId, displayName: "Nombre Secreto Ficticio", grade: 4 })).json()) as { id: string }).id;
    const skill = await prisma.mathSkill.findFirstOrThrow({ where: { grade: 4 } });
    const ex = await prisma.exercise.findFirstOrThrow({ where: { mathSkillId: skill.id } });
    const session = await prisma.session.create({ data: { childProfileId: childId, mathSkillId: skill.id, endedAt: new Date() } });
    await prisma.attempt.createMany({
      data: [
        { sessionId: session.id, exerciseId: ex.id, isCorrect: true, answerMode: "globos" },
        { sessionId: session.id, exerciseId: ex.id, isCorrect: false, answerMode: "globos" },
      ],
    });
  });

  afterAll(async () => {
    process.env.ADMIN_EMAILS = previous;
    const child = await prisma.childProfile.findUnique({ where: { id: childId } });
    if (child) {
      await prisma.attempt.deleteMany({ where: { session: { childProfileId: childId } } });
      await prisma.session.deleteMany({ where: { childProfileId: childId } });
      await prisma.childProfile.delete({ where: { id: childId } });
      await prisma.consent.delete({ where: { id: child.consentId } });
    }
    await prisma.adultUser.deleteMany({ where: { email: { in: [adminEmail, familyEmail] } } });
    await new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
  });

  it("sin sesión 401; una familia cualquiera 403", async () => {
    expect((await fetch(`${baseUrl}/api/admin/metrics`)).status).toBe(401);
    expect((await get("/api/admin/metrics", familyCookie)).status).toBe(403);
    expect((await get("/api/admin/export/ninos.csv", familyCookie)).status).toBe(403);
  });

  it("la cuenta de administración ve los números y su cuenta dice isAdmin", async () => {
    const me = (await (await get("/api/auth/me", adminCookie)).json()) as { adult?: { isAdmin: boolean }; isAdmin?: boolean };
    expect(me.adult?.isAdmin ?? me.isAdmin).toBe(true);
    const res = await get("/api/admin/metrics?dias=7", adminCookie);
    expect(res.status).toBe(200);
    const m = (await res.json()) as { summary: { children: number; answers: number }; daily: unknown[]; answerModes: Array<{ mode: string; answers: number }> };
    expect(m.daily).toHaveLength(7);
    expect(m.summary.children).toBeGreaterThanOrEqual(1);
    expect(m.answerModes.find((x) => x.mode === "globos")!.answers).toBeGreaterThanOrEqual(2);
    expect(JSON.stringify(m)).not.toContain("Nombre Secreto");
  });

  it("descarga CSV para Excel, sin nombres; tabla desconocida 404", async () => {
    const res = await get("/api/admin/export/ninos.csv", adminCookie);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/csv");
    expect(res.headers.get("content-disposition")).toMatch(/eureka-ninos-\d{4}-\d{2}-\d{2}\.csv/);
    const body = await res.text();
    expect(body).toContain("Niño ");
    expect(body).not.toContain("Nombre Secreto");
    expect(body).not.toContain(childId);
    expect((await get("/api/admin/export/diario.csv", adminCookie)).status).toBe(200);
    expect((await get("/api/admin/export/claves.csv", adminCookie)).status).toBe(404);
  });
});
