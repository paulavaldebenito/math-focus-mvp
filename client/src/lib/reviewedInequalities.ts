import type { ExercisePublic, WorkedStep } from '../api/types.js';
import { formatInteger } from './integerOperations.js';

export type InequalitySign = '<' | '>' | '≤' | '≥';
export type InequalityAid = {
  a: number; b: number; c: number; sign: InequalitySign; variable: string;
  expression: string; min: number; max: number; tick: number;
  task: 'choice' | 'least-natural' | 'greatest-natural';
  paths: Array<Record<'es' | 'en', string>>;
};

// Literal bank quantities: do not infer an operation from the displayed prompt.
export const reviewedInequalities: Record<string, InequalityAid> = {
  cmuli7j4301266krh3k7qpovb: { a: 1, b: 10, c: 30, sign: '>', variable: '□', expression: '□ + 10 > 30', min: 0, max: 50, tick: 10, task: 'choice', paths: [] },
  cmuli7j4h012l6krhv05s57z2: { a: 1, b: 15, c: 40, sign: '<', variable: '□', expression: '□ + 15 < 40', min: 0, max: 50, tick: 5, task: 'choice', paths: [] },
  cmuli7jdz01ci6krhlr5cioby: { a: 1, b: 6, c: 10, sign: '>', variable: 'n', expression: 'n + 6 > 10', min: 0, max: 10, tick: 1, task: 'choice', paths: [] },
  cmuli7je301cn6krhc3muwkyp: { a: 1, b: -4, c: 6, sign: '<', variable: 'x', expression: 'x − 4 < 6', min: 0, max: 16, tick: 2, task: 'choice', paths: [] },
  cmvk0izvx0045t7rhxp147v6f: { a: 1, b: 6, c: 10, sign: '>', variable: 'n', expression: 'n + 6 > 10', min: 0, max: 10, tick: 1, task: 'least-natural', paths: [] },
  cmvk0izx5004at7rhen0b6y5a: { a: 1, b: -4, c: 6, sign: '<', variable: 'x', expression: 'x − 4 < 6', min: 0, max: 16, tick: 2, task: 'greatest-natural', paths: [] },
  // Nueve ejercicios nuevos del MVP: operandos literales y opciones verificadas contra el banco.
  cmx6iqr7g002u6um2lknpwghz: { a: 1, b: 3, c: 2, sign: '<', variable: 'x', expression: 'x + 3 < 2', min: -4, max: 2, tick: 1, task: 'choice', paths: [] },
  cmx6iqr7i002z6um2lwvjaqgs: { a: 1, b: -2, c: -5, sign: '>', variable: 'x', expression: 'x − 2 > −5', min: -6, max: 0, tick: 1, task: 'choice', paths: [] },
  cmx6iqr7k00346um276fqze4l: { a: 1, b: 4, c: 1, sign: '≤', variable: 'x', expression: 'x + 4 ≤ 1', min: -6, max: 2, tick: 1, task: 'choice', paths: [] },
  cmx6iqr7m00396um23ya7uqky: { a: -2, b: 0, c: 6, sign: '<', variable: 'x', expression: '−2x < 6', min: -6, max: 2, tick: 2, task: 'choice', paths: [] },
  cmx6iqr7o003e6um2hzwqphyc: { a: -3, b: 0, c: 9, sign: '≥', variable: 'x', expression: '−3x ≥ 9', min: -6, max: 2, tick: 2, task: 'choice', paths: [] },
  cmx6iqr7p003j6um25a5ggtc4: { a: -1, b: 0, c: 2, sign: '>', variable: 'x', expression: '−x > 2', min: -6, max: 2, tick: 2, task: 'choice', paths: [] },
  cmx6iqr7r003o6um27ib9ezwa: { a: -.5, b: 0, c: 3, sign: '≤', variable: 'x', expression: 'x ÷ (−2) ≤ 3', min: -10, max: 2, tick: 2, task: 'choice', paths: [] },
  cmx6iqr7t003t6um2nnmsdgxn: { a: -1 / 3, b: 0, c: 2, sign: '>', variable: 'x', expression: 'x ÷ (−3) > 2', min: -10, max: 2, tick: 2, task: 'choice', paths: [] },
  cmx6iqr7u003y6um2576ezl7u: { a: -2, b: 4, c: 10, sign: '≤', variable: 'x', expression: '−2x + 4 ≤ 10', min: -6, max: 2, tick: 1, task: 'choice', paths: [] },
};

