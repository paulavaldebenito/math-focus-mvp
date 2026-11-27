/**
 * Versión corta de las alternativas para los juegos de respuesta (specs/027):
 * `ExerciseOption.gameLabel` / `gameLabelEn`, desde alternativas_juego.json.
 *
 * Cada entrada nombra una alternativa del ejercicio BASE (por id y con su
 * texto, para verificar). Se aplica también a las variantes temáticas del
 * mismo `baseKey` cuya alternativa tenga exactamente el mismo texto: las
 * variantes cambian la historia, no las alternativas.
 *
 * Idempotente: solo escribe lo que difiere. Nunca toca label, isCorrect ni
 * el tipo de error. `sinJuego` no se escribe en la base: documenta qué
 * ejercicios se responden siempre con botones (no tienen versión corta, así
 * que el cliente los descarta solo por largo).
 */
import { readFileSync } from "node:fs";
import type { PrismaClient } from "../../../src/generated/prisma/client.js";

export interface GameLabel {
  exerciseId: string;
  optionId: string;
  /** Texto de la alternativa (solo para verificar que es la esperada). */
  label: string;
  gameLabel: string | null;
  gameLabelEn: string | null;
}

export interface GameLabelsFile {
  maxCaracteres: number;
  acortadas: GameLabel[];
  sinJuego: Array<{ exerciseId: string; prompt: string; motivo: string }>;
}

export function loadGameLabels(): GameLabelsFile {
  return JSON.parse(readFileSync(new URL("./alternativas_juego.json", import.meta.url), "utf8")) as GameLabelsFile;
}

export async function applyGameLabels(
  prisma: PrismaClient,
): Promise<{ written: number; already: number; variants: number; problems: string[] }> {
  const report = { written: 0, already: 0, variants: 0, problems: [] as string[] };
  for (const g of loadGameLabels().acortadas) {
    const option = await prisma.exerciseOption.findUnique({
      where: { id: g.optionId },
      include: { exercise: { select: { baseKey: true } } },
    });
    if (!option || option.exerciseId !== g.exerciseId || option.label !== g.label) {
      report.problems.push(`${g.optionId}: alternativa "${g.label}" no encontrada en ${g.exerciseId} (versión de juego)`);
      continue;
    }
    const baseKey = option.exercise.baseKey;
    const targets = baseKey
      ? await prisma.exerciseOption.findMany({
          where: { label: g.label, exercise: { baseKey } },
          select: { id: true, gameLabel: true, gameLabelEn: true },
        })
      : [{ id: option.id, gameLabel: option.gameLabel, gameLabelEn: option.gameLabelEn }];
    for (const t of targets) {
      if (t.id !== option.id) report.variants += 1;
      if (t.gameLabel === g.gameLabel && t.gameLabelEn === g.gameLabelEn) {
        report.already += 1;
        continue;
      }
      await prisma.exerciseOption.update({ where: { id: t.id }, data: { gameLabel: g.gameLabel, gameLabelEn: g.gameLabelEn } });
      report.written += 1;
    }
  }
  return report;
}
