import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { LangReactContext } from './i18n.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import { pictographParts } from './reviewedPictographs.js';
const cases: Array<[string, string, Array<[string, number, Record<'es'|'en', string>]>, number, number[]]> = [
  [
    "1_basico",
    "cmulu2ucu01qt4crhqp5gvhwb",
    [
      [
        "💎",
        4.0,
        {
          "es": "Gemas",
          "en": "Gems"
        }
      ],
      [
        "🪙",
        2.0,
        {
          "es": "Monedas",
          "en": "Coins"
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
    "cmulu2udb01rd4crh0qhin51l",
    [
      [
        "💎",
        7.0,
        {
          "es": "Gemas",
          "en": "Gems"
        }
      ],
      [
        "🪙",
        4.0,
        {
          "es": "Monedas",
          "en": "Coins"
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
    "2_basico",
    "cmuli7ilb00im6krhtin5nzdf",
    [
      [
        "⭐",
        4.0,
        {
          "es": "Llegan en bus",
          "en": "Arrive by bus"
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
    "cmuli7ilf00ir6krh85dkdxh3",
    [
      [
        "🍦",
        3.0,
        {
          "es": "Viernes",
          "en": "Friday"
        }
      ]
    ],
    5,
    [
      15.0
    ]
  ],
  [
    "2_basico",
    "cmulu2vma02yd4crhrinmpjr4",
    [
      [
        "👕",
        3.0,
        {
          "es": "Viernes",
          "en": "Friday"
        }
      ]
    ],
    5,
    [
      15.0
    ]
  ],
  [
    "2_basico",
    "cmulu2vpa031f4crhgrm88hft",
    [
      [
        "⭐",
        4.0,
        {
          "es": "Jugador",
          "en": "Player"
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
    "cmulu2vps031z4crhhlkfmree",
    [
      [
        "⭐",
        4.0,
        {
          "es": "Quieren ser astronautas",
          "en": "Want to be astronauts"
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
    "cmulu2vqv03384crhjwze6oub",
    [
      [
        "⭐",
        4.0,
        {
          "es": "Llegan en bus al museo",
          "en": "Arrive at the museum by bus"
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
    "cmulu2vu2036u4crhn169h0xc",
    [
      [
        "⭐",
        4.0,
        {
          "es": "Taller de natación",
          "en": "Swimming class"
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
    "cmulu2vvn03884crhon8zfxix",
    [
      [
        "⭐",
        4.0,
        {
          "es": "Llegan en bicicleta",
          "en": "Arrive by bicycle"
        }
      ]
    ],
    2,
    [
      8.0
    ]
  ],
  [
    "4_basico",
    "cmuli7j8f016u6krhrhikngjt",
    [
      [
        "🍦",
        3.0,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "🍦",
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
