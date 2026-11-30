import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [
  [
    "cmtsx18ko003lftrhmwe1ohl5",
    {
      "kind": "combine",
      "a": 6,
      "b": 7,
      "emoji": "⚽"
    },
    13,
    0
  ],
  [
    "cmtsx18l1003vftrhuweb57to",
    {
      "kind": "combine",
      "a": 9,
      "b": 9,
      "emoji": "⚽"
    },
    18,
    0
  ],
  [
    "cmtsx18l80040ftrhk8hbzfje",
    {
      "kind": "takeaway",
      "total": 20,
      "removed": 15,
      "emoji": "⚽"
    },
    20,
    15
  ],
  [
    "cmulu2siv00084crh09e35in3",
    {
      "kind": "combine",
      "a": 8,
      "b": 5,
      "emoji": "⚽"
    },
    13,
    0
  ],
  [
    "cmulu2sjn000n4crh3dlllkjg",
    {
      "kind": "combine",
      "a": 3,
      "b": 4,
      "emoji": "⚽"
    },
    7,
    0
  ],
  [
    "cmulu2sk600174crhnj2dufk3",
    {
      "kind": "combine",
      "a": 7,
      "b": 6,
      "emoji": "⚽"
    },
    13,
    0
  ],
  [
    "cmulu2slp002q4crhj2zi7e2p",
    {
      "kind": "combine",
      "a": 7,
      "b": 9,
      "emoji": "⚽"
    },
    16,
    0
  ],
  [
    "cmulu2t6d00nn4crhdpbxono1",
    {
      "kind": "compare",
      "a": 15,
      "b": 6,
      "emoji": "⚽"
    },
    21,
    0
  ],
  [
    "cmulu2t0200hv4crhwsy8rh4i",
    {
      "kind": "combine",
      "a": 6,
      "b": 8,
      "emoji": "🍩"
    },
    14,
    0
  ],
  [
    "cmulu2tcc00rt4crh8zg9bu9k",
    {
      "kind": "compare",
      "a": 8,
      "b": 2,
      "emoji": "🍩"
    },
    10,
    0
  ]
];
describe('Reviewed game counting objects', () => {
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
