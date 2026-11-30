import { describe, expect, it } from 'vitest';
import { exerciseQuestionText } from './exerciseQuestionText.js';

const question = (id: string) => ({
  prompt: 'Texto original', promptEn: 'Original wording',
  image: {
    kind: 'counting',
    src: { es: `/banco-imagenes/1_basico/es/${id}.svg`, en: `/banco-imagenes/1_basico/en/${id}.svg` },
    size: { es: { width: 640, height: 502 }, en: { width: 640, height: 502 } },
    alt: { es: 'Aves', en: 'Birds' },
  },
});
describe('reviewed question quantities remain consistent in both languages', () => {
  it.each(['cmulu2ug701up4crhhdg948oe', 'cmulu2ugb01uu4crh8s3dqiuu'])('%s preserves 5 gulls, 8 ducks and 4 swans', id => {
    expect(exerciseQuestionText('es', question(id))).toContain('5 gaviotas, 8 patos y 4 cisnes');
    expect(exerciseQuestionText('en', question(id))).toContain('5 seagulls, 8 ducks and 4 swans');
  });
  it('does not apply reviewed wording to mismatched bilingual paths', () => {
    const q = question('cmulu2ug701up4crhhdg948oe');
    q.image.src.en = '/banco-imagenes/1_basico/en/other.svg';
    expect(exerciseQuestionText('es', q)).toBe('Texto original');
  });
});