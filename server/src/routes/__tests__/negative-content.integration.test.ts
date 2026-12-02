import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Server } from "node:http";
import { app } from "../../index.js";
import { prisma } from "../../db/prisma.js";

describe("Contenido nuevo de negativos en el mapa y la práctica", () => {
  let server: Server;
  let baseUrl: string;
  let cookie: string;
  let childId: string;
  const email = `ficticio.negativos.${Date.now()}@example.test`;

  beforeAll(async () => {
    await new Promise<void>((resolve) => { server = app.listen(0, () => resolve()); });
    const address = server.address();
    baseUrl = `http://localhost:${typeof address === "object" && address ? address.port : 0}`;
    await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: "clave-de-prueba-segura" }),
    });
    const login = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: "clave-de-prueba-segura" }),
    });
    cookie = login.headers.get("set-cookie")!.split(";")[0]!;
    const consent = await fetch(`${baseUrl}/api/consent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ scope: "MVP v1 — datos mínimos, ficticio de prueba" }),
    });
    const { id: consentId } = await consent.json() as { id: string };
    const child = await fetch(`${baseUrl}/api/children`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ consentId, displayName: "Niño negativos", grade: 6 }),
    });
    childId = (await child.json() as { id: string }).id;
  });

  afterAll(async () => {
    const child = await prisma.childProfile.findUnique({ where: { id: childId } });
    if (child) {
      await prisma.adaptiveDecision.deleteMany({ where: { session: { childProfileId: childId } } });
      await prisma.attempt.deleteMany({ where: { session: { childProfileId: childId } } });
      await prisma.starEvent.deleteMany({ where: { childProfileId: childId } });
      await prisma.session.deleteMany({ where: { childProfileId: childId } });
      await prisma.childProfile.delete({ where: { id: childId } });
      await prisma.consent.delete({ where: { id: child.consentId } });
    }
    await prisma.adultUser.deleteMany({ where: { email } });
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  });

  it("el mapa incluye geometría, álgebra y negativos con sus nuevos peldaños abiertos", async () => {
    const response = await fetch(`${baseUrl}/api/children/${childId}/skill-path`, { headers: { Cookie: cookie } });
    expect(response.status).toBe(200);
    const body = await response.json() as { topics: Array<{ key: string; steps: Array<{ name: string; status: string }> }> };
    for (const key of ["geometria", "algebra", "enteros"]) expect(body.topics.some((topic) => topic.key === key)).toBe(true);
    const integers = body.topics.find((topic) => topic.key === "enteros")!;
    expect(integers.steps.some((step) => step.name === "Números negativos en la recta" && step.status === "available")).toBe(true);
    const algebra = body.topics.find((topic) => topic.key === "algebra")!;
    expect(algebra.steps.some((step) => step.name === "Inecuaciones con números negativos" && step.status === "available")).toBe(true);
  });

  it.each(["Números negativos en la recta", "Inecuaciones con números negativos"])("%s entrega solo sus ejercicios y acepta la respuesta correcta", async (name) => {
    const skill = await prisma.mathSkill.findFirstOrThrow({ where: { grade: 6, name } });
    const session = await fetch(`${baseUrl}/api/children/${childId}/sessions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ mathSkillId: skill.id }),
    });
    expect(session.status).toBe(201);
    const { sessionId } = await session.json() as { sessionId: string };
    const next = await fetch(`${baseUrl}/api/children/${childId}/next-exercise?sessionId=${sessionId}`, { headers: { Cookie: cookie } });
    expect(next.status).toBe(200);
    const exercise = await next.json() as { id: string; visual: { kind?: string } | null };
    const stored = await prisma.exercise.findUniqueOrThrow({ where: { id: exercise.id }, include: { options: true } });
    expect(stored.mathSkillId).toBe(skill.id);
    expect(exercise.visual?.kind).toBe(name.startsWith("Números") ? "enteros" : undefined);
    const correct = stored.options.find((option) => option.isCorrect)!;
    const attempt = await fetch(`${baseUrl}/api/sessions/${sessionId}/attempts`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ exerciseId: exercise.id, selectedOptionId: correct.id }),
    });
    await attempt.text();
    expect(attempt.status).toBe(201);
    const saved = await prisma.attempt.findFirstOrThrow({ where: { sessionId, exerciseId: exercise.id } });
    expect(saved.isCorrect).toBe(true);
  });
});
