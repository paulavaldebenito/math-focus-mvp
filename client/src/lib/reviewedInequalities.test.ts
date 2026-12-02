import { describe, expect, it } from 'vitest';
import { inequalityContains, inequalitySolution, inequalitySteps, reviewedInequalities, reviewedInequalityFor, type InequalityAid } from './reviewedInequalities.js';
import bank from '../../../server/prisma/seed/ids/ids_ejercicios.json';

const base: InequalityAid = { a: 1, b: 3, c: 8, sign: '<', variable: 'x', expression: 'x + 3 < 8', min: 0, max: 10, tick: 1, task: 'choice', paths: [] };
describe('Reviewed inequality quantities', () => {
  it('x + 3 < 8 gives an open endpoint at 5, pointing left', () => {
    expect(inequalitySolution(base)).toEqual({ boundary: 5, sign: '<', included: false, direction: 'left' });
    expect(inequalityContains(base, 4)).toBe(true);
    expect(inequalityContains(base, 5)).toBe(false);
  });
  it('subtracting 4 on the left requires adding 4, without reversing <', () => {
    const aid = reviewedInequalities['cmuli7je301cn6krhc3muwkyp'];
    if (!aid) throw new Error('Missing reviewed row');
    expect(inequalitySolution(aid)).toEqual({ boundary: 10, sign: '<', included: false, direction: 'left' });
    expect(inequalityContains(aid, 9)).toBe(true);
    expect(inequalityContains(aid, 10)).toBe(false);
  });
  it('dividing −2x < 6 by −2 reverses the sign to x > −3', () => {
    const aid = { ...base, a: -2, b: 0, c: 6 };
    expect(inequalitySolution(aid)).toEqual({ boundary: -3, sign: '>', included: false, direction: 'right' });
    expect(inequalityContains(aid, -2)).toBe(true);
    expect(inequalityContains(aid, -4)).toBe(false);
  });
  it('multiplying x ÷ (−2) ≤ 3 by −2 gives x ≥ −6 and includes −6', () => {
    const aid: InequalityAid = { ...base, a: -.5, b: 0, c: 3, sign: '≤' };
    expect(inequalitySolution(aid)).toEqual({ boundary: -6, sign: '≥', included: true, direction: 'right' });
    expect(inequalityContains(aid, -6)).toBe(true);
    expect(inequalityContains(aid, -7)).toBe(false);
  });
  it('positive multiplication/division never changes the sign', () => {
    expect(inequalitySolution({ ...base, a: 2, b: 0, c: 6 }).sign).toBe('<');
    expect(inequalitySolution({ ...base, a: .5, b: 0, c: 3 }).sign).toBe('<');
  });
  it.each(['<', '>', '≤', '≥'] as const)('each negative-coefficient sign %s agrees with substitution', sign => {
    const aid = { ...base, a: -2, b: 0, c: 6, sign };
    const result = inequalitySolution(aid);
    for (const value of [-4, -3, -2]) {
      const solutionSide = result.sign === '<' ? value < -3 : result.sign === '>' ? value > -3 : result.sign === '≤' ? value <= -3 : value >= -3;
      expect(inequalityContains(aid, value)).toBe(solutionSide);
    }
  });
  it('fifteen original bank rows retain their literal expressions and one valid choice', () => {
    expect(Object.keys(reviewedInequalities)).toHaveLength(15);
    for (const [id, aid] of Object.entries(reviewedInequalities)) {
      const row = bank.find(item => item.id === id);
      if (!row) throw new Error(`Missing bank row ${id}`);
      expect(row.prompt.includes(aid.expression)).toBe(true);
      const values = Object.keys(row.options).map(label => Number(label.replace(/^−/, '-'))).filter(value => inequalityContains(aid, value));
      if (aid.task === 'choice') expect(values).toHaveLength(1);
      if (aid.task === 'least-natural') expect(Math.min(...values)).toBe(5);
      if (aid.task === 'greatest-natural') expect(Math.max(...values)).toBe(9);
      expect(inequalitySteps(aid).length).toBeGreaterThanOrEqual(3);
    }
  });
  it('the new bank includes real sign-reversal practice, not only a helper example', () => {
    const multiplication = reviewedInequalities['cmx6iqr7m00396um23ya7uqky'];
    const division = reviewedInequalities['cmx6iqr7r003o6um27ib9ezwa'];
    if (!multiplication || !division) throw new Error('Missing new negative inequality rows');
    expect(inequalitySolution(multiplication)).toEqual({ boundary: -3, sign: '>', included: false, direction: 'right' });
    expect(inequalitySolution(division)).toEqual({ boundary: -6, sign: '≥', included: true, direction: 'right' });
    expect(inequalitySteps(multiplication)[1]?.es).toContain('entre −2. Es negativo: el orden se invierte');
    expect(inequalitySteps(multiplication)[2]?.es).toContain('x > −3');
    expect(inequalitySteps(division)[1]?.es).toContain('por −2. Es negativo: el orden se invierte');
    expect(inequalitySteps(division)[2]?.es).toContain('x ≥ −6');
  });
  it('never overrides unknown IDs, unreviewed images or structured visuals', () => {
    const id = 'cmuli7jdz01ci6krhlr5cioby';
    expect(reviewedInequalityFor(id, null, null)).toBe(reviewedInequalities[id]);
    expect(reviewedInequalityFor('unknown', null, null)).toBeUndefined();
    expect(reviewedInequalityFor(id, null, { kind: 'bloques', terms: [10, 6], op: '−' })).toBeUndefined();
    expect(reviewedInequalityFor(id, { kind: 'line', src: { es: '/other-es.svg', en: '/other-en.svg' }, size: { es: { width: 1, height: 1 }, en: { width: 1, height: 1 } }, alt: { es: '', en: '' } }, null)).toBeUndefined();
  });
  it('rejects a zero coefficient rather than drawing an invalid boundary', () => {
    expect(() => inequalitySolution({ ...base, a: 0 })).toThrow();
  });
});