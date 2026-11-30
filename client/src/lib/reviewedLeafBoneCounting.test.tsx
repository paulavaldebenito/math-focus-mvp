import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [
  [
    "cmulu2sv000cb4crhybm8wl3r",
    {
      "kind": "takeaway",
      "total": 20,
      "removed": 14,
      "emoji": "counter"
    },
    20,
    14
  ],
  [
    "cmulu2svd00cq4crhpz0n7lx2",
    {
      "kind": "combine",
      "a": 8,
      "b": 5,
      "emoji": "🍃"
    },
    13,
    0
  ],
  [
    "cmulu2swe00du4crhgsh65kgc",
    {
      "kind": "takeaway",
      "total": 10,
      "removed": 4,
      "emoji": "🍃"
    },
    10,
    4
  ],
  [
    "cmulu2swq00e94crhjge885zb",
    {
      "kind": "takeaway",
      "total": 15,
      "removed": 7,
      "emoji": "🍃"
    },
    15,
    7
  ],
  [
    "cmulu2swm00e44crh0f77ih0j",
    {
      "kind": "combine",
      "a": 7,
      "b": 6,
      "emoji": "🦴"
    },
    13,
    0
  ],
  [
    "cmulu2swv00ee4crhs8miygec",
    {
      "kind": "takeaway",
      "total": 12,
      "removed": 5,
      "emoji": "🦴"
    },
    12,
    5
  ],
  [
    "cmulu2sxe00ey4crhwbyh3ega",
    {
      "kind": "takeaway",
      "total": 20,
      "removed": 8,
      "emoji": "🦴"
    },
    20,
    8
  ],
  [
    "cmulu2taz00qu4crh7r39gr2x",
    {
      "kind": "compare",
      "a": 8,
      "b": 2,
      "emoji": "🦴"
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
