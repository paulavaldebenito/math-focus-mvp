import { describe, expect, it } from 'vitest';
import { placeValue } from './placeValue.js';

describe('Base-ten operands', () => {
  it('represents 258 as 200 + 50 + 8', () => {
    expect(placeValue(258)).toEqual({ thousands: 0, hundreds: 2, tens: 5, ones: 8 });
  });
  it('keeps both operands of 452 − 187 unchanged, without solving or regrouping', () => {
    expect(placeValue(452)).toEqual({ thousands: 0, hundreds: 4, tens: 5, ones: 2 });
    expect(placeValue(187)).toEqual({ thousands: 0, hundreds: 1, tens: 8, ones: 7 });
  });
  it('represents thousands separately: 1258 = 1000 + 200 + 50 + 8', () => {
    expect(placeValue(1258)).toEqual({ thousands: 1, hundreds: 2, tens: 5, ones: 8 });
  });
});