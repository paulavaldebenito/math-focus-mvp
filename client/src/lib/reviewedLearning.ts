import type { WorkedStep } from '../api/types.js';

export type FractionQuantity = { num: number; den: number; label?: string | { es: string; en: string } };
export type LearningDescriptor =
  | { kind: 'place'; numbers: number[] }
  | { kind: 'round'; number: number; unit: number }
  | { kind: 'digits'; digits: number[] }
  | { kind: 'arithmetic'; terms: number[]; ops: Array<'+' | '−' | '×' | '÷'>; object?: string; group?: string; recipient?: { object: string; label: { es: string; en: string } }; divisionMode?: 'share' | 'groupsOf' | 'abstract'; divisionAnswer?: 'remainder' | 'capacity'; note?: { es: string; en: string } }
  | { kind: 'fractionFigures'; figures: FractionQuantity[]; note?: { es: string; en: string } }
  | { kind: 'partition' }
  | { kind: 'fractionOperation'; a: [number, number]; b: [number, number]; op: '+' | '-' };

const integer = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 999999999;
const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

/** Reviewed fractions have an explicit operation; coloured portions alone do not. */
export function fractionOperation(a: [number, number], b: [number, number], op: '+' | '-') {
  if (![...a, ...b].every(integer) || a[1] === 0 || b[1] === 0) return null;
  const den = (a[1] / gcd(a[1], b[1])) * b[1];
  const left = a[0] * (den / a[1]);
  const right = b[0] * (den / b[1]);
  const num = op === '+' ? left + right : left - right;
  if (![den, left, right, num].every(integer)) return null;
  const divisor = gcd(num, den);
  return { den, left, right, num, simplified: [num / divisor, den / divisor] as [number, number] };
}

export function learningDigits(n: number) {
  if (!integer(n)) return [];
  const length = String(n).length;
  return Array.from({ length }, (_, i) => {
    const value = 10 ** (length - 1 - i);
    return { value, digit: Math.floor(n / value) % 10 };
  });
}

export function roundedNumber(n: number, unit: number) {
  if (!integer(n) || !integer(unit) || unit === 0 || !Number.isInteger(Math.log10(unit))) return null;
  const low = Math.floor(n / unit) * unit;
  const high = low + unit;
  return { low, high, result: n - low < high - n ? low : high };
}

export function smallestNumber(digits: number[]) {
  if (!digits.length || digits.some(n => !Number.isInteger(n) || n < 0 || n > 9)) return null;
  const sorted = [...digits].sort((a, b) => a - b);
  const first = sorted.findIndex(n => n > 0);
  if (first < 0) return null;
  const digit = sorted[first];
  if (digit === undefined) return null;
  sorted.splice(first, 1);
  sorted.unshift(digit);
  return Number(sorted.join(''));
}

export function learningSteps(d: LearningDescriptor): WorkedStep[] {
  if (d.kind === 'partition') return [
    { es: 'Contamos 4 partes. Para que cada una sea 1/4, deben ser iguales.', en: 'Count 4 parts. Each is 1/4 only if all the parts are equal.' },
  ];
  if (d.kind === 'fractionOperation') {
    const r = fractionOperation(d.a, d.b, d.op);
    if (!r) return [];
    const sign = d.op === '-' ? '−' : '+';
    return [
      { es: `Usamos partes del mismo tamaño: ${d.a[0]}/${d.a[1]} = ${r.left}/${r.den}; ${d.b[0]}/${d.b[1]} = ${r.right}/${r.den}.`, en: `Use equal-sized parts: ${d.a[0]}/${d.a[1]} = ${r.left}/${r.den}; ${d.b[0]}/${d.b[1]} = ${r.right}/${r.den}.` },
      { es: `${d.op === '+' ? 'Juntamos' : 'Quitamos'} las partes: ${r.left} ${sign} ${r.right} = ${r.num}.`, en: `${d.op === '+' ? 'Add' : 'Take away'} the parts: ${r.left} ${sign} ${r.right} = ${r.num}.` },
      { es: `Resultado: ${r.num}/${r.den}${r.num !== r.simplified[0] ? ` = ${r.simplified[0]}/${r.simplified[1]}` : ''}.`, en: `Result: ${r.num}/${r.den}${r.num !== r.simplified[0] ? ` = ${r.simplified[0]}/${r.simplified[1]}` : ''}.` },
    ];
  }
  if (d.kind === 'arithmetic') {
    let total = d.terms[0];
    if (total === undefined || !integer(total) || d.ops.length !== d.terms.length - 1) return [];
    const steps: WorkedStep[] = [];
    for (const [i, op] of d.ops.entries()) {
      const n = d.terms[i + 1];
      if (n === undefined || !integer(n) || (op === '÷' && n === 0)) return [];
      const result = op === '+' ? total + n : op === '−' ? total - n : op === '×' ? total * n : Math.floor(total / n);
      const remainder = op === '÷' ? total % n : 0;
      if (!integer(result)) return [];
      steps.push({ es: `${total} ${op} ${n} = ${result}${remainder ? `, y sobran ${remainder}` : ''}.`, en: `${total} ${op} ${n} = ${result}${remainder ? `, with ${remainder} left over` : ''}.` });
      if (op === '÷' && d.divisionAnswer === 'capacity') steps.push({ es: `Se necesitan ${result + (remainder > 0 ? 1 : 0)} grupos${remainder ? ': añadimos uno para lo que sobra' : ''}.`, en: `${result + (remainder > 0 ? 1 : 0)} groups are needed${remainder ? ': add one for what is left over' : ''}.` });
      if (op === '÷' && d.divisionAnswer === 'remainder') steps.push({ es: `Sobran ${remainder}.`, en: `${remainder} are left over.` });
      total = result;
    }
    return steps;
  }
  if (d.kind === 'place') return d.numbers.map(n => {
    const parts = learningDigits(n).filter(column => column.digit).map(column => column.digit * column.value);
    return { es: `${n} = ${parts.join(' + ') || '0'}.`, en: `${n} = ${parts.join(' + ') || '0'}.` };
  });
  if (d.kind === 'round') {
    const r = roundedNumber(d.number, d.unit);
    if (!r) return [];
    return [
      { es: `${d.number} está entre ${r.low} y ${r.high}.`, en: `${d.number} is between ${r.low} and ${r.high}.` },
      { es: `Distancias: ${d.number - r.low} y ${r.high - d.number}. Elegimos ${r.result}.`, en: `Distances: ${d.number - r.low} and ${r.high - d.number}. Choose ${r.result}.` },
    ];
  }
  if (d.kind === 'digits') {
    const result = smallestNumber(d.digits);
    return result === null ? [] : [{ es: `Ordenamos de menor a mayor, sin empezar por 0: ${result}.`, en: `Order the digits from least to greatest, without starting with 0: ${result}.` }];
  }
  return d.figures.map(f => ({ es: `${f.label ? (typeof f.label === 'string' ? f.label : f.label.es) + ': ' : ''}${f.num}/${f.den}: cada entero tiene ${f.den} partes iguales.`, en: `${f.label ? (typeof f.label === 'string' ? f.label : f.label.en) + ': ' : ''}${f.num}/${f.den}: each whole has ${f.den} equal parts.` }));
}