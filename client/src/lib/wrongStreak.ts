/** Tras 3 errores seguidos, la app lleva al niño a una respiración antes de seguir. */
export const WRONG_STREAK_PAUSE = 3;

export function nextWrongStreak(prev: number, isCorrect: boolean): number {
  return isCorrect ? 0 : prev + 1;
}

export function needsBreathing(wrongStreak: number): boolean {
  return wrongStreak >= WRONG_STREAK_PAUSE;
}
