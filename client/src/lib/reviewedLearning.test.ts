import { describe, expect, it } from 'vitest';
import { fractionOperation, learningDigits, learningSteps, roundedNumber, smallestNumber } from './reviewedLearning.js';

describe('reviewed learning quantities across MVP topics', () => {
  it('1/2 + 1/4 uses four equal parts and gives 3/4', () => {
    expect(fractionOperation([1, 2], [1, 4], '+')).toEqual({ den: 4, left: 2, right: 1, num: 3, simplified: [3, 4] });
  });
  it('5/6 − 1/3 removes two sixths and gives 1/2', () => {
    expect(fractionOperation([5, 6], [1, 3], '-')).toEqual({ den: 6, left: 5, right: 2, num: 3, simplified: [1, 2] });
  });
  it('1 1/2 + 2 1/4 keeps all fifteen fourths', () => {
    expect(fractionOperation([3, 2], [9, 4], '+')?.num).toBe(15);
  });
  it('rejects zero denominators and negative fractional remainder', () => {
    expect(fractionOperation([1, 0], [1, 4], '+')).toBeNull();
    expect(fractionOperation([1, 4], [1, 2], '-')).toBeNull();
  });
  it('3,040,705 keeps one column per place, including zeroes', () => {
    expect(learningDigits(3040705).map(c => c.digit)).toEqual([3, 0, 4, 0, 7, 0, 5]);
    expect(learningDigits(3040705).map(c => c.value)).toEqual([1000000, 100000, 10000, 1000, 100, 10, 1]);
  });
  it('43,950 rounds to 44,000, not 43,000', () => {
    expect(roundedNumber(43950, 1000)).toEqual({ low: 43000, high: 44000, result: 44000 });
  });
  it('digits 5,0,3,8 form 3058 without a leading zero', () => {
    expect(smallestNumber([5, 0, 3, 8])).toBe(3058);
  });
  it('250 + 175 − 90 is solved in story order, giving 335', () => {
    expect(learningSteps({ kind: 'arithmetic', terms: [250, 175, 90], ops: ['+', '−'] }).at(-1)?.es).toBe('425 − 90 = 335.');
  });
  it('complete groups retain the remainder instead of presenting a decimal count', () => {
    expect(learningSteps({ kind: 'arithmetic', terms: [1250000, 100000], ops: ['÷'] }).at(-1)?.es).toBe('1250000 ÷ 100000 = 12, y sobran 50000.');
  });
  it('45 people in groups of 4 need 12 groups, not 11', () => {
    expect(learningSteps({ kind: 'arithmetic', terms: [45, 4], ops: ['÷'], divisionAnswer: 'capacity' }).at(-1)?.es).toContain('12 grupos');
  });
  it('350 objects shared between 8 have six left over', () => {
    expect(learningSteps({ kind: 'arithmetic', terms: [350, 8], ops: ['÷'], divisionAnswer: 'remainder' }).at(-1)?.es).toBe('Sobran 6.');
  });
});