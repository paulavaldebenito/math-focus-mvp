import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { LangReactContext } from './i18n.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { upperPictographCases } from './reviewedUpperPictographs.fixtures.js';

describe('Reviewed third/fourth-grade pictogram quantities and scales', () => {
  for (const item of upperPictographCases) {
    for (const lang of ['es', 'en'] as const) {
      it(`preserves drawing counts, half pictures and units for ${item.id} in ${lang}`, () => {
        const src = {es: `/banco-imagenes/${item.grade}/es/${item.id}.svg`, en: `/banco-imagenes/${item.grade}/en/${item.id}.svg`};
        const descriptor = reviewedIllustration(src);
        if (!descriptor || descriptor.kind !== 'pictograph' || !('unitValue' in descriptor)) {
          throw new Error('Expected an exact reviewed pictograph with an explicit unit scale');
        }
        expect(descriptor.unitValue).toBe(item.unit);
        expect(descriptor.rows.map(row => row.count)).toEqual(item.counts);
        expect(descriptor.rows.map(row => row.count * descriptor.unitValue)).toEqual(item.represented);
        const {container} = render(<LangReactContext.Provider value={{lang, setLang: () => {}}}>
          <ExerciseIllustration image={{kind: 'pictograph', src, size: {es: {width: 640, height: 500}, en: {width: 640, height: 500}}, alt: {es: 'Ejercicio', en: 'Exercise'}}} />
        </LangReactContext.Provider>);
        const rows = container.querySelectorAll('.emoji-pictograph-row');
        expect(rows).toHaveLength(item.counts.length);
        item.counts.forEach((count, index) => {
          const row = rows[index];
          if (!row) throw new Error('Missing pictograph category');
          expect(row.querySelectorAll(`img[src*="illustrated-${item.object}"]`)).toHaveLength(Math.ceil(count));
          const parts = Array.from(row.querySelectorAll('[data-picture-value]'), symbol => Number(symbol.getAttribute('data-picture-value')));
          expect(parts.reduce((sum, value) => sum + value, 0)).toBe(count);
          expect(row.querySelectorAll('[data-picture-value="0.5"]')).toHaveLength(count % 1 === 0.5 ? 1 : 0);
          expect(parts.reduce((sum, value) => sum + value * descriptor.unitValue, 0)).toBe(item.represented[index]);
        });
        expect(container.querySelectorAll('.illustrated-object')).toHaveLength(item.counts.reduce((sum, value) => sum + Math.ceil(value), 0));
        expect(reviewedIllustration({...src, en: '/unreviewed.svg'})).toBeNull();
        expect(reviewedIllustration({...src, es: src.es.replace(item.grade, item.grade === '3_basico' ? '4_basico' : '3_basico')})).toBeNull();
      });
    }
  }
});