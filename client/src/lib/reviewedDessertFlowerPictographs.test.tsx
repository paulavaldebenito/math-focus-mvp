import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { LangReactContext } from './i18n.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { pictographParts } from './reviewedPictographs.js';
const cases: Array<[string, string, Array<[string, number, Record<'es'|'en', string>]>, number, number[]]> = [
  [
    "1_basico",
    "cmulu2uf901tl4crhbkmacvja",
    [
      [
        "🍰",
        4.0,
        {
          "es": "Tortas",
          "en": "Cakes"
        }
      ],
      [
        "🧁",
        2.0,
        {
          "es": "Cupcakes",
          "en": "Cupcakes"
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
    "cmulu2ufh01tv4crhjvs8lhi8",
    [
      [
        "🍪",
        5.0,
        {
          "es": "Galletas",
          "en": "Cookies"
        }
      ],
      [
        "🧁",
        8.0,
        {
          "es": "Cupcakes",
          "en": "Cupcakes"
        }
      ],
      [
        "🍩",
        4.0,
        {
          "es": "Donas",
          "en": "Donuts"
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
    "cmulu2ufl01u04crhsytebb3e",
    [
      [
        "🍪",
        5.0,
        {
          "es": "Galletas",
          "en": "Cookies"
        }
      ],
      [
        "🧁",
        8.0,
        {
          "es": "Cupcakes",
          "en": "Cupcakes"
        }
      ],
      [
        "🍩",
        4.0,
        {
          "es": "Donas",
          "en": "Donuts"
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
    "cmulu2ufz01uf4crhdwqdecxw",
    [
      [
        "🌻",
        4.0,
        {
          "es": "Girasoles",
          "en": "Sunflowers"
        }
      ],
      [
        "🌷",
        2.0,
        {
          "es": "Tulipanes",
          "en": "Tulips"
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
    "2_basico",
    "cmulu2vm202y84crh7klr2f0d",
    [
      [
        "⚽",
        4.0,
        {
          "es": "Sábado",
          "en": "Saturday"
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
    "cmulu2vmx02ys4crhflms5sd5",
    [
      [
        "⚽",
        5.0,
        {
          "es": "Sábado",
          "en": "Saturday"
        }
      ],
      [
        "⚽",
        3.0,
        {
          "es": "Domingo",
          "en": "Sunday"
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
    "cmulu2x5i04g94crhj45mahi1",
    [
      [
        "⚽",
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
    "cmulu2x6904h34crhyj2okwwk",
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
    "3_basico",
    "cmulu2xac04lt4crhaxwuwifi",
    [
      [
        "tray",
        3.0,
        {
          "es": "Mesa A",
          "en": "Table A"
        }
      ],
      [
        "tray",
        5.0,
        {
          "es": "Mesa B",
          "en": "Table B"
        }
      ]
    ],
    5,
    [
      15.0,
      25.0
    ]
  ],
  [
    "4_basico",
    "cmulu2y9l05jp4crhlyihe8v4",
    [
      [
        "⚽",
        4.0,
        {
          "es": "Equipo Rojo",
          "en": "Red team"
        }
      ]
    ],
    5,
    [
      20.0
    ]
  ],
  [
    "4_basico",
    "cmulu2yc605mh4crh7ra5qcpu",
    [
      [
        "🪙",
        3.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "🪙",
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
