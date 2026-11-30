import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { LangReactContext } from './i18n.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { pictographParts } from './reviewedPictographs.js';
const cases: Array<[string, string, Array<[string, number, Record<'es'|'en', string>]>, number, number[]]> = [
 [
  "1_basico",
  "cmulu2uhl01vy4crhyq0qd734",
  [
   [
    "🚗",
    4,
    {
     "es": "Autos",
     "en": "Cars"
    }
   ],
   [
    "🚌",
    2,
    {
     "es": "Buses",
     "en": "Buses"
    }
   ]
  ],
  1,
  [
   4,
   2
  ]
 ],
 [
  "1_basico",
  "cmulu2uhp01w34crhxc6xfo3g",
  [
   [
    "🚲",
    3,
    {
     "es": "Bicicletas",
     "en": "Bicycles"
    }
   ],
   [
    "🚚",
    5,
    {
     "es": "Camiones",
     "en": "Trucks"
    }
   ]
  ],
  1,
  [
   3,
   5
  ]
 ],
 [
  "1_basico",
  "cmulu2uhu01w84crhqqlz3qlv",
  [
   [
    "🚲",
    5,
    {
     "es": "Bicicletas",
     "en": "Bicycles"
    }
   ],
   [
    "🚗",
    8,
    {
     "es": "Autos",
     "en": "Cars"
    }
   ],
   [
    "🚂",
    4,
    {
     "es": "Trenes",
     "en": "Trains"
    }
   ]
  ],
  1,
  [
   5,
   8,
   4
  ]
 ],
 [
  "1_basico",
  "cmulu2uhx01wd4crh89pddw9h",
  [
   [
    "🚲",
    5,
    {
     "es": "Bicicletas",
     "en": "Bicycles"
    }
   ],
   [
    "🚗",
    8,
    {
     "es": "Autos",
     "en": "Cars"
    }
   ],
   [
    "🚂",
    4,
    {
     "es": "Trenes",
     "en": "Trains"
    }
   ]
  ],
  1,
  [
   5,
   8,
   4
  ]
 ],
 [
  "1_basico",
  "cmulu2ui001wi4crhg4wlvxst",
  [
   [
    "🚗",
    7,
    {
     "es": "Autos",
     "en": "Cars"
    }
   ],
   [
    "🚌",
    4,
    {
     "es": "Buses",
     "en": "Buses"
    }
   ]
  ],
  1,
  [
   7,
   4
  ]
 ],
 [
  "1_basico",
  "cmulu2ui901ws4crhutjsbdaa",
  [
   [
    "🚗",
    4,
    {
     "es": "Autos",
     "en": "Cars"
    }
   ],
   [
    "🚂",
    7,
    {
     "es": "Trenes",
     "en": "Trains"
    }
   ],
   [
    "🚢",
    2,
    {
     "es": "Barcos",
     "en": "Ships"
    }
   ]
  ],
  1,
  [
   4,
   7,
   2
  ]
 ],
 [
  "2_basico",
  "cmulu2vvs038d4crh146yvp3g",
  [
   [
    "🚌",
    3,
    {
     "es": "Viernes",
     "en": "Friday"
    }
   ]
  ],
  5,
  [
   15
  ]
 ],
 [
  "2_basico",
  "cmulu2vvz038i4crhwv4r4rd3",
  [
   [
    "🚗",
    4,
    {
     "es": "Sábado",
     "en": "Saturday"
    }
   ]
  ],
  10,
  [
   40
  ]
 ],
 [
  "2_basico",
  "cmulu2vwc038x4crh8uxlaqsk",
  [
   [
    "🚂",
    5,
    {
     "es": "Lunes",
     "en": "Monday"
    }
   ],
   [
    "🚂",
    3,
    {
     "es": "Martes",
     "en": "Tuesday"
    }
   ]
  ],
  2,
  [
   10,
   6
  ]
 ],
 [
  "2_basico",
  "cmulu2vwg03924crhzsiasj0c",
  [
   [
    "🚚",
    4,
    {
     "es": "Lunes",
     "en": "Monday"
    }
   ],
   [
    "🚚",
    6,
    {
     "es": "Martes",
     "en": "Tuesday"
    }
   ]
  ],
  5,
  [
   20,
   30
  ]
 ],
 [
  "2_basico",
  "cmuli7im500jg6krhapb1ul47",
  [
   [
    "🚲",
    4,
    {
     "es": "Lunes",
     "en": "Monday"
    }
   ],
   [
    "🚲",
    6,
    {
     "es": "Martes",
     "en": "Tuesday"
    }
   ]
  ],
  5,
  [
   20,
   30
  ]
 ]
];
describe('Reviewed transport pictograms', () => {
  for (const [grade, id, rows, unit, totals] of cases) {
    for (const lang of ['es', 'en'] as const) {
      it(`preserves objects, whole/half pictures and represented quantities for ${id} in ${lang}`, () => {
        const src = { es: `/banco-imagenes/${grade}/es/${id}.svg`, en: `/banco-imagenes/${grade}/en/${id}.svg` };
        const descriptor = reviewedIllustration(src);
        if (!descriptor || descriptor.kind !== 'pictograph' || !('unitValue' in descriptor)) throw new Error('Missing reviewed pictogram');
        expect(descriptor.rows.map(r => [r.emoji, r.count, r.label])).toEqual(rows);
        expect(descriptor.unitValue).toBe(unit);
        const { container } = render(<LangReactContext.Provider value={{lang,setLang:()=>{}}}><ExerciseIllustration image={{kind:'counting',src,size:{es:{width:640,height:640},en:{width:640,height:640}},alt:{es:'Pictograma',en:'Pictograph'}}}/></LangReactContext.Provider>);
        const renderedRows = Array.from(container.querySelectorAll('.emoji-pictograph-row'));
        expect(renderedRows).toHaveLength(rows.length);
        rows.forEach(([, count], i) => {
          const rendered = renderedRows[i];
          if (!rendered) throw new Error('Missing row');
          const values = Array.from(rendered.querySelectorAll('[data-picture-value]')).map(el => Number(el.getAttribute('data-picture-value')));
          expect(values).toEqual([...Array.from({length:Math.floor(count)},()=>1),...(count%1===0.5?[0.5]:[])]);
          expect(values.reduce((n,v)=>n+v,0)*unit).toBe(totals[i]);
          expect(rendered.querySelectorAll('.illustrated-object')).toHaveLength(Math.ceil(count));
        });
        expect(reviewedIllustration({...src,en:'/unreviewed.svg'})).toBeNull();
      });
    }
  }
  it('keeps two and a half symbols as 25 units at scale ten', () => {
    expect(pictographParts(2.5)).toEqual([1,1,0.5]);
    expect(pictographParts(2.5).reduce((n,part)=>n+part*10,0)).toBe(25);
  });
  it('does not silently round unsupported quarter pictures', () => {
    expect(pictographParts(2.25)).toEqual([]);
  });
});
