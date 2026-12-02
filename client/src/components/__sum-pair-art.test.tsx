import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ExerciseIllustration } from './ExerciseIllustration.js';

/// «¿Cuál de estas sumas da 10?» y compañía: sin imagen ni descriptor, el apoyo sale del registro
/// revisado de parejas. Las cantidades son literales, tomadas de reviewedSumPairs.ts.
const CASOS = [
  { id: 'cmuli7i1b00236krhdqpmsz5u', a: 6, b: 4 },
  { id: 'cmuli7i1i00286krhysxgu4b3', a: 2, b: 4 },
  { id: 'cmuli7i1u002i6krh5o7pmtl2', a: 9, b: 5 },
  { id: 'cmuli7i2c002s6krh3r79k4u5', a: 8, b: 5 },
] as const;

describe('parejas de suma dibujadas durante la pregunta', () => {
  it.each(CASOS)('dibuja $a + $b objetos para $id', ({ id, a, b }) => {
    const { container } = render(
      <ExerciseIllustration exerciseId={id} image={null} visual={null} />,
    );
    expect(container.querySelectorAll('.sum-pair-objects img')).toHaveLength(a + b);
    expect(container.textContent).toContain(String(a));
    expect(container.textContent).toContain(String(b));
  });
});
