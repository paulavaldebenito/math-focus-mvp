/** La sorpresa aparece en aproximadamente la mitad de las visitas al inicio. */
export function shouldOfferStoryWheel(random: () => number = Math.random): boolean {
  return random() < 0.5;
}
