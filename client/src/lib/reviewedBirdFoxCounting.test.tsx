import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [
  [
    "cmulu2slt002v4crh31pfy4wo",
    {
      "kind": "combine",
      "a": 6,
      "b": 7,
      "emoji": "🦊"
    },
    13,
    0
  ],
  [
    "cmulu2sm300354crhnhijphgk",
    {
      "kind": "combine",
      "a": 8,
      "b": 5,
      "emoji": "🐔"
    },
    13,
    0
  ],
  [
    "cmulu2smu003z4crhokaxifpz",
    {
      "kind": "takeaway",
      "total": 6,
      "removed": 2,
      "emoji": "🦜"
    },
    6,
    2
  ],
  [
    "cmulu2t8200os4crhzn1yklpq",
    {
      "kind": "compare",
      "a": 8,
      "b": 2,
      "emoji": "🦜"
    },
    10,
    0
  ]
];
describe('Reviewed animal counting objects', () => {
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
