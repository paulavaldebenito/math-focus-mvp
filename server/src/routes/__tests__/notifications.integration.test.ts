import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Server } from "node:http";
import { app } from "../../index.js";
import { prisma } from "../../db/prisma.js";

describe("preferencias de avisos de la familia (specs/031)", () => {
  let server: Server;
  let baseUrl: string;
  let cookie: string;
  const email = `ficticio.prefs.${Date.now()}@example.test`;
  const password = "clave-de-prueba-segura";

  beforeAll(async () => {
    await new Promise<void>((resolve) => {
      server = app.listen(0, () => resolve());
    });
    const address = server.address();
    baseUrl = `http://localhost:${typeof address === "object" && address ? address.port : 0}`;
    await fetch(`${baseUrl}/api/auth/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const login = await fetch(`${baseUrl}/api/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    cookie = login.headers.get("set-cookie")!.split(";")[0]!;
  });

  afterAll(async () => {
    await prisma.pushSubscription.deleteMany({ where: { adultUser: { email } } });
    await prisma.adultUser.deleteMany({ where: { email } });
    await new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
  });

  it("empiezan apagados; la familia los activa y el enlace del correo los apaga sin iniciar sesión", async () => {
    const get = async () => (await (await fetch(`${baseUrl}/api/family/notifications`, { headers: { Cookie: cookie } })).json()) as Record<string, unknown>;
    expect(await get()).toMatchObject({ notifyDailyProgress: false, notifyInactivity: false });

    const patch = await fetch(`${baseUrl}/api/family/notifications`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ notifyDailyProgress: true, notifyInactivity: true }),
    });
    expect(patch.status).toBe(200);
    expect(await get()).toMatchObject({ notifyDailyProgress: true, notifyInactivity: true });

    const { notificationToken } = await prisma.adultUser.findUniqueOrThrow({ where: { email }, select: { notificationToken: true } });
    const unsub = await fetch(`${baseUrl}/api/notifications/unsubscribe?token=${notificationToken}&kind=sin_practicar`);
    expect(unsub.status).toBe(200);
    expect(await get()).toMatchObject({ notifyDailyProgress: true, notifyInactivity: false });

    expect((await fetch(`${baseUrl}/api/notifications/unsubscribe?token=inventado&kind=progreso_diario`)).status).toBe(404);
  });

  it("registra y quita el celular de la familia; rechaza suscripciones inválidas (specs/032)", async () => {
    const sub = { endpoint: `https://push.example/${Date.now()}`, keys: { p256dh: "p256", auth: "auth" } };
    const add = await fetch(`${baseUrl}/api/family/notifications/push`, { method: "POST", headers: { "Content-Type": "application/json", Cookie: cookie }, body: JSON.stringify(sub) });
    expect(add.status).toBe(201);
    expect(await add.json()).toMatchObject({ pushDevices: 1 });
    // Registrarlo de nuevo no lo duplica.
    await fetch(`${baseUrl}/api/family/notifications/push`, { method: "POST", headers: { "Content-Type": "application/json", Cookie: cookie }, body: JSON.stringify(sub) });
    expect(await prisma.pushSubscription.count({ where: { endpoint: sub.endpoint } })).toBe(1);
    const bad = await fetch(`${baseUrl}/api/family/notifications/push`, { method: "POST", headers: { "Content-Type": "application/json", Cookie: cookie }, body: JSON.stringify({ endpoint: "http://inseguro.example", keys: {} }) });
    expect(bad.status).toBe(400);
    const del = await fetch(`${baseUrl}/api/family/notifications/push`, { method: "DELETE", headers: { "Content-Type": "application/json", Cookie: cookie }, body: JSON.stringify({ endpoint: sub.endpoint }) });
    expect(await del.json()).toMatchObject({ pushDevices: 0 });
  });

  it("rechaza campos desconocidos y exige sesión", async () => {
    const bad = await fetch(`${baseUrl}/api/family/notifications`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ email: "otro@example.test" }),
    });
    expect(bad.status).toBe(400);
    expect((await fetch(`${baseUrl}/api/family/notifications`)).status).toBe(401);
  });
});
