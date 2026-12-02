import { describe, expect, it } from 'vitest';
import { distribution, fractionBarSum, learningJumps, missingQuantity } from './visualLearning.js';

describe('visual support uses exact authored quantities, including the answer', () => {
  it('20 pencils shared between 4 boxes gives 5 in each', () => {
    expect(distribution(20, 4)).toEqual({ each: 5, remainder: 0 });
  });
  it('12 grouped by 5 keeps two leftover objects', () => {
    expect(distribution(12, 5)).toEqual({ each: 2, remainder: 2 });
  });
  it('does not divide by zero or accept fractional object counts', () => {
    expect(distribution(12, 0)).toBeNull();
    expect(distribution(12.5, 2)).toBeNull();
  });
  it('shows the five missing objects in 8 + 5 = 13', () => {
    expect(missingQuantity(8, 13)).toBe(5);
    expect(missingQuantity(14, 13)).toBeNull();
  });
  it('five backwards jumps of 2 from 20 end at 10', () => {
    expect(learningJumps({ kind: 'saltos', emoji: '🚀', start: 20, legs: [{ step: 2, count: 5, back: true }], end: null }).end).toBe(10);
  });
  it('20 to 6 in backwards jumps of 2 is seven jumps', () => {
    expect(learningJumps({ kind: 'saltos', emoji: '🚀', start: 20, legs: [{ step: 2, count: null, back: true }], end: 6 }).legs[0]?.count).toBe(7);
  });
  it('two jumps from 3 to 13 have size 5', () => {
    expect(learningJumps({ kind: 'saltos', emoji: '🚀', start: 3, legs: [{ step: null, count: 2, back: false }], end: 13 }).legs[0]?.step).toBe(5);
  });
  it('does not invent a noninteger or ambiguous jump', () => {
    expect(learningJumps({ kind: 'saltos', emoji: '🚀', start: 0, legs: [{ step: null, count: 3, back: false }], end: 10 }).legs[0]?.step).toBeNull();
    expect(learningJumps({ kind: 'saltos', emoji: '🚀', start: 0, legs: [{ step: null, count: null, back: false }], end: 10 }).legs[0]?.count).toBeNull();
  });
  it('two fourths plus three fourths keeps five fourths, not a truncated whole', () => {
    expect(fractionBarSum({ den: 4, parts: [2, 3] })).toEqual({ numerator: 5, denominator: 4, whole: 1, remainder: 1 });
  });
  it('fraction addition keeps the same denominator', () => {
    expect(fractionBarSum({ den: 5, parts: [2, 1] })).toEqual({ numerator: 3, denominator: 5, whole: 0, remainder: 3 });
    expect(fractionBarSum({ den: 0, parts: [1] })).toBeNull();
  });
});