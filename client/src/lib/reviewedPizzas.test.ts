import { describe, expect, it } from 'vitest';
import { reviewedPizzaFor, toggleSlice } from './reviewedPizzas.js';
describe('pizza interactiva', () => {
  it('3/8: la pizza tiene 8 porciones iguales solo si el banco trae esa fracción', () => {
    expect(reviewedPizzaFor('cmuli7j2m010m6krhl5nhaw0u', null, { kind: 'fraccion', bars: [{ den: 8, parts: [3] }] })).toEqual({ pizzas: 1, slices: 8 });
    expect(reviewedPizzaFor('cmuli7j2m010m6krhl5nhaw0u', null, { kind: 'fraccion', bars: [{ den: 6, parts: [3] }] })).toBeUndefined();
  });
  it('3 pizzas de 4 porciones dan 12 porciones para comer', () => {
    const aid = reviewedPizzaFor('cmvjjdwn9002hnirhvq0s30gn', null, null)!;
    expect(aid.pizzas * aid.slices).toBe(12);
  });
  it('tocar una porción la come y tocarla otra vez la devuelve', () => {
    expect(toggleSlice(toggleSlice([], 0, 2), 0, 2)).toEqual([]);
  });
});
