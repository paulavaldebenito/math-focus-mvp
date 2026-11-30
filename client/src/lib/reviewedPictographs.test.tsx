import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
const cases: Array<[string, string, Array<[string, number, Record<'es'|'en', string>]>, number]> = [
  [
    "1_basico",
    "cmuli7i96008b6krhnbvu0hdh",
    [
      [
        "🌹",
        6,
        {
          "es": "Rosas",
          "en": "Roses"
        }
      ],
      [
        "🌷",
        3,
        {
          "es": "Tulipanes",
          "en": "Tulips"
        }
      ]
    ],
    1
  ],
  [
    "1_basico",
    "cmuli7i9a008g6krhjubt4k8o",
    [
      [
        "🍓",
        2,
        {
          "es": "Frutillas",
          "en": "Strawberries"
        }
      ],
      [
        "🍇",
        6,
        {
          "es": "Uvas",
          "en": "Grapes"
        }
      ]
    ],
    1
  ],
  [
    "1_basico",
    "cmuli7i9t00906krhj83dovtx",
    [
      [
        "🍎",
        7,
        {
          "es": "Manzanas",
          "en": "Apples"
        }
      ],
      [
        "🍌",
        4,
        {
          "es": "Plátanos",
          "en": "Bananas"
        }
      ]
    ],
    1
  ],
  [
    "1_basico",
    "cmulu2ufp01u54crh3gv0tbx1",
    [
      [
        "🍎",
        7,
        {
          "es": "Manzanas",
          "en": "Apples"
        }
      ],
      [
        "🍌",
        4,
        {
          "es": "Plátanos",
          "en": "Bananas"
        }
      ]
    ],
    1
  ],
  [
    "1_basico",
    "cmulu2uej01sr4crhkw99m6nm",
    [
      [
        "🥚",
        4,
        {
          "es": "Nido azul",
          "en": "Blue nest"
        }
      ],
      [
        "🥚",
        2,
        {
          "es": "Nido verde",
          "en": "Green nest"
        }
      ]
    ],
    1
  ],
  [
    "1_basico",
    "cmulu2uf101tb4crhp7a5vgdq",
    [
      [
        "🥚",
        7,
        {
          "es": "Nido grande",
          "en": "Big nest"
        }
      ],
      [
        "🥚",
        4,
        {
          "es": "Nido chico",
          "en": "Small nest"
        }
      ]
    ],
    1
  ],
  [
    "1_basico",
    "cmulu2uaq01og4crhj9gk7969",
    [
      [
        "⚽",
        4,
        {
          "es": "Primer tiempo",
          "en": "First half"
        }
      ],
      [
        "⚽",
        2,
        {
          "es": "Segundo tiempo",
          "en": "Second half"
        }
      ]
    ],
    1
  ],
  [
    "1_basico",
    "cmulu2uau01ol4crh04uw15pd",
    [
      [
        "⚽",
        3,
        {
          "es": "Equipo Rojo",
          "en": "Red team"
        }
      ],
      [
        "⚽",
        5,
        {
          "es": "Equipo Azul",
          "en": "Blue team"
        }
      ]
    ],
    1
  ],
  [
    "1_basico",
    "cmulu2ub101oq4crhos0p83vf",
    [
      [
        "⚽",
        5,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "⚽",
        8,
        {
          "es": "Miércoles",
          "en": "Wednesday"
        }
      ],
      [
        "⚽",
        4,
        {
          "es": "Viernes",
          "en": "Friday"
        }
      ]
    ],
    1
  ],
  [
    "1_basico",
    "cmulu2ub501ov4crhu2b9khy7",
    [
      [
        "⚽",
        5,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "⚽",
        8,
        {
          "es": "Miércoles",
          "en": "Wednesday"
        }
      ],
      [
        "⚽",
        4,
        {
          "es": "Viernes",
          "en": "Friday"
        }
      ]
    ],
    1
  ],
  [
    "1_basico",
    "cmulu2uba01p04crhbf1k5r7b",
    [
      [
        "⚽",
        7,
        {
          "es": "Bolsa roja",
          "en": "Red bag"
        }
      ],
      [
        "⚽",
        4,
        {
          "es": "Bolsa azul",
          "en": "Blue bag"
        }
      ]
    ],
    1
  ],
  [
    "2_basico",
    "cmuli7ilz00jb6krhwx3bu2do",
    [
      [
        "🍎",
        5,
        {
          "es": "Lunes",
          "en": "Monday"
        }
      ],
      [
        "🍎",
        3,
        {
          "es": "Martes",
          "en": "Tuesday"
        }
      ]
    ],
    2
  ],
  [
    "2_basico",
    "cmulu2vnd02zc4crhz2bcvks1",
    [
      [
        "🥚",
        3,
        {
          "es": "Viernes",
          "en": "Friday"
        }
      ]
    ],
    5
  ],
  [
    "2_basico",
    "cmulu2vqn032y4crhvij0cbel",
    [
      [
        "🥚",
        5,
        {
          "es": "Camila",
          "en": "Camila"
        }
      ]
    ],
    1
  ],
  [
    "2_basico",
    "cmulu2vqz033d4crh9hoir03j",
    [
      [
        "🥚",
        4,
        {
          "es": "Criadero",
          "en": "Nursery"
        }
      ]
    ],
    10
  ],
  [
    "2_basico",
    "cmulu2vrq03474crhiycabkdp",
    [
      [
        "🍪",
        5,
        {
          "es": "Camila",
          "en": "Camila"
        }
      ]
    ],
    1
  ],
  [
    "2_basico",
    "cmulu2vry034h4crh3klyioq1",
    [
      [
        "🧁",
        3,
        {
          "es": "Viernes",
          "en": "Friday"
        }
      ]
    ],
    5
  ],
  [
    "2_basico",
    "cmulu2vs3034m4crh3pj4mwrg",
    [
      [
        "🍪",
        4,
        {
          "es": "Curso",
          "en": "Class"
        }
      ]
    ],
    10
  ]
];
describe('Reviewed pictogram batch', () => {
  for (const [grade, id, rows, unit] of cases) {
    it(`preserves categories, drawing counts and scale for ${id}`, () => {
      const src = { es: `/banco-imagenes/${grade}/es/${id}.svg`, en: `/banco-imagenes/${grade}/en/${id}.svg` };
      const result = reviewedIllustration(src);
      if (!result || result.kind !== 'pictograph' || !('unitValue' in result)) throw new Error('Missing reviewed pictogram');
      expect(result.rows.map(r => [r.emoji,r.count,r.label])).toEqual(rows);
      expect(result.unitValue).toBe(unit);
      const { container } = render(<ExerciseIllustration image={{kind:'counting',src,size:{es:{width:640,height:502},en:{width:640,height:502}},alt:{es:'Pictograma',en:'Pictograph'}}}/>);
      expect(container.querySelectorAll('.illustrated-object')).toHaveLength(rows.reduce((n,r)=>n+r[1],0));
    });
  }
  it('does not reuse the pictogram at a different localized path', () => {
    expect(reviewedIllustration({ es:'/banco-imagenes/2_basico/es/cmuli7ilz00jb6krhwx3bu2do.svg',en:'/other.svg' })).toBeNull();
  });
});
