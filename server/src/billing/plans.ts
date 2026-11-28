// Cobro del plan Familia (specs/033): precios, códigos y quién tiene el plan. Funciones puras.

/** Precios en pesos chilenos. El anual tiene 20 % de descuento (equivale a $8.000 al mes). */
export const PRICES_CLP = { mensual: 10_000, anual: 96_000 } as const;
export type PaidCycle = keyof typeof PRICES_CLP;
export const PERIOD_MONTHS: Record<PaidCycle, number> = { mensual: 1, anual: 12 };

/** Los códigos no distinguen mayúsculas ni espacios: «aprendeconEureka» = «APRENDECONEUREKA ». */
export function normalizeCode(code: string): string {
  return code.trim().toLowerCase();
}

export function addMonths(from: Date, months: number): Date {
  const d = new Date(from);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d;
}

export function addDays(from: Date, days: number): Date {
  return new Date(from.getTime() + days * 86_400_000);
}

export interface SubscriptionLike {
  status: string;
  currentPeriodEnd: Date | null;
}

/**
 * Plan efectivo de una familia:
 * - «familia» concedido a mano (familias del piloto o de un colegio), o PLAN_PILOTO=familia para todos;
 * - una suscripción activa (o cancelada pero todavía dentro de su período) o un código vigente;
 * - si no, «gratis». Nunca se bloquea la práctica ni lo pedagógico: solo los extras del panel.
 */
export function effectivePlan(
  manualPlan: string,
  subscriptions: readonly SubscriptionLike[],
  now: Date = new Date(),
  env: NodeJS.ProcessEnv = process.env,
): "familia" | "gratis" {
  if (manualPlan === "familia" || env.PLAN_PILOTO === "familia") return "familia";
  const paidUp = subscriptions.some(
    (s) => (s.status === "activa" || s.status === "cancelada") && s.currentPeriodEnd !== null && s.currentPeriodEnd > now,
  );
  return paidUp ? "familia" : "gratis";
}
