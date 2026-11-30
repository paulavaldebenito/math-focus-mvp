import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { LangReactContext } from './i18n.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { reuseBatchCases } from './reviewedReuseBatch.fixtures.js';

describe('Reviewed reuse batch: exact objects, quantities and scales', () => {
  for (const item of reuseBatchCases) {
    for (const lang of ['es', 'en'] as const) {
      it(`preserves ${item.id} quantities and objects in ${lang}`, () => {
        const src = { es: `/banco-imagenes/${item.grade}/es/${item.id}.svg`, en: `/banco-imagenes/${item.grade}/en/${item.id}.svg` };
        expect(reviewedIllustration(src)).toEqual(item.descriptor);
        const { container } = render(<LangReactContext.Provider value={{lang, setLang: () => {}}}>
          <ExerciseIllustration image={{kind: 'counting', src, size: {es: {width: 640, height: 751}, en: {width: 640, height: 751}}, alt: {es: 'Ejercicio', en: 'Exercise'}}} />
        </LangReactContext.Provider>);
        const d = item.descriptor;
        if (d.kind === 'pictograph') {
          const rows = container.querySelectorAll('.emoji-pictograph-row');
          expect(rows).toHaveLength(d.rows.length);
          d.rows.forEach((row, index) => {
            expect(rows[index]?.querySelectorAll('img')).toHaveLength(row.count);
            expect(rows[index]?.querySelectorAll(`img[src*="illustrated-${item.objects[0]}"]`)).toHaveLength(row.count);
            expect(row.count * d.unitValue).toBe(item.quantities[index]);
          });
        } else {
          const total = d.kind === 'takeaway' ? d.total : d.a + d.b;
          expect(container.querySelectorAll('.illustrated-object')).toHaveLength(total);
          expect(container.querySelectorAll('.removed')).toHaveLength(d.kind === 'takeaway' ? d.removed : 0);
          if (d.kind === 'combine') {
            const groups = container.querySelectorAll('.pictorial-group');
            expect(groups[0]?.querySelectorAll(`img[src*="illustrated-${item.objects[0]}"]`)).toHaveLength(d.a);
            expect(groups[1]?.querySelectorAll(`img[src*="illustrated-${item.objects[1]}"]`)).toHaveLength(d.b);
          } else if (d.kind === 'takeaway') {
            expect(container.querySelectorAll(`img[src*="illustrated-${item.objects[0]}"]`)).toHaveLength(d.total);
          }
          if (d.tenFrames) {
            const frames = container.querySelectorAll('.counting-ten-frame');
            expect(frames).toHaveLength(d.kind === 'takeaway' ? Math.floor(d.total / 10) : Math.floor(d.a / 10) + Math.floor(d.b / 10));
            for (const frame of frames) expect(frame.querySelectorAll('img')).toHaveLength(10);
          }
        }
        expect(reviewedIllustration({...src, en: '/unreviewed.svg'})).toBeNull();
        expect(reviewedIllustration({...src, es: src.es.replace(item.grade, '6_basico')})).toBeNull();
      });
    }
  }
});