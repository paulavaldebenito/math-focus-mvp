import { isEmojiModel, isJumpsVisual, type EmojiModelVisual, type ExercisePublic, type WorkedStep } from '../api/types.js';
import { learningJumps, missingQuantity } from './visualLearning.js';

/** Exact, deterministic solution only for structured, nonnegative integer operands. */
export function arithmeticSteps(visual: ExercisePublic['visual']): WorkedStep[] {
  if (isJumpsVisual(visual)) {
    const solved = learningJumps(visual);
    if (solved.end === null || solved.legs.some(leg => leg.step === null || leg.count === null)) return [];
    let position = solved.start;
    const steps: WorkedStep[] = [{ es: `Partimos en ${position}.`, en: `Start at ${position}.` }];
    for (const leg of solved.legs) {
      if (leg.step === null || leg.count === null) return [];
      const next = position + (leg.back ? -1 : 1) * leg.count * leg.step;
      steps.push({ es: `${leg.count} saltos de ${leg.step} hacia ${leg.back ? 'atrás' : 'adelante'}: ${position} ${leg.back ? '−' : '+'} ${leg.count * leg.step} = ${next}.`, en: `${leg.count} jumps of ${leg.step} ${leg.back ? 'backward' : 'forward'}: ${position} ${leg.back ? '−' : '+'} ${leg.count * leg.step} = ${next}.` });
      position = next;
    }
    if (position !== solved.end) return [];
    return steps;
  }
  if (visual?.kind === 'combine') {
    const { a, b } = visual;
    if (!ok(a) || !ok(b) || !ok(a + b)) return [];
    return [
      { es: `Hay ${a} y agregamos ${b}.`, en: `There are ${a}. Add ${b} more.` },
      { es: `Juntamos los dos grupos: ${a} + ${b} = ${a + b}.`, en: `Put the two groups together: ${a} + ${b} = ${a + b}.` },
    ];
  }
  if (visual?.kind === 'takeaway') {
    const { total, removed } = visual;
    if (!ok(total) || !ok(removed) || removed > total) return [];
    return [
      { es: `Había ${total}. Quitamos ${removed}: están tachados.`, en: `There were ${total}. Take away ${removed}: they are crossed out.` },
      { es: `Quedan ${total - removed}: ${total} − ${removed} = ${total - removed}.`, en: `${total - removed} remain: ${total} − ${removed} = ${total - removed}.` },
    ];
  }
  if (!isEmojiModel(visual)) return [];
  if (visual.kind === 'faltante') {
    const missing = missingQuantity(visual.known, visual.total);
    if (missing === null) return [];
    return [
      { es: `Hay ${visual.known}. Queremos llegar a ${visual.total}.`, en: `There are ${visual.known}. We want to reach ${visual.total}.` },
      { es: `Faltan ${missing}: ${visual.total} − ${visual.known} = ${missing}.`, en: `${missing} are missing: ${visual.total} − ${visual.known} = ${missing}.` },
      { es: `Juntamos: ${visual.known} + ${missing} = ${visual.total}.`, en: `Put them together: ${visual.known} + ${missing} = ${visual.total}.` },
    ];
  }
  if (visual.kind === 'grupos') return gruposSteps(visual);
  if (visual.kind !== 'bloques') return [];
  if (visual.op === '×' || visual.op === '÷') {
    const [a, b] = visual.terms;
    const steps = visual.op === '×' ? multiplySteps(a, b, visual.repeat === true) : divideSteps(a, b, visual.story?.mode);
    const intro = steps.length ? storyStep(visual.op, a, b, visual.story?.mode) : null;
    return intro ? [intro, ...steps] : steps;
  }
  if (!['+', '−'].includes(visual.op)) return [];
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

const ok = (n: number, max = 999999) => Number.isSafeInteger(n) && n >= 0 && n <= max;

/**
 * Grupos iguales dibujados (multiplicar, repartir, agrupar). Los pasos leen el mismo
 * dibujo que ve el niño: primero con palabras lo que hay en la pantalla, después la cuenta.
 */
function gruposSteps(visual: Extract<EmojiModelVisual, { kind: 'grupos' }>): WorkedStep[] {
  const { groups: g, each: e, total: t, unknown } = visual;
  if (unknown === 'total') {
    if (g === undefined || e === undefined || !ok(g) || !ok(e) || g < 2 || g > 20 || e < 1 || e > 999) return [];
    const p = g * e;
    if (!ok(p)) return [];
    const sum = Array(g).fill(e).join(' + ');
    const steps: WorkedStep[] = [{ es: `Mira el dibujo: hay ${g} grupos de ${e}.`, en: `Look at the drawing: there are ${g} groups of ${e}.` }];
    if (g <= 10) steps.push({ es: `${g} grupos de ${e}: ${sum} = ${p}.`, en: `${g} groups of ${e}: ${sum} = ${p}.` });
    steps.push({ es: `Resultado: ${g} × ${e} = ${p}.`, en: `Result: ${g} × ${e} = ${p}.` });
    return steps;
  }
  if (unknown === 'each') {
    if (t === undefined || g === undefined || !ok(t) || !ok(g) || g < 2) return [];
    const intro: WorkedStep = { es: `Mira el dibujo: hay ${t} para repartir en ${g} grupos iguales.`, en: `Look at the drawing: there are ${t} to share into ${g} equal groups.` };
    return [intro, ...divideSteps(t, g, 'share')];
  }
  if (t === undefined || e === undefined || !ok(t) || !ok(e) || e < 2) return [];
  const intro: WorkedStep = { es: `Mira el dibujo: hay ${t} y armamos grupos de ${e}.`, en: `Look at the drawing: there are ${t} and we make groups of ${e}.` };
  return [intro, ...divideSteps(t, e, 'groupsOf')];
}

/** a × b. With `repeat`, the drawing shows b groups of a, so a small b is read as repeated addition. */
function multiplySteps(a: number, b: number, repeat: boolean): WorkedStep[] {
  if (!ok(a, 9999) || !ok(b, 9999)) return [];
  const steps: WorkedStep[] = [];
  const add = (es: string, en: string) => steps.push({ es, en });
  const p = a * b;
  if ((repeat || a <= 10) && b >= 2 && b <= 10) {
    const sum = Array(b).fill(a).join(' + ');
    add(`${b} grupos de ${a}: ${sum} = ${p}.`, `${b} groups of ${a}: ${sum} = ${p}.`);
  } else {
    // Se descompone el factor más grande por valor posicional: 23 × 4 = 20 × 4 + 3 × 4.
    const [big, small] = a >= b ? [a, b] : [b, a];
    const parts = String(big).split('').map((d, i, all) => Number(d) * 10 ** (all.length - 1 - i)).filter((n) => n > 0);
    if (parts.length > 1) {
      add(`Separa ${big} en ${parts.join(' + ')}.`, `Split ${big} into ${parts.join(' + ')}.`);
      const partials = parts.map((n) => `${n} × ${small} = ${n * small}`).join('; ');
      add(`Multiplica cada parte: ${partials}.`, `Multiply each part: ${partials}.`);
      add(`Suma: ${parts.map((n) => n * small).join(' + ')} = ${p}.`, `Add: ${parts.map((n) => n * small).join(' + ')} = ${p}.`);
    }
  }
  add(`Resultado: ${a} × ${b} = ${p}.`, `Result: ${a} × ${b} = ${p}.`);
  return steps;
}

/** a ÷ b, showing the remainder when the division is not exact. */
function divideSteps(a: number, b: number, mode?: string): WorkedStep[] {
  if (!ok(a) || !ok(b) || b === 0) return [];
  const q = Math.floor(a / b);
  const r = a - q * b;
  const steps: WorkedStep[] = [];
  const add = (es: string, en: string) => steps.push({ es, en });
  if (q >= 1 && q <= 10 && (mode === 'share' || mode === 'lengthShare' || mode === 'priceShare')) {
    add(`Reparte de a uno en las ${b} partes, hasta que no alcance para otra vuelta: cada parte recibe ${q}.`, `Share one at a time into the ${b} parts until there is not enough for another round: each part gets ${q}.`);
  } else if (q >= 1 && q <= 10) {
    const counts = Array.from({ length: q }, (_, i) => (i + 1) * b).join(', ');
    add(`Forma grupos de ${b} y cuenta: ${counts}. Son ${q} grupos.`, `Make groups of ${b} and count: ${counts}. That is ${q} groups.`);
  }
  add(`Busca cuántas veces cabe ${b} en ${a}: ${b} × ${q} = ${q * b}.`, `Find how many times ${b} fits in ${a}: ${b} × ${q} = ${q * b}.`);
  if (r > 0) {
    add(`Sobran ${a} − ${q * b} = ${r}, que es menos que ${b}.`, `${a} − ${q * b} = ${r} is left over, less than ${b}.`);
    add(`Resultado: ${a} ÷ ${b} = ${q}, y sobran ${r}.`, `Result: ${a} ÷ ${b} = ${q}, with ${r} left over.`);
  } else {
    add(`Resultado: ${a} ÷ ${b} = ${q}.`, `Result: ${a} ÷ ${b} = ${q}.`);
  }
  return steps;
}

/** Primer paso amable: cuenta con palabras lo que muestra el dibujo de la historia revisada. */
export function storyStep(op: '×' | '÷', a: number, b: number, mode?: string): WorkedStep | null {
  if (op === '×') {
    if (mode === 'price') return { es: `Mira el dibujo: son ${b} y cada uno cuesta $${a}. Sumamos $${a}, ${b} veces.`, en: `Look at the drawing: there are ${b} and each costs $${a}. Add $${a}, ${b} times.` };
    if (mode === 'groups' || mode === 'plain') return { es: `Mira el dibujo: hay ${b} grupos y cada grupo tiene ${a}.`, en: `Look at the drawing: there are ${b} groups with ${a} in each.` };
    return null;
  }
  switch (mode) {
    case 'length': return { es: `Mira la cinta: mide ${a} cm. La cortamos en trozos de ${b} cm.`, en: `Look at the ribbon: it is ${a} cm. Cut it into pieces of ${b} cm.` };
    case 'lengthShare': return { es: `Mira la cinta: mide ${a} cm. La cortamos en ${b} partes iguales.`, en: `Look at the ribbon: it is ${a} cm. Cut it into ${b} equal parts.` };
    case 'priceShare': return { es: `El total es $${a}. Se paga igual entre ${b}.`, en: `The total is $${a}. It is split equally among ${b}.` };
    case 'share': return { es: `Mira el dibujo: hay ${a} para repartir en ${b} partes iguales.`, en: `Look at the drawing: there are ${a} to share into ${b} equal parts.` };
    case 'groupsOf': return { es: `Mira el dibujo: hay ${a} y armamos grupos de ${b}.`, en: `Look at the drawing: there are ${a} and we make groups of ${b}.` };
    default: return null;
  }
}
