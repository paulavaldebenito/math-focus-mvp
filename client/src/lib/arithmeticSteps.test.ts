import { describe, expect, it } from 'vitest';
import { arithmeticSteps } from './arithmeticSteps.js';
describe('exact worked arithmetic', () => {
  it('346 + 289 carries twice and ends at 635', () => {
    const steps = arithmeticSteps({kind:'bloques',terms:[346,289],op:'+'});
    expect(steps.map(s => s.es)).toEqual([
      'unidades: 6 + 9 = 15. Escribe 5 y lleva 1 a la siguiente columna.',
      'decenas: 4 + 8 + 1 = 13. Escribe 3 y lleva 1 a la siguiente columna.',
      'centenas: 3 + 2 + 1 = 6. Escribe 6.',
      'Resultado: 346 + 289 = 635.'
    ]);
  });
  it('452 − 187 regroups units and tens and ends at 265', () => {
    const steps = arithmeticSteps({kind:'bloques',terms:[452,187],op:'−'});
    expect(steps.map(s => s.es)).toContain('unidades: 12 − 7 = 5.');
    expect(steps.map(s => s.es)).toContain('decenas: 14 − 8 = 6.');
    expect(steps.at(-1)?.es).toBe('Resultado: 452 − 187 = 265.');
  });
  it('borrows through zero columns in 1000 − 1', () => {
    const steps = arithmeticSteps({kind:'bloques',terms:[1000,1],op:'−'});
    expect(steps.map(s => s.es)).toContain('decenas: 9 − 0 = 9.');
    expect(steps.at(-1)?.es).toBe('Resultado: 1000 − 1 = 999.');
  });
  it('does not infer a solution from an unrelated drawing', () => {
    expect(arithmeticSteps({kind:'compare',a:4,b:2})).toEqual([]);
  });
});