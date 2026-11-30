/** Display calculations use prices returned by the existing billing service. */
export function annualSavings(prices: { mensual: number; anual: number }) {
  const reference = prices.mensual * 12;
  const amount = Math.max(0, reference - prices.anual);
  return { amount, percent: reference > 0 ? Math.round(amount / reference * 100) : 0, monthlyEquivalent: Math.round(prices.anual / 12) };
}