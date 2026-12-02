import type { BreathingExercise } from "./pauses.js";

/**
 * Atención plena graduada: el niño parte con pausas cortas (~30 s) y, a medida que completa
 * más pausas, se alargan repitiendo el mismo ejercicio (nunca acelerando la respiración).
 */
export const MINDFUL_LEVELS: readonly { from: number; maxExercise: number; target: number }[] = [
  { from: 0, maxExercise: 35, target: 30 },
  { from: 3, maxExercise: 45, target: 45 },
  { from: 6, maxExercise: Infinity, target: 60 },
  { from: 10, maxExercise: Infinity, target: 90 },
];

const key = (childId?: string) => `eureka.mindfulDone.${childId ?? "anon"}`;

export function mindfulLevel(done: number) {
  let level = MINDFUL_LEVELS[0]!;
  for (const l of MINDFUL_LEVELS) if (done >= l.from) level = l;
  return level;
}

export function totalSeconds(ex: Pick<BreathingExercise, "phases">): number {
  return ex.phases.reduce((s, p) => s + p, 0);
}

/** Repite el ejercicio completo tantas veces como quepan en la duración del nivel (al menos una). */
export function graduate(ex: BreathingExercise, target: number): BreathingExercise {
  const rounds = Math.max(1, Math.floor(target / totalSeconds(ex)));
  if (rounds === 1) return ex;
  const rep = <T,>(xs: readonly T[]) => Array.from({ length: rounds }, () => xs).flat();
  return {
    ...ex,
    phases: rep(ex.phases),
    ...(ex.stepIcons ? { stepIcons: rep(ex.stepIcons) } : {}),
    ...(ex.stepIcons ? { es: { ...ex.es, labels: rep(ex.es.labels) }, en: { ...ex.en, labels: rep(ex.en.labels) } } : {}),
  };
}

export function readMindfulDone(childId?: string): number {
  try { return Number(localStorage.getItem(key(childId))) || 0; } catch { return 0; }
}

export function recordMindfulDone(childId?: string): void {
  try { localStorage.setItem(key(childId), String(readMindfulDone(childId) + 1)); } catch { /* sin almacenamiento */ }
}
