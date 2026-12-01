/**
 * Dibujos con emojis para operar (specs/040): dibujos_emoji.json trae, por ejercicio, el dibujo generado a
 * partir de los números de su enunciado y comprobado contra su respuesta correcta (ver el README de specs/040).
 *
 * Contrato:
 * - solo escribe si el enunciado en la BD es EXACTAMENTE el del archivo (si el enunciado cambió, el dibujo
 *   podría no calzar: se informa y no se escribe);
 * - nunca pisa otro dibujo: si el ejercicio ya trae un `visual` distinto (emojis de suma/resta, saltos,
 *   fracciones 3D), se deja como está;
 * - es idempotente.
 * Se aplica en cada siembra porque la siembra base deja `visual` como viene del banco.
 */
import { readFileSync } from "node:fs";
import type { PrismaClient } from "../../../src/generated/prisma/client.js";

export interface EmojiVisualEntry {
  exerciseId: string;
  grade: number;
  oa: string;
  prompt: string;
  visual: Record<string, unknown>;
}

export function loadEmojiVisuals(): EmojiVisualEntry[] {
  return JSON.parse(readFileSync(new URL("./dibujos_emoji.json", import.meta.url), "utf8")) as EmojiVisualEntry[];
}

/** JSON con las claves ordenadas: Postgres (jsonb) no conserva el orden de las claves. */
function stableJson(v: unknown): string {
  return JSON.stringify(v, (_k, val: unknown) =>
    val && typeof val === "object" && !Array.isArray(val) ? Object.fromEntries(Object.entries(val).sort(([a], [b]) => a.localeCompare(b))) : val,
  );
}

/** Fichas de color que no representan ningún objeto del enunciado. */
const GENERIC_DOTS = new Set(["🔵", "🟠", "🔴", "🟡", "🟣"]);

/** El dibujo sin el objeto (y sin la leyenda del grupo, que nombra ese objeto). */
function withoutObject(v: Record<string, unknown>): unknown {
  if (v.kind === "dosgrupos") {
    const strip = (g: unknown) => {
      const src = { ...((g ?? {}) as Record<string, unknown>) };
      delete src.emoji;
      delete src.label;
      return src;
    };
    return { ...v, a: strip(v.a), b: strip(v.b) };
  }
  return { ...v, emoji: null };
}

/**
 * Igual salvo el objeto, y el anterior era una ficha de color genérica: el 🔵
 * suelto o las dos fichas de un `dosgrupos`. La leyenda acompaña al objeto, así
 * que se compara sin ella. Cualquier otro dibujo se respeta.
 */
export function sameButObject(prev: unknown, next: Record<string, unknown>): boolean {
  if (!prev || typeof prev !== "object" || Array.isArray(prev)) return false;
  const p = prev as Record<string, unknown>;
  if (p.kind === "dosgrupos") {
    const a = (p.a as Record<string, unknown> | undefined)?.emoji;
    const b = (p.b as Record<string, unknown> | undefined)?.emoji;
    return (
      typeof a === "string" && typeof b === "string" && GENERIC_DOTS.has(a) && GENERIC_DOTS.has(b) &&
      stableJson(withoutObject(p)) === stableJson(withoutObject(next))
    );
  }
  return p.emoji === "🔵" && stableJson(withoutObject(p)) === stableJson(withoutObject(next));
}

export async function applyEmojiVisuals(prisma: PrismaClient): Promise<{ written: number; already: number; skipped: number; problems: string[] }> {
  const report = { written: 0, already: 0, skipped: 0, problems: [] as string[] };
  for (const e of loadEmojiVisuals()) {
    const ex = await prisma.exercise.findUnique({ where: { id: e.exerciseId }, select: { prompt: true, visual: true } });
    if (!ex) {
      report.problems.push(`${e.exerciseId}: no existe (dibujo con emojis)`);
      continue;
    }
    if (ex.prompt !== e.prompt) {
      report.problems.push(`${e.exerciseId}: el enunciado cambió, no se dibuja`);
      continue;
    }
    if (ex.visual && stableJson(ex.visual) === stableJson(e.visual)) {
      report.already += 1;
      continue;
    }
    // Un dibujo anterior de este mismo archivo que solo difería en el objeto (🔵 genérico → dibujo a mano
    // del enunciado) se actualiza; cualquier otro dibujo se respeta.
    if (ex.visual && !sameButObject(ex.visual, e.visual)) {
      report.skipped += 1;
      continue;
    }
    await prisma.exercise.update({ where: { id: e.exerciseId }, data: { visual: e.visual as never } });
    report.written += 1;
  }
  return report;
}
