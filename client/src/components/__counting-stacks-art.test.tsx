import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ExerciseIllustration } from './ExerciseIllustration.js';
import type { ExerciseOptionPublic } from '../api/types.js';

describe('ayuda visual del conteo y de comparar números', () => {
  it('dibuja la recta con saltos de 2 en 2 hasta 70', () => {
    const { container } = render(
      <ExerciseIllustration
        exerciseId="cmuli7i0600186krhe4akv9gy"
        image={null}
        visual={null}
      />,
    );
    const text = container.textContent ?? '';
    expect(text).toContain('64');
    // Los pasos intermedios quedan vacíos para contarlos: no se escribe el número que falta.
    expect(text).not.toContain('68');
    expect(container.querySelectorAll('.jumps-stop.blank')).toHaveLength(2);
    expect(text).toContain('70');
    expect(text).toContain('+2');
    expect(container.querySelectorAll('.jumps-arc')).toHaveLength(3);
  });

  it('dibuja una fila de objetos por alternativa al comparar', () => {
    const options: ExerciseOptionPublic[] = [
      { id: 'cmvk0gwxl000bt7rh3mnn5nd8', label: '9' },
      { id: 'cmvk0gwxl000ct7rh3gfqvsgo', label: '3' },
      { id: 'cmvk0gwxl000dt7rhc6bd64oa', label: '8' },
      { id: 'cmvk0gwxl000et7rhhjgm348u', label: '6' },
    ];
    const { container } = render(
      <ExerciseIllustration
        exerciseId="cmvk0gwxg000at7rh9st4yrqe"
        image={null}
        visual={null}
        options={options}
      />,
    );
    // 9 + 3 + 8 + 6 = 26 objetos, uno por unidad de cada alternativa.
    expect(container.querySelectorAll('.number-stack')).toHaveLength(4);
    expect(container.querySelectorAll('.number-stack-objects img')).toHaveLength(26);
  });
});
