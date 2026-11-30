import { isEmojiModel, type ExercisePublic, type WorkedStep } from '../api/types.js';

/** Exact, deterministic solution only for structured, nonnegative integer operands. */
export function arithmeticSteps(visual: ExercisePublic['visual']): WorkedStep[] {
  if (!isEmojiModel(visual) || visual.kind !== 'bloques' || !['+', '−'].includes(visual.op)) return [];
  const [a, b] = visual.terms;
  if (![a, b].every(n => Number.isSafeInteger(n) && n >= 0 && n <= 999999) || (visual.op === '−' && a < b)) return [];
  const steps: WorkedStep[] = [];
  const add = (es: string, en: string) => steps.push({ es, en });
  const namesEs = ['unidades', 'decenas', 'centenas', 'unidades de mil', 'decenas de mil', 'centenas de mil'];
  const namesEn = ['ones', 'tens', 'hundreds', 'thousands', 'ten-thousands', 'hundred-thousands'];
  const length = Math.max(String(a).length, String(b).length);
  const digits = Array.from({ length }, (_, i) => Math.floor(a / 10 ** i) % 10);
  let carry = 0;
  for (let i = 0; i < length; i++) {
    const x = digits[i] ?? 0;
    const y = Math.floor(b / 10 ** i) % 10;
    if (visual.op === '+') {
      const total = x + y + carry;
      const expression = `${x} + ${y}${carry ? ` + ${carry}` : ''} = ${total}`;
      const nextCarry = Math.floor(total / 10);
      add(`${namesEs[i]}: ${expression}. Escribe ${total % 10}${nextCarry ? ' y lleva 1 a la siguiente columna' : ''}.`, `${namesEn[i]}: ${expression}. Write ${total % 10}${nextCarry ? ' and carry 1 to the next column' : ''}.`);
      carry = nextCarry;
    } else {
      if (x < y) {
        let from = i + 1;
        while (from < length && (digits[from] ?? 0) === 0) from++;
        digits[from] = (digits[from] ?? 0) - 1;
        for (let j = from - 1; j > i; j--) digits[j] = 9;
        digits[i] = x + 10;
        add(`Reagrupa: cambia 1 de ${namesEs[from]} por 10 de la columna siguiente${from > i + 1 ? ', hasta llegar a esta columna' : ''}. Ahora tienes ${x + 10} ${namesEs[i]}.`, `Regroup: exchange 1 ${namesEn[from]} for 10 in the next column${from > i + 1 ? ', continuing down to this column' : ''}. You now have ${x + 10} ${namesEn[i]}.`);
      }
      const adjusted = digits[i] ?? 0;
      add(`${namesEs[i]}: ${adjusted} − ${y} = ${adjusted - y}.`, `${namesEn[i]}: ${adjusted} − ${y} = ${adjusted - y}.`);
    }
  }
  add(`Resultado: ${a} ${visual.op} ${b} = ${visual.op === '+' ? a + b : a - b}.`, `Result: ${a} ${visual.op} ${b} = ${visual.op === '+' ? a + b : a - b}.`);
  return steps;
}