import { describe, expect, it } from 'vitest';
import { formatInteger, integerExpression, integerMovement, integerOperation, integerSteps, type IntegerAid } from './integerOperations.js';

const base: IntegerAid = { left: 3, right: -5, op: 'add', min: -8, max: 8, tick: 1 };

describe('Integer number-line operations', () => {
  it('3 + (−5) starts at 3 and moves five steps left to −2', () => {
    expect(integerOperation(base)).toEqual({ delta: -5, result: -2, direction: 'left' });
    expect(integerExpression(base)).toBe('3 + (−5) =');
    expect(integerExpression(base, true)).toBe('3 + (−5) = −2');
  });

  it('−4 + 7 moves right and crosses zero to 3', () => {
    const aid = { ...base, left: -4, right: 7 };
    expect(integerOperation(aid)).toEqual({ delta: 7, result: 3, direction: 'right' });
    expect(integerSteps(aid)[1]?.es).toBe('Avanza 7 pasos a la derecha.');
  });

  it('−2 − 3 moves three steps left to −5', () => {
    const aid = { ...base, left: -2, right: 3, op: 'subtract' as const };
    expect(integerOperation(aid).result).toBe(-5);
    expect(integerMovement(aid, 'es')).toBe('Retrocede 3 pasos a la izquierda.');
  });

  it('5 − (−2) reverses direction and moves two steps right to 7', () => {
    const aid = { ...base, left: 5, right: -2, op: 'subtract' as const };
    expect(integerOperation(aid)).toEqual({ delta: 2, result: 7, direction: 'right' });
    expect(integerMovement(aid, 'es')).toContain('Restar un negativo cambia la dirección');
    expect(integerSteps(aid)[2]?.es).toContain('5 − (−2) = 7');
  });

  it('uses a mathematical minus sign and provides three bilingual steps', () => {
    expect(formatInteger(-12)).toBe('−12');
    const steps = integerSteps(base);
    expect(steps).toHaveLength(3);
    for (const step of steps) {
      expect(step.es.length).toBeGreaterThan(0);
      expect(step.en.length).toBeGreaterThan(0);
    }
  });

  it('rejects a drawing whose start or result lies outside its explicit bounds', () => {
    expect(() => integerOperation({ ...base, min: -1 })).toThrow();
    expect(() => integerOperation({ ...base, left: 7, right: 5 })).toThrow();
    expect(() => integerOperation({ ...base, tick: 0 })).toThrow();
  });
});
