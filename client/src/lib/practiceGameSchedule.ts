/** One surprise game between questions, never before the lesson or at its end. */
export function chooseGameCheckpoint(total: number, random: () => number = Math.random): number | null {
  if (!Number.isInteger(total) || total < 4) return null;
  const draw = Math.min(1 - Number.EPSILON, Math.max(0, random()));
  return 2 + Math.floor(draw * (total - 3));
}
export function isGameDue(answered: number, checkpoint: number | null, alreadyShown: boolean, total: number): boolean {
  return checkpoint !== null && !alreadyShown && answered >= checkpoint && answered < total;
}
