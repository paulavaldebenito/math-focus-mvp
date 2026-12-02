import { describe, expect, it } from 'vitest';
import { reviewedLearningFor } from './reviewedLearningBank.js';
import { learningSteps } from './reviewedLearning.js';

describe('literal reviewed bank learning support', () => {
  it('a farm with 47 eggs retains 47 in place value', () => {
    expect(reviewedLearningFor('cmulu2uu5026l4crhcxjyzup7')).toEqual({ kind: 'place', numbers: [47] });
  });
  it('unknown factor 8 × ? = 56 uses 56 ÷ 8, not 8 × 56', () => {
    const d = reviewedLearningFor('cmuli7ipp00na6krhkug3g3v7');
    expect(d?.kind).toBe('arithmetic');
    expect(d && learningSteps(d).at(-1)?.es).toBe('56 ÷ 8 = 7.');
  });
  it('two-stage sticker story finishes at 335', () => {
    const d = reviewedLearningFor('cmuli7ip100mk6krhxg5jh3pp');
    expect(d && learningSteps(d).at(-1)?.es).toBe('425 − 90 = 335.');
  });
  it('a mixed-number fraction sum finishes at 15/4', () => {
    const d = reviewedLearningFor('cmuli7jmy01lk6krhu2rxrmtw');
    expect(d).toEqual({ kind: 'fractionOperation', a: [3, 2], b: [9, 4], op: '+' });
    expect(d && learningSteps(d).at(-1)?.es).toBe('Resultado: 15/4.');
  });
  it('clarified non-overlapping mural sections sum to 7/12', () => {
    const d = reviewedLearningFor('cmulu2ztz073t4crh9xd2i94k');
    expect(d).toEqual({ kind: 'fractionOperation', a: [1, 4], b: [1, 3], op: '+' });
    expect(d && learningSteps(d).at(-1)?.es).toBe('Resultado: 7/12.');
  });
  it('keeps unequal partition claims separate from equal fractions', () => {
    expect(reviewedLearningFor('cmvjh3npj003pa6rhy1z8g15b')).toEqual({ kind: 'partition' });
  });
  it('thirteen quarter-litre glasses retain thirteen quarters', () => {
    const d = reviewedLearningFor('cmvjjdww2003gnirhf2m8e2s3');
    if (d?.kind !== 'fractionFigures') throw new Error('Missing reviewed quarter-litre support');
    expect(d.figures.map(f => [f.num, f.den])).toEqual([[13, 4]]);
  });
  it('eight benches with two children plus three others retains 19 children', () => {
    const d = reviewedLearningFor('cmulu2v4w02hk4crhxsihz3fl');
    expect(d).toEqual({ kind: 'arithmetic', terms: [2, 8, 3], ops: ['×', '+'], object: 'person' });
    expect(d && learningSteps(d).at(-1)?.es).toBe('16 + 3 = 19.');
  });
  it('52 eggs grouped in tens keeps five cartons and two loose eggs', () => {
    const d = reviewedLearningFor('cmuli7idl00az6krhkz59pwlo');
    expect(d?.kind === 'arithmetic' && d.divisionMode).toBe('groupsOf');
    expect(d && learningSteps(d)[0]?.es).toBe('52 ÷ 10 = 5, y sobran 2.');
  });
  it('minimum seats for 130 people in groups of eight needs 17 groups', () => {
    const d = reviewedLearningFor('cmuli7jba019y6krhzwe0h9lf');
    expect(d?.kind === 'arithmetic' && d.divisionAnswer).toBe('capacity');
    expect(d && learningSteps(d).at(-1)?.es).toContain('17 grupos');
  });
  it('2450 plus three lots of 100 finishes at 2750', () => {
    const d = reviewedLearningFor('cmuli7j0200xr6krhc16oh7wf');
    expect(d && learningSteps(d).at(-1)?.es).toBe('300 + 2450 = 2750.');
  });
});