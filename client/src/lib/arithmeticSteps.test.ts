import { describe, expect, it } from 'vitest';
import { arithmeticSteps } from './arithmeticSteps.js';
describe('exact worked arithmetic', () => {
  it('explica cinco saltos de dos hacia atrás desde 20 hasta 10', () => {
    const steps = arithmeticSteps({ kind: 'saltos', emoji: '🚀', start: 20, legs: [{ step: 2, count: 5, back: true }], end: null });
    expect(steps.at(-1)?.es).toContain('20 − 10 = 10');
    expect(steps.at(-1)?.en).toContain('20 − 10 = 10');
  });
  it('explica las cinco partes faltantes de 8 para llegar a 13', () => {
    expect(arithmeticSteps({ kind: 'faltante', known: 8, total: 13, emoji: '🍎' }).at(-1)?.es).toContain('8 + 5 = 13');
  });
  it('no infiere una suma de fracciones solo por sus colores', () => {
    expect(arithmeticSteps({ kind: 'fraccion', bars: [{ den: 4, parts: [2, 3] }] })).toEqual([]);
  });
  it('suma los grupos explícitos 3 y 6 sin inferir objetos del texto', () => {
    const steps = arithmeticSteps({ kind: 'combine', a: 3, b: 6, emoji: '🍎' });
    expect(steps.at(-1)?.es).toContain('3 + 6 = 9');
    expect(steps.at(-1)?.en).toContain('3 + 6 = 9');
  });
  it('quita 3 de 5 y obtiene 2 a partir de cantidades explícitas', () => {
    const steps = arithmeticSteps({ kind: 'takeaway', total: 5, removed: 3, emoji: '🍎' });
    expect(steps.at(-1)?.es).toContain('5 − 3 = 2');
    expect(steps.at(-1)?.en).toContain('5 − 3 = 2');
  });
  it('rechaza restas con más objetos retirados que iniciales', () => {
    expect(arithmeticSteps({ kind: 'takeaway', total: 3, removed: 5 })).toEqual([]);
  });
  it('346 + 289 carries twice and ends at 635', () => {
    const steps = arithmeticSteps({kind:'bloques',terms:[346,289],op:'+'});
    expect(steps.map(s => s.es)).toEqual([
      'unidades: 6 + 9 = 15. Escribe 5 y lleva 1 a la siguiente columna.',
      'decenas: 4 + 8 + 1 = 13. Escribe 3 y lleva 1 a la siguiente columna.',
      'centenas: 3 + 2 + 1 = 6. Escribe 6.',
      'Resultado: 346 + 289 = 635.'
    ]);
  });
  it('452 − 187 regroups units and tens and ends at 265', () => {
    const steps = arithmeticSteps({kind:'bloques',terms:[452,187],op:'−'});
    expect(steps.map(s => s.es)).toContain('unidades: 12 − 7 = 5.');
    expect(steps.map(s => s.es)).toContain('decenas: 14 − 8 = 6.');
    expect(steps.at(-1)?.es).toBe('Resultado: 452 − 187 = 265.');
  });
  it('borrows through zero columns in 1000 − 1', () => {
    const steps = arithmeticSteps({kind:'bloques',terms:[1000,1],op:'−'});
    expect(steps.map(s => s.es)).toContain('decenas: 9 − 0 = 9.');
    expect(steps.at(-1)?.es).toBe('Resultado: 1000 − 1 = 999.');
  });
  it('does not infer a solution from an unrelated drawing', () => {
    expect(arithmeticSteps({kind:'compare',a:4,b:2})).toEqual([]);
  });
  it('6 helados de $10 se leen como 6 grupos de 10 = 60', () => {
    const steps = arithmeticSteps({kind:'bloques',terms:[10,6],op:'×',repeat:true});
    expect(steps[0].es).toBe('6 grupos de 10: 10 + 10 + 10 + 10 + 10 + 10 = 60.');
    expect(steps.at(-1)?.es).toBe('Resultado: 10 × 6 = 60.');
  });
  it('23 × 4 se separa en 20 + 3 y da 92', () => {
    const steps = arithmeticSteps({kind:'bloques',terms:[23,4],op:'×'});
    expect(steps.map(s => s.es)).toContain('Suma: 80 + 12 = 92.');
    expect(steps.at(-1)?.es).toBe('Resultado: 23 × 4 = 92.');
  });
  it('45 ÷ 9 = 5 exacto', () => {
    expect(arithmeticSteps({kind:'bloques',terms:[45,9],op:'÷'}).at(-1)?.es).toBe('Resultado: 45 ÷ 9 = 5.');
  });
  it('245 ÷ 6 = 40 y sobran 5', () => {
    expect(arithmeticSteps({kind:'bloques',terms:[245,6],op:'÷'}).at(-1)?.es).toBe('Resultado: 245 ÷ 6 = 40, y sobran 5.');
  });
  it('no divide por cero', () => {
    expect(arithmeticSteps({kind:'bloques',terms:[5,0],op:'÷'})).toEqual([]);
  });
  it('45 ÷ 9 se cuenta de 9 en 9 hasta 5 grupos', () => {
    expect(arithmeticSteps({kind:'bloques',terms:[45,9],op:'÷'})[0].es).toBe('Forma grupos de 9 y cuenta: 9, 18, 27, 36, 45. Son 5 grupos.');
  });
  it('4 × 7 sin historia también se lee como 4 grupos de 7 = 28', () => {
    expect(arithmeticSteps({kind:'bloques',terms:[7,4],op:'×'})[0].es).toBe('4 grupos de 7: 7 + 7 + 7 + 7 = 28.');
  });
});

