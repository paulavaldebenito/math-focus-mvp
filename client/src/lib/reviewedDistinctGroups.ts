import type { ReviewedMvpPresentation } from './reviewedMvpPresentation.js';

/** Exact reviewed colours, objects, sizes and group labels; no inference from prompts. */
export const reviewedDistinctGroups: Record<string, ReviewedMvpPresentation> = {
  "cmulu2su500bc4crhem6wljx6": {
    "source": { "visual": null, "image": { "es": "/banco-imagenes/1_basico/es/cmulu2su500bc4crhem6wljx6.svg", "en": "/banco-imagenes/1_basico/en/cmulu2su500bc4crhem6wljx6.svg" } },
    "originalPrompt": { "es": "Un puzle de un videojuego tiene 7 piezas rojas y 9 piezas azules. ¿Cuántas piezas tiene en total?", "en": "A video game puzzle has 7 red pieces and 9 blue pieces. How many pieces does it have in total?" },
    "groups": { "kind": "sum", "a": { "n": 7, "object": "puzzle-red", "label": { "es": "Piezas rojas", "en": "Red pieces" } }, "b": { "n": 9, "object": "puzzle-blue", "label": { "es": "Piezas azules", "en": "Blue pieces" } } },
    "preferReviewedSteps": true,
    "alternativeImage": { "es": "/exercise-images/1b__cmulu2su500bc4crhem6wljx6__rows.png", "en": "/exercise-images/1b__cmulu2su500bc4crhem6wljx6__rows.png" }
  },
  "cmulu2t3100ks4crhi4zz5gv6": {
    "source": { "visual": null, "image": { "es": "/banco-imagenes/1_basico/es/cmulu2t3100ks4crhi4zz5gv6.svg", "en": "/banco-imagenes/1_basico/en/cmulu2t3100ks4crhi4zz5gv6.svg" } },
    "originalPrompt": { "es": "Desde la orilla cuentas 6 olas grandes y 8 olas chicas. ¿Cuántas olas contaste?", "en": "From the shore you count 6 big waves and 8 small waves. How many waves did you count?" },
    "groups": { "kind": "sum", "a": { "n": 6, "object": "wave-large", "label": { "es": "Olas grandes", "en": "Big waves" } }, "b": { "n": 8, "object": "wave-small", "label": { "es": "Olas chicas", "en": "Small waves" } } },
    "preferReviewedSteps": true,
    "alternativeImage": { "es": "/exercise-images/1b__cmulu2t3100ks4crhi4zz5gv6__rows.png", "en": "/exercise-images/1b__cmulu2t3100ks4crhi4zz5gv6__rows.png" }
  },
  "cmulu2to001234crhh09io1dx": {
    "source": { "visual": { "kind": "faltante", "known": 11, "total": 18, "emoji": "person" }, "image": null },
    "originalPrompt": { "es": "En un torneo amistoso juegan 18 personas. 11 usan control y las demás usan teclado. ¿Cuántas personas usan teclado?", "en": "In a friendly tournament 18 people play. 11 use a controller and the rest use a keyboard. How many people use a keyboard?" },
    "groups": { "kind": "partWhole", "total": 18, "a": { "n": 11, "object": "game-controller", "label": { "es": "Usan control", "en": "Use controllers" } }, "b": { "n": 7, "object": "keyboard", "label": { "es": "Usan teclado", "en": "Use keyboards" } } },
    "preferReviewedSteps": true,
    "alternativeImage": { "es": "/exercise-images/1b__cmulu2to001234crhh09io1dx__part_whole.png", "en": "/exercise-images/1b__cmulu2to001234crhh09io1dx__part_whole.png" }
  },
  "cmtsx18th009cftrhlee0rrmr": {
    "source": {
      "visual": {
        "kind": "dosgrupos",
        "mode": "compara",
        "a": {
          "n": 6,
          "emoji": "🔴",
          "label": {
            "es": "flores rojas",
            "en": "red flowers"
          }
        },
        "b": {
          "n": 14,
          "emoji": "🟡",
          "label": {
            "es": "flores amarillas",
            "en": "yellow flowers"
          }
        }
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el jardín hay 6 flores rojas y 14 flores amarillas. ¿Hay más flores rojas o amarillas?",
      "en": "In the garden there are 6 red flowers and 14 yellow flowers. Are there more red or yellow flowers?"
    },
    "groups": {
      "kind": "compare",
      "a": {
        "n": 6,
        "object": "🌹",
        "label": {
          "es": "flores rojas",
          "en": "red flowers"
        }
      },
      "b": {
        "n": 14,
        "object": "🌻",
        "label": {
          "es": "flores amarillas",
          "en": "yellow flowers"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmtsx18th009cftrhlee0rrmr__rows.png",
      "en": "/exercise-images/1b__cmtsx18th009cftrhlee0rrmr__rows.png"
    }
  },
  "cmulu2t7q00oj4crhftvz37xj": {
    "source": {
      "visual": {
        "kind": "dosgrupos",
        "mode": "compara",
        "a": {
          "n": 6,
          "emoji": "🔴",
          "label": {
            "es": "camisetas rojas",
            "en": "red jerseys"
          }
        },
        "b": {
          "n": 14,
          "emoji": "🟡",
          "label": {
            "es": "camisetas amarillas",
            "en": "yellow jerseys"
          }
        }
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el camarín hay 6 camisetas rojas y 14 camisetas amarillas. ¿Hay más camisetas rojas o amarillas?",
      "en": "In the locker room there are 6 red jerseys and 14 yellow jerseys. Are there more red or yellow jerseys?"
    },
    "groups": {
      "kind": "compare",
      "a": {
        "n": 6,
        "object": "jersey-red",
        "label": {
          "es": "camisetas rojas",
          "en": "red jerseys"
        }
      },
      "b": {
        "n": 14,
        "object": "jersey-yellow",
        "label": {
          "es": "camisetas amarillas",
          "en": "yellow jerseys"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2t7q00oj4crhftvz37xj__rows.png",
      "en": "/exercise-images/1b__cmulu2t7q00oj4crhftvz37xj__rows.png"
    }
  },
  "cmulu2t9700pl4crhtnaih4ye": {
    "source": {
      "visual": {
        "kind": "dosgrupos",
        "mode": "compara",
        "a": {
          "n": 6,
          "emoji": "🔴",
          "label": {
            "es": "mariposas rojas",
            "en": "red butterflies"
          }
        },
        "b": {
          "n": 14,
          "emoji": "🟡",
          "label": {
            "es": "mariposas amarillas",
            "en": "yellow butterflies"
          }
        }
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el jardín de mariposas hay 6 mariposas rojas y 14 mariposas amarillas. ¿Hay más mariposas rojas o amarillas?",
      "en": "In the butterfly garden there are 6 red butterflies and 14 yellow butterflies. Are there more red or yellow butterflies?"
    },
    "groups": {
      "kind": "compare",
      "a": {
        "n": 6,
        "object": "butterfly-red",
        "label": {
          "es": "mariposas rojas",
          "en": "red butterflies"
        }
      },
      "b": {
        "n": 14,
        "object": "butterfly-yellow",
        "label": {
          "es": "mariposas amarillas",
          "en": "yellow butterflies"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2t9700pl4crhtnaih4ye__rows.png",
      "en": "/exercise-images/1b__cmulu2t9700pl4crhtnaih4ye__rows.png"
    }
  },
  "cmulu2t9q00px4crhh088xi6r": {
    "source": {
      "visual": {
        "kind": "dosgrupos",
        "mode": "compara",
        "a": {
          "n": 6,
          "emoji": "🔴",
          "label": {
            "es": "guitarras rojas",
            "en": "red guitars"
          }
        },
        "b": {
          "n": 14,
          "emoji": "🟡",
          "label": {
            "es": "guitarras amarillas",
            "en": "yellow guitars"
          }
        }
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la sala hay 6 guitarras rojas y 14 guitarras amarillas. ¿Hay más guitarras rojas o amarillas?",
      "en": "In the room there are 6 red guitars and 14 yellow guitars. Are there more red or yellow guitars?"
    },
    "groups": {
      "kind": "compare",
      "a": {
        "n": 6,
        "object": "guitar-red",
        "label": {
          "es": "guitarras rojas",
          "en": "red guitars"
        }
      },
      "b": {
        "n": 14,
        "object": "guitar-yellow",
        "label": {
          "es": "guitarras amarillas",
          "en": "yellow guitars"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2t9q00px4crhh088xi6r__rows.png",
      "en": "/exercise-images/1b__cmulu2t9q00px4crhh088xi6r__rows.png"
    }
  },
  "cmulu2tan00ql4crhka3gni80": {
    "source": {
      "visual": {
        "kind": "dosgrupos",
        "mode": "compara",
        "a": {
          "n": 6,
          "emoji": "🔴",
          "label": {
            "es": "estrellas rojas",
            "en": "red stars"
          }
        },
        "b": {
          "n": 14,
          "emoji": "🟡",
          "label": {
            "es": "estrellas amarillas",
            "en": "yellow stars"
          }
        }
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En un mapa del cielo hay 6 estrellas rojas y 14 estrellas amarillas. ¿Hay más estrellas rojas o amarillas?",
      "en": "On a sky map there are 6 red stars and 14 yellow stars. Are there more red or yellow stars?"
    },
    "groups": {
      "kind": "compare",
      "a": {
        "n": 6,
        "object": "star-red",
        "label": {
          "es": "estrellas rojas",
          "en": "red stars"
        }
      },
      "b": {
        "n": 14,
        "object": "star-yellow",
        "label": {
          "es": "estrellas amarillas",
          "en": "yellow stars"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tan00ql4crhka3gni80__rows.png",
      "en": "/exercise-images/1b__cmulu2tan00ql4crhka3gni80__rows.png"
    }
  },
  "cmulu2tdk00sf4crhkey2bihf": {
    "source": {
      "visual": {
        "kind": "dosgrupos",
        "mode": "compara",
        "a": {
          "n": 6,
          "emoji": "🔴",
          "label": {
            "es": "manzanas rojas",
            "en": "red apples"
          }
        },
        "b": {
          "n": 14,
          "emoji": "🟡",
          "label": {
            "es": "manzanas amarillas",
            "en": "yellow apples"
          }
        }
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Para una tarta hay 6 manzanas rojas y 14 manzanas amarillas. ¿Hay más manzanas rojas o amarillas?",
      "en": "For a pie there are 6 red apples and 14 yellow apples. Are there more red or yellow apples?"
    },
    "groups": {
      "kind": "compare",
      "a": {
        "n": 6,
        "object": "apple-red",
        "label": {
          "es": "manzanas rojas",
          "en": "red apples"
        }
      },
      "b": {
        "n": 14,
        "object": "apple-yellow",
        "label": {
          "es": "manzanas amarillas",
          "en": "yellow apples"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tdk00sf4crhkey2bihf__rows.png",
      "en": "/exercise-images/1b__cmulu2tdk00sf4crhkey2bihf__rows.png"
    }
  },
  "cmulu2tei00t44crh1b35qzi8": {
    "source": {
      "visual": {
        "kind": "dosgrupos",
        "mode": "compara",
        "a": {
          "n": 6,
          "emoji": "🔴",
          "label": {
            "es": "flores rojas",
            "en": "red flowers"
          }
        },
        "b": {
          "n": 14,
          "emoji": "🟡",
          "label": {
            "es": "flores amarillas",
            "en": "yellow flowers"
          }
        }
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Al lado del sendero hay 6 flores rojas y 14 flores amarillas. ¿Hay más flores rojas o amarillas?",
      "en": "Next to the trail there are 6 red flowers and 14 yellow flowers. Are there more red or yellow flowers?"
    },
    "groups": {
      "kind": "compare",
      "a": {
        "n": 6,
        "object": "🌹",
        "label": {
          "es": "flores rojas",
          "en": "red flowers"
        }
      },
      "b": {
        "n": 14,
        "object": "🌻",
        "label": {
          "es": "flores amarillas",
          "en": "yellow flowers"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tei00t44crh1b35qzi8__rows.png",
      "en": "/exercise-images/1b__cmulu2tei00t44crh1b35qzi8__rows.png"
    }
  },
  "cmulu2teq00ta4crh71clgzw9": {
    "source": {
      "visual": {
        "kind": "dosgrupos",
        "mode": "compara",
        "a": {
          "n": 6,
          "emoji": "🔴",
          "label": {
            "es": "pelotas rojas",
            "en": "red balls"
          }
        },
        "b": {
          "n": 14,
          "emoji": "🟡",
          "label": {
            "es": "pelotas amarillas",
            "en": "yellow balls"
          }
        }
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el gimnasio hay 6 pelotas rojas y 14 pelotas amarillas. ¿Hay más pelotas rojas o amarillas?",
      "en": "In the gym there are 6 red balls and 14 yellow balls. Are there more red balls or yellow balls?"
    },
    "groups": {
      "kind": "compare",
      "a": {
        "n": 6,
        "object": "ball-red",
        "label": {
          "es": "pelotas rojas",
          "en": "red balls"
        }
      },
      "b": {
        "n": 14,
        "object": "ball-yellow",
        "label": {
          "es": "pelotas amarillas",
          "en": "yellow balls"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2teq00ta4crh71clgzw9__rows.png",
      "en": "/exercise-images/1b__cmulu2teq00ta4crh71clgzw9__rows.png"
    }
  },
  "cmuli7i23002n6krhhnfwfxws": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 8,
        "total": 15,
        "emoji": "counter"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 15 fichas: 8 son rojas y las demás son azules. ¿Cuántas fichas son azules?",
      "en": "There are 15 chips: 8 are red and the rest are blue. How many chips are blue?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 15,
      "a": {
        "n": 8,
        "object": "counter-red",
        "label": {
          "es": "Fichas rojas",
          "en": "Red counters"
        }
      },
      "b": {
        "n": 7,
        "object": "counter-blue",
        "label": {
          "es": "Fichas azules",
          "en": "Blue counters"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmuli7i23002n6krhhnfwfxws__part_whole.png",
      "en": "/exercise-images/1b__cmuli7i23002n6krhhnfwfxws__part_whole.png"
    }
  },
  "cmuli7i3900326krhrzngzs94": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 11,
        "total": 18,
        "emoji": "person"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En un bus viajan 18 personas. 11 son adultos y las demás son niños. ¿Cuántos niños hay?",
      "en": "There are 18 people on a bus. 11 are adults and the rest are children. How many children are there?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 18,
      "a": {
        "n": 11,
        "object": "person-large",
        "label": {
          "es": "Adultos",
          "en": "Adults"
        }
      },
      "b": {
        "n": 7,
        "object": "person-small",
        "label": {
          "es": "Niños",
          "en": "Children"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmuli7i3900326krhrzngzs94__part_whole.png",
      "en": "/exercise-images/1b__cmuli7i3900326krhrzngzs94__part_whole.png"
    }
  },
  "cmulu2tln00zg4crhuq4wy3qz": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 8,
        "total": 15,
        "emoji": "👕"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 15 camisetas: 8 son rojas y las demás son azules. ¿Cuántas camisetas son azules?",
      "en": "There are 15 jerseys: 8 are red and the rest are blue. How many jerseys are blue?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 15,
      "a": {
        "n": 8,
        "object": "jersey-red",
        "label": {
          "es": "Camisetas rojas",
          "en": "Red jerseys"
        }
      },
      "b": {
        "n": 7,
        "object": "jersey-blue",
        "label": {
          "es": "Camisetas azules",
          "en": "Blue jerseys"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tln00zg4crhuq4wy3qz__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tln00zg4crhuq4wy3qz__part_whole.png"
    }
  },
  "cmulu2tlw00zq4crh63rcof8b": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 11,
        "total": 18,
        "emoji": "person"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el bus del equipo viajan 18 personas. 11 son adultos y las demás son niños. ¿Cuántos niños hay?",
      "en": "On the team bus 18 people are traveling. 11 are adults and the rest are children. How many children are there?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 18,
      "a": {
        "n": 11,
        "object": "person-large",
        "label": {
          "es": "Adultos",
          "en": "Adults"
        }
      },
      "b": {
        "n": 7,
        "object": "person-small",
        "label": {
          "es": "Niños",
          "en": "Children"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tlw00zq4crh63rcof8b__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tlw00zq4crh63rcof8b__part_whole.png"
    }
  },
  "cmulu2tma01054crhg8gostzx": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 5,
        "total": 9,
        "emoji": "bird"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 9 aves: 5 están en el árbol y las demás están en el suelo. ¿Cuántas aves están en el suelo?",
      "en": "There are 9 birds: 5 are in the tree and the rest are on the ground. How many birds are on the ground?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 5,
        "object": "bird",
        "label": {
          "es": "En el árbol",
          "en": "In the tree"
        }
      },
      "b": {
        "n": 4,
        "object": "bird",
        "label": {
          "es": "En el suelo",
          "en": "On the ground"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tma01054crhg8gostzx__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tma01054crhg8gostzx__part_whole.png"
    }
  },
  "cmulu2tmd010a4crhk5jv4g82": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 10,
        "total": 12,
        "emoji": "🦆"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 12 patos: 10 están en el agua y los demás están en la orilla. ¿Cuántos patos están en la orilla?",
      "en": "There are 12 ducks: 10 are in the water and the rest are on the shore. How many ducks are on the shore?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 12,
      "a": {
        "n": 10,
        "object": "🦆",
        "label": {
          "es": "En el agua",
          "en": "In the water"
        }
      },
      "b": {
        "n": 2,
        "object": "🦆",
        "label": {
          "es": "En la orilla",
          "en": "On the shore"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tmd010a4crhk5jv4g82__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tmd010a4crhk5jv4g82__part_whole.png"
    }
  },
  "cmulu2tmh010f4crh1mcwmcyg": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 8,
        "total": 15,
        "emoji": "🐔"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 15 animales en la granja: 8 son gallinas y los demás son patos. ¿Cuántos patos hay?",
      "en": "There are 15 animals on the farm: 8 are hens and the rest are ducks. How many ducks are there?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 15,
      "a": {
        "n": 8,
        "object": "🐔",
        "label": {
          "es": "Gallinas",
          "en": "Hens"
        }
      },
      "b": {
        "n": 7,
        "object": "🦆",
        "label": {
          "es": "Patos",
          "en": "Ducks"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tmh010f4crh1mcwmcyg__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tmh010f4crh1mcwmcyg__part_whole.png"
    }
  },
  "cmulu2tmq010p4crhllrp1d7c": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 11,
        "total": 18,
        "emoji": "monkey"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En un zoológico hay 18 monos. 11 son adultos y los demás son crías. ¿Cuántas crías hay?",
      "en": "At a zoo there are 18 monkeys. 11 are adults and the rest are babies. How many babies are there?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 18,
      "a": {
        "n": 11,
        "object": "monkey-large",
        "label": {
          "es": "Monos adultos",
          "en": "Adult monkeys"
        }
      },
      "b": {
        "n": 7,
        "object": "monkey-small",
        "label": {
          "es": "Crías",
          "en": "Young monkeys"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tmq010p4crhllrp1d7c__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tmq010p4crhllrp1d7c__part_whole.png"
    }
  },
  "cmulu2tn401144crh97v3a61q": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 8,
        "total": 15,
        "emoji": "🎸"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la banda hay 15 instrumentos: 8 son de cuerdas y los demás son de viento. ¿Cuántos son de viento?",
      "en": "In the band there are 15 instruments: 8 are string instruments and the rest are wind instruments. How many are wind instruments?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 15,
      "a": {
        "n": 8,
        "object": "🎸",
        "label": {
          "es": "De cuerdas",
          "en": "String instruments"
        }
      },
      "b": {
        "n": 7,
        "object": "🎺",
        "label": {
          "es": "De viento",
          "en": "Wind instruments"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tn401144crh97v3a61q__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tn401144crh97v3a61q__part_whole.png"
    }
  },
  "cmulu2tnc011e4crhabet61t2": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 11,
        "total": 18,
        "emoji": "person"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el concierto del colegio hay 18 personas en el público. 11 son adultos y las demás son niños. ¿Cuántos niños hay?",
      "en": "At the school concert there are 18 people in the audience. 11 are adults and the rest are children. How many children are there?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 18,
      "a": {
        "n": 11,
        "object": "person-large",
        "label": {
          "es": "Adultos",
          "en": "Adults"
        }
      },
      "b": {
        "n": 7,
        "object": "person-small",
        "label": {
          "es": "Niños",
          "en": "Children"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tnc011e4crhabet61t2__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tnc011e4crhabet61t2__part_whole.png"
    }
  },
  "cmulu2to9012d4crho44nsvas": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 8,
        "total": 15,
        "emoji": "⭐"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En un mapa estelar hay 15 estrellas: 8 son rojas y las demás son azules. ¿Cuántas estrellas son azules?",
      "en": "On a star map there are 15 stars: 8 are red and the rest are blue. How many stars are blue?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 15,
      "a": {
        "n": 8,
        "object": "star-red",
        "label": {
          "es": "Estrellas rojas",
          "en": "Red stars"
        }
      },
      "b": {
        "n": 7,
        "object": "star-blue",
        "label": {
          "es": "Estrellas azules",
          "en": "Blue stars"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2to9012d4crho44nsvas__part_whole.png",
      "en": "/exercise-images/1b__cmulu2to9012d4crho44nsvas__part_whole.png"
    }
  },
  "cmulu2toi012n4crh8mua5wt7": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 11,
        "total": 18,
        "emoji": "person"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En una nave espacial de un cuento viajan 18 pasajeros. 11 son adultos y los demás son niños. ¿Cuántos niños hay?",
      "en": "In a storybook spaceship 18 passengers are traveling. 11 are adults and the rest are children. How many children are there?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 18,
      "a": {
        "n": 11,
        "object": "person-large",
        "label": {
          "es": "Adultos",
          "en": "Adults"
        }
      },
      "b": {
        "n": 7,
        "object": "person-small",
        "label": {
          "es": "Niños",
          "en": "Children"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2toi012n4crh8mua5wt7__part_whole.png",
      "en": "/exercise-images/1b__cmulu2toi012n4crh8mua5wt7__part_whole.png"
    }
  },
  "cmulu2top012x4crhx3n5dwbk": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 8,
        "total": 15,
        "emoji": "🥚"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 15 huevos en el nido: 8 son grandes y los demás son chicos. ¿Cuántos huevos son chicos?",
      "en": "There are 15 eggs in the nest: 8 are big and the rest are small. How many eggs are small?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 15,
      "a": {
        "n": 8,
        "object": "egg-large",
        "label": {
          "es": "Huevos grandes",
          "en": "Large eggs"
        }
      },
      "b": {
        "n": 7,
        "object": "egg-small",
        "label": {
          "es": "Huevos chicos",
          "en": "Small eggs"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2top012x4crhx3n5dwbk__part_whole.png",
      "en": "/exercise-images/1b__cmulu2top012x4crhx3n5dwbk__part_whole.png"
    }
  },
  "cmulu2toz01374crhxcminm2w": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 11,
        "total": 18,
        "emoji": "person"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En un bus al museo de dinosaurios viajan 18 personas. 11 son adultos y las demás son niños. ¿Cuántos niños hay?",
      "en": "On a bus to the dinosaur museum there are 18 people. 11 are adults and the rest are children. How many children are there?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 18,
      "a": {
        "n": 11,
        "object": "person-large",
        "label": {
          "es": "Adultos",
          "en": "Adults"
        }
      },
      "b": {
        "n": 7,
        "object": "person-small",
        "label": {
          "es": "Niños",
          "en": "Children"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2toz01374crhxcminm2w__part_whole.png",
      "en": "/exercise-images/1b__cmulu2toz01374crhxcminm2w__part_whole.png"
    }
  },
  "cmulu2tp7013h4crhs6xgo0pg": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 8,
        "total": 15,
        "emoji": "🧁"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 15 cupcakes: 8 tienen glaseado rojo y los demás tienen glaseado azul. ¿Cuántos cupcakes tienen glaseado azul?",
      "en": "There are 15 cupcakes: 8 have red frosting and the rest have blue frosting. How many cupcakes have blue frosting?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 15,
      "a": {
        "n": 8,
        "object": "cupcake-red",
        "label": {
          "es": "Glaseado rojo",
          "en": "Red icing"
        }
      },
      "b": {
        "n": 7,
        "object": "cupcake-blue",
        "label": {
          "es": "Glaseado azul",
          "en": "Blue icing"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tp7013h4crhs6xgo0pg__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tp7013h4crhs6xgo0pg__part_whole.png"
    }
  },
  "cmulu2tpg013r4crhxqc14inv": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 11,
        "total": 18,
        "emoji": "person"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la feria de pasteles hay 18 personas en la fila. 11 son adultos y las demás son niños. ¿Cuántos niños hay?",
      "en": "At the bake sale there are 18 people in line. 11 are adults and the rest are children. How many children are there?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 18,
      "a": {
        "n": 11,
        "object": "person-large",
        "label": {
          "es": "Adultos",
          "en": "Adults"
        }
      },
      "b": {
        "n": 7,
        "object": "person-small",
        "label": {
          "es": "Niños",
          "en": "Children"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tpg013r4crhxqc14inv__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tpg013r4crhxqc14inv__part_whole.png"
    }
  },
  "cmulu2tpt01464crhbgfgcm5c": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 5,
        "total": 9,
        "emoji": "🌹"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 9 flores en total: 5 son rojas y las demás son amarillas. ¿Cuántas flores son amarillas?",
      "en": "There are 9 flowers in total: 5 are red and the rest are yellow. How many flowers are yellow?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 5,
        "object": "🌹",
        "label": {
          "es": "Flores rojas",
          "en": "Red flowers"
        }
      },
      "b": {
        "n": 4,
        "object": "🌻",
        "label": {
          "es": "Flores amarillas",
          "en": "Yellow flowers"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tpt01464crhbgfgcm5c__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tpt01464crhbgfgcm5c__part_whole.png"
    }
  },
  "cmulu2tpy014b4crhf2jwtl2a": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 8,
        "total": 15,
        "emoji": "🌹"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 15 flores en el jardín: 8 son rojas y las demás son amarillas. ¿Cuántas flores son amarillas?",
      "en": "There are 15 flowers in the garden: 8 are red and the rest are yellow. How many flowers are yellow?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 15,
      "a": {
        "n": 8,
        "object": "🌹",
        "label": {
          "es": "Flores rojas",
          "en": "Red flowers"
        }
      },
      "b": {
        "n": 7,
        "object": "🌻",
        "label": {
          "es": "Flores amarillas",
          "en": "Yellow flowers"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tpy014b4crhf2jwtl2a__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tpy014b4crhf2jwtl2a__part_whole.png"
    }
  },
  "cmulu2tq7014l4crhby11tnt4": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 11,
        "total": 18,
        "emoji": "person"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En una excursión al bosque van 18 personas. 11 son adultos y las demás son niños. ¿Cuántos niños hay?",
      "en": "There are 18 people on a trip to the forest. 11 are adults and the rest are children. How many children are there?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 18,
      "a": {
        "n": 11,
        "object": "person-large",
        "label": {
          "es": "Adultos",
          "en": "Adults"
        }
      },
      "b": {
        "n": 7,
        "object": "person-small",
        "label": {
          "es": "Niños",
          "en": "Children"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tq7014l4crhby11tnt4__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tq7014l4crhby11tnt4__part_whole.png"
    }
  },
  "cmulu2tqg014v4crh4wvl650w": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 8,
        "total": 15,
        "emoji": "🏐"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 15 pelotas en el gimnasio: 8 son de vóleibol y las demás son de básquetbol. ¿Cuántas pelotas son de básquetbol?",
      "en": "There are 15 balls in the gym: 8 are volleyballs and the rest are basketballs. How many are basketballs?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 15,
      "a": {
        "n": 8,
        "object": "🏐",
        "label": {
          "es": "De vóleibol",
          "en": "Volleyballs"
        }
      },
      "b": {
        "n": 7,
        "object": "🏀",
        "label": {
          "es": "De básquetbol",
          "en": "Basketballs"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tqg014v4crh4wvl650w__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tqg014v4crh4wvl650w__part_whole.png"
    }
  },
  "cmulu2tqn01554crh64qvboo2": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 11,
        "total": 18,
        "emoji": "person"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En un bus del club deportivo viajan 18 personas. 11 son adultos y las demás son niños. ¿Cuántos niños hay?",
      "en": "On a sports club bus there are 18 people. 11 are adults and the rest are children. How many children are there?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 18,
      "a": {
        "n": 11,
        "object": "person-large",
        "label": {
          "es": "Adultos",
          "en": "Adults"
        }
      },
      "b": {
        "n": 7,
        "object": "person-small",
        "label": {
          "es": "Niños",
          "en": "Children"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tqn01554crh64qvboo2__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tqn01554crh64qvboo2__part_whole.png"
    }
  },
  "cmulu2tqy015f4crhhqwr89ys": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 8,
        "total": 15,
        "emoji": "🚗"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 15 autitos: 8 son rojos y los demás son azules. ¿Cuántos autitos son azules?",
      "en": "There are 15 toy cars: 8 are red and the rest are blue. How many cars are blue?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 15,
      "a": {
        "n": 8,
        "object": "car-red",
        "label": {
          "es": "Autitos rojos",
          "en": "Red toy cars"
        }
      },
      "b": {
        "n": 7,
        "object": "car-blue",
        "label": {
          "es": "Autitos azules",
          "en": "Blue toy cars"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tqy015f4crhhqwr89ys__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tqy015f4crhhqwr89ys__part_whole.png"
    }
  },
  "cmulu2tr6015p4crh7vno9ux7": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 11,
        "total": 18,
        "emoji": "person"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En un metro viajan 18 pasajeros. 11 son adultos y los demás son niños. ¿Cuántos niños hay?",
      "en": "There are 18 passengers on a subway train. 11 are adults and the rest are children. How many children are there?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 18,
      "a": {
        "n": 11,
        "object": "person-large",
        "label": {
          "es": "Adultos",
          "en": "Adults"
        }
      },
      "b": {
        "n": 7,
        "object": "person-small",
        "label": {
          "es": "Niños",
          "en": "Children"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tr6015p4crh7vno9ux7__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tr6015p4crh7vno9ux7__part_whole.png"
    }
  },
  "cmuli7i0x001t6krhjv4vtmvm": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 5,
        "total": 8,
        "emoji": "counter"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "¿Cuánto le falta a 5 para llegar a 8?",
      "en": "How much does 5 need to reach 8?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 8,
      "a": {
        "n": 5,
        "object": "counter",
        "label": {
          "es": "Cantidad inicial",
          "en": "Starting amount"
        }
      },
      "b": {
        "n": 3,
        "object": "counter",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmuli7i0x001t6krhjv4vtmvm__part_whole.png",
      "en": "/exercise-images/1b__cmuli7i0x001t6krhjv4vtmvm__part_whole.png"
    }
  },
  "cmuli7i2r002x6krht3ui493f": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 4,
        "total": 9,
        "emoji": "🍪"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Ana tiene 9 galletas. Le regala algunas a su hermano y se queda con 4. ¿Cuántas galletas regaló?",
      "en": "Ana has 9 cookies. She gives some to her brother and keeps 4. How many cookies did she give away?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 4,
        "object": "🍪",
        "label": {
          "es": "Quedan",
          "en": "Kept"
        }
      },
      "b": {
        "n": 5,
        "object": "🍪",
        "label": {
          "es": "Regaladas",
          "en": "Given away"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmuli7i2r002x6krht3ui493f__part_whole.png",
      "en": "/exercise-images/1b__cmuli7i2r002x6krht3ui493f__part_whole.png"
    }
  },
  "cmuli7i3d00376krh7kdezsjs": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 12,
        "total": 20,
        "emoji": "sticker"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Pedro quiere juntar 20 figuritas para llenar su álbum. Ya tiene 12. ¿Cuántas le faltan?",
      "en": "Pedro wants to collect 20 stickers to fill his album. He already has 12. How many does he still need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 20,
      "a": {
        "n": 12,
        "object": "sticker",
        "label": {
          "es": "Ya tiene",
          "en": "Already has"
        }
      },
      "b": {
        "n": 8,
        "object": "sticker",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmuli7i3d00376krh7kdezsjs__part_whole.png",
      "en": "/exercise-images/1b__cmuli7i3d00376krh7kdezsjs__part_whole.png"
    }
  },
  "cmulu2tls00zl4crhco6gnv5c": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 4,
        "total": 9,
        "emoji": "ball"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Ana tiene 9 pelotas de entrenamiento. Presta algunas a otro equipo y se queda con 4. ¿Cuántas pelotas prestó?",
      "en": "Ana has 9 training balls. She lends some to another team and keeps 4. How many balls did she lend?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 4,
        "object": "ball",
        "label": {
          "es": "Quedan",
          "en": "Kept"
        }
      },
      "b": {
        "n": 5,
        "object": "ball",
        "label": {
          "es": "Prestadas",
          "en": "Lent"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tls00zl4crhco6gnv5c__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tls00zl4crhco6gnv5c__part_whole.png"
    }
  },
  "cmulu2tm200zv4crhmpzwkqpf": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 12,
        "total": 20,
        "emoji": "player-card"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Pedro quiere juntar 20 láminas para llenar su álbum de fútbol. Ya tiene 12. ¿Cuántas le faltan?",
      "en": "Pedro wants to collect 20 stickers to fill his football album. He already has 12. How many does he still need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 20,
      "a": {
        "n": 12,
        "object": "player-card",
        "label": {
          "es": "Ya tiene",
          "en": "Already has"
        }
      },
      "b": {
        "n": 8,
        "object": "player-card",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tm200zv4crhmpzwkqpf__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tm200zv4crhmpzwkqpf__part_whole.png"
    }
  },
  "cmulu2tm501004crheon8i8sc": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 5,
        "total": 8,
        "emoji": "🐟"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Un cuidador tiene 5 peces y quiere tener 8. ¿Cuántos peces le faltan?",
      "en": "A keeper has 5 fish and wants to have 8. How many more fish does he need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 8,
      "a": {
        "n": 5,
        "object": "🐟",
        "label": {
          "es": "Ya tiene",
          "en": "Already has"
        }
      },
      "b": {
        "n": 3,
        "object": "🐟",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tm501004crheon8i8sc__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tm501004crheon8i8sc__part_whole.png"
    }
  },
  "cmulu2tmm010k4crh69pxwaxx": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 4,
        "total": 9,
        "emoji": "🥕"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Ana tiene 9 zanahorias para sus conejos. Les da algunas y se queda con 4. ¿Cuántas zanahorias les dio?",
      "en": "Ana has 9 carrots for her rabbits. She gives them some and keeps 4. How many carrots did she give them?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 4,
        "object": "🥕",
        "label": {
          "es": "Quedan",
          "en": "Kept"
        }
      },
      "b": {
        "n": 5,
        "object": "🥕",
        "label": {
          "es": "Dadas",
          "en": "Given"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tmm010k4crh69pxwaxx__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tmm010k4crh69pxwaxx__part_whole.png"
    }
  },
  "cmulu2tmw010u4crhtter0afp": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 12,
        "total": 20,
        "emoji": "🐟"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Pedro quiere tener 20 peces en su acuario grande. Ya tiene 12. ¿Cuántos peces le faltan?",
      "en": "Pedro wants to have 20 fish in his big aquarium. He already has 12. How many more fish does he need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 20,
      "a": {
        "n": 12,
        "object": "🐟",
        "label": {
          "es": "Ya tiene",
          "en": "Already has"
        }
      },
      "b": {
        "n": 8,
        "object": "🐟",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tmw010u4crhtter0afp__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tmw010u4crhtter0afp__part_whole.png"
    }
  },
  "cmulu2tmz010z4crh7ow5zha3": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 5,
        "total": 8,
        "emoji": "🎵"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "La melodía tiene 8 notas y Ema ya tocó 5. ¿Cuántas notas le faltan por tocar?",
      "en": "The tune has 8 notes and Ema has already played 5. How many notes does she still have to play?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 8,
      "a": {
        "n": 5,
        "object": "🎵",
        "label": {
          "es": "Ya tocadas",
          "en": "Already played"
        }
      },
      "b": {
        "n": 3,
        "object": "🎵",
        "label": {
          "es": "Por tocar",
          "en": "Still to play"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tmz010z4crh7ow5zha3__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tmz010z4crh7ow5zha3__part_whole.png"
    }
  },
  "cmulu2tn801194crhetahqf4u": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 4,
        "total": 9,
        "emoji": "jingle-bell"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Ana tiene 9 cascabeles. Le regala algunos a su hermano y se queda con 4. ¿Cuántos cascabeles regaló?",
      "en": "Ana has 9 jingle bells. She gives some to her brother and keeps 4. How many jingle bells did she give away?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 4,
        "object": "jingle-bell",
        "label": {
          "es": "Quedan",
          "en": "Kept"
        }
      },
      "b": {
        "n": 5,
        "object": "jingle-bell",
        "label": {
          "es": "Regalados",
          "en": "Given away"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tn801194crhetahqf4u__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tn801194crhetahqf4u__part_whole.png"
    }
  },
  "cmulu2tng011j4crhgmap2u2w": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 12,
        "total": 20,
        "emoji": "🥁"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Pedro quiere reunir 20 instrumentos para la banda del curso. Ya tiene 12. ¿Cuántos le faltan?",
      "en": "Pedro wants to gather 20 instruments for the class band. He already has 12. How many does he still need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 20,
      "a": {
        "n": 12,
        "object": "🥁",
        "label": {
          "es": "Ya tiene",
          "en": "Already has"
        }
      },
      "b": {
        "n": 8,
        "object": "🥁",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tng011j4crhgmap2u2w__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tng011j4crhgmap2u2w__part_whole.png"
    }
  },
  "cmulu2tnl011o4crhqvuq36qn": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 5,
        "total": 8,
        "emoji": "⭐"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tienes 5 estrellas y necesitas 8 para desbloquear un nivel. ¿Cuántas estrellas te faltan?",
      "en": "You have 5 stars and need 8 to unlock a level. How many stars are you missing?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 8,
      "a": {
        "n": 5,
        "object": "⭐",
        "label": {
          "es": "Ya tienes",
          "en": "Already have"
        }
      },
      "b": {
        "n": 3,
        "object": "⭐",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tnl011o4crhqvuq36qn__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tnl011o4crhqvuq36qn__part_whole.png"
    }
  },
  "cmulu2tnw011y4crh70dmwjmw": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 4,
        "total": 9,
        "emoji": "💎"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Valentina tiene 9 gemas. Le regala algunas a su hermano y se queda con 4. ¿Cuántas gemas regaló?",
      "en": "Valentina has 9 gems. She gives some to her brother and keeps 4. How many gems did she give away?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 4,
        "object": "💎",
        "label": {
          "es": "Quedan",
          "en": "Kept"
        }
      },
      "b": {
        "n": 5,
        "object": "💎",
        "label": {
          "es": "Regaladas",
          "en": "Given away"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tnw011y4crh70dmwjmw__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tnw011y4crh70dmwjmw__part_whole.png"
    }
  },
  "cmulu2to401284crhbknwjt5q": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 12,
        "total": 20,
        "emoji": "🪙"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Isidora necesita 20 monedas para comprar un accesorio en la tienda del juego. Ya tiene 12. ¿Cuántas monedas le faltan?",
      "en": "Isidora needs 20 coins to buy an accessory in the game shop. She already has 12. How many coins does she still need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 20,
      "a": {
        "n": 12,
        "object": "🪙",
        "label": {
          "es": "Ya tiene",
          "en": "Already has"
        }
      },
      "b": {
        "n": 8,
        "object": "🪙",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2to401284crhbknwjt5q__part_whole.png",
      "en": "/exercise-images/1b__cmulu2to401284crhbknwjt5q__part_whole.png"
    }
  },
  "cmulu2tod012i4crhn944bxet": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 4,
        "total": 9,
        "emoji": "sticker"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Ana tiene 9 stickers de planetas. Le regala algunos a su hermano y se queda con 4. ¿Cuántos stickers regaló?",
      "en": "Ana has 9 planet stickers. She gives some to her brother and keeps 4. How many stickers did she give away?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 4,
        "object": "sticker",
        "label": {
          "es": "Quedan",
          "en": "Kept"
        }
      },
      "b": {
        "n": 5,
        "object": "sticker",
        "label": {
          "es": "Regalados",
          "en": "Given away"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tod012i4crhn944bxet__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tod012i4crhn944bxet__part_whole.png"
    }
  },
  "cmulu2tol012s4crhh04mk36i": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 12,
        "total": 20,
        "emoji": "sticker"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Pedro quiere juntar 20 láminas de planetas y estrellas para llenar su álbum del espacio. Ya tiene 12. ¿Cuántas le faltan?",
      "en": "Pedro wants to collect 20 planet and star cards to fill his space album. He already has 12. How many does he still need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 20,
      "a": {
        "n": 12,
        "object": "sticker",
        "label": {
          "es": "Ya tiene",
          "en": "Already has"
        }
      },
      "b": {
        "n": 8,
        "object": "sticker",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tol012s4crhh04mk36i__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tol012s4crhh04mk36i__part_whole.png"
    }
  },
  "cmulu2tov01324crht3t6100p": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 4,
        "total": 9,
        "emoji": "🍃"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Una dinomamá tenía 9 hojas. Le regaló algunas a su cría y se quedó con 4. ¿Cuántas hojas regaló?",
      "en": "A dinosaur mom had 9 leaves. She gave some to her baby and kept 4. How many leaves did she give away?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 4,
        "object": "🍃",
        "label": {
          "es": "Quedan",
          "en": "Kept"
        }
      },
      "b": {
        "n": 5,
        "object": "🍃",
        "label": {
          "es": "Regaladas",
          "en": "Given away"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tov01324crht3t6100p__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tov01324crht3t6100p__part_whole.png"
    }
  },
  "cmulu2tp4013c4crhb8eqozhm": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 12,
        "total": 20,
        "emoji": "dinosaur-card"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Pedro quiere juntar 20 figuritas de dinosaurios para llenar su álbum. Ya tiene 12. ¿Cuántas le faltan?",
      "en": "Pedro wants to collect 20 dinosaur stickers to fill his album. He already has 12. How many does he still need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 20,
      "a": {
        "n": 12,
        "object": "dinosaur-card",
        "label": {
          "es": "Ya tiene",
          "en": "Already has"
        }
      },
      "b": {
        "n": 8,
        "object": "dinosaur-card",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tp4013c4crhb8eqozhm__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tp4013c4crhb8eqozhm__part_whole.png"
    }
  },
  "cmulu2tpc013m4crh3j39gfh1": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 4,
        "total": 9,
        "emoji": "🍪"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Ana preparó 9 galletas con su abuelo. Le regala algunas a su hermano y se queda con 4. ¿Cuántas galletas regaló?",
      "en": "Ana made 9 cookies with her grandfather. She gives some to her brother and keeps 4. How many cookies did she give away?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 4,
        "object": "🍪",
        "label": {
          "es": "Quedan",
          "en": "Kept"
        }
      },
      "b": {
        "n": 5,
        "object": "🍪",
        "label": {
          "es": "Regaladas",
          "en": "Given away"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tpc013m4crh3j39gfh1__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tpc013m4crh3j39gfh1__part_whole.png"
    }
  },
  "cmulu2tpl013w4crhnm4ijti8": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 12,
        "total": 20,
        "emoji": "🍪"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Pedro quiere armar una caja con 20 galletas para la feria. Ya tiene 12 listas. ¿Cuántas galletas le faltan?",
      "en": "Pedro wants to fill a box with 20 cookies for the fair. He already has 12 ready. How many cookies does he still need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 20,
      "a": {
        "n": 12,
        "object": "🍪",
        "label": {
          "es": "Ya tiene",
          "en": "Already has"
        }
      },
      "b": {
        "n": 8,
        "object": "🍪",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tpl013w4crhnm4ijti8__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tpl013w4crhnm4ijti8__part_whole.png"
    }
  },
  "cmulu2tpp01414crh9uwie02a": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 5,
        "total": 8,
        "emoji": "🐚"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tienes 5 conchitas y quieres juntar 8. ¿Cuántas conchitas te faltan?",
      "en": "You have 5 shells and want to collect 8. How many more shells do you need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 8,
      "a": {
        "n": 5,
        "object": "🐚",
        "label": {
          "es": "Ya tienes",
          "en": "Already have"
        }
      },
      "b": {
        "n": 3,
        "object": "🐚",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tpp01414crh9uwie02a__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tpp01414crh9uwie02a__part_whole.png"
    }
  },
  "cmulu2tq2014g4crh10zw82d7": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 4,
        "total": 9,
        "emoji": "seed"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Ana tiene 9 semillas de girasol. Planta algunas en el huerto y se queda con 4. ¿Cuántas semillas plantó?",
      "en": "Ana has 9 sunflower seeds. She plants some in the garden and keeps 4. How many seeds did she plant?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 4,
        "object": "seed",
        "label": {
          "es": "Quedan",
          "en": "Kept"
        }
      },
      "b": {
        "n": 5,
        "object": "seed",
        "label": {
          "es": "Plantadas",
          "en": "Planted"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tq2014g4crh10zw82d7__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tq2014g4crh10zw82d7__part_whole.png"
    }
  },
  "cmulu2tqj01504crhsxz02mna": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 4,
        "total": 9,
        "emoji": "gymnastics-ribbon"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Ana tiene 9 cintas de gimnasia. Le presta algunas a una compañera y se queda con 4. ¿Cuántas cintas prestó?",
      "en": "Ana has 9 gymnastics ribbons. She lends some to a classmate and keeps 4. How many ribbons did she lend?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 4,
        "object": "gymnastics-ribbon",
        "label": {
          "es": "Quedan",
          "en": "Kept"
        }
      },
      "b": {
        "n": 5,
        "object": "gymnastics-ribbon",
        "label": {
          "es": "Prestadas",
          "en": "Lent"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tqj01504crhsxz02mna__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tqj01504crhsxz02mna__part_whole.png"
    }
  },
  "cmulu2tqu015a4crhy86nw0xp": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 12,
        "total": 20,
        "emoji": "sticker"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Pedro quiere juntar 20 stickers de deportes para llenar su álbum. Ya tiene 12. ¿Cuántos le faltan?",
      "en": "Pedro wants to collect 20 sports stickers to fill his album. He already has 12. How many does he still need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 20,
      "a": {
        "n": 12,
        "object": "sticker",
        "label": {
          "es": "Ya tiene",
          "en": "Already has"
        }
      },
      "b": {
        "n": 8,
        "object": "sticker",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tqu015a4crhy86nw0xp__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tqu015a4crhy86nw0xp__part_whole.png"
    }
  },
  "cmulu2tr3015k4crhcrahw3o1": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 4,
        "total": 9,
        "emoji": "🚗"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Ana tenía 9 autitos de juguete. Le prestó algunos a su hermano y se quedó con 4. ¿Cuántos autitos prestó?",
      "en": "Ana had 9 toy cars. She lent some to her brother and kept 4. How many cars did she lend?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 9,
      "a": {
        "n": 4,
        "object": "🚗",
        "label": {
          "es": "Quedan",
          "en": "Kept"
        }
      },
      "b": {
        "n": 5,
        "object": "🚗",
        "label": {
          "es": "Prestados",
          "en": "Lent"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2tr3015k4crhcrahw3o1__part_whole.png",
      "en": "/exercise-images/1b__cmulu2tr3015k4crhcrahw3o1__part_whole.png"
    }
  },
  "cmulu2trb015u4crhrhi3ej85": {
    "source": {
      "visual": {
        "kind": "faltante",
        "known": 12,
        "total": 20,
        "emoji": "🚗"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Pedro quiere juntar 20 autitos de juguete para llenar su estante. Ya tiene 12. ¿Cuántos le faltan?",
      "en": "Pedro wants to collect 20 toy cars to fill his shelf. He already has 12. How many does he still need?"
    },
    "groups": {
      "kind": "partWhole",
      "total": 20,
      "a": {
        "n": 12,
        "object": "🚗",
        "label": {
          "es": "Ya tiene",
          "en": "Already has"
        }
      },
      "b": {
        "n": 8,
        "object": "🚗",
        "label": {
          "es": "Faltan",
          "en": "Still needed"
        }
      }
    },
    "preferReviewedSteps": true,
    "alternativeImage": {
      "es": "/exercise-images/1b__cmulu2trb015u4crhrhi3ej85__part_whole.png",
      "en": "/exercise-images/1b__cmulu2trb015u4crhrhi3ej85__part_whole.png"
    }
  },
  "cmulu2smb003f4crhos1fww2l": {
    "source": {
      "visual": {
        "a": 9,
        "b": 9,
        "kind": "combine",
        "emoji": "🐠"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En una pecera hay 9 peces naranjos y 9 peces azules. ¿Cuántos peces hay en total?",
      "en": "In a fish tank there are 9 orange fish and 9 blue fish. How many fish are there in total?"
    },
    "groups": {
      "kind": "sum",
      "a": {
        "n": 9,
        "object": "fish-orange",
        "label": {
          "es": "Peces naranjos",
          "en": "Orange fish"
        }
      },
      "b": {
        "n": 9,
        "object": "fish-blue",
        "label": {
          "es": "Peces azules",
          "en": "Blue fish"
        }
      }
    },
    "preferReviewedSteps": true
  },
  "cmulu2sqh00804crhq5lrkv49": {
    "source": {
      "visual": {
        "a": 7,
        "b": 9,
        "kind": "combine",
        "emoji": "🥁"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la sala de música hay 7 tambores grandes y 9 tambores chicos. ¿Cuántos tambores hay en total?",
      "en": "In the music room there are 7 big drums and 9 small drums. How many drums are there in total?"
    },
    "groups": {
      "kind": "sum",
      "a": {
        "n": 7,
        "object": "drum-large",
        "label": {
          "es": "Tambores grandes",
          "en": "Large drums"
        }
      },
      "b": {
        "n": 9,
        "object": "drum-small",
        "label": {
          "es": "Tambores chicos",
          "en": "Small drums"
        }
      }
    },
    "preferReviewedSteps": true
  },
  "cmulu2svu00da4crhmqtj6odn": {
    "source": {
      "visual": {
        "a": 3,
        "b": 4,
        "kind": "combine",
        "emoji": "🦴"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la vitrina del museo hay 3 huesos grandes y 4 huesos chicos. ¿Cuántos huesos hay en total?",
      "en": "In the museum display case there are 3 big bones and 4 small bones. How many bones are there in total?"
    },
    "groups": {
      "kind": "sum",
      "a": {
        "n": 3,
        "object": "bone-large",
        "label": {
          "es": "Huesos grandes",
          "en": "Large bones"
        }
      },
      "b": {
        "n": 4,
        "object": "bone-small",
        "label": {
          "es": "Huesos chicos",
          "en": "Small bones"
        }
      }
    },
    "preferReviewedSteps": true
  },
  "cmulu2sx000ej4crh1bkup5gz": {
    "source": {
      "visual": {
        "a": 6,
        "b": 8,
        "kind": "combine",
        "emoji": "🦕"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En una manada hay 6 crías y 8 adultos. ¿Cuántos dinosaurios hay en total?",
      "en": "In a herd there are 6 babies and 8 adults. How many dinosaurs are there in total?"
    },
    "groups": {
      "kind": "sum",
      "a": {
        "n": 6,
        "object": "dinosaur-small",
        "label": {
          "es": "Crías",
          "en": "Young dinosaurs"
        }
      },
      "b": {
        "n": 8,
        "object": "dinosaur-large",
        "label": {
          "es": "Adultos",
          "en": "Adults"
        }
      }
    },
    "preferReviewedSteps": true
  },
  "cmulu2t1z00jo4crhm1q9gcoc": {
    "source": {
      "visual": {
        "a": 9,
        "b": 9,
        "kind": "combine",
        "emoji": "⛵"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la caleta hay 9 botes azules y 9 botes rojos. ¿Cuántos botes hay en total?",
      "en": "At the cove there are 9 blue boats and 9 red boats. How many boats are there in total?"
    },
    "groups": {
      "kind": "sum",
      "a": {
        "n": 9,
        "object": "boat-blue",
        "label": {
          "es": "Botes azules",
          "en": "Blue boats"
        }
      },
      "b": {
        "n": 9,
        "object": "boat-red",
        "label": {
          "es": "Botes rojos",
          "en": "Red boats"
        }
      }
    },
    "preferReviewedSteps": true
  },
  "cmulu2t3n00lh4crhsb4cts2e": {
    "source": {
      "visual": {
        "a": 7,
        "b": 9,
        "kind": "combine",
        "emoji": "🍁"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el sendero recoges 7 hojas rojas y 9 hojas amarillas. ¿Cuántas hojas recogiste?",
      "en": "On the trail you pick up 7 red leaves and 9 yellow leaves. How many leaves did you pick up?"
    },
    "groups": {
      "kind": "sum",
      "a": {
        "n": 7,
        "object": "leaf-red",
        "label": {
          "es": "Hojas rojas",
          "en": "Red leaves"
        }
      },
      "b": {
        "n": 9,
        "object": "leaf-yellow",
        "label": {
          "es": "Hojas amarillas",
          "en": "Yellow leaves"
        }
      }
    },
    "preferReviewedSteps": true
  },
  "cmulu2ukq01xv4crh4jq68taw": {
    "source": {
      "visual": {
        "a": 24,
        "b": 13,
        "kind": "combine",
        "emoji": "🐟"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En un acuario hay 24 peces chicos y 13 peces grandes. ¿Cuántos peces hay en total?",
      "en": "In an aquarium there are 24 small fish and 13 big fish. How many fish are there in total?"
    },
    "groups": {
      "kind": "sum",
      "a": {
        "n": 24,
        "object": "fish-small",
        "label": {
          "es": "Peces chicos",
          "en": "Small fish"
        }
      },
      "b": {
        "n": 13,
        "object": "fish-large",
        "label": {
          "es": "Peces grandes",
          "en": "Large fish"
        }
      }
    },
    "preferReviewedSteps": true
  },
  "cmulu2urm024j4crh8lra8rmf": {
    "source": {
      "visual": {
        "a": 23,
        "b": 15,
        "kind": "combine",
        "emoji": "🍂"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Recoges 23 hojas rojas y 15 hojas amarillas en el parque. ¿Cuántas hojas recogiste?",
      "en": "You pick up 23 red leaves and 15 yellow leaves in the park. How many leaves did you pick up?"
    },
    "groups": {
      "kind": "sum",
      "a": {
        "n": 23,
        "object": "leaf-red",
        "label": {
          "es": "Hojas rojas",
          "en": "Red leaves"
        }
      },
      "b": {
        "n": 15,
        "object": "leaf-yellow",
        "label": {
          "es": "Hojas amarillas",
          "en": "Yellow leaves"
        }
      }
    },
    "preferReviewedSteps": true
  },
  "cmulu2usb02594crhpgl0srgb": {
    "source": {
      "visual": {
        "a": 63,
        "b": 26,
        "kind": "combine",
        "emoji": "🌳"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el parque hay 63 árboles de hojas verdes y 26 árboles de hojas rojas. ¿Cuántos árboles hay en total?",
      "en": "In the park there are 63 trees with green leaves and 26 trees with red leaves. How many trees are there in total?"
    },
    "groups": {
      "kind": "sum",
      "a": {
        "n": 63,
        "object": "tree-green",
        "label": {
          "es": "Árboles de hojas verdes",
          "en": "Green-leaved trees"
        }
      },
      "b": {
        "n": 26,
        "object": "tree-red",
        "label": {
          "es": "Árboles de hojas rojas",
          "en": "Red-leaved trees"
        }
      }
    },
    "preferReviewedSteps": true
  }
};
