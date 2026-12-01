import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { AnswerOption } from './AnswerOption.js';
import { reviewedSumPair } from '../lib/reviewedSumPairs.js';
import { isGameEligible } from '../lib/answerMode.js';
import type { ExercisePublic } from '../api/types.js';

const exerciseId = 'cmuli7i2c002s6krh3r79k4u5';
describe('Apoyo visual de parejas para sumar 13', () => {
  for (const [optionId, a, b] of [
    ['cmuli7i2e002t6krht7u4d8zr', 8, 5],
    ['cmuli7i2e002u6krhj9l5kd16', 9, 5],
    ['cmuli7i2e002v6krhc7itf3iz', 7, 5],
    ['cmuli7i2e002w6krhh61q6fnv', 8, 6],
  ] as const) {
    it(`conserva grupos de ${a} y ${b} para ${optionId}`, () => {
      expect(reviewedSumPair(exerciseId, optionId)).toEqual({ a, b, object: '🍎' });
      const { container } = render(<AnswerOption exerciseId={exerciseId} optionId={optionId}>{a} y {b}</AnswerOption>);
      const groups = container.querySelectorAll('.sum-pair-objects');
      expect(groups).toHaveLength(2);
      expect(groups[0]?.querySelectorAll('img')).toHaveLength(a);
      expect(groups[1]?.querySelectorAll('img')).toHaveLength(b);
    });
  }
  it('no aplica cantidades a otro ejercicio que reutilice una opción', () => {
    expect(reviewedSumPair('otro', 'cmuli7i2e002t6krht7u4d8zr')).toBeUndefined();
  });
  it('mantiene el dibujo disponible en ambos idiomas en vez de etiquetas de juegos', () => {
    const exercise = { id: exerciseId, options: [{ id: 'cmuli7i2e002t6krht7u4d8zr', label: '8 y 5', labelEn: '8 and 5' }, { id: 'otra', label: '9 y 5' }] } as ExercisePublic;
    expect(isGameEligible(exercise, 'es')).toBe(false);
    expect(isGameEligible(exercise, 'en')).toBe(false);
  });
});