describe('pasos según la historia del dibujo', () => {
  const v = (op: '×' | '÷', a: number, b: number, mode: string) => ({ kind: 'bloques', terms: [a, b], op, story: { mode, label: { es: '', en: '' } } }) as never;
  it('precio: primero lee el dibujo con el precio y la cantidad', () => {
    expect(arithmeticSteps(v('×', 10, 6, 'price'))[0].es).toBe('Mira el dibujo: son 6 y cada uno cuesta $10. Sumamos $10, 6 veces.');
  });
  it('repartir: reparte de a uno y dice cuánto recibe cada parte', () => {
    const s = arithmeticSteps(v('÷', 12, 3, 'share')).map((x) => x.es);
    expect(s[0]).toBe('Mira el dibujo: hay 12 para repartir en 3 partes iguales.');
    expect(s[1]).toContain('cada parte recibe 4');
    expect(s.at(-1)).toBe('Resultado: 12 ÷ 3 = 4.');
  });
});

describe('pasos de un dibujo de grupos iguales', () => {
  const g = (unknown: 'total' | 'each' | 'groups', n: Record<string, number>) =>
    ({ kind: 'grupos', unknown, emoji: 'alfajor', container: '📦', ...n }) as never;
  it('3 cajas con 5 alfajores: 3 × 5 = 15', () => {
    expect(arithmeticSteps(g('total', { groups: 3, each: 5 })).map((s) => s.es)).toEqual([
      'Mira el dibujo: hay 3 grupos de 5.',
      '3 grupos de 5: 5 + 5 + 5 = 15.',
      'Resultado: 3 × 5 = 15.',
    ]);
  });
  it('repartir 12 en 4 grupos: a cada grupo le tocan 3', () => {
    const s = arithmeticSteps(g('each', { total: 12, groups: 4 })).map((x) => x.es);
    expect(s[0]).toBe('Mira el dibujo: hay 12 para repartir en 4 grupos iguales.');
    expect(s.at(-1)).toBe('Resultado: 12 ÷ 4 = 3.');
  });
  it('agrupar 12 de a 5: 2 grupos y sobran 2', () => {
    expect(arithmeticSteps(g('groups', { total: 12, each: 5 })).at(-1)?.es).toBe('Resultado: 12 ÷ 5 = 2, y sobran 2.');
  });
  it('no inventa pasos si al dibujo le falta un número', () => {
    expect(arithmeticSteps(g('total', { groups: 3 }))).toEqual([]);
  });
});
