import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { CountingVisual } from './countingVisual.js';
import { LangReactContext } from './i18n.js';

const cases: Array<[string, CountingVisual, number, number, string]> = [
  ['cmtsx18ob0066ftrh8cjen0mn', { kind: 'combine', a: 45, b: 20, emoji: 'sticker', tenFrames: true }, 65, 0, 'illustrated-sticker'],
  ['cmtsx18og006bftrh004eefxp', { kind: 'takeaway', total: 76, removed: 32, emoji: 'person', tenFrames: true }, 76, 32, 'illustrated-person'],
  ['cmtsx18p7006sftrhyfos76fo', { kind: 'combine', a: 24, b: 13, emoji: 'counter', tenFrames: true }, 37, 0, 'illustrated-counter'],
  ['cmtsx18ph0070ftrhjkv235n4', { kind: 'combine', a: 63, b: 26, emoji: '⚽', tenFrames: true }, 89, 0, 'illustrated-football'],
  ['cmtsx18pm0074ftrhaz6qdgwq', { kind: 'takeaway', total: 88, removed: 45, emoji: 'person', tenFrames: true }, 88, 45, 'illustrated-person'],
  ['cmtsx18q3007gftrhk4pe3bu7', { kind: 'takeaway', total: 35, removed: 12, emoji: 'monkey', tenFrames: true }, 35, 12, 'illustrated-monkey'],
  ['cmtsx18q9007kftrhsne5htia', { kind: 'combine', a: 63, b: 26, emoji: 'guanaco', tenFrames: true }, 89, 0, 'illustrated-guanaco'],
  ['cmtsx18qo007wftrhwxmhmq44', { kind: 'combine', a: 24, b: 13, emoji: 'counter', tenFrames: true }, 37, 0, 'illustrated-counter'],
  ['cmtsx18r10080ftrh66k7li4w', { kind: 'takeaway', total: 35, removed: 12, emoji: '🎟️', tenFrames: true }, 35, 12, 'illustrated-ticket'],
  ['cmtsx18rg0084ftrhtvmkow7l', { kind: 'combine', a: 63, b: 26, emoji: '🎵', tenFrames: true }, 89, 0, 'illustrated-note'],
  ['cmtsx18rl0088ftrhjroxsmlx', { kind: 'takeaway', total: 88, removed: 45, emoji: 'person', tenFrames: true }, 88, 45, 'illustrated-person'],
  ['cmulu2ujw01x14crhn2bdzl41', { kind: 'combine', a: 23, b: 15, emoji: '⚽', tenFrames: true }, 38, 0, 'illustrated-football'],
  ['cmulu2uk101x54crhld9yhdbz', { kind: 'combine', a: 34, b: 25, emoji: '🎟️', tenFrames: true }, 59, 0, 'illustrated-ticket'],
  ['cmulu2uk801xd4crha05gcglv', { kind: 'takeaway', total: 56, removed: 23, emoji: 'chair', tenFrames: true }, 56, 23, 'illustrated-chair'],
  ['cmulu2uki01xm4crhp3cc1y3s', { kind: 'takeaway', total: 76, removed: 32, emoji: 'person', tenFrames: true }, 76, 32, 'illustrated-person'],
  ['cmulu2ulh01yj4crhn2hbtxx5', { kind: 'takeaway', total: 56, removed: 23, emoji: 'pelican', tenFrames: true }, 56, 23, 'illustrated-pelican'],
  ['cmulu2uln01ys4crhz1e8mkde', { kind: 'takeaway', total: 76, removed: 32, emoji: 'goat', tenFrames: true }, 76, 32, 'illustrated-goat'],
  ['cmulu2umb01zd4crhyxwsn1bc', { kind: 'takeaway', total: 35, removed: 12, emoji: 'chair', tenFrames: true }, 35, 12, 'illustrated-chair'],
  ['cmulu2umf01zh4crh616ror8v', { kind: 'takeaway', total: 47, removed: 15, emoji: '🎼', tenFrames: true }, 47, 15, 'illustrated-sheet-music'],
  ['cmulu2ums01zt4crhnjamax9u', { kind: 'takeaway', total: 68, removed: 24, emoji: 'chair', tenFrames: true }, 68, 24, 'illustrated-chair'],
  ['cmulu2umx01zx4crh12vy5clh', { kind: 'takeaway', total: 56, removed: 23, emoji: 'jingle-bell', tenFrames: true }, 56, 23, 'illustrated-jingle-bell'],
  ['cmulu2un502064crhfyxn40wz', { kind: 'takeaway', total: 76, removed: 32, emoji: 'person', tenFrames: true }, 76, 32, 'illustrated-person'],
  ['cmulu2unf020f4crhfwq1qbkn', { kind: 'takeaway', total: 88, removed: 45, emoji: '🎸', tenFrames: true }, 88, 45, 'illustrated-guitar'],
  ['cmulu2unl020n4crh33fy5iaa', { kind: 'takeaway', total: 35, removed: 12, emoji: '❤️', tenFrames: true }, 35, 12, 'illustrated-heart'],
  ['cmulu2uo202164crh7r2sunrw', { kind: 'takeaway', total: 76, removed: 32, emoji: 'person', tenFrames: true }, 76, 32, 'illustrated-person'],
  ['cmulu2up602274crhhrcgr1x8', { kind: 'combine', a: 45, b: 20, emoji: 'dinosaur-card', tenFrames: true }, 65, 0, 'illustrated-dinosaur-card'],
  ['cmulu2upq022t4crhx00enn07', { kind: 'combine', a: 24, b: 13, emoji: 'marraqueta', tenFrames: true }, 37, 0, 'illustrated-marraqueta'],
  ['cmulu2upz02314crhyonkiniy', { kind: 'takeaway', total: 47, removed: 15, emoji: 'alfajor', tenFrames: true }, 47, 15, 'illustrated-alfajor'],
  ['cmulu2uqy023z4crhcvgufogh', { kind: 'takeaway', total: 88, removed: 45, emoji: 'pastry', tenFrames: true }, 88, 45, 'illustrated-pastry'],
  ['cmulu2uru024r4crh2opptuid', { kind: 'takeaway', total: 68, removed: 24, emoji: 'sapling', tenFrames: true }, 68, 24, 'illustrated-sapling'],
  ['cmulu2us702544crhz2gwy0a6', { kind: 'takeaway', total: 76, removed: 32, emoji: 'person', tenFrames: true }, 76, 32, 'illustrated-person'],
  ['cmulu2usj025h4crhm2ueinst', { kind: 'combine', a: 45, b: 20, emoji: 'sticker', tenFrames: true }, 65, 0, 'illustrated-sticker'],
  ['cmulu2uso025m4crhvl2ip8q9', { kind: 'takeaway', total: 76, removed: 32, emoji: 'person', tenFrames: true }, 76, 32, 'illustrated-person'],
  ['cmulu2usv025w4crh94qymv12', { kind: 'takeaway', total: 76, removed: 32, emoji: 'person', tenFrames: true }, 76, 32, 'illustrated-person'],
];

describe('Reviewed second-grade objects in ten frames', () => {
  for (const [id, descriptor, count, removed, asset] of cases) {
    for (const lang of ['es', 'en'] as const) {
      it(`shows the reviewed object and exact quantities for ${id} in ${lang}`, () => {
        const src = { es: `/banco-imagenes/2_basico/es/${id}.svg`, en: `/banco-imagenes/2_basico/en/${id}.svg` };
        expect(reviewedIllustration(src)).toEqual(descriptor);
        const { container } = render(<LangReactContext.Provider value={{ lang, setLang: () => {} }}><ExerciseIllustration image={{ kind: 'counting', src, size: { es: { width: 640, height: 502 }, en: { width: 640, height: 502 } }, alt: { es: 'Conteo', en: 'Counting' } }} /></LangReactContext.Provider>);
        const images = container.querySelectorAll<HTMLImageElement>('.illustrated-object');
        expect(images).toHaveLength(count);
        expect(images[0]?.getAttribute('src')).toContain(asset);
        expect(container.querySelectorAll('.removed')).toHaveLength(removed);
        expect(reviewedIllustration({ ...src, en: '/unreviewed.svg' })).toBeNull();
        expect(reviewedIllustration({ es: src.es.replace('2_basico', '1_basico'), en: src.en.replace('2_basico', '1_basico') })).toBeNull();
      });
    }
  }
});
