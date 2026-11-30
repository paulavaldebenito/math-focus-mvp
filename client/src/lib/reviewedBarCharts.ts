import { reviewedBarChartsThirdGrade } from './reviewedBarChartsThirdGrade.js';
import { reviewedBarChartsFourthGrade } from './reviewedBarChartsFourthGrade.js';
import { reviewedBarChartsSixthGrade } from './reviewedBarChartsSixthGrade.js';

export type BarChartTone = 'first' | 'second' | 'third' | 'green' | 'blue' | 'orange' | 'red';
export interface ReviewedBarChartDescriptor {
  kind: 'bar-chart';
  maximum: number;
  step: number;
  rows: Array<{value:number; label:Record<'es'|'en',string>; tone:BarChartTone}>;
  alt: Record<'es'|'en',string>;
}

/** Literal reviewed data. Matching requires both localized paths and the correct grade. */
export const reviewedBarChartsSecondGrade: Record<string, ReviewedBarChartDescriptor> = {
  "cmuli7ikx00i76krhuorhgztb": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "perros",
          "en": "Dogs"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "gatos",
          "en": "Cats"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "perros: 6. gatos: 4",
      "en": "Dogs: 6. Cats: 4"
    }
  },
  "cmuli7il700ih6krhgaooqp9r": {
    "kind": "bar-chart",
    "maximum": 7,
    "step": 1,
    "rows": [
      {
        "value": 7,
        "label": {
          "es": "helado de frutilla",
          "en": "Strawberry"
        },
        "tone": "first"
      },
      {
        "value": 3,
        "label": {
          "es": "vainilla",
          "en": "Vanilla"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "helado de frutilla: 7. vainilla: 3",
      "en": "Strawberry: 7. Vanilla: 3"
    }
  },
  "cmuli7ilp00j16krhzo9uzzjj": {
    "kind": "bar-chart",
    "maximum": 9,
    "step": 1,
    "rows": [
      {
        "value": 9,
        "label": {
          "es": "lápices",
          "en": "Pencils"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "gomas",
          "en": "Erasers"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "lápices: 9. gomas: 5",
      "en": "Pencils: 9. Erasers: 5"
    }
  },
  "cmuli7ilv00j66krhr0qzpaei": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "perros",
          "en": "Dogs"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "gatos",
          "en": "Cats"
        },
        "tone": "second"
      },
      {
        "value": 2,
        "label": {
          "es": "conejos",
          "en": "Rabbits"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "perros: 6. gatos: 4. conejos: 2",
      "en": "Dogs: 6. Cats: 4. Rabbits: 2"
    }
  },
  "cmuli7im900jl6krh9rqnnn3x": {
    "kind": "bar-chart",
    "maximum": 8,
    "step": 1,
    "rows": [
      {
        "value": 8,
        "label": {
          "es": "manzana",
          "en": "Apple"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "plátano",
          "en": "Banana"
        },
        "tone": "second"
      },
      {
        "value": 3,
        "label": {
          "es": "naranja",
          "en": "Orange"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "manzana: 8. plátano: 5. naranja: 3",
      "en": "Apple: 8. Banana: 5. Orange: 3"
    }
  },
  "cmulu2vlv02y34crhryvt7gk4": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "delantero",
          "en": "Forward"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "defensa",
          "en": "Defense"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "delantero: 6. defensa: 4",
      "en": "Forward: 6. Defense: 4"
    }
  },
  "cmulu2vmo02yi4crhgtlow2ld": {
    "kind": "bar-chart",
    "maximum": 9,
    "step": 1,
    "rows": [
      {
        "value": 9,
        "label": {
          "es": "balones",
          "en": "Balls"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "conos",
          "en": "Cones"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "balones: 9. conos: 5",
      "en": "Balls: 9. Cones: 5"
    }
  },
  "cmulu2vms02yn4crhjiswjvhh": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "delantero",
          "en": "Forward"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "defensa",
          "en": "Defense"
        },
        "tone": "second"
      },
      {
        "value": 2,
        "label": {
          "es": "arquero",
          "en": "Goalkeeper"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "delantero: 6. defensa: 4. arquero: 2",
      "en": "Forward: 6. Defense: 4. Goalkeeper: 2"
    }
  },
  "cmulu2vn402z24crhs9enxp4y": {
    "kind": "bar-chart",
    "maximum": 8,
    "step": 1,
    "rows": [
      {
        "value": 8,
        "label": {
          "es": "delantero",
          "en": "Forward"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "defensa",
          "en": "Defense"
        },
        "tone": "second"
      },
      {
        "value": 3,
        "label": {
          "es": "arquero",
          "en": "Goalkeeper"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "delantero: 8. defensa: 5. arquero: 3",
      "en": "Forward: 8. Defense: 5. Goalkeeper: 3"
    }
  },
  "cmulu2vni02zh4crhn9mo2ro8": {
    "kind": "bar-chart",
    "maximum": 9,
    "step": 1,
    "rows": [
      {
        "value": 9,
        "label": {
          "es": "conejos",
          "en": "Rabbits"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "cuyes",
          "en": "Guinea pigs"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "conejos: 9. cuyes: 5",
      "en": "Rabbits: 9. Guinea pigs: 5"
    }
  },
  "cmulu2vo103014crh1r1hlfig": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "guitarra",
          "en": "Guitar"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "tambor",
          "en": "Drum"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "guitarra: 6. tambor: 4",
      "en": "Guitar: 6. Drum: 4"
    }
  },
  "cmulu2voh030l4crheiaxv4to": {
    "kind": "bar-chart",
    "maximum": 9,
    "step": 1,
    "rows": [
      {
        "value": 9,
        "label": {
          "es": "flautas",
          "en": "Flutes"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "tambores",
          "en": "Drums"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "flautas: 9. tambores: 5",
      "en": "Flutes: 9. Drums: 5"
    }
  },
  "cmulu2voo030q4crhwcfanr4z": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "tambores",
          "en": "Drums"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "guitarras",
          "en": "Guitars"
        },
        "tone": "second"
      },
      {
        "value": 2,
        "label": {
          "es": "violines",
          "en": "Violins"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "tambores: 6. guitarras: 4. violines: 2",
      "en": "Drums: 6. Guitars: 4. Violins: 2"
    }
  },
  "cmulu2vp103154crhd8amtqpj": {
    "kind": "bar-chart",
    "maximum": 8,
    "step": 1,
    "rows": [
      {
        "value": 8,
        "label": {
          "es": "guitarra",
          "en": "Guitar"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "tambor",
          "en": "Drum"
        },
        "tone": "second"
      },
      {
        "value": 3,
        "label": {
          "es": "flauta",
          "en": "Flute"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "guitarra: 8. tambor: 5. flauta: 3",
      "en": "Guitar: 8. Drum: 5. Flute: 3"
    }
  },
  "cmulu2vp4031a4crh68yr7tgl": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "juego de carreras",
          "en": "Racing game"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "juego de puzles",
          "en": "Puzzle game"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "juego de carreras: 6. juego de puzles: 4",
      "en": "Racing game: 6. Puzzle game: 4"
    }
  },
  "cmulu2vpd031k4crhjcj0v80i": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "carreras",
          "en": "Racing"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "puzles",
          "en": "Puzzles"
        },
        "tone": "second"
      },
      {
        "value": 2,
        "label": {
          "es": "plataformas",
          "en": "Platformers"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "carreras: 6. puzles: 4. plataformas: 2",
      "en": "Racing: 6. Puzzles: 4. Platformers: 2"
    }
  },
  "cmulu2vpn031u4crhv3me6q3j": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "cohetes",
          "en": "Rockets"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "satélites",
          "en": "Satellites"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "cohetes: 6. satélites: 4",
      "en": "Rockets: 6. Satellites: 4"
    }
  },
  "cmulu2vpz03294crhwftcnuw3": {
    "kind": "bar-chart",
    "maximum": 9,
    "step": 1,
    "rows": [
      {
        "value": 9,
        "label": {
          "es": "cohetes",
          "en": "Rockets"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "cápsulas",
          "en": "Pods"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "cohetes: 9. cápsulas: 5",
      "en": "Rockets: 9. Pods: 5"
    }
  },
  "cmulu2vq4032e4crh0ajt49id": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "cohetes",
          "en": "Rockets"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "satélites",
          "en": "Satellites"
        },
        "tone": "second"
      },
      {
        "value": 2,
        "label": {
          "es": "telescopios",
          "en": "Telescopes"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "cohetes: 6. satélites: 4. telescopios: 2",
      "en": "Rockets: 6. Satellites: 4. Telescopes: 2"
    }
  },
  "cmulu2vqg032t4crhbojfpw0z": {
    "kind": "bar-chart",
    "maximum": 8,
    "step": 1,
    "rows": [
      {
        "value": 8,
        "label": {
          "es": "luna",
          "en": "Moon"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "cohete",
          "en": "Rocket"
        },
        "tone": "second"
      },
      {
        "value": 3,
        "label": {
          "es": "planeta",
          "en": "Planet"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "luna: 8. cohete: 5. planeta: 3",
      "en": "Moon: 8. Rocket: 5. Planet: 3"
    }
  },
  "cmulu2vqr03334crhg4w8ef9g": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "dino verde",
          "en": "Green dinosaur"
        },
        "tone": "green"
      },
      {
        "value": 4,
        "label": {
          "es": "dino azul",
          "en": "Blue dinosaur"
        },
        "tone": "blue"
      }
    ],
    "alt": {
      "es": "dino verde: 6. dino azul: 4",
      "en": "Green dinosaur: 6. Blue dinosaur: 4"
    }
  },
  "cmulu2vr3033i4crhj6hxrg3e": {
    "kind": "bar-chart",
    "maximum": 9,
    "step": 1,
    "rows": [
      {
        "value": 9,
        "label": {
          "es": "huesos",
          "en": "Bones"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "huevos fósiles",
          "en": "Fossil eggs"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "huesos: 9. huevos fósiles: 5",
      "en": "Bones: 9. Fossil eggs: 5"
    }
  },
  "cmulu2vr7033n4crhkkaxbij5": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "dino verde",
          "en": "Green dinosaur"
        },
        "tone": "green"
      },
      {
        "value": 4,
        "label": {
          "es": "azul",
          "en": "Blue"
        },
        "tone": "blue"
      },
      {
        "value": 2,
        "label": {
          "es": "naranja",
          "en": "Orange"
        },
        "tone": "orange"
      }
    ],
    "alt": {
      "es": "dino verde: 6. azul: 4. naranja: 2",
      "en": "Green dinosaur: 6. Blue: 4. Orange: 2"
    }
  },
  "cmulu2vrl03424crhgbz0ique": {
    "kind": "bar-chart",
    "maximum": 8,
    "step": 1,
    "rows": [
      {
        "value": 8,
        "label": {
          "es": "verde",
          "en": "Green"
        },
        "tone": "green"
      },
      {
        "value": 5,
        "label": {
          "es": "azul",
          "en": "Blue"
        },
        "tone": "blue"
      },
      {
        "value": 3,
        "label": {
          "es": "naranja",
          "en": "Orange"
        },
        "tone": "orange"
      }
    ],
    "alt": {
      "es": "verde: 8. azul: 5. naranja: 3",
      "en": "Green: 8. Blue: 5. Orange: 3"
    }
  },
  "cmulu2vru034c4crhyy4l8pn7": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "galletas",
          "en": "Cookies"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "cupcakes",
          "en": "Cupcakes"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "galletas: 6. cupcakes: 4",
      "en": "Cookies: 6. Cupcakes: 4"
    }
  },
  "cmulu2vs7034r4crh7pai816j": {
    "kind": "bar-chart",
    "maximum": 9,
    "step": 1,
    "rows": [
      {
        "value": 9,
        "label": {
          "es": "queques",
          "en": "Cakes"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "alfajores",
          "en": "Alfajores"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "queques: 9. alfajores: 5",
      "en": "Cakes: 9. Alfajores: 5"
    }
  },
  "cmulu2vsd034w4crh6a5diffs": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "galletas",
          "en": "Cookies"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "cupcakes",
          "en": "Cupcakes"
        },
        "tone": "second"
      },
      {
        "value": 2,
        "label": {
          "es": "tartas",
          "en": "Tarts"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "galletas: 6. cupcakes: 4. tartas: 2",
      "en": "Cookies: 6. Cupcakes: 4. Tarts: 2"
    }
  },
  "cmulu2vsq035b4crh8ln25o2d": {
    "kind": "bar-chart",
    "maximum": 8,
    "step": 1,
    "rows": [
      {
        "value": 8,
        "label": {
          "es": "torta",
          "en": "Cake"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "helado",
          "en": "Ice cream"
        },
        "tone": "second"
      },
      {
        "value": 3,
        "label": {
          "es": "galleta",
          "en": "Cookie"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "torta: 8. helado: 5. galleta: 3",
      "en": "Cake: 8. Ice cream: 5. Cookie: 3"
    }
  },
  "cmulu2vsy035l4crhxxgtnm16": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "playa",
          "en": "Beach"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "bosque",
          "en": "Forest"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "playa: 6. bosque: 4",
      "en": "Beach: 6. Forest: 4"
    }
  },
  "cmulu2vtb03604crhkqu07gw4": {
    "kind": "bar-chart",
    "maximum": 9,
    "step": 1,
    "rows": [
      {
        "value": 9,
        "label": {
          "es": "pinos",
          "en": "Pine trees"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "robles",
          "en": "Oak trees"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "pinos: 9. robles: 5",
      "en": "Pine trees: 9. Oak trees: 5"
    }
  },
  "cmulu2vtg03654crhwvmdaevi": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "playa",
          "en": "Beach"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "bosque",
          "en": "Forest"
        },
        "tone": "second"
      },
      {
        "value": 2,
        "label": {
          "es": "huerto",
          "en": "Garden"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "playa: 6. bosque: 4. huerto: 2",
      "en": "Beach: 6. Forest: 4. Garden: 2"
    }
  },
  "cmulu2vtq036f4crhj4yns2fi": {
    "kind": "bar-chart",
    "maximum": 8,
    "step": 1,
    "rows": [
      {
        "value": 8,
        "label": {
          "es": "playa",
          "en": "Beach"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "bosque",
          "en": "Forest"
        },
        "tone": "second"
      },
      {
        "value": 3,
        "label": {
          "es": "jardín botánico",
          "en": "Botanical garden"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "playa: 8. bosque: 5. jardín botánico: 3",
      "en": "Beach: 8. Forest: 5. Botanical garden: 3"
    }
  },
  "cmulu2vtx036p4crh505b5yjw": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "básquetbol",
          "en": "Basketball"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "vóleibol",
          "en": "Volleyball"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "básquetbol: 6. vóleibol: 4",
      "en": "Basketball: 6. Volleyball: 4"
    }
  },
  "cmulu2vup03794crhvszok6zc": {
    "kind": "bar-chart",
    "maximum": 9,
    "step": 1,
    "rows": [
      {
        "value": 9,
        "label": {
          "es": "pelotas de básquetbol",
          "en": "Basketballs"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "pelotas de vóleibol",
          "en": "Volleyballs"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "pelotas de básquetbol: 9. pelotas de vóleibol: 5",
      "en": "Basketballs: 9. Volleyballs: 5"
    }
  },
  "cmulu2vux037e4crh3cwjgjbj": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "básquetbol",
          "en": "Basketball"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "vóleibol",
          "en": "Volleyball"
        },
        "tone": "second"
      },
      {
        "value": 2,
        "label": {
          "es": "natación",
          "en": "Swimming"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "básquetbol: 6. vóleibol: 4. natación: 2",
      "en": "Basketball: 6. Volleyball: 4. Swimming: 2"
    }
  },
  "cmulu2vv9037t4crhb8izdoba": {
    "kind": "bar-chart",
    "maximum": 8,
    "step": 1,
    "rows": [
      {
        "value": 8,
        "label": {
          "es": "básquetbol",
          "en": "Basketball"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "vóleibol",
          "en": "Volleyball"
        },
        "tone": "second"
      },
      {
        "value": 3,
        "label": {
          "es": "natación",
          "en": "Swimming"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "básquetbol: 8. vóleibol: 5. natación: 3",
      "en": "Basketball: 8. Volleyball: 5. Swimming: 3"
    }
  },
  "cmulu2vvi03834crhzy04dnu2": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "autos",
          "en": "Cars"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "buses",
          "en": "Buses"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "autos: 6. buses: 4",
      "en": "Cars: 6. Buses: 4"
    }
  },
  "cmulu2vw3038n4crhj2fg0qwg": {
    "kind": "bar-chart",
    "maximum": 9,
    "step": 1,
    "rows": [
      {
        "value": 9,
        "label": {
          "es": "autos",
          "en": "Cars"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "buses",
          "en": "Buses"
        },
        "tone": "second"
      }
    ],
    "alt": {
      "es": "autos: 9. buses: 5",
      "en": "Cars: 9. Buses: 5"
    }
  },
  "cmulu2vw8038s4crhnutuj6zc": {
    "kind": "bar-chart",
    "maximum": 6,
    "step": 1,
    "rows": [
      {
        "value": 6,
        "label": {
          "es": "autos",
          "en": "Cars"
        },
        "tone": "first"
      },
      {
        "value": 4,
        "label": {
          "es": "buses",
          "en": "Buses"
        },
        "tone": "second"
      },
      {
        "value": 2,
        "label": {
          "es": "trenes",
          "en": "Trains"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "autos: 6. buses: 4. trenes: 2",
      "en": "Cars: 6. Buses: 4. Trains: 2"
    }
  },
  "cmulu2vwm03974crh7yo9ph80": {
    "kind": "bar-chart",
    "maximum": 8,
    "step": 1,
    "rows": [
      {
        "value": 8,
        "label": {
          "es": "auto",
          "en": "Car"
        },
        "tone": "first"
      },
      {
        "value": 5,
        "label": {
          "es": "bus",
          "en": "Bus"
        },
        "tone": "second"
      },
      {
        "value": 3,
        "label": {
          "es": "tren",
          "en": "Train"
        },
        "tone": "third"
      }
    ],
    "alt": {
      "es": "auto: 8. bus: 5. tren: 3",
      "en": "Car: 8. Bus: 5. Train: 3"
    }
  }
};

export function reviewedBarChart(src: Record<'es'|'en', string>): ReviewedBarChartDescriptor | null {
  const registries = {'2_basico': reviewedBarChartsSecondGrade, '3_basico': reviewedBarChartsThirdGrade, '4_basico': reviewedBarChartsFourthGrade, '6_basico': reviewedBarChartsSixthGrade};
  for (const [grade, registry] of Object.entries(registries)) {
    for (const [id, chart] of Object.entries(registry)) {
      if ((['es','en'] as const).every(lang => src[lang] === `/banco-imagenes/${grade}/${lang}/${id}.svg`)) return chart;
    }
  }
  return null;
}
