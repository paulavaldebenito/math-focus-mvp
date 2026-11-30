// Cobro del plan Familia (specs/033): lectura del plan y sincronización con el medio de pago.
import type { PrismaClient } from "../generated/prisma/client.js";
import { effectivePlan } from "./plans.js";
import type { BillingProvider } from "./provider.js";

/** Plan efectivo de un adulto (lo usan el panel y las rutas que muestran extras). */
export async function planFor(prisma: PrismaClient, adultUserId: string, now: Date = new Date()): Promise<"familia" | "gratis"> {
  const adult = await prisma.adultUser.findUnique({
    where: { id: adultUserId },
    select: { plan: true, subscriptions: { select: { status: true, currentPeriodEnd: true } } },
  });
  return adult ? effectivePlan(adult.plan, adult.subscriptions, now) : "gratis";
}

/** Consulta a Mercado Pago las suscripciones abiertas del adulto y guarda su estado (además del webhook). */
export async function syncSubscriptions(prisma: PrismaClient, provider: BillingProvider, adultUserId: string): Promise<void> {
  if (provider.name !== "mercadopago") return;
  const open = await prisma.subscription.findMany({
    where: { adultUserId, provider: "mercadopago", providerRef: { not: null }, status: { in: ["pendiente", "activa"] } },
  });
  for (const s of open) await syncOne(prisma, provider, s.providerRef!);
}

export async function syncOne(prisma: PrismaClient, provider: BillingProvider, providerRef: string): Promise<boolean> {
  const sub = await prisma.subscription.findUnique({ where: { providerRef } });
  if (!sub) return false;
  const st = await provider.fetchStatus(providerRef);
  await prisma.subscription.update({
    where: { id: sub.id },
    data: {
      status: st.status,
      ...(st.periodEnd ? { currentPeriodEnd: st.periodEnd } : {}),
      ...(st.status === "cancelada" && !sub.cancelledAt ? { cancelledAt: new Date() } : {}),
    },
  });
  return true;
}
