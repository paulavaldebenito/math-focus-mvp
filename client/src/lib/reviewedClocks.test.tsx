import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedClock, isValidClock } from './reviewedClocks.js';
import { LangReactContext } from './i18n.js';

const cases: Array<[string, string]> = [
  ['cmuli7ij600gd6krhsakkxsqh', '4:00'], ['cmuli7ijb00gi6krh1mvywprk', '7:30'], ['cmuli7ijo00gx6krhc2uwb34v', '11:30'],
  ['cmulu2vg002s94crhghxhnppk', '11:30'], ['cmulu2vgy02t84crhkewu0ae2', '11:30'], ['cmulu2vhl02tx4crhg8qrtx6a', '11:30'],
  ['cmulu2vir02vb4crhf9gfeaan', '4:00'], ['cmulu2viw02vg4crhn0cjt15r', '7:30'], ['cmulu2vj002vl4crhebw5ycuf', '11:30'],
];

describe('Reviewed digital clocks', () => {
  it('rejects impossible times', () => {
    expect(isValidClock({ kind: 'digital-clock', hours: 13, minutes: 0 })).toBe(false);
    expect(isValidClock({ kind: 'digital-clock', hours: 4, minutes: 60 })).toBe(false);
  });
  for (const [id, time] of cases) for (const lang of ['es', 'en'] as const) {
    it(`shows ${time} for ${id} in ${lang}`, () => {
      const src = { es: `/banco-imagenes/2_basico/es/${id}.svg`, en: `/banco-imagenes/2_basico/en/${id}.svg` };
      expect(reviewedClock({ ...src, en: '/unreviewed.svg' })).toBeNull();
      const { getByTestId } = render(<LangReactContext.Provider value={{ lang, setLang: () => {} }}><ExerciseIllustration image={{ kind: 'counting', src, size: { es: { width: 640, height: 520 }, en: { width: 640, height: 520 } }, alt: { es: 'Reloj', en: 'Clock' } } as never} /></LangReactContext.Provider>);
      expect(getByTestId('reviewed-clock-time').textContent).toBe(time);
    });
  }
});