export function inequalitySolution(aid: InequalityAid) {
  if (!Number.isFinite(aid.a) || aid.a === 0 || !Number.isFinite(aid.b) || !Number.isFinite(aid.c)) {
    throw new Error('An inequality aid needs finite operands and a nonzero coefficient');
  }
  const opposite: Record<InequalitySign, InequalitySign> = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
  const sign = aid.a < 0 ? opposite[aid.sign] : aid.sign;
  return { boundary: (aid.c - aid.b) / aid.a, sign, included: sign === '≤' || sign === '≥', direction: sign === '<' || sign === '≤' ? 'left' as const : 'right' as const };
}

export function inequalityContains(aid: InequalityAid, value: number): boolean {
  const left = aid.a * value + aid.b;
  return aid.sign === '<' ? left < aid.c : aid.sign === '>' ? left > aid.c : aid.sign === '≤' ? left <= aid.c : left >= aid.c;
}

export function inequalitySteps(aid: InequalityAid): WorkedStep[] {
  const result = inequalitySolution(aid);
  const steps: WorkedStep[] = [{ es: `Partimos de ${aid.expression}. Buscamos los números que la cumplen.`, en: `Start with ${aid.expression}. Find the numbers that make it true.` }];
  if (aid.b !== 0) {
    steps.push({ es: `${aid.b > 0 ? 'Resta' : 'Suma'} ${Math.abs(aid.b)} en ambos lados. Sumar o restar no cambia el signo.`, en: `${aid.b > 0 ? 'Subtract' : 'Add'} ${Math.abs(aid.b)} on both sides. Adding or subtracting keeps the inequality sign.` });
  }
  if (aid.a !== 1) {
    const multiplier = Math.abs(aid.a) < 1;
    const operand = multiplier ? 1 / aid.a : aid.a;
    steps.push({ es: `${multiplier ? 'Multiplica' : 'Divide'} ambos lados ${multiplier ? 'por' : 'entre'} ${formatInteger(operand)}.${aid.a < 0 ? ` Es negativo: el orden se invierte, ${aid.sign} cambia a ${result.sign}.` : ' Es positivo: el signo no cambia.'}`, en: `${multiplier ? 'Multiply' : 'Divide'} both sides by ${formatInteger(operand)}.${aid.a < 0 ? ` It is negative: the order reverses, ${aid.sign} becomes ${result.sign}.` : ' It is positive: keep the sign.'}` });
  }
  steps.push({ es: `${aid.variable} ${result.sign} ${formatInteger(result.boundary)}. En la recta, mira hacia la ${result.direction === 'left' ? 'izquierda' : 'derecha'}. ${result.included ? 'El círculo lleno incluye' : 'El círculo vacío no incluye'} el ${formatInteger(result.boundary)}.`, en: `${aid.variable} ${result.sign} ${formatInteger(result.boundary)}. Look to the ${result.direction} on the number line. The ${result.included ? 'filled' : 'open'} circle ${result.included ? 'includes' : 'excludes'} ${formatInteger(result.boundary)}.` });
  if (aid.task !== 'choice') {
    const value = aid.task === 'least-natural' ? (result.included ? Math.ceil(result.boundary) : Math.floor(result.boundary) + 1) : (result.included ? Math.floor(result.boundary) : Math.ceil(result.boundary) - 1);
    steps.push({ es: `Buscamos un número natural: el ${aid.task === 'least-natural' ? 'menor' : 'mayor'} que sirve es ${value}.`, en: `We need a natural number: the ${aid.task === 'least-natural' ? 'smallest' : 'largest'} one that works is ${value}.` });
  }
  return steps;
}

export function reviewedInequalityFor(id: string | undefined, image: ExercisePublic['image'], visual: ExercisePublic['visual']) {
  const aid = id ? reviewedInequalities[id] : undefined;
  if (!aid || visual) return undefined;
  if (!image) return aid.paths.length === 0 ? aid : undefined;
  if (!('src' in image) || image.source === 'emoji_pictograph') return undefined;
  return aid.paths.some(path => path.es === image.src.es && path.en === image.src.en) ? aid : undefined;
}