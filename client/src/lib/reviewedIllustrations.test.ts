import { describe, expect, it } from 'vitest';
import { reviewedIllustration } from './reviewedIllustrations.js';
const paths = (id: string) => ({ es: `/banco-imagenes/1_basico/es/${id}.svg`, en: `/banco-imagenes/1_basico/en/${id}.svg` });
describe('Reviewed bank illustrations', () => {
  it('keeps 4 apples and 2 bananas from the fruit question', () => {
    const result = reviewedIllustration(paths('cmuli7i8v00816krhe5b1h7o0'));
    expect(result && result.kind === 'pictograph' ? result.rows.map(r => [r.emoji,r.count]) : null).toEqual([['🍎',4],['🍌',2]]);
  });
  for (const id of ['cmuli7il200ic6krhmu6c08n8', 'cmulu2vt2035q4crh8y2lhoyf']) {
    it(`keeps 3 apples and 5 pears for ${id}`, () => {
      const src = { es: `/banco-imagenes/2_basico/es/${id}.svg`, en: `/banco-imagenes/2_basico/en/${id}.svg` };
      const result = reviewedIllustration(src);
      expect(result && result.kind === 'pictograph' ? result.rows.map(r => [r.emoji,r.count]) : null).toEqual([['🍎',3],['🍐',5]]);
    });
  }
  for (const id of ['cmtsx18fw000oftrhdk91trb1','cmulu2syi00g74crhfketcy1s']) {
    it(`keeps 14 apples with 6 removed for ${id}`, () => {
      expect(reviewedIllustration(paths(id))).toEqual({ kind: 'takeaway', total: 14, removed: 6, emoji: '🍎' });
    });
  }
  it('keeps 5 cookies, 7 cupcakes and 3 pies from the reviewed question', () => {
    const result = reviewedIllustration(paths('cmulu2ufu01ua4crh4e196gq2'));
    expect(result && result.kind === 'pictograph' ? result.rows.map(r => [r.emoji,r.count]) : null).toEqual([['🍪',5],['🧁',7],['🥧',3]]);
  });
  it('never guesses a replacement for another image', () => {
    expect(reviewedIllustration(paths('unknown'))).toBeNull();
    expect(reviewedIllustration({ ...paths('cmtsx18fw000oftrhdk91trb1'), en: '/other.svg' })).toBeNull();
  });
});
