import { describe, expect, it } from 'vitest';
import { withKidGlossary } from './kidGlossary.js';
describe('ayuda de palabras técnicas', () => {
  it('explica la palabra una sola vez, justo después de la primera', () => {
    expect(withKidGlossary('es', '¿Cuántas aristas tiene un cubo? Cuenta las aristas.'))
      .toBe('¿Cuántas aristas (los bordes rectos de la figura) tiene un cubo? Cuenta las aristas.');
  });
  it('no repite una explicación que ya está entre paréntesis', () => {
    expect(withKidGlossary('es', 'El numerador (arriba) es 3.')).toBe('El numerador (arriba) es 3.');
  });
  it('no toca palabras que solo contienen el término', () => {
    expect(withKidGlossary('en', 'The hedges are tall.')).toBe('The hedges are tall.');
  });
});
