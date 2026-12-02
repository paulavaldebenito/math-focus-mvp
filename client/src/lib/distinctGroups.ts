import type { WorkedStep } from '../api/types.js';
type Bi = { es: string; en: string };
export type DistinctGroup = { n: number; object: string; label: Bi };
export type DistinctGroups = { a: DistinctGroup; b: DistinctGroup } & ({ kind: 'partWhole'; total: number } | { kind: 'compare' } | { kind: 'sum' });
export function distinctGroupSteps(d: DistinctGroups): WorkedStep[] {
  const { a, b } = d;
  if (![a.n, b.n].every(n => Number.isSafeInteger(n) && n >= 0 && n <= 100)) return [];
  const first = { es: `${a.label.es}: ${a.n}. ${b.label.es}: ${b.n}.`, en: `${a.label.en}: ${a.n}. ${b.label.en}: ${b.n}.` };
  if (d.kind === 'sum') return [first, { es: `Juntamos los grupos: ${a.n} + ${b.n} = ${a.n + b.n}.`, en: `Put the groups together: ${a.n} + ${b.n} = ${a.n + b.n}.` }];
  if (d.kind === 'compare') return [first, { es: `${a.n} ${a.n > b.n ? '>' : a.n < b.n ? '<' : '='} ${b.n}.`, en: `${a.n} ${a.n > b.n ? '>' : a.n < b.n ? '<' : '='} ${b.n}.` }];
  if (a.n + b.n !== d.total) return [];
  return [first, { es: `Del total, separamos el primer grupo: ${d.total} − ${a.n} = ${b.n}.`, en: `Separate the first group from the total: ${d.total} − ${a.n} = ${b.n}.` }, { es: `Comprobamos: ${a.n} + ${b.n} = ${d.total}.`, en: `Check: ${a.n} + ${b.n} = ${d.total}.` }];
}
