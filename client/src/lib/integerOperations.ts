import type { WorkedStep } from '../api/types.js';

/** Explicit operands and bounds reviewed for one bank exercise; never parsed from prose. */
export type IntegerAid = {
  left: number;
  right: number;
  op: 'add' | 'subtract';
  min: number;
  max: number;
  tick: number;
};

export function formatInteger(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : String(value);
}

function operand(value: number): string {
  return value < 0 ? `(${formatInteger(value)})` : formatInteger(value);
}

export function integerOperation(aid: IntegerAid) {
  const values = [aid.left, aid.right, aid.min, aid.max, aid.tick];
  if (!values.every(Number.isSafeInteger) || aid.tick <= 0 || aid.max <= aid.min) {
    throw new Error('An integer aid needs safe integer operands, a positive tick and ordered bounds');
  }
  const delta = aid.op === 'add' ? aid.right : -aid.right;
  const result = aid.left + delta;
  if (!Number.isSafeInteger(result) || aid.left < aid.min || aid.left > aid.max || result < aid.min || result > aid.max) {
    throw new Error('The start and result must stay inside the reviewed number-line bounds');
  }
  return { delta, result, direction: delta < 0 ? 'left' as const : 'right' as const };
}

export function integerExpression(aid: IntegerAid, withResult = false): string {
  const expression = `${formatInteger(aid.left)} ${aid.op === 'add' ? '+' : '−'} ${operand(aid.right)}`;
  return withResult ? `${expression} = ${formatInteger(integerOperation(aid).result)}` : `${expression} =`;
}

export function integerMovement(aid: IntegerAid, lang: 'es' | 'en'): string {
  const { delta } = integerOperation(aid);
  const amount = Math.abs(delta);
  if (aid.op === 'subtract' && aid.right < 0) {
    return lang === 'es'
      ? `Restar un negativo cambia la dirección: avanza ${amount} ${amount === 1 ? 'paso' : 'pasos'} a la derecha.`
      : `Subtracting a negative reverses the direction: move ${amount} ${amount === 1 ? 'step' : 'steps'} right.`;
  }
  if (lang === 'es') {
    return delta < 0
      ? `Retrocede ${amount} ${amount === 1 ? 'paso' : 'pasos'} a la izquierda.`
      : `Avanza ${amount} ${amount === 1 ? 'paso' : 'pasos'} a la derecha.`;
  }
  return delta < 0
    ? `Move ${amount} ${amount === 1 ? 'step' : 'steps'} left.`
    : `Move ${amount} ${amount === 1 ? 'step' : 'steps'} right.`;
}

export function integerSteps(aid: IntegerAid): WorkedStep[] {
  const { result } = integerOperation(aid);
  return [
    {
      es: `Partimos en ${formatInteger(aid.left)} en la recta numérica.`,
      en: `Start at ${formatInteger(aid.left)} on the number line.`,
    },
    { es: integerMovement(aid, 'es'), en: integerMovement(aid, 'en') },
    {
      es: `Llegamos a ${formatInteger(result)}. Entonces, ${integerExpression(aid, true)}.`,
      en: `We land on ${formatInteger(result)}. So, ${integerExpression(aid, true)}.`,
    },
  ];
}
