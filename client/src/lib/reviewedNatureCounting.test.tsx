import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [["cmulu2t1f00j44crh42ir3c4a", {"kind": "combine", "a": 6, "b": 7, "emoji": "🐚"}, 13, 0], ["cmulu2t1t00jj4crhdnem2ipz", {"kind": "takeaway", "total": 14, "removed": 6, "emoji": "🐚"}, 14, 6], ["cmulu2t2800jy4crh115kx1ft", {"kind": "combine", "a": 3, "b": 4, "emoji": "🐌"}, 7, 0], ["cmulu2t2i00k84crh7ds97ts8", {"kind": "takeaway", "total": 6, "removed": 2, "emoji": "🦋"}, 6, 2], ["cmulu2t3e00l74crhe14vpatk", {"kind": "takeaway", "total": 18, "removed": 11, "emoji": "🍅"}, 18, 11], ["cmulu2t3900l24crh4sey3uxb", {"kind": "takeaway", "total": 20, "removed": 8, "emoji": "sapling"}, 20, 8], ["cmulu2t3j00lc4crhfv7rzvql", {"kind": "takeaway", "total": 19, "removed": 12, "emoji": "flowerpot"}, 19, 12], ["cmulu2t1j00j94crh20k7vsc9", {"kind": "takeaway", "total": 20, "removed": 20, "emoji": "seed"}, 20, 20], ["cmulu2t2200jt4crhv108y2dh", {"kind": "takeaway", "total": 20, "removed": 15, "emoji": "seed"}, 20, 15], ["cmulu2t3400kx4crha3zxdxrj", {"kind": "takeaway", "total": 16, "removed": 9, "emoji": "seed"}, 16, 9]];
describe('Reviewed garden and nature counting objects', () => {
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
