import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [
  [
    "cmulu2sjy000x4crhgk4ijd2c",
    {
      "kind": "takeaway",
      "total": 10,
      "removed": 4,
      "emoji": "👕"
    },
    10,
    4
  ],
  [
    "cmulu2sqq008a4crhvc3wmzjl",
    {
      "kind": "takeaway",
      "total": 20,
      "removed": 20,
      "emoji": "💎"
    },
    20,
    20
  ],
  [
    "cmulu2squ008f4crhh3c28ueg",
    {
      "kind": "combine",
      "a": 8,
      "b": 5,
      "emoji": "⭐"
    },
    13,
    0
  ],
  [
    "cmulu2sr0008k4crhq5pz09a9",
    {
      "kind": "takeaway",
      "total": 14,
      "removed": 6,
      "emoji": "💎"
    },
    14,
    6
  ],
  [
    "cmulu2sr8008p4crhqpt38v2r",
    {
      "kind": "combine",
      "a": 9,
      "b": 9,
      "emoji": "⭐"
    },
    18,
    0
  ],
  [
    "cmulu2srq008z4crhajl9wkt6",
    {
      "kind": "combine",
      "a": 3,
      "b": 4,
      "emoji": "💎"
    },
    7,
    0
  ],
  [
    "cmulu2ss8009j4crh5mtqyhs7",
    {
      "kind": "takeaway",
      "total": 10,
      "removed": 4,
      "emoji": "⭐"
    },
    10,
    4
  ],
  [
    "cmulu2ssh009t4crhwajlugcc",
    {
      "kind": "combine",
      "a": 7,
      "b": 6,
      "emoji": "💎"
    },
    13,
    0
  ],
  [
    "cmulu2st100a34crhu1razncv",
    {
      "kind": "takeaway",
      "total": 12,
      "removed": 5,
      "emoji": "⭐"
    },
    12,
    5
  ],
  [
    "cmulu2sta00ad4crhnra88xx7",
    {
      "kind": "takeaway",
      "total": 16,
      "removed": 9,
      "emoji": "💎"
    },
    16,
    9
  ],
  [
    "cmulu2stm00as4crh5oqkna3t",
    {
      "kind": "takeaway",
      "total": 18,
      "removed": 11,
      "emoji": "⭐"
    },
    18,
    11
  ],
  [
    "cmulu2suh00br4crh1df4sp1b",
    {
      "kind": "takeaway",
      "total": 6,
      "removed": 2,
      "emoji": "⭐"
    },
    6,
    2
  ],
  [
    "cmulu2t9t00q04crhxtcuewhw",
    {
      "kind": "compare",
      "a": 3,
      "b": 9,
      "emoji": "💎"
    },
    12,
    0
  ],
  [
    "cmulu2ta200q64crhguq9l17b",
    {
      "kind": "compare",
      "a": 4,
      "b": 17,
      "emoji": "⭐"
    },
    21,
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
