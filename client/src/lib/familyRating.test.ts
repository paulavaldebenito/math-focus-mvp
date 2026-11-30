import { expect, it } from 'vitest';
import { familyRating } from './familyRating.js';
it('shows 5 rather than 5.0 for a rating out of 5', () => {
  expect(familyRating(5)).toBe('5');
});
it('rounds the displayed average to a whole number', () => {
  expect(familyRating(4.6)).toBe('5');
  expect(familyRating(4.2)).toBe('4');
});