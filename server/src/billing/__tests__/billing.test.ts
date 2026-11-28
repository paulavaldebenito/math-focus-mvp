import { createHmac } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import { addMonths, effectivePlan, normalizeCode, PRICES_CLP } from "../plans.js";
import { mapMercadoPagoStatus, mercadoPagoProvider, billingProviderFromEnv, verifyMercadoPagoSignature } from "../provider.js";

const now = new Date("2026-11-28T12:00:00Z");
const later = new Date("2026-12-28T12:00:00Z");
const before = new Date("2026-11-01T12:00:00Z");

describe("precios y códigos (specs/033)", () => {
  it("mensual $10.000 y anual con 20 % de descuento", () => {
    expect(PRICES_CLP.mensual).toBe(10_000);
    expect(PRICES_CLP.anual).toBe(Math.round(10_000 * 12 * 0.8));
  });
  it("el código no distingue mayúsculas ni espacios", () => {
    expect(normalizeCode("  aprendeconEureka ")).toBe("aprendeconeureka");
  });
  it("suma meses de calendario", () => {
    expect(addMonths(now, 12).toISOString().slice(0, 10)).toBe("2027-11-28");
  });
});

describe("plan efectivo", () => {
  const env = {} as NodeJS.ProcessEnv;
  it("gratis sin suscripción; familia con una activa o cancelada aún vigente", () => {
    expect(effectivePlan("gratis", [], now, env)).toBe("gratis");
    expect(effectivePlan("gratis", [{ status: "activa", currentPeriodEnd: later }], now, env)).toBe("familia");
    expect(effectivePlan("gratis", [{ status: "cancelada", currentPeriodEnd: later }], now, env)).toBe("familia");
  });
  it("vencida o pendiente no da el plan", () => {
    expect(effectivePlan("gratis", [{ status: "activa", currentPeriodEnd: before }], now, env)).toBe("gratis");
    expect(effectivePlan("gratis", [{ status: "pendiente", currentPeriodEnd: null }], now, env)).toBe("gratis");
  });
  it("las familias del piloto (plan concedido) y PLAN_PILOTO conservan el plan", () => {
    expect(effectivePlan("familia", [], now, env)).toBe("familia");
    expect(effectivePlan("gratis", [], now, { PLAN_PILOTO: "familia" } as NodeJS.ProcessEnv)).toBe("familia");
  });
});

describe("Mercado Pago", () => {
  it("traduce los estados de la suscripción", () => {
    expect(mapMercadoPagoStatus("authorized")).toBe("activa");
    expect(mapMercadoPagoStatus("cancelled")).toBe("cancelada");
    expect(mapMercadoPagoStatus("pending")).toBe("pendiente");
    expect(mapMercadoPagoStatus("paused")).toBe("pendiente");
  });

  it("crea la suscripción automática con el monto y la frecuencia correctos, sin datos de tarjeta", async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ id: "pre_1", init_point: "https://www.mercadopago.cl/subscriptions/checkout?id=pre_1" }), { status: 201 }));
    const mp = mercadoPagoProvider("TEST-token", fetchMock as unknown as typeof fetch);
    const r = await mp.createCheckout({ subscriptionId: "s1", cycle: "anual", amountClp: 96_000, payerEmail: "f@example.test", backUrl: "https://app/?pago=volver", apiUrl: "x" });
    expect(r).toEqual({ url: "https://www.mercadopago.cl/subscriptions/checkout?id=pre_1", providerRef: "pre_1" });
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.mercadopago.com/preapproval");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer TEST-token");
    const body = JSON.parse(String(init.body));
    expect(body.auto_recurring).toEqual({ frequency: 12, frequency_type: "months", transaction_amount: 96_000, currency_id: "CLP" });
    expect(body.external_reference).toBe("s1");
    expect(JSON.stringify(body)).not.toMatch(/card|tarjeta/i);
  });

  it("verifica la firma de los avisos y rechaza una falsa", () => {
    const secret = "secreto";
    const ts = "1700000000";
    const v1 = createHmac("sha256", secret).update(`id:pre_1;request-id:req-1;ts:${ts};`).digest("hex");
    expect(verifyMercadoPagoSignature({ secret, signature: `ts=${ts},v1=${v1}`, requestId: "req-1", dataId: "PRE_1" })).toBe(true);
    expect(verifyMercadoPagoSignature({ secret, signature: `ts=${ts},v1=${"0".repeat(64)}`, requestId: "req-1", dataId: "pre_1" })).toBe(false);
    expect(verifyMercadoPagoSignature({ secret, signature: undefined, requestId: "req-1", dataId: "pre_1" })).toBe(false);
  });

  it("en producción nunca usa el pago simulado (sería regalar el plan)", () => {
    expect(billingProviderFromEnv({ NODE_ENV: "production", BILLING_PROVIDER: "simulado" } as NodeJS.ProcessEnv).name).toBe("desactivado");
    expect(billingProviderFromEnv({ NODE_ENV: "production" } as NodeJS.ProcessEnv).name).toBe("desactivado");
    expect(billingProviderFromEnv({ NODE_ENV: "development" } as NodeJS.ProcessEnv).name).toBe("simulado");
  });
});
