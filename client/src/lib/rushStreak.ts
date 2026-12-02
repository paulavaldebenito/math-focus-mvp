/**
 * Si el niño responde mal 3 veces seguidas en menos de 3 s (aprieta sin leer), la app lo lleva
 * a una pausa de movimiento. Una respuesta rápida y correcta es fluidez, no apuro: reinicia la cuenta.
 */
export const RUSH_MS = 3000;
export const RUSH_STREAK_PAUSE = 3;

export function nextRushStreak(prev: number, responseTimeMs: number, isCorrect = false): number {
  return responseTimeMs < RUSH_MS && !isCorrect ? prev + 1 : 0;
}

export function needsMovement(rushStreak: number): boolean {
  return rushStreak >= RUSH_STREAK_PAUSE;
}
