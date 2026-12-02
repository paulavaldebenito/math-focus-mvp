import { expect, it } from 'vitest';
import { reviewedMvpPresentations } from './reviewedMvpPresentation.js';
import { reviewedMvpStepText } from './reviewedMvpStepText.js';

it('correcting a copied noun never changes the friend’s quantities or operations', () => {
  const id = 'cmulu2v2v02f74crhw1l1oxk6';
  const e = reviewedMvpPresentations[id];
  if (!e) throw new Error('Missing reviewed source');
  const exercise = { id, visual: e.source.visual, image: null };
  const before = '7 grupos de 10 huevos: 7 × 10 = 70.';
  const after = reviewedMvpStepText(exercise, 'es', before);
  expect(after).not.toBe(before);
  expect(after.match(/\d+|[×+=−÷]/g)).toEqual(['7', '10', '7', '×', '10', '=', '70']);
});
it('never rewrites an unreviewed exercise or an altered source', () => {
  const original = '7 grupos de 10 huevos';
  expect(reviewedMvpStepText({ id: 'unreviewed', image: null, visual: null }, 'es', original)).toBe(original);
  expect(reviewedMvpStepText({ id: 'cmulu2v2v02f74crhw1l1oxk6', image: null, visual: { kind: 'combine', a: 7, b: 10 } }, 'es', original)).toBe(original);
});