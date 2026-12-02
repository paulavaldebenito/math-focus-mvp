import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ExerciseIllustration } from './ExerciseIllustration.js';
import type { ExerciseOptionPublic } from '../api/types.js';

describe('recta para ordenar y barras para comparar valores', () => {
  it('marca los cuatro números en la recta (menor a mayor)', () => {
    const { container } = render(
      <ExerciseIllustration exerciseId="cmvk0gx4a0014t7rhe0qjsvx7" image={null} visual={null} />,
    );
    expect(container.querySelectorAll('.number-line-point')).toHaveLength(4);
    const text = container.textContent ?? '';
    for (const n of ['7', '9', '12', '15']) expect(text).toContain(n);
  });

  it('marca los cuatro números en la recta (mayor a menor)', () => {
    const { container } = render(
      <ExerciseIllustration exerciseId="cmvk0gx5e0019t7rhb0tyvtp5" image={null} visual={null} />,
    );
    expect(container.querySelectorAll('.number-line-point')).toHaveLength(4);
    const text = container.textContent ?? '';
    for (const n of ['3', '10', '13', '18']) expect(text).toContain(n);
  });

  it('llena cada barra hasta su valor sobre 100', () => {
    const options: ExerciseOptionPublic[] = [
      { id: 'cmuli7jlm01k66krhj65mye7d', label: '7/10' },
      { id: 'cmuli7jlm01k76krhfnqrzk5h', label: '68%' },
      { id: 'cmuli7jlm01k86krh59px4rts', label: '0,65' },
      { id: 'cmuli7jlm01k96krhh9h27ktg', label: '3/5' },
    ];
    const { container } = render(
      <ExerciseIllustration
        exerciseId="cmuli7jlm01k56krh6m1fhiar"
        image={null}
        visual={null}
        options={options}
      />,
    );
    const fills = [...container.querySelectorAll<HTMLElement>('.value-bar-fill')];
    expect(fills).toHaveLength(4);
    expect(fills.map((f) => f.style.width)).toEqual(['70%', '68%', '65%', '60%']);
  });
});
