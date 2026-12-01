import type { JumpsVisual } from '../api/types.js';

const integer = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 999999;

/** Exact quantities only. This never reads question text or answer labels. */
export function distribution(total: number, divisor: number) {
  if (!integer(total) || !integer(divisor) || divisor === 0) return null;
  return { each: Math.floor(total / divisor), remainder: total % divisor };
}

export function missingQuantity(known: number, total: number): number | null {
  return integer(known) && integer(total) && known <= total ? total - known : null;
}

/** Complete only a uniquely determined integer jump from the authored endpoints. */
export function learningJumps(visual: JumpsVisual): JumpsVisual {
  if (!integer(visual.start) || (visual.end !== null && !integer(visual.end))) return visual;
  const legs = visual.legs.map(leg => ({ ...leg }));
  let knownDistance = 0;
  const unknowns: number[] = [];
  for (const [i, leg] of legs.entries()) {
    if ((leg.step !== null && !integer(leg.step)) || (leg.count !== null && !integer(leg.count))) return visual;
    if (leg.step === null || leg.count === null) unknowns.push(i);
    else knownDistance += (leg.back ? -1 : 1) * leg.step * leg.count;
  }
  if (unknowns.length === 1 && visual.end !== null) {
    const index = unknowns[0];
    const leg = index === undefined ? undefined : legs[index];
    if (!leg || (leg.step === null && leg.count === null)) return visual;
    const distance = (visual.end - visual.start - knownDistance) * (leg.back ? -1 : 1);
    const divisor = leg.step ?? leg.count;
    if (divisor === null || divisor === 0) return visual;
    const value = distance / divisor;
    if (!integer(value)) return visual;
    if (leg.step === null) leg.step = value;
    else leg.count = value;
  } else if (unknowns.length) return visual;
  let end = visual.start;
  for (const leg of legs) {
    if (leg.step === null || leg.count === null) return visual;
    end += (leg.back ? -1 : 1) * leg.step * leg.count;
  }
  if (!integer(end) || (visual.end !== null && end !== visual.end)) return visual;
  return { ...visual, legs, end };
}

/** A bar's authored parts are added on the same denominator, even beyond one whole. */
export function fractionBarSum(bar: { den: number; parts: number[] }) {
  if (!integer(bar.den) || bar.den === 0 || !bar.parts.length || !bar.parts.every(integer)) return null;
  const numerator = bar.parts.reduce((a, b) => a + b, 0);
  if (!integer(numerator)) return null;
  return { numerator, denominator: bar.den, whole: Math.floor(numerator / bar.den), remainder: numerator % bar.den };
}