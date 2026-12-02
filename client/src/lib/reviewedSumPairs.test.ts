import { describe, expect, it } from 'vitest';
import { reviewedSumPair, reviewedSumPairSteps } from './reviewedSumPairs.js';

describe('reviewed sum-option drawings across the bank', () => {
  it('explains the reviewed sum pair 8 + 5 = 13 after answering', () => {
    expect(reviewedSumPairSteps('cmuli7i2c002s6krh3r79k4u5').at(-1)?.es).toBe('Juntamos: 8 + 5 = 13.');
    expect(reviewedSumPairSteps('unreviewed')).toEqual([]);
  });
  for (const [exercise, option, a, b] of [
    ['cmuli7i1b00236krhdqpmsz5u', 'cmuli7i1c00246krh5xemmrb0', 6, 4],
    ['cmuli7i1b00236krhdqpmsz5u', 'cmuli7i1c00256krh4wqny448', 6, 3],
    ['cmuli7i1b00236krhdqpmsz5u', 'cmuli7i1c00266krhofui2jpz', 5, 6],
    ['cmuli7i1b00236krhdqpmsz5u', 'cmuli7i1c00276krhhhru62kb', 7, 4],
    ['cmuli7i1i00286krhysxgu4b3', 'cmuli7i1j00296krhbceyclps', 2, 4],
    ['cmuli7i1i00286krhysxgu4b3', 'cmuli7i1j002a6krhbceffyza', 2, 3],
    ['cmuli7i1i00286krhysxgu4b3', 'cmuli7i1j002b6krhig0d5zsb', 6, 6],
    ['cmuli7i1i00286krhysxgu4b3', 'cmuli7i1j002c6krhj31lxl5l', 4, 4],
    ['cmuli7i1u002i6krh5o7pmtl2', 'cmuli7i1v002j6krhfiv3tty7', 9, 5],
    ['cmuli7i1u002i6krh5o7pmtl2', 'cmuli7i1v002k6krhqh4jdq6r', 9, 4],
    ['cmuli7i1u002i6krh5o7pmtl2', 'cmuli7i1v002l6krh1ow5f899', 8, 5],
    ['cmuli7i1u002i6krh5o7pmtl2', 'cmuli7i1v002m6krh5do8x452', 10, 5],
  ] as const) {
    it(`preserves ${a} and ${b} for ${option}`, () => {
      expect(reviewedSumPair(exercise, option)).toEqual({ a, b, object: '🍎' });
      expect(reviewedSumPair('unreviewed', option)).toBeUndefined();
    });
  }
});