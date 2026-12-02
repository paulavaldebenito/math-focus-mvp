import { expect, it } from 'vitest';
import { fractionLinePosition, fractionSetCounts } from './mvpAid.js';
it('one third of six children is three groups of two, not three children', () => {
  expect(fractionSetCounts(6, 1, 3)).toEqual({ total: 6, groups: 3, each: 2, selectedGroups: 1, selected: 2 });
});
it('three fourths of twelve stickers keeps twelve objects and selects nine', () => {
  expect(fractionSetCounts(12, 3, 4)).toEqual({ total: 12, groups: 4, each: 3, selectedGroups: 3, selected: 9 });
});
it('one third of twelve balloons selects four', () => {
  expect(fractionSetCounts(12, 1, 3)?.selected).toBe(4);
});
it('five of eight pencils and two of twelve cookies retain their exact fractions', () => {
  expect(fractionSetCounts(8, 5, 8)?.selected).toBe(5);
  expect(fractionSetCounts(12, 2, 12)?.selected).toBe(2);
});
it('never splits discrete objects or accepts invalid fractions', () => {
  expect(fractionSetCounts(5, 1, 3)).toBeNull();
  expect(fractionSetCounts(12, 4, 3)).toBeNull();
});
it('seven tenths and three eighths sit at exact positions between zero and one', () => {
  expect(fractionLinePosition(7, 10, 0, 1)).toEqual({ value: 0.7, ratio: 0.7, intervals: 10 });
  expect(fractionLinePosition(3, 8, 0, 1)?.ratio).toBe(0.375);
});
it('eleven fourths is three quarters of the interval between two and three', () => {
  expect(fractionLinePosition(11, 4, 2, 3)).toEqual({ value: 2.75, ratio: 0.75, intervals: 4 });
});
it('two and a half is midway between two and three', () => {
  expect(fractionLinePosition(5, 2, 2, 3)).toEqual({ value: 2.5, ratio: 0.5, intervals: 2 });
});
it('rejects out-of-range fractions and zero denominators', () => {
  expect(fractionLinePosition(11, 4, 0, 1)).toBeNull();
  expect(fractionLinePosition(1, 0, 0, 1)).toBeNull();
});