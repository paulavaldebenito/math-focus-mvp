// Medio de pago (specs/033). BILLING_PROVIDER elige:
// - "mercadopago": suscripciones automáticas (preapproval) con MP_ACCESS_TOKEN (de prueba o de producción).
// - "simulado" (por defecto fuera de producción): una página de pago falsa para probar todo sin dinero.
// - "desactivado" (por defecto en producción mientras no se configure): el panel dice «pronto».
// Eureka nunca ve ni guarda datos de tarjeta: la familia paga en la página de Mercado Pago.
import { createHmac, timingSafeEqual } from "node:crypto";

export interface CheckoutInput {
  subscriptionId: string;
  cycle: "mensual" | "anual";
  amountClp: number;
  payerEmail: string;
  backUrl: string;
  apiUrl: string;
}

export interface ProviderStatus {
  status: "pendiente" | "activa" | "cancelada";
  /** Hasta cuándo está pagado (próximo cobro). */
  periodEnd: Date | null;
}

export interface BillingProvider {
  name: "mercadopago" | "simulado" | "desactivado";
  createCheckout(input: CheckoutInput): Promise<{ url: string; providerRef: string }>;
  fetchStatus(providerRef: string): Promise<ProviderStatus>;
  cancel(providerRef: string): Promise<void>;
}

const MP_API = "https://api.mercadopago.com";

/** Estado de un preapproval de Mercado Pago → estado de Eureka. */
export function mapMercadoPagoStatus(mpStatus: string): ProviderStatus["status"] {
  if (mpStatus === "authorized") return "activa";
  if (mpStatus === "cancelled") return "cancelada";
  return "pendiente"; // pending, paused
}

export function mercadoPagoProvider(accessToken: string, fetchImpl: typeof fetch = fetch): BillingProvider {
  const call = async (path: string, init: RequestInit = {}) => {
    const res = await fetchImpl(`${MP_API}${path}`, {
      ...init,
      headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json", ...(init.headers ?? {}) },
    });
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (!res.ok) throw new Error(`Mercado Pago respondió ${res.status}: ${String(body.message ?? "").slice(0, 200)}`);
    return body;
  };
  return {
    name: "mercadopago",
    async createCheckout(i) {
      const body = await call("/preapproval", {
        method: "POST",
        body: JSON.stringify({
          reason: i.cycle === "anual" ? "Eureka — Plan Familia anual" : "Eureka — Plan Familia mensual",
          external_reference: i.subscriptionId,
          payer_email: i.payerEmail,
          back_url: i.backUrl,
          auto_recurring: { frequency: i.cycle === "anual" ? 12 : 1, frequency_type: "months", transaction_amount: i.amountClp, currency_id: "CLP" },
          status: "pending",
        }),
      });
      return { url: String(body.init_point), providerRef: String(body.id) };
    },
    async fetchStatus(ref) {
      const body = await call(`/preapproval/${encodeURIComponent(ref)}`);
      const next = typeof body.next_payment_date === "string" ? new Date(body.next_payment_date) : null;
      return { status: mapMercadoPagoStatus(String(body.status)), periodEnd: next };
    },
    async cancel(ref) {
      await call(`/preapproval/${encodeURIComponent(ref)}`, { method: "PUT", body: JSON.stringify({ status: "cancelled" }) });
    },
  };
}

/** Pago simulado: la «página de pago» es de la propia API (ver routes/billing.ts) y no mueve dinero. */
export function simulatedProvider(): BillingProvider {
  return {
    name: "simulado",
    async createCheckout(i) {
      return { url: `${i.apiUrl}/api/billing/simulado/${encodeURIComponent(i.subscriptionId)}`, providerRef: `sim_${i.subscriptionId}` };
    },
    // El estado lo escribe la propia página simulada en la base; aquí no hay nada que consultar.
    async fetchStatus() {
      return { status: "pendiente", periodEnd: null };
    },
    async cancel() {},
  };
}

export function disabledProvider(): BillingProvider {
  return {
    name: "desactivado",
    async createCheckout() {
      throw new Error("billing_disabled");
    },
    async fetchStatus() {
      return { status: "pendiente", periodEnd: null };
    },
    async cancel() {},
  };
}

export function billingProviderFromEnv(env: NodeJS.ProcessEnv = process.env): BillingProvider {
  const name = env.BILLING_PROVIDER ?? (env.NODE_ENV === "production" ? "desactivado" : "simulado");
  if (name === "mercadopago") {
    if (!env.MP_ACCESS_TOKEN) throw new Error("BILLING_PROVIDER=mercadopago necesita MP_ACCESS_TOKEN.");
    return mercadoPagoProvider(env.MP_ACCESS_TOKEN);
  }
  // Nunca simulado en producción: ahí sería regalar el plan.
  if (name === "simulado" && env.NODE_ENV !== "production") return simulatedProvider();
  return disabledProvider();
}

/**
 * Firma de los avisos (webhooks) de Mercado Pago: header x-signature «ts=…,v1=…», HMAC-SHA256 con la
 * clave secreta del webhook sobre «id:{data.id};request-id:{x-request-id};ts:{ts};». Igual se vuelve a
 * consultar el estado a Mercado Pago: un aviso falso nunca activa un plan.
 */
export function verifyMercadoPagoSignature(opts: { secret: string; signature: string | undefined; requestId: string | undefined; dataId: string }): boolean {
  if (!opts.signature) return false;
  const parts = Object.fromEntries(opts.signature.split(",").map((p) => p.trim().split("=") as [string, string]));
  if (!parts.ts || !parts.v1) return false;
  const manifest = `id:${opts.dataId.toLowerCase()};request-id:${opts.requestId ?? ""};ts:${parts.ts};`;
  const expected = createHmac("sha256", opts.secret).update(manifest).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(parts.v1);
  return a.length === b.length && timingSafeEqual(a, b);
}
