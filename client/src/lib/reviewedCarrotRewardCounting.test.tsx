import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [
  [
    "cmulu2sn400494crh0e4tfx6u",
    {
      "kind": "takeaway",
      "total": 15,
      "removed": 7,
      "emoji": "🥕"
    },
    15,
    7
  ],
  [
    "cmulu2ss4009e4crhowg48of9",
    {
      "kind": "takeaway",
      "total": 6,
      "removed": 2,
      "emoji": "❤️"
    },
    6,
    2
  ],
  [
    "cmulu2st500a84crhwfhz89zo",
    {
      "kind": "combine",
      "a": 6,
      "b": 8,
      "emoji": "🏆"
    },
    14,
    0
  ],
  [
    "cmulu2t2m00kd4crh1qj9dwpw",
    {
      "kind": "takeaway",
      "total": 10,
      "removed": 4,
      "emoji": "🥕"
    },
    10,
    4
  ],
  [
    "cmulu2ta500q94crh84wu029k",
    {
      "kind": "compare",
      "a": 8,
      "b": 2,
      "emoji": "🏆"
    },
    10,
    0
  ],
  [
    "cmulu2tds00sl4crhrtujr1b1",
    {
      "kind": "compare",
      "a": 15,
      "b": 6,
      "emoji": "🥕"
    },
    21,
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
