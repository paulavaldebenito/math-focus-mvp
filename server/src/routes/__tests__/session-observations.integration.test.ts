import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Server } from "node:http";
import { app } from "../../index.js";
import { prisma } from "../../db/prisma.js";

describe("Persistent session observations", () => {
  let server: Server;
  let base: string;
  let cookie: string;
  let childId: string;
  let sessionId: string;
  const email = `ficticio.observations.${Date.now()}@example.test`;
  const password = "clave-ficticia-observaciones";
  async function request(path: string, body?: object, method = "POST") {
    const response = await fetch(`${base}${path}`, {
      method, headers: { Cookie: cookie, "Content-Type": "application/json" },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const text = await response.text(); // Drain before another session mutation.
    return { status: response.status, data: text ? JSON.parse(text) : null };
  }
  beforeAll(async () => {
    await new Promise<void>((resolve) => { server = app.listen(0, () => resolve()); });
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Missing test server port");
    base = `http://localhost:${address.port}`;
    await request("/api/auth/register", { email, password });
    const login = await fetch(`${base}/api/auth/login`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }),
    });
    const sessionCookie = login.headers.get("set-cookie")?.split(";")[0];
    await login.text();
    if (!sessionCookie) throw new Error("Missing test login");
    cookie = sessionCookie;
    const consent = await request("/api/consent", { scope: "Datos ficticios de prueba" });
    const child = await request("/api/children", { consentId: consent.data.id, displayName: "Niño ficticio", grade: 1 });
    childId = child.data.id;
  });
  afterAll(async () => {
    if (childId) {
      const child = await prisma.childProfile.findUnique({ where: { id: childId } });
      await prisma.adaptiveDecision.deleteMany({ where: { session: { childProfileId: childId } } });
      await prisma.attempt.deleteMany({ where: { session: { childProfileId: childId } } });
      await prisma.starEvent.deleteMany({ where: { childProfileId: childId } });
      await prisma.session.deleteMany({ where: { childProfileId: childId } });
      await prisma.childProfile.deleteMany({ where: { id: childId } });
      if (child) await prisma.consent.delete({ where: { id: child.consentId } });
    }
    await prisma.adultUser.deleteMany({ where: { email } });
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });
  it("saves rapid incorrect responses and repeated hints without replacing answer errors", async () => {
    const started = await request(`/api/children/${childId}/sessions`);
    sessionId = started.data.sessionId;
    const exercise = await prisma.exercise.findFirst({ include: { options: true } });
    const wrong = exercise?.options.find((option) => !option.isCorrect);
    if (!exercise || !wrong) throw new Error("Missing seeded exercise");
    for (let i = 0; i < 3; i++) {
      const result = await request(`/api/sessions/${sessionId}/attempts`, {
        exerciseId: exercise.id, selectedOptionId: wrong.id, responseTimeMs: 2999, hintsUsed: i < 2 ? 1 : 0,
      });
      expect(result.status).toBe(201);
    }
    const rows = await prisma.sessionObservation.findMany({ where: { sessionId } });
    expect(rows.map((row) => row.code).sort()).toEqual(["respuesta_rapida", "solicitud_ayuda_repetida"]);
    expect(await prisma.attempt.count({ where: { sessionId, isCorrect: false, errorTypeId: wrong.errorTypeId } })).toBe(3);
  });
  it("records an unfinished practice once when starting another, not empty sessions", async () => {
    await request(`/api/children/${childId}/sessions`);
    await request(`/api/children/${childId}/sessions`);
    expect(await prisma.sessionObservation.count({ where: { sessionId, code: "abandono" } })).toBe(1);
    expect(await prisma.sessionObservation.count({ where: { session: { childProfileId: childId }, code: "abandono" } })).toBe(1);
  });
  it("requires the adult PIN and reads the saved signals without changing accuracy", async () => {
    expect((await request(`/api/children/${childId}/progress`, undefined, "GET")).status).toBe(403);
    expect((await request("/api/family/pin", { pin: "2468", password }, "PUT")).status).toBe(204);
    const progress = await request(`/api/children/${childId}/progress`, undefined, "GET");
    expect(progress.status).toBe(200);
    expect(progress.data.observations.counts).toEqual({ respuesta_rapida: 1, solicitud_ayuda_repetida: 1, abandono: 1 });
    expect(progress.data.totalAttempts).toBe(3);
    expect(progress.data.accuracy).toBe(0);
    expect((await request("/api/children/not-owned-child/progress", undefined, "GET")).status).toBe(404);
    const signedOut = await fetch(`${base}/api/children/${childId}/progress`);
    expect(signedOut.status).toBe(401);
    await signedOut.text();
  });
  it("does not mark a completed practice as unfinished", async () => {
    const started = await request(`/api/children/${childId}/sessions`);
    const id = started.data.sessionId as string;
    await request(`/api/sessions/${id}/complete`);
    await request(`/api/children/${childId}/sessions`);
    expect(await prisma.sessionObservation.count({ where: { sessionId: id, code: "abandono" } })).toBe(0);
  });
});