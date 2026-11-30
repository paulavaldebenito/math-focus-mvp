/**
 * Códigos promocionales del plan Familia (specs/033): codigos_promocionales.json → tabla PromoCode.
 * Idempotente: crea los nuevos y actualiza días, tope de canjes, vencimiento y si está activo. Nunca
 * borra un código (los canjes ya hechos lo referencian); para retirarlo se marca "activo": false.
 */
import { readFileSync } from "node:fs";
import type { PrismaClient } from "../../../src/generated/prisma/client.js";
import { normalizeCode } from "../../../src/billing/plans.js";

export interface PromoCodeEntry {
  codigo: string;
  diasGratis: number;
  maxCanjes: number | null;
  /** AAAA-MM-DD (fin del día en Chile) o null. */
  venceEl: string | null;
  activo: boolean;
  nota: string;
}

export function loadPromoCodes(): PromoCodeEntry[] {
  return (JSON.parse(readFileSync(new URL("./codigos_promocionales.json", import.meta.url), "utf8")) as { codigos: PromoCodeEntry[] }).codigos;
}

/** Fin del día en Chile (UTC−3 en verano, UTC−4 en invierno): se usa −4 para no cortar antes de tiempo. */
export function endOfChileDay(dayKey: string): Date {
  return new Date(`${dayKey}T23:59:59-04:00`);
}

export async function applyPromoCodes(prisma: PrismaClient): Promise<{ created: number; updated: number }> {
  const report = { created: 0, updated: 0 };
  for (const c of loadPromoCodes()) {
    const code = normalizeCode(c.codigo);
    const data = { freeDays: c.diasGratis, maxRedemptions: c.maxCanjes, expiresAt: c.venceEl ? endOfChileDay(c.venceEl) : null, active: c.activo };
    const existing = await prisma.promoCode.findUnique({ where: { code } });
    if (!existing) {
      await prisma.promoCode.create({ data: { code, ...data } });
      report.created += 1;
    } else if (
      existing.freeDays !== data.freeDays ||
      existing.maxRedemptions !== data.maxRedemptions ||
      existing.active !== data.active ||
      (existing.expiresAt?.getTime() ?? null) !== (data.expiresAt?.getTime() ?? null)
    ) {
      await prisma.promoCode.update({ where: { code }, data });
      report.updated += 1;
    }
  }
  return report;
}
