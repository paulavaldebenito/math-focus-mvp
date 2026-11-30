import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [
  [
    "cmulu2sn8004e4crh0fokt9ko",
    {
      "kind": "takeaway",
      "total": 12,
      "removed": 5,
      "emoji": "🦢"
    },
    12,
    5
  ],
  [
    "cmulu2snd004j4crhfgyvp87j",
    {
      "kind": "combine",
      "a": 7,
      "b": 9,
      "emoji": "🐬"
    },
    16,
    0
  ],
  [
    "cmulu2t2d00k34crhudjufa2u",
    {
      "kind": "takeaway",
      "total": 9,
      "removed": 3,
      "emoji": "seagull"
    },
    9,
    3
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
