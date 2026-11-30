import { describe, expect, it } from 'vitest';
import { annualSavings } from './billingPresentation.js';
describe('Billing price presentation', () => {
  it('preserves the existing 10000 monthly / 96000 annual price comparison', () => {
    expect(annualSavings({ mensual: 10000, anual: 96000 })).toEqual({ amount: 24000, percent: 20, monthlyEquivalent: 8000 });
  });
  it('derives savings from supplied prices instead of promising a fixed discount', () => {
    expect(annualSavings({ mensual: 20000, anual: 216000 })).toEqual({ amount: 24000, percent: 10, monthlyEquivalent: 18000 });
  });
  it('does not show a saving when the yearly price exceeds twelve monthly payments', () => {
    expect(annualSavings({ mensual: 10000, anual: 130000 }).amount).toBe(0);
  });
});