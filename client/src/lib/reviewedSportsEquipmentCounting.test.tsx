import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [
  [
    "cmtsx18js002wftrh2fgwbus9",
    {
      "kind": "takeaway",
      "total": 18,
      "removed": 11,
      "emoji": "marble"
    },
    18,
    11
  ],
  [
    "cmtsx18kw003qftrh9hmxto0h",
    {
      "kind": "takeaway",
      "total": 14,
      "removed": 6,
      "emoji": "player-card"
    },
    14,
    6
  ],
  [
    "cmulu2sk200124crht47bei18",
    {
      "kind": "combine",
      "a": 2,
      "b": 6,
      "emoji": "player-card"
    },
    8,
    0
  ],
  [
    "cmulu2skc001c4crhov1nc4ub",
    {
      "kind": "takeaway",
      "total": 15,
      "removed": 7,
      "emoji": "water-bottle"
    },
    15,
    7
  ],
  [
    "cmulu2skg001h4crhv9ju4h20",
    {
      "kind": "takeaway",
      "total": 12,
      "removed": 5,
      "emoji": "training-cone"
    },
    12,
    5
  ],
  [
    "cmulu2skp001r4crhuezdgpuz",
    {
      "kind": "takeaway",
      "total": 16,
      "removed": 9,
      "emoji": "player-card"
    },
    16,
    9
  ],
  [
    "cmulu2t4400m14crh4hscp3xo",
    {
      "kind": "takeaway",
      "total": 15,
      "removed": 7,
      "emoji": "water-bottle"
    },
    15,
    7
  ],
  [
    "cmulu2t6j00nq4crhwlqc2e9f",
    {
      "kind": "compare",
      "a": 8,
      "b": 2,
      "emoji": "training-cone"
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
