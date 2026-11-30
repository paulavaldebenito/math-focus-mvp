import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { LangReactContext } from './i18n.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { reviewedReuseCountingFirstGrade, reviewedReuseCountingSecondGrade } from './reviewedReuseCountingBatch.js';

const expected: Array<[string, string, number, number]> = [
  ['1_basico', 'cmtsx18lj004aftrh2b0tlh6q', 14, 6], ['1_basico', 'cmulu2sji000i4crhywyvwlvj', 10, 0],
  ['1_basico', 'cmulu2sl100214crhtqh2toqn', 20, 8], ['1_basico', 'cmulu2slg002g4crhkrm3b2pw', 19, 12],
  ['1_basico', 'cmulu2spc006r4crh7ta608q2', 12, 5], ['1_basico', 'cmulu2sv900cl4crhgv4dnlol', 20, 20],
  ['2_basico', 'cmtsx18qd007oftrh9j9dei88', 88, 45], ['2_basico', 'cmulu2ulw01z14crh5toxan66', 88, 45],
  ['2_basico', 'cmulu2uof021j4crh4p94a0p7', 35, 12], ['2_basico', 'cmulu2up002234crhgvs5avbt', 56, 23],
  ['2_basico', 'cmulu2upi022l4crhefdiajbn', 88, 45], ['2_basico', 'cmulu2uqd023d4crh1szhhe1l', 68, 24],
  ['2_basico', 'cmulu2ure024b4crhfvuv151n', 35, 12], ['2_basico', 'cmulu2ulk01yn4crh5quh7qf0', 65, 0],
  ['2_basico', 'cmulu2uoo021r4crh5wbtug19', 38, 0], ['2_basico', 'cmulu2uot021v4crhrb4qe5id', 59, 0],
  ['2_basico', 'cmulu2upf022h4crhgn4ld329', 89, 0], ['2_basico', 'cmulu2uqu023v4crhpamxpxu8', 89, 0],
];

const expectedAssets: Record<string, string> = {
  cmtsx18lj004aftrh2b0tlh6q: 'illustrated-bird',
  cmulu2sji000i4crhywyvwlvj: 'illustrated-person',
  cmulu2sl100214crhtqh2toqn: 'illustrated-person',
  cmulu2slg002g4crhkrm3b2pw: 'illustrated-person',
  cmulu2spc006r4crh7ta608q2: 'illustrated-person',
  cmulu2sv900cl4crhgv4dnlol: 'illustrated-fossil',
  cmtsx18qd007oftrh9j9dei88: 'illustrated-bird',
  cmulu2ulw01z14crh5toxan66: 'illustrated-pigeon',
  cmulu2ure024b4crhfvuv151n: 'illustrated-rowboat',
  cmulu2ulk01yn4crh5quh7qf0: 'illustrated-chick',
  cmulu2uoo021r4crh5wbtug19: 'illustrated-fossil',
  cmulu2upf022h4crhgn4ld329: 'illustrated-fossil',
};

describe('Reviewed reuse counting batch', () => {
  it('covers every reviewed entry', () => {
    expect(Object.keys(reviewedReuseCountingFirstGrade).length + Object.keys(reviewedReuseCountingSecondGrade).length).toBe(expected.length);
  });
  for (const [grade, id, total, removed] of expected) for (const lang of ['es', 'en'] as const) {
    it(`shows ${total} objects with ${removed} removed for ${id} in ${lang}`, () => {
      const src = { es: `/banco-imagenes/${grade}/es/${id}.svg`, en: `/banco-imagenes/${grade}/en/${id}.svg` };
      expect(reviewedIllustration({ ...src, en: '/unreviewed.svg' })).toBeNull();
      const { container } = render(<LangReactContext.Provider value={{ lang, setLang: () => {} }}>
        <ExerciseIllustration image={{ kind: 'counting', src, size: { es: { width: 640, height: 751 }, en: { width: 640, height: 751 } }, alt: { es: 'Ejercicio', en: 'Exercise' } }} />
      </LangReactContext.Provider>);
      expect(container.querySelectorAll('.illustrated-object')).toHaveLength(total);
      const expectedAsset = expectedAssets[id];
      if (expectedAsset) expect(container.querySelector('.illustrated-object')?.getAttribute('src')).toContain(expectedAsset);
      expect(container.querySelectorAll('.removed')).toHaveLength(removed);
    });
  }
});
