import { expect, it } from 'vitest';
import { matchesLearningSource } from './reviewedLearningSources.js';

it('requires both reviewed image paths before applying egg-carton quantities', () => {
  const path = '/exercise-images/2b__cmuli7idl00az6krhkz59pwlo__sharing.png';
  const image = { kind: 'sharing', src: { es: path, en: path }, alt: { es: '', en: '' }, size: { es: { width: 100, height: 100 }, en: { width: 100, height: 100 } } };
  expect(matchesLearningSource('cmuli7idl00az6krhkz59pwlo', image)).toBe(true);
  expect(matchesLearningSource('cmuli7idl00az6krhkz59pwlo', { ...image, src: { es: path, en: '/different.svg' } })).toBe(false);
  expect(matchesLearningSource('cmuli7idl00az6krhkz59pwlo', null)).toBe(false);
});