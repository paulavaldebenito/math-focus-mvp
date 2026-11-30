/** Decompose an explicit operand, never an inferred number from question prose. */
export function placeValue(n: number) {
  return { thousands: Math.floor(n / 1000), hundreds: Math.floor((n % 1000) / 100), tens: Math.floor((n % 100) / 10), ones: n % 10 };
}