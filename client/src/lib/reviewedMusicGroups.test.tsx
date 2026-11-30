import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { LangReactContext } from './i18n.js';

const cases = [
  ['cmulu2snm004t4crhnohhr9z9', 6, 7, '🥁', '🪈', 'drum', 'flute'],
  ['cmulu2so4005d4crhfx2z1hgz', 9, 9, '🪈', '🥁', 'flute', 'drum'],
  ['cmulu2sol005x4crhe67jmabv', 5, 5, '🎺', '🥁', 'trumpet', 'drum'],
  ['cmulu2sox006c4crhdqxkt9e7', 2, 6, '🎻', '🎸', 'violin', 'guitar'],
  ['cmulu2sq4007l4crhhml6h3se', 8, 9, '🎻', '🎺', 'violin', 'trumpet'],
] as const;
const srcFor = (grade: string, id: string) => ({
  es: `/banco-imagenes/${grade}/es/${id}.svg`,
  en: `/banco-imagenes/${grade}/en/${id}.svg`,
});
const imageFor = (grade: string, id: string) => ({
  kind: 'counting' as const, src: srcFor(grade, id),
  size: { es: { width: 640, height: 588 }, en: { width: 640, height: 588 } },
  alt: { es: 'Instrumentos', en: 'Instruments' },
});

describe('Reviewed distinct musical groups', () => {
  for (const lang of ['es', 'en'] as const) {
    for (const [id, a, b, emojiA, emojiB, artA, artB] of cases) {
      it(`keeps ${a} ${artA} and ${b} ${artB} in ${lang}`, () => {
        expect(reviewedIllustration(srcFor('1_basico', id))).toEqual({
          kind: 'combine', a, b, groupEmojis: { a: emojiA, b: emojiB },
        });
        // Production can also supply a generic single-object visual. It must
        // not overwrite the exact reviewed mixed-object bank drawing.
        const { container } = render(<LangReactContext.Provider value={{ lang, setLang: () => {} }}>
          <ExerciseIllustration image={imageFor('1_basico', id)} visual={{ kind: 'combine', a, b, emoji: '🥁' }} />
        </LangReactContext.Provider>);
        const groups = container.querySelectorAll('.pictorial-group');
        expect(groups).toHaveLength(2);
        expect(groups[0]?.querySelectorAll(`img[src*="illustrated-${artA}"]`)).toHaveLength(a);
        expect(groups[1]?.querySelectorAll(`img[src*="illustrated-${artB}"]`)).toHaveLength(b);
        expect(container.querySelectorAll('img')).toHaveLength(a + b);
        expect(reviewedIllustration({ ...srcFor('1_basico', id), en: '/unreviewed.svg' })).toBeNull();
      });
    }
    it(`keeps sixteen note stickers with nine removed in ${lang}`, () => {
      const id = 'cmulu2spl00714crh4quh9toj';
      expect(reviewedIllustration(srcFor('1_basico', id))).toEqual({ kind: 'takeaway', total: 16, removed: 9, emoji: '🎵' });
      const { container } = render(<LangReactContext.Provider value={{ lang, setLang: () => {} }}>
        <ExerciseIllustration image={imageFor('1_basico', id)} />
      </LangReactContext.Provider>);
      expect(container.querySelectorAll('img[src*="illustrated-note"]')).toHaveLength(16);
      expect(container.querySelectorAll('.removed')).toHaveLength(9);
    });
    for (const [grade, id, expectedRows, unit, totals] of [
      ['1_basico', 'cmulu2ucm01qj4crh1pojjsdt', [['🎸', 5], ['🥁', 7], ['🪈', 3]], 1, [5, 7, 3]],
      ['3_basico', 'cmulu2x7g04ih4crhudywdden', [['🥁', 3], ['🥁', 5]], 5, [15, 25]],
    ] as const) {
      it(`preserves musical preferences and picture scale for ${id} in ${lang}`, () => {
        const descriptor = reviewedIllustration(srcFor(grade, id));
        if (!descriptor || descriptor.kind !== 'pictograph' || !('unitValue' in descriptor)) throw new Error('Missing pictograph');
        expect(descriptor.rows.map(row => [row.emoji, row.count])).toEqual(expectedRows);
        expect(descriptor.unitValue).toBe(unit);
        expect(descriptor.rows.map(row => row.count * descriptor.unitValue)).toEqual(totals);
        const { container } = render(<LangReactContext.Provider value={{ lang, setLang: () => {} }}>
          <ExerciseIllustration image={imageFor(grade, id)} />
        </LangReactContext.Provider>);
        expect(container.querySelectorAll('img')).toHaveLength(expectedRows.reduce((sum, row) => sum + row[1], 0));
      });
    }
  }
});