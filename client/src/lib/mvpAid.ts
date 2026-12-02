import type { WorkedStep } from '../api/types.js';

export type MvpAid =
  | { kind: 'fractionLine'; num: number; den: number; start: number; end: number }
  | { kind: 'fractionSet'; total: number; num: number; den: number; object: string };

export function fractionSetCounts(total: number, num: number, den: number) {
  if (![total, num, den].every(Number.isSafeInteger) || total < 1 || total > 100 || den < 1 || den > 20 || num < 0 || num > den || total % den !== 0) return null;
  const each = total / den;
  return { total, groups: den, each, selectedGroups: num, selected: num * each };
}
export function fractionLinePosition(num: number, den: number, start: number, end: number) {
  if (![num, den, start, end].every(Number.isSafeInteger) || den < 1 || den > 20 || num < 0 || start < 0 || end <= start || (end - start) * den > 40) return null;
  const value = num / den;
  return value < start || value > end ? null : { value, ratio: (value - start) / (end - start), intervals: (end - start) * den };
}
export function mvpAidSteps(aid: MvpAid): WorkedStep[] {
  if (aid.kind === 'fractionLine') return [];
  const c = fractionSetCounts(aid.total, aid.num, aid.den);
  return c ? [
    { es: `Repartimos ${c.total} en ${c.groups} grupos iguales: ${c.total} ÷ ${c.groups} = ${c.each}.`, en: `Share ${c.total} into ${c.groups} equal groups: ${c.total} ÷ ${c.groups} = ${c.each}.` },
    { es: `Tomamos ${c.selectedGroups} grupos: ${c.selectedGroups} × ${c.each} = ${c.selected}.`, en: `Take ${c.selectedGroups} groups: ${c.selectedGroups} × ${c.each} = ${c.selected}.` },
  ] : [];
}