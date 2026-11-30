import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [["cmtsx18m1004pftrhcfeet187", {"kind": "combine", "a": 6, "b": 7, "emoji": "🎵"}, 13, 0], ["cmulu2soh005s4crhjsogdtmg", {"kind": "takeaway", "total": 9, "removed": 3, "emoji": "🎸"}, 9, 3], ["cmulu2spp00764crh394s8j03", {"kind": "combine", "a": 9, "b": 4, "emoji": "🪈"}, 13, 0], ["cmulu2sqc007v4crhcdjc1r08", {"kind": "takeaway", "total": 20, "removed": 14, "emoji": "🪇"}, 20, 14]];
describe('Reviewed music counting objects', () => {
 for (const [id, descriptor, count, removed] of cases) {
  for (const lang of ['es','en'] as const) {
   it(`preserves the exact object and quantities for ${id} in ${lang}`, () => {
    const src={es:`/banco-imagenes/1_basico/es/${id}.svg`,en:`/banco-imagenes/1_basico/en/${id}.svg`};
    expect(reviewedIllustration(src)).toEqual(descriptor);
    const {container}=render(<LangReactContext.Provider value={{lang,setLang:()=>{}}}><ExerciseIllustration image={{kind:'counting',src,size:{es:{width:640,height:502},en:{width:640,height:502}},alt:{es:'Conteo',en:'Counting'}}}/></LangReactContext.Provider>);
    expect(container.querySelectorAll('.illustrated-object')).toHaveLength(count);
    expect(container.querySelectorAll('.removed')).toHaveLength(removed);
    expect(reviewedIllustration({...src,en:'/unreviewed.svg'})).toBeNull();
   });
  }
 }
});
