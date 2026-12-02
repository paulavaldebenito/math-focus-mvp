/** A crossed place-value piece is exact only when no place needs exchanging. */
export function canCrossBaseTen(total: number, removed: number): boolean {
  if (![total, removed].every(n => Number.isSafeInteger(n) && n >= 0 && n <= 9999) || removed > total) return false;
  return [1, 10, 100, 1000].every(place => Math.floor(removed / place) % 10 <= Math.floor(total / place) % 10);
}
