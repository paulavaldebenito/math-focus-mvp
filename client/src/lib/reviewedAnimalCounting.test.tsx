import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [
  [
    "cmtsx18lu004kftrhu23ssq9u",
    {
      "kind": "takeaway",
      "total": 20,
      "removed": 15,
      "emoji": "🐟"
    },
    20,
    15
  ],
  [
    "cmulu2slx00304crharee20vg",
    {
      "kind": "takeaway",
      "total": 20,
      "removed": 20,
      "emoji": "🐟"
    },
    20,
    20
  ],
  [
    "cmulu2sm7003a4crhct44hgow",
    {
      "kind": "takeaway",
      "total": 14,
      "removed": 6,
      "emoji": "🐶"
    },
    14,
    6
  ],
  [
    "cmulu2smf003k4crh1yje32cd",
    {
      "kind": "takeaway",
      "total": 20,
      "removed": 15,
      "emoji": "🦆"
    },
    20,
    15
  ],
  [
    "cmulu2smp003u4crhjp2695p5",
    {
      "kind": "takeaway",
      "total": 9,
      "removed": 3,
      "emoji": "🦆"
    },
    9,
    3
  ],
  [
    "cmulu2smy00444crh9rgq7wdl",
    {
      "kind": "takeaway",
      "total": 10,
      "removed": 4,
      "emoji": "🐱"
    },
    10,
    4
  ],
  [
    "cmulu2t2s00ki4crh2x2rvb9q",
    {
      "kind": "combine",
      "a": 7,
      "b": 6,
      "emoji": "🐟"
    },
    13,
    0
  ],
  [
    "cmulu2t7u00om4crhky6yplfg",
    {
      "kind": "compare",
      "a": 3,
      "b": 9,
      "emoji": "🦆"
    },
    12,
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
