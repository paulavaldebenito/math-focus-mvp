export interface PieSector { percent: number; label: Record<'es' | 'en', string>; value?: string; tone: 'first' | 'second' | 'third' }
export interface ReviewedPieChartDescriptor { kind: 'pie-chart'; sectors: PieSector[] }

/** Sector sizes measured from both localized SVG arcs; labels and given values copied from the bank. */
export const reviewedPieChartsSixthGrade: Record<string, ReviewedPieChartDescriptor> = {
  "cmuli7jrt01qt6krhuikzq48e": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 50.0,
        "label": {
          "es": "Azul",
          "en": "Blue"
        },
        "tone": "first"
      },
      {
        "percent": 50.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "second",
        "value": "?"
      }
    ]
  },
  "cmuli7js701r86krhphh1o2vb": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 40.0,
        "label": {
          "es": "Perros",
          "en": "Dogs"
        },
        "tone": "first",
        "value": "40%"
      },
      {
        "percent": 60.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "second",
        "value": "?"
      }
    ]
  },
  "cmuli7jsa01rd6krhb1qg49re": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 45.0,
        "label": {
          "es": "Fútbol",
          "en": "Soccer"
        },
        "tone": "first",
        "value": "45%"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Tenis",
          "en": "Tennis"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 25.0,
        "label": {
          "es": "Natación",
          "en": "Swimming"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmuli7jse01ri6krhw1gwwvo5": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 30.0,
        "label": {
          "es": "Bus",
          "en": "Bus"
        },
        "tone": "first",
        "value": "30%"
      },
      {
        "percent": 50.0,
        "label": {
          "es": "Caminando",
          "en": "Walk"
        },
        "tone": "second",
        "value": "50%"
      },
      {
        "percent": 20.0,
        "label": {
          "es": "Auto",
          "en": "Car"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmuli7jsr01rs6krhs8aeg1g5": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 25.0,
        "label": {
          "es": "Ciencias",
          "en": "Science"
        },
        "tone": "first",
        "value": "1/4"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Deportes",
          "en": "Sports"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 45.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30b007js4crhrwsif4q5": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 40.0,
        "label": {
          "es": "Delantero",
          "en": "Forward"
        },
        "tone": "first",
        "value": "40%"
      },
      {
        "percent": 60.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "second",
        "value": "?"
      }
    ]
  },
  "cmulu30b407jx4crhuhm5z7xt": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 30.0,
        "label": {
          "es": "Bus",
          "en": "Bus"
        },
        "tone": "first",
        "value": "30%"
      },
      {
        "percent": 50.0,
        "label": {
          "es": "Caminando",
          "en": "Walk"
        },
        "tone": "second",
        "value": "50%"
      },
      {
        "percent": 20.0,
        "label": {
          "es": "Auto",
          "en": "Car"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30b907k24crhgd0mwhh2": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 45.0,
        "label": {
          "es": "Perros",
          "en": "Dogs"
        },
        "tone": "first",
        "value": "45%"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Gatos",
          "en": "Cats"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 25.0,
        "label": {
          "es": "Conejos",
          "en": "Rabbits"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30bc07k74crh6z0n2kr4": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 30.0,
        "label": {
          "es": "Perros",
          "en": "Dogs"
        },
        "tone": "first",
        "value": "30%"
      },
      {
        "percent": 50.0,
        "label": {
          "es": "Gatos",
          "en": "Cats"
        },
        "tone": "second",
        "value": "50%"
      },
      {
        "percent": 20.0,
        "label": {
          "es": "Conejos",
          "en": "Rabbits"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30bw07kr4crhcqa8h4de": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 40.0,
        "label": {
          "es": "Guitarra",
          "en": "Guitar"
        },
        "tone": "first",
        "value": "40%"
      },
      {
        "percent": 60.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "second",
        "value": "?"
      }
    ]
  },
  "cmulu30c107kw4crhqov5blwy": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 45.0,
        "label": {
          "es": "Guitarra",
          "en": "Guitar"
        },
        "tone": "first",
        "value": "45%"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Piano",
          "en": "Piano"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 25.0,
        "label": {
          "es": "Flauta",
          "en": "Flute"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30c407l14crhjfvef2nt": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 30.0,
        "label": {
          "es": "Guitarra",
          "en": "Guitar"
        },
        "tone": "first",
        "value": "30%"
      },
      {
        "percent": 50.0,
        "label": {
          "es": "Flauta",
          "en": "Flute"
        },
        "tone": "second",
        "value": "50%"
      },
      {
        "percent": 20.0,
        "label": {
          "es": "Tambor",
          "en": "Drum"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30cf07lb4crh05wm6p6a": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 25.0,
        "label": {
          "es": "Guitarra",
          "en": "Guitar"
        },
        "tone": "first",
        "value": "1/4"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Piano",
          "en": "Piano"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 45.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30cp07ll4crhe94no2rf": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 40.0,
        "label": {
          "es": "A",
          "en": "A"
        },
        "tone": "first",
        "value": "40%"
      },
      {
        "percent": 60.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "second",
        "value": "?"
      }
    ]
  },
  "cmulu30da07ma4crhetxz9xg8": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 40.0,
        "label": {
          "es": "Astronautas",
          "en": "Astronauts"
        },
        "tone": "first",
        "value": "40%"
      },
      {
        "percent": 60.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "second",
        "value": "?"
      }
    ]
  },
  "cmulu30df07mf4crhz3zjyru2": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 45.0,
        "label": {
          "es": "Cohetes",
          "en": "Rockets"
        },
        "tone": "first",
        "value": "45%"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Telescopios",
          "en": "Telescopes"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 25.0,
        "label": {
          "es": "Planetas",
          "en": "Planets"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30dj07mk4crhf96r11b1": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 30.0,
        "label": {
          "es": "Planetario",
          "en": "Planetarium"
        },
        "tone": "first",
        "value": "30%"
      },
      {
        "percent": 50.0,
        "label": {
          "es": "Observatorio",
          "en": "Observatory"
        },
        "tone": "second",
        "value": "50%"
      },
      {
        "percent": 20.0,
        "label": {
          "es": "Museo de ciencias",
          "en": "Science museum"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30dw07mu4crh0kdzmh1t": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 25.0,
        "label": {
          "es": "Cohetes",
          "en": "Rockets"
        },
        "tone": "first",
        "value": "1/4"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Planetas",
          "en": "Planets"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 45.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30e407n44crh6bva5jhs": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 30.0,
        "label": {
          "es": "Bus",
          "en": "Bus"
        },
        "tone": "first",
        "value": "30%"
      },
      {
        "percent": 50.0,
        "label": {
          "es": "Caminando",
          "en": "Walk"
        },
        "tone": "second",
        "value": "50%"
      },
      {
        "percent": 20.0,
        "label": {
          "es": "Auto",
          "en": "Car"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30ed07ne4crhuymf4s29": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 40.0,
        "label": {
          "es": "Cupcakes",
          "en": "Cupcakes"
        },
        "tone": "first",
        "value": "40%"
      },
      {
        "percent": 60.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "second",
        "value": "?"
      }
    ]
  },
  "cmulu30eh07nj4crhrozbxslb": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 45.0,
        "label": {
          "es": "Pizza",
          "en": "Pizza"
        },
        "tone": "first",
        "value": "45%"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Empanadas",
          "en": "Empanadas"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 25.0,
        "label": {
          "es": "Tortas",
          "en": "Cakes"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30er07nt4crhoxwf0tds": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 25.0,
        "label": {
          "es": "Tortas",
          "en": "Cake"
        },
        "tone": "first",
        "value": "1/4"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Galletas",
          "en": "Cookies"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 45.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30f507o84crh07cqoo5c": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 50.0,
        "label": {
          "es": "Verde",
          "en": "Green"
        },
        "tone": "third"
      },
      {
        "percent": 50.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "second",
        "value": "?"
      }
    ]
  },
  "cmulu30f907od4crh59i4kpd6": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 40.0,
        "label": {
          "es": "Playa",
          "en": "Beach"
        },
        "tone": "first",
        "value": "40%"
      },
      {
        "percent": 60.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "second",
        "value": "?"
      }
    ]
  },
  "cmulu30fd07oi4crhfhw849ui": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 45.0,
        "label": {
          "es": "Playa",
          "en": "Beach"
        },
        "tone": "first",
        "value": "45%"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Bosque",
          "en": "Forest"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 25.0,
        "label": {
          "es": "Campo",
          "en": "Countryside"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30fi07on4crhhb0tyr4n": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 30.0,
        "label": {
          "es": "Bus",
          "en": "Bus"
        },
        "tone": "first",
        "value": "30%"
      },
      {
        "percent": 50.0,
        "label": {
          "es": "Caminando",
          "en": "Walk"
        },
        "tone": "second",
        "value": "50%"
      },
      {
        "percent": 20.0,
        "label": {
          "es": "Auto",
          "en": "Car"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30fl07os4crho0v1lsot": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 25.0,
        "label": {
          "es": "Huerto",
          "en": "Garden"
        },
        "tone": "first",
        "value": "1/4"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Reciclaje",
          "en": "Recycling"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 45.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30ga07ph4crhrdb0xvon": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 40.0,
        "label": {
          "es": "Natación",
          "en": "Swimming"
        },
        "tone": "first",
        "value": "40%"
      },
      {
        "percent": 60.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "second",
        "value": "?"
      }
    ]
  },
  "cmulu30ge07pm4crhxlgw7wux": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 45.0,
        "label": {
          "es": "Básquetbol",
          "en": "Basketball"
        },
        "tone": "first",
        "value": "45%"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Tenis de mesa",
          "en": "Table tennis"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 25.0,
        "label": {
          "es": "Natación",
          "en": "Swimming"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30gi07pr4crhl7clg6zn": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 30.0,
        "label": {
          "es": "Bus",
          "en": "Bus"
        },
        "tone": "first",
        "value": "30%"
      },
      {
        "percent": 50.0,
        "label": {
          "es": "Caminando",
          "en": "Walk"
        },
        "tone": "second",
        "value": "50%"
      },
      {
        "percent": 20.0,
        "label": {
          "es": "Auto",
          "en": "Car"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30gy07q64crhfhlh11r5": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 40.0,
        "label": {
          "es": "Bus",
          "en": "Bus"
        },
        "tone": "first",
        "value": "40%"
      },
      {
        "percent": 60.0,
        "label": {
          "es": "Resto",
          "en": "The rest"
        },
        "tone": "second",
        "value": "?"
      }
    ]
  },
  "cmulu30h307qb4crh1al0biye": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 45.0,
        "label": {
          "es": "Bus",
          "en": "Bus"
        },
        "tone": "first",
        "value": "45%"
      },
      {
        "percent": 30.0,
        "label": {
          "es": "Auto",
          "en": "Car"
        },
        "tone": "second",
        "value": "30%"
      },
      {
        "percent": 25.0,
        "label": {
          "es": "Tren",
          "en": "Train"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  },
  "cmulu30h707qg4crhknch3a0p": {
    "kind": "pie-chart",
    "sectors": [
      {
        "percent": 30.0,
        "label": {
          "es": "Bus",
          "en": "Bus"
        },
        "tone": "first",
        "value": "30%"
      },
      {
        "percent": 50.0,
        "label": {
          "es": "Caminando",
          "en": "Walk"
        },
        "tone": "second",
        "value": "50%"
      },
      {
        "percent": 20.0,
        "label": {
          "es": "Bicicleta",
          "en": "Bicycle"
        },
        "tone": "third",
        "value": "?"
      }
    ]
  }
};

export function isValidPie(d: ReviewedPieChartDescriptor): boolean {
  const total = d.sectors.reduce((s, x) => s + x.percent, 0);
  return d.sectors.length >= 2 && d.sectors.every(x => x.percent > 0) && Math.abs(total - 100) < 0.01;
}

export function reviewedPieChart(src: Record<'es' | 'en', string>): ReviewedPieChartDescriptor | null {
  for (const [id, d] of Object.entries(reviewedPieChartsSixthGrade)) {
    if ((['es', 'en'] as const).every(lang => src[lang] === `/banco-imagenes/6_basico/${lang}/${id}.svg`)) return isValidPie(d) ? d : null;
  }
  return null;
}
