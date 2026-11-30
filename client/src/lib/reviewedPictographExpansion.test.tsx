import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { LangReactContext } from './i18n.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { pictographParts } from './reviewedPictographs.js';
const cases: Array<[string, string, Array<[string, number, Record<'es'|'en', string>]>, number, number[]]> = [
  [
    "2_basico",
    "cmuli7ikr00i26krhmj1bo2jh",
    [
      [
        "⚽",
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
    "cmuli7ill00iw6krhgqyb546a",
    [
      [
        "⚽",
        4.0,
        {
          "es": "Equipo",
          "en": "Team"
        }
      ]
    ],
    10,
    [
      40.0
    ]
  ],
  [
    "2_basico",
    "cmulu2vn102yx4crh5l5npj3z",
    [
      [
        "⚽",
        4.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "⚽",
        6.0,
        {
          "es": "Martes",
          "en": "Tuesday"
        }
      ]
    ],
    5,
    [
      20.0,
      30.0
    ]
  ],
  [
    "2_basico",
    "cmulu2vsg03514crh0wv743ks",
    [
      [
        "🥚",
        5.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "🥚",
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
  ],
  [
    "3_basico",
    "cmulu2x6p04hn4crhwl6s7pnl",
    [
      [
        "🥚",
        2.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "🥚",
        4.0,
        {
          "es": "Martes",
          "en": "Tuesday"
        }
      ],
      [
        "🥚",
        3.0,
        {
          "es": "Miércoles",
          "en": "Wednesday"
        }
      ]
    ],
    3,
    [
      6.0,
      12.0,
      9.0
    ]
  ],
  [
    "3_basico",
    "cmulu2x9504kf4crhh0sz9xg3",
    [
      [
        "🥚",
        4.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ]
    ],
    2,
    [
      8.0
    ]
  ],
  [
    "3_basico",
    "cmulu2x9t04l94crhqhv6m5ld",
    [
      [
        "🧁",
        4.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ]
    ],
    2,
    [
      8.0
    ]
  ],
  [
    "3_basico",
    "cmulu2xaf04ly4crh1zv13d0t",
    [
      [
        "🍪",
        2.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "🍪",
        4.0,
        {
          "es": "Martes",
          "en": "Tuesday"
        }
      ],
      [
        "🍪",
        3.0,
        {
          "es": "Miércoles",
          "en": "Wednesday"
        }
      ]
    ],
    3,
    [
      6.0,
      12.0,
      9.0
    ]
  ],
  [
    "3_basico",
    "cmulu2xcp04nw4crhcvcx6taa",
    [
      [
        "⚽",
        2.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "⚽",
        4.0,
        {
          "es": "Martes",
          "en": "Tuesday"
        }
      ],
      [
        "⚽",
        3.0,
        {
          "es": "Miércoles",
          "en": "Wednesday"
        }
      ]
    ],
    3,
    [
      6.0,
      12.0,
      9.0
    ]
  ],
  [
    "4_basico",
    "cmulu2yav05l34crhem5tzjhf",
    [
      [
        "🥚",
        2.5,
        {
          "es": "Martes",
          "en": "Tuesday"
        }
      ]
    ],
    10,
    [
      25.0
    ]
  ],
  [
    "4_basico",
    "cmulu2yb305ld4crhbpxc07ec",
    [
      [
        "🥚",
        3.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "🥚",
        5.0,
        {
          "es": "Martes",
          "en": "Tuesday"
        }
      ]
    ],
    6,
    [
      18.0,
      30.0
    ]
  ],
  [
    "4_basico",
    "cmulu2ydv05oa4crhhhzltjbg",
    [
      [
        "🥚",
        2.5,
        {
          "es": "Martes",
          "en": "Tuesday"
        }
      ]
    ],
    10,
    [
      25.0
    ]
  ],
  [
    "4_basico",
    "cmulu2yen05p44crhbupcuacv",
    [
      [
        "🍪",
        2.5,
        {
          "es": "Martes",
          "en": "Tuesday"
        }
      ]
    ],
    10,
    [
      25.0
    ]
  ],
  [
    "4_basico",
    "cmulu2yeu05pe4crhr8wv863i",
    [
      [
        "🧁",
        3.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "🧁",
        5.0,
        {
          "es": "Martes",
          "en": "Tuesday"
        }
      ]
    ],
    6,
    [
      18.0,
      30.0
    ]
  ]
];
describe('Reviewed pictograms from grades 2–4', () => {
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
