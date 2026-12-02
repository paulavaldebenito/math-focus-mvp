import { expect, it } from 'vitest';
import { reviewedMvpPresentationFor, reviewedMvpPresentations, reviewedMvpSteps } from './reviewedMvpPresentation.js';

it('keeps six sheep and seven cows as two different counted groups', () => {
  const e = reviewedMvpPresentations['cmtsx18lf0045ftrhreap0fi9'];
  if (!e?.counting || e.counting.kind !== 'combine') throw new Error('Missing reviewed mixed group');
  expect([e.counting.a, e.counting.b]).toEqual([6, 7]);
  expect(e.counting.groupEmojis).toEqual({ a: '🐑', b: '🐄' });
});
it('keeps all quantities when replacing counting artwork', () => {
  for (const e of Object.values(reviewedMvpPresentations)) {
    if (!e.counting) continue;
    const source = e.source.visual;
    if (e.counting.kind === 'combine') {
      if (source?.kind !== 'combine') throw new Error('Changed operation');
      expect([e.counting.a, e.counting.b]).toEqual([source.a, source.b]);
    } else if (e.counting.kind === 'takeaway') {
      if (source?.kind !== 'takeaway') throw new Error('Changed operation');
      expect([e.counting.total, e.counting.removed]).toEqual([source.total, source.removed]);
      if (e.counting.tenFrames) expect(e.counting.removed % 10).toBeLessThanOrEqual(e.counting.total % 10);
    }
  }
});
it('rejects an override if authored quantities or either image path change', () => {
  const id = 'cmtsx18lf0045ftrhreap0fi9';
  const e = reviewedMvpPresentations[id];
  if (!e) throw new Error('Missing reviewed source');
  expect(reviewedMvpPresentationFor(id, null, e.source.visual)).toBe(e);
  expect(reviewedMvpPresentationFor(id, null, { kind: 'combine', a: 6, b: 8, emoji: '🐑' })).toBeUndefined();
  const image = { kind: 'test', src: { es: '/different.png', en: '/different.png' }, alt: { es: '', en: '' }, size: { es: { width: 100, height: 100 }, en: { width: 100, height: 100 } } };
  expect(reviewedMvpPresentationFor(id, image, e.source.visual)).toBeUndefined();
});
it('the second fold shows quarters as well as the first half', () => {
  const e = reviewedMvpPresentations['cmvjh3nv1004ea6rhvj2cgttf'];
  if (e?.learning?.kind !== 'fractionFigures') throw new Error('Missing fold support');
  expect(e.learning.figures.map(f => [f.num, f.den])).toEqual([[1, 2], [1, 4]]);
});
it('existing shell artwork retains four tens plus six shells', () => {
  const e = reviewedMvpPresentations['cmulu2uwm02984crhqpwugetx'];
  if (e?.learning?.kind !== 'arithmetic') throw new Error('Missing shell support');
  expect(e.learning.terms).toEqual([10, 4, 6]);
  expect(e.learning.ops).toEqual(['×', '+']);
  expect(e.learning.object).toBe('🐚');
});
it('copied narrative overrides have a deterministic solution from structured data', () => {
  const overrides = Object.entries(reviewedMvpPresentations).filter(([, e]) => e.preferReviewedSteps);
  expect(overrides.length).toBeGreaterThan(0);
  for (const [id, e] of overrides) expect(reviewedMvpSteps(e, id, e.source.visual).length, id).toBeGreaterThan(0);
});