import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [
  [
    "cmulu2svi00cv4crhdjtigem5",
    {
      "kind": "takeaway",
      "total": 14,
      "removed": 6,
      "emoji": "🦕"
    },
    14,
    6
  ],
  [
    "cmulu2svl00d04crh6silu84t",
    {
      "kind": "combine",
      "a": 9,
      "b": 9,
      "emoji": "footprint"
    },
    18,
    0
  ],
  [
    "cmulu2sw100df4crhahqrwkcb",
    {
      "kind": "takeaway",
      "total": 9,
      "removed": 3,
      "emoji": "🦕"
    },
    9,
    3
  ],
  [
    "cmulu2swi00dz4crhm9xy2z0s",
    {
      "kind": "combine",
      "a": 2,
      "b": 6,
      "emoji": "🦕"
    },
    8,
    0
  ],
  [
    "cmulu2sxi00f34crh4yrnqakg",
    {
      "kind": "takeaway",
      "total": 18,
      "removed": 11,
      "emoji": "🦕"
    },
    18,
    11
  ],
  [
    "cmulu2sy100fn4crh3c1ip14c",
    {
      "kind": "combine",
      "a": 7,
      "b": 9,
      "emoji": "footprint"
    },
    16,
    0
  ],
  [
    "cmulu2tav00qr4crho40mgu7h",
    {
      "kind": "compare",
      "a": 15,
      "b": 6,
      "emoji": "🦕"
    },
    21,
    0
  ],
  [
    "cmulu2tb400qx4crhumj4io2b",
    {
      "kind": "compare",
      "a": 4,
      "b": 17,
      "emoji": "footprint"
    },
    21,
    0
  ]
];
describe('Reviewed dinosaur counting objects', () => {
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
