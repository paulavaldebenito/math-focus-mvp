import type { EmojiPictographPublic } from '../api/types.js';
import type { CountingVisual } from './countingVisual.js';
import { reviewedCountingIllustrations } from './reviewedCountingIllustrations.js';
import { reviewedFarmCounting } from './reviewedFarmCounting.js';
import { reviewedDinosaurSecondGrade } from './reviewedDinosaurSecondGrade.js';
import { reviewedMarketGardenSecondGrade } from './reviewedMarketGardenSecondGrade.js';
import { reviewedSportsSecondGrade } from './reviewedSportsSecondGrade.js';
import { reviewedGameObjectsSecondGrade } from './reviewedGameObjectsSecondGrade.js';
import { reviewedMusicSecondGrade } from './reviewedMusicSecondGrade.js';
import { reviewedNeutralSecondGrade } from './reviewedNeutralSecondGrade.js';
import { reviewedReuseCountingFirstGrade, reviewedReuseCountingSecondGrade } from './reviewedReuseCountingBatch.js';
import { reviewedAnimalsSecondGrade } from './reviewedAnimalsSecondGrade.js';
import { reviewedNatureSecondGrade } from './reviewedNatureSecondGrade.js';
import { reviewedTransportSecondGrade } from './reviewedTransportSecondGrade.js';
import { reviewedReusePictographsSecondGrade } from './reviewedReusePictographsSecondGrade.js';
import { reviewedReusePictographsThirdGrade } from './reviewedReusePictographsThirdGrade.js';
import { reviewedReusePictographsFourthGrade } from './reviewedReusePictographsFourthGrade.js';
import { reviewedEmojiPictographsFirstGrade } from './reviewedEmojiPictographsFirstGrade.js';
import { reviewedPictographs, type ReviewedPictograph } from './reviewedPictographs.js';

// Only reviewed bank assets, matched by both exact localized paths.
// Never derive quantities from prose or replace images with an unrelated interest.
export function reviewedIllustration(src: Record<'es' | 'en', string>): EmojiPictographPublic | ReviewedPictograph | CountingVisual | null {
  const matches = (id: string) => (['es', 'en'] as const).every(lang =>
    src[lang] === `/banco-imagenes/1_basico/${lang}/${id}.svg`);
  const matchesGrade = (grade: string, id: string) => (['es', 'en'] as const).every(lang =>
    src[lang] === `/banco-imagenes/${grade}/${lang}/${id}.svg`);
  for (const [grade, entries] of Object.entries(reviewedPictographs)) {
    for (const [id, descriptor] of Object.entries(entries)) {
      if (matchesGrade(grade, id)) return descriptor;
    }
  }
  for (const [grade, entries] of Object.entries({
    '1_basico': reviewedEmojiPictographsFirstGrade,
    '3_basico': reviewedReusePictographsThirdGrade,
    '4_basico': reviewedReusePictographsFourthGrade,
  })) {
    for (const [id, descriptor] of Object.entries(entries)) {
      if (matchesGrade(grade, id)) return descriptor;
    }
  }
  for (const [id, descriptor] of Object.entries(reviewedCountingIllustrations)) {
    if (matches(id)) return descriptor;
  }
  for (const [id, descriptor] of Object.entries(reviewedReuseCountingFirstGrade)) {
    if (matches(id)) return descriptor;
  }
  for (const [id, descriptor] of Object.entries(reviewedFarmCounting)) {
    if (matchesGrade('2_basico', id)) return descriptor;
  }
  for (const [id, descriptor] of Object.entries(reviewedDinosaurSecondGrade)) {
    if (matchesGrade('2_basico', id)) return descriptor;
  }
  for (const [id, descriptor] of Object.entries(reviewedMarketGardenSecondGrade)) {
    if (matchesGrade('2_basico', id)) return descriptor;
  }
  for (const entries of [reviewedSportsSecondGrade, reviewedGameObjectsSecondGrade, reviewedMusicSecondGrade, reviewedNeutralSecondGrade, reviewedAnimalsSecondGrade, reviewedNatureSecondGrade, reviewedTransportSecondGrade, reviewedReusePictographsSecondGrade, reviewedReuseCountingSecondGrade]) {
    for (const [id, descriptor] of Object.entries(entries)) {
      if (matchesGrade('2_basico', id)) return descriptor;
    }
  }
  if (matches('cmuli7i8v00816krhe5b1h7o0')) {
    return { kind: 'pictograph', source: 'emoji_pictograph', rows: [
      { emoji: '🍎', count: 4, label: { es: 'Manzanas', en: 'Apples' } },
      { emoji: '🍌', count: 2, label: { es: 'Plátanos', en: 'Bananas' } },
    ], alt: { es: 'Frutas: manzanas y plátanos', en: 'Fruit: apples and bananas' } };
  }
  if (matchesGrade('2_basico', 'cmuli7il200ic6krhmu6c08n8') || matchesGrade('2_basico', 'cmulu2vt2035q4crh8y2lhoyf')) {
    return { kind: 'pictograph', source: 'emoji_pictograph', rows: [
      { emoji: '🍎', count: 3, label: { es: 'Manzanas', en: 'Apples' } },
      { emoji: '🍐', count: 5, label: { es: 'Peras', en: 'Pears' } },
    ], alt: { es: 'Frutas: manzanas y peras', en: 'Fruit: apples and pears' } };
  }
  if (matches('cmtsx18fw000oftrhdk91trb1') || matches('cmulu2syi00g74crhfketcy1s')) {
    return { kind: 'takeaway', total: 14, removed: 6, emoji: '🍎' };
  }
  if (matches('cmulu2ufu01ua4crh4e196gq2')) {
    return { kind: 'pictograph', source: 'emoji_pictograph', rows: [
      { emoji: '🍪', count: 5, label: { es: 'Galletas', en: 'Cookies' } },
      { emoji: '🧁', count: 7, label: { es: 'Cupcakes', en: 'Cupcakes' } },
      { emoji: '🥧', count: 3, label: { es: 'Tartas', en: 'Pies' } },
    ], alt: { es: 'Preferencias del curso: galletas, cupcakes y tartas', en: 'Class preferences: cookies, cupcakes and pies' } };
  }
  return null;
}
