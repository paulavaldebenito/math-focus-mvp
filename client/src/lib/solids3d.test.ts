import { describe, expect, it } from 'vitest';
import { SOLID_FACES, toggleFace } from './solids3d.js';
describe('figuras 3D para tocar', () => {
  it('el cubo tiene 6 caras y el cilindro 3 (2 tapas y la pared curva)', () => {
    expect(SOLID_FACES.cubo).toBe(6);
    expect(SOLID_FACES.cilindro).toBe(3);
  });
  it('tocar una cara la cuenta una sola vez; tocarla de nuevo la desmarca', () => {
    expect(toggleFace(toggleFace([], 2), 4)).toEqual([2, 4]);
    expect(toggleFace([2, 4], 2)).toEqual([4]);
  });
});
