import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Server } from "node:http";
import { app } from "../../index.js";
import { prisma } from "../../db/prisma.js";

// Cobro del plan Familia (specs/033) con el pago SIMULADO (por defecto fuera de producción).
describe("cobro del plan Familia (specs/033)", () => {
  let server: Server;
  let baseUrl: string;
  let cookie: string;
  const email = `ficticio.cobro.${Date.now()}@example.test`;
  const password = "clave-de-prueba-segura";
  const call = async (path: string, method = "GET", body?: unknown) => {
    const response = await fetch(`${baseUrl}${path}`, { method, headers: { "Content-Type": "application/json", Cookie: cookie }, body: body ? JSON.stringify(body) : undefined, redirect: "manual" });
    await response.clone().arrayBuffer();
    return response;
  };

  beforeAll(async () => {
    await new Promise<void>((resolve) => {
      server = app.listen(0, () => resolve());
    });
    const address = server.address();
    baseUrl = `http://localhost:${typeof address === "object" && address ? address.port : 0}`;
    await fetch(`${baseUrl}/api/auth/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const login = await fetch(`${baseUrl}/api/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    await login.arrayBuffer();
    const sessionCookie = login.headers.get("set-cookie")?.split(";")[0];
    if (!sessionCookie) throw new Error("Login did not return a session cookie");
    cookie = sessionCookie;
  });

  afterAll(async () => {
    await prisma.subscription.deleteMany({ where: { adultUser: { email } } });
    await prisma.adultUser.deleteMany({ where: { email } });
    await new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
  });

  it("una familia nueva parte en el plan gratis y ve los precios", async () => {
    const r = await (await call("/api/family/billing")).json();
    expect(r).toMatchObject({ plan: "gratis", subscription: null, prices: { mensual: 10000, anual: 96000 }, provider: "simulado" });
  });

  it("pagar y canjear un código exigen el PIN de la familia", async () => {
    expect((await call("/api/family/billing/checkout", "POST", { cycle: "mensual" })).status).toBe(403);
    expect((await call("/api/family/billing/code", "POST", { code: "aprendeconEureka" })).status).toBe(403);
  });

  it("el código aprendeconEureka da un mes gratis, una sola vez", async () => {
    await call("/api/family/pin", "PUT", { pin: "2468", password });
    await call("/api/family/unlock", "POST", { pin: "2468" });
    expect((await call("/api/family/billing/code", "POST", { code: "codigo-inventado" })).status).toBe(404);
    const ok = await call("/api/family/billing/code", "POST", { code: "  APRENDEconEureka " });
    expect(ok.status).toBe(201);
    const body = (await ok.json()) as { subscription: { currentPeriodEnd: string } };
    expect(body).toMatchObject({ plan: "familia", subscription: { cycle: "codigo", status: "activa" } });
    const days = (Date.parse(body.subscription.currentPeriodEnd) - Date.now()) / 86_400_000;
    expect(days).toBeGreaterThan(29.9);
    expect(days).toBeLessThan(30.1);
    expect((await call("/api/family/billing/code", "POST", { code: "aprendeconeureka" })).status).toBe(409);
  });

  it("paga el plan anual (simulado), queda activo un año y al cancelar lo conserva hasta el fin del período", async () => {
    const checkout = await call("/api/family/billing/checkout", "POST", { cycle: "anual" });
    expect(checkout.status).toBe(201);
    const { url } = (await checkout.json()) as { url: string };
    const subId = url.split("/").pop()!;
    // La página simulada muestra el monto; «Pagar» activa la suscripción.
    // La URL usa la dirección pública de la API; en la prueba se abre en este servidor.
    expect(await (await fetch(`${baseUrl}/api/billing/simulado/${subId}`)).text()).toContain("96.000");
    expect((await fetch(`${baseUrl}/api/billing/simulado/${subId}/pagar`, { method: "POST", redirect: "manual" })).status).toBe(303);
    const after = (await (await call("/api/family/billing")).json()) as { subscription: { currentPeriodEnd: string } };
    expect(after).toMatchObject({ plan: "familia", subscription: { cycle: "anual", status: "activa" } });
    const days = (Date.parse(after.subscription.currentPeriodEnd) - Date.now()) / 86_400_000;
    expect(days).toBeGreaterThan(360);
    // Un segundo pago mientras hay uno activo se rechaza.
    expect((await call("/api/family/billing/checkout", "POST", { cycle: "mensual" })).status).toBe(409);
    // Cancelar: sigue en Familia hasta el fin del período.
    const cancel = await (await call("/api/family/billing/cancel", "POST")).json();
    expect(cancel).toMatchObject({ plan: "familia", subscription: { status: "cancelada" } });
    // Pagar dos veces la misma página simulada no hace nada.
    await fetch(`${baseUrl}/api/billing/simulado/${subId}/pagar`, { method: "POST", redirect: "manual" });
    expect((await prisma.subscription.findUnique({ where: { id: subId } }))?.status).toBe("cancelada");
  });

  it("un aviso de Mercado Pago sin firma válida se rechaza cuando hay clave de webhook", async () => {
    process.env.MP_WEBHOOK_SECRET = "secreto-de-prueba";
    const r = await fetch(`${baseUrl}/api/billing/webhook/mercadopago`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-signature": "ts=1,v1=falsa", "x-request-id": "r1" },
      body: JSON.stringify({ type: "subscription_preapproval", data: { id: "pre_x" } }),
    });
    delete process.env.MP_WEBHOOK_SECRET;
    expect(r.status).toBe(401);
  });
});
