import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { LangReactContext } from './i18n.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { pictographParts } from './reviewedPictographs.js';
const cases: Array<[string, string, Array<[string, number, Record<'es'|'en', string>]>, number, number[]]> = [
  [
    "1_basico",
    "cmulu2uc101pu4crh7to45knv",
    [
      [
        "🥁",
        4.0,
        {
          "es": "Tambores",
          "en": "Drums"
        }
      ],
      [
        "🎸",
        2.0,
        {
          "es": "Guitarras",
          "en": "Guitars"
        }
      ]
    ],
    1,
    [
      4.0,
      2.0
    ]
  ],
  [
    "1_basico",
    "cmulu2uc501pz4crhe244911v",
    [
      [
        "🎻",
        3.0,
        {
          "es": "Violines",
          "en": "Violins"
        }
      ],
      [
        "🎺",
        5.0,
        {
          "es": "Trompetas",
          "en": "Trumpets"
        }
      ]
    ],
    1,
    [
      3.0,
      5.0
    ]
  ],
  [
    "1_basico",
    "cmulu2uc901q44crh60udf6fj",
    [
      [
        "🎸",
        5.0,
        {
          "es": "Guitarras",
          "en": "Guitars"
        }
      ],
      [
        "🥁",
        8.0,
        {
          "es": "Tambores",
          "en": "Drums"
        }
      ],
      [
        "🎺",
        4.0,
        {
          "es": "Trompetas",
          "en": "Trumpets"
        }
      ]
    ],
    1,
    [
      5.0,
      8.0,
      4.0
    ]
  ],
  [
    "1_basico",
    "cmulu2ucd01q94crhavmpynmi",
    [
      [
        "🎸",
        5.0,
        {
          "es": "Guitarras",
          "en": "Guitars"
        }
      ],
      [
        "🥁",
        8.0,
        {
          "es": "Tambores",
          "en": "Drums"
        }
      ],
      [
        "🎺",
        4.0,
        {
          "es": "Trompetas",
          "en": "Trumpets"
        }
      ]
    ],
    1,
    [
      5.0,
      8.0,
      4.0
    ]
  ],
  [
    "1_basico",
    "cmulu2uch01qe4crhxsewhd2x",
    [
      [
        "🎸",
        7.0,
        {
          "es": "Guitarras",
          "en": "Guitars"
        }
      ],
      [
        "🎻",
        4.0,
        {
          "es": "Violines",
          "en": "Violins"
        }
      ]
    ],
    1,
    [
      7.0,
      4.0
    ]
  ],
  [
    "1_basico",
    "cmulu2ucp01qo4crh9ycjhjmy",
    [
      [
        "🎸",
        4.0,
        {
          "es": "Guitarra",
          "en": "Guitar"
        }
      ],
      [
        "🥁",
        7.0,
        {
          "es": "Tambor",
          "en": "Drum"
        }
      ],
      [
        "🎺",
        2.0,
        {
          "es": "Trompeta",
          "en": "Trumpet"
        }
      ]
    ],
    1,
    [
      4.0,
      7.0,
      2.0
    ]
  ],
  [
    "2_basico",
    "cmulu2vnw02zw4crhx9plmz5i",
    [
      [
        "🥁",
        5.0,
        {
          "es": "Camila",
          "en": "Camila"
        }
      ]
    ],
    1,
    [
      5.0
    ]
  ],
  [
    "2_basico",
    "cmulu2vo503064crhlhyk36hx",
    [
      [
        "🎵",
        4.0,
        {
          "es": "Flauta",
          "en": "Flute"
        }
      ]
    ],
    2,
    [
      8.0
    ]
  ],
  [
    "2_basico",
    "cmulu2vos030v4crh9hu4xnkh",
    [
      [
        "🎵",
        5.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "🎵",
        3.0,
        {
          "es": "Martes",
          "en": "Tuesday"
        }
      ]
    ],
    2,
    [
      10.0,
      6.0
    ]
  ]
];
describe('Reviewed music pictograms', () => {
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
