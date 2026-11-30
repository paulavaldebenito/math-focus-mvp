import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [["cmulu2t4m00ml4crh35hijlih", {"kind": "takeaway", "total": 14, "removed": 6, "emoji": "🚌"}, 14, 6], ["cmulu2t4u00mv4crhcy0yrde8", {"kind": "takeaway", "total": 6, "removed": 2, "emoji": "✈️"}, 6, 2], ["cmulu2t4z00n04crhqhleabym", {"kind": "takeaway", "total": 15, "removed": 7, "emoji": "🚗"}, 15, 7], ["cmulu2t5e00nf4crhe2a78eur", {"kind": "takeaway", "total": 20, "removed": 14, "emoji": "📦"}, 20, 14]];
describe('Reviewed transport counting objects', () => {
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
