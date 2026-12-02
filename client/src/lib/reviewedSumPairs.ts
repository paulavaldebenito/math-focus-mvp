import type { WorkedStep } from '../api/types.js';

/** Reviewed bank quantities, keyed by exercise AND option. Never parse a prompt. */
export type SumPair = { a: number; b: number; object: string };
const pairs: Record<string, Record<string, SumPair>> = {
  cmuli7i1b00236krhdqpmsz5u: {
    cmuli7i1c00246krh5xemmrb0: { a: 6, b: 4, object: '🍎' },
    cmuli7i1c00256krh4wqny448: { a: 6, b: 3, object: '🍎' },
    cmuli7i1c00266krhofui2jpz: { a: 5, b: 6, object: '🍎' },
    cmuli7i1c00276krhhhru62kb: { a: 7, b: 4, object: '🍎' },
  },
  cmuli7i1i00286krhysxgu4b3: {
    cmuli7i1j00296krhbceyclps: { a: 2, b: 4, object: '🍎' },
    cmuli7i1j002a6krhbceffyza: { a: 2, b: 3, object: '🍎' },
    cmuli7i1j002b6krhig0d5zsb: { a: 6, b: 6, object: '🍎' },
    cmuli7i1j002c6krhj31lxl5l: { a: 4, b: 4, object: '🍎' },
  },
  cmuli7i1u002i6krh5o7pmtl2: {
    cmuli7i1v002j6krhfiv3tty7: { a: 9, b: 5, object: '🍎' },
    cmuli7i1v002k6krhqh4jdq6r: { a: 9, b: 4, object: '🍎' },
    cmuli7i1v002l6krh1ow5f899: { a: 8, b: 5, object: '🍎' },
    cmuli7i1v002m6krh5do8x452: { a: 10, b: 5, object: '🍎' },
  },
  cmuli7i2c002s6krh3r79k4u5: {
    cmuli7i2e002t6krht7u4d8zr: { a: 8, b: 5, object: '🍎' },
    cmuli7i2e002u6krhj9l5kd16: { a: 9, b: 5, object: '🍎' },
    cmuli7i2e002v6krhc7itf3iz: { a: 7, b: 5, object: '🍎' },
    cmuli7i2e002w6krhh61q6fnv: { a: 8, b: 6, object: '🍎' },
  },
};
export function reviewedSumPair(exerciseId: string, optionId: string): SumPair | undefined {
  return pairs[exerciseId]?.[optionId];
}

/// La pareja revisada que resuelve el ejercicio (la opción correcta). Sirve para dibujar el apoyo
/// visual durante la pregunta: en reforzamiento, que el dibujo muestre la respuesta está bien.
export function reviewedSumPairAnswer(exerciseId: string | undefined): SumPair | undefined {
  if (!exerciseId) return undefined;
  const correct = reviewedSolutions[exerciseId];
  return correct ? pairs[exerciseId]?.[correct] : undefined;
}

const reviewedSolutions: Record<string, string> = {
  cmuli7i1b00236krhdqpmsz5u: 'cmuli7i1c00246krh5xemmrb0',
  cmuli7i1i00286krhysxgu4b3: 'cmuli7i1j00296krhbceyclps',
  cmuli7i1u002i6krh5o7pmtl2: 'cmuli7i1v002j6krhfiv3tty7',
  cmuli7i2c002s6krh3r79k4u5: 'cmuli7i2e002t6krht7u4d8zr',
};

/** Reviewed solution after answering; option drawings still treat every choice equally. */
export function reviewedSumPairSteps(exerciseId: string | undefined): WorkedStep[] {
  if (!exerciseId) return [];
  const option = reviewedSolutions[exerciseId];
  const pair = option ? reviewedSumPair(exerciseId, option) : undefined;
  if (!pair) return [];
  return [
    { es: `Contamos dos grupos: ${pair.a} y ${pair.b}.`, en: `Count two groups: ${pair.a} and ${pair.b}.` },
    { es: `Juntamos: ${pair.a} + ${pair.b} = ${pair.a + pair.b}.`, en: `Put them together: ${pair.a} + ${pair.b} = ${pair.a + pair.b}.` },
  ];
}