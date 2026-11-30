import type { CountingVisual } from './countingVisual.js';
import type { ReviewedPictograph } from './reviewedPictographs.js';

/** Independently reviewed expected values for regression checks. */
export const reuseBatchCases: Array<{id:string; grade:string; descriptor:CountingVisual | ReviewedPictograph; objects:string[]; quantities:number[]}> = [
  {
    "id": "cmtsx18mt005aftrhixh4sz3s",
    "grade": "2_basico",
    "descriptor": {
      "kind": "combine",
      "a": 12,
      "b": 15,
      "emoji": "counter",
      "tenFrames": true
    },
    "objects": [
      "counter",
      "counter"
    ],
    "quantities": [
      12,
      15
    ]
  },
  {
    "id": "cmtsx18n0005eftrhknqr2s4v",
    "grade": "2_basico",
    "descriptor": {
      "kind": "combine",
      "a": 24,
      "b": 13,
      "emoji": "counter",
      "tenFrames": true
    },
    "objects": [
      "counter",
      "counter"
    ],
    "quantities": [
      24,
      13
    ]
  },
  {
    "id": "cmtsx18nd005iftrhr5gs6fgs",
    "grade": "2_basico",
    "descriptor": {
      "kind": "takeaway",
      "total": 35,
      "removed": 12,
      "emoji": "counter",
      "tenFrames": true
    },
    "objects": [
      "counter",
      "counter"
    ],
    "quantities": [
      35,
      12
    ]
  },
  {
    "id": "cmtsx18nh005mftrh176lxbz6",
    "grade": "2_basico",
    "descriptor": {
      "kind": "takeaway",
      "total": 47,
      "removed": 15,
      "emoji": "counter",
      "tenFrames": true
    },
    "objects": [
      "counter",
      "counter"
    ],
    "quantities": [
      47,
      15
    ]
  },
  {
    "id": "cmtsx18np005qftrh0gkk390u",
    "grade": "2_basico",
    "descriptor": {
      "kind": "combine",
      "a": 23,
      "b": 15,
      "emoji": "counter",
      "tenFrames": true
    },
    "objects": [
      "counter",
      "counter"
    ],
    "quantities": [
      23,
      15
    ]
  },
  {
    "id": "cmtsx18nt005uftrhf5d8fdvi",
    "grade": "2_basico",
    "descriptor": {
      "kind": "combine",
      "a": 34,
      "b": 25,
      "emoji": "counter",
      "tenFrames": true
    },
    "objects": [
      "counter",
      "counter"
    ],
    "quantities": [
      34,
      25
    ]
  },
  {
    "id": "cmtsx18o0005yftrh9jlptk4j",
    "grade": "2_basico",
    "descriptor": {
      "kind": "takeaway",
      "total": 68,
      "removed": 24,
      "emoji": "counter",
      "tenFrames": true
    },
    "objects": [
      "counter",
      "counter"
    ],
    "quantities": [
      68,
      24
    ]
  },
  {
    "id": "cmtsx18o50062ftrhyam7mygi",
    "grade": "2_basico",
    "descriptor": {
      "kind": "takeaway",
      "total": 56,
      "removed": 23,
      "emoji": "counter",
      "tenFrames": true
    },
    "objects": [
      "counter",
      "counter"
    ],
    "quantities": [
      56,
      23
    ]
  },
  {
    "id": "cmtsx18om006gftrh6g70nyn4",
    "grade": "2_basico",
    "descriptor": {
      "kind": "combine",
      "a": 63,
      "b": 26,
      "emoji": "counter",
      "tenFrames": true
    },
    "objects": [
      "counter",
      "counter"
    ],
    "quantities": [
      63,
      26
    ]
  },
  {
    "id": "cmtsx18ov006kftrh9k3ny20l",
    "grade": "2_basico",
    "descriptor": {
      "kind": "takeaway",
      "total": 88,
      "removed": 45,
      "emoji": "counter",
      "tenFrames": true
    },
    "objects": [
      "counter",
      "counter"
    ],
    "quantities": [
      88,
      45
    ]
  },
  {
    "id": "cmtsx18pw007cftrh3vkbxzvh",
    "grade": "2_basico",
    "descriptor": {
      "kind": "combine",
      "a": 24,
      "b": 13,
      "groupEmojis": {
        "a": "🐶",
        "b": "🐱"
      },
      "tenFrames": true
    },
    "objects": [
      "dog",
      "cat"
    ],
    "quantities": [
      24,
      13
    ]
  },
  {
    "id": "cmulu2uku01xz4crh885ogxv8",
    "grade": "2_basico",
    "descriptor": {
      "kind": "takeaway",
      "total": 35,
      "removed": 12,
      "emoji": "🐱",
      "tenFrames": true
    },
    "objects": [
      "cat",
      "cat"
    ],
    "quantities": [
      35,
      12
    ]
  },
  {
    "id": "cmulu2ury024v4crhi8606qdr",
    "grade": "2_basico",
    "descriptor": {
      "kind": "takeaway",
      "total": 56,
      "removed": 23,
      "emoji": "🐟",
      "tenFrames": true
    },
    "objects": [
      "fish",
      "fish"
    ],
    "quantities": [
      56,
      23
    ]
  },
  {
    "id": "cmulu2usg025d4crhsba5lwhe",
    "grade": "2_basico",
    "descriptor": {
      "kind": "takeaway",
      "total": 88,
      "removed": 45,
      "emoji": "🐚",
      "tenFrames": true
    },
    "objects": [
      "shell",
      "shell"
    ],
    "quantities": [
      88,
      45
    ]
  },
  {
    "id": "cmulu2uss025r4crhi6v57ke0",
    "grade": "2_basico",
    "descriptor": {
      "kind": "combine",
      "a": 45,
      "b": 20,
      "emoji": "🚗",
      "tenFrames": true
    },
    "objects": [
      "car",
      "car"
    ],
    "quantities": [
      45,
      20
    ]
  },
  {
    "id": "cmulu2t4q00mq4crhqzd1ag2m",
    "grade": "1_basico",
    "descriptor": {
      "kind": "takeaway",
      "total": 20,
      "removed": 15,
      "emoji": "🚗"
    },
    "objects": [
      "car",
      "car"
    ],
    "quantities": [
      20,
      15
    ]
  },
  {
    "id": "cmulu2t5300n54crh4offye8t",
    "grade": "1_basico",
    "descriptor": {
      "kind": "takeaway",
      "total": 16,
      "removed": 9,
      "emoji": "🚗"
    },
    "objects": [
      "car",
      "car"
    ],
    "quantities": [
      16,
      9
    ]
  },
  {
    "id": "cmulu2vqc032o4crhlvvow43b",
    "grade": "2_basico",
    "descriptor": {
      "kind": "pictograph",
      "source": "emoji_pictograph",
      "rows": [
        {
          "emoji": "🛰️",
          "count": 4,
          "label": {
            "es": "Lunes",
            "en": "Monday"
          }
        },
        {
          "emoji": "🛰️",
          "count": 6,
          "label": {
            "es": "Martes",
            "en": "Tuesday"
          }
        }
      ],
      "unitValue": 5,
      "keyLabel": {
        "es": "Cada dibujo vale 5 satélites",
        "en": "Each picture stands for 5 satellites"
      },
      "alt": {
        "es": "Cada dibujo vale 5 satélites. Lunes: 4 dibujos. Martes: 6 dibujos",
        "en": "Each picture stands for 5 satellites. Monday: 4 pictures. Tuesday: 6 pictures"
      }
    },
    "objects": [
      "satellite"
    ],
    "quantities": [
      20,
      30
    ]
  },
  {
    "id": "cmulu2vrf033x4crh5u63gbwv",
    "grade": "2_basico",
    "descriptor": {
      "kind": "pictograph",
      "source": "emoji_pictograph",
      "rows": [
        {
          "emoji": "footprint",
          "count": 4,
          "label": {
            "es": "Lunes",
            "en": "Monday"
          }
        },
        {
          "emoji": "footprint",
          "count": 6,
          "label": {
            "es": "Martes",
            "en": "Tuesday"
          }
        }
      ],
      "unitValue": 5,
      "keyLabel": {
        "es": "Cada dibujo vale 5 huellas",
        "en": "Each picture stands for 5 footprints"
      },
      "alt": {
        "es": "Cada dibujo vale 5 huellas. Lunes: 4 dibujos. Martes: 6 dibujos",
        "en": "Each picture stands for 5 footprints. Monday: 4 pictures. Tuesday: 6 pictures"
      }
    },
    "objects": [
      "footprint"
    ],
    "quantities": [
      20,
      30
    ]
  },
  {
    "id": "cmulu2vsu035g4crhzyngupbi",
    "grade": "2_basico",
    "descriptor": {
      "kind": "pictograph",
      "source": "emoji_pictograph",
      "rows": [
        {
          "emoji": "🐚",
          "count": 5,
          "label": {
            "es": "Camila",
            "en": "Camila"
          }
        }
      ],
      "unitValue": 1,
      "keyLabel": {
        "es": "Cada dibujo vale 1 concha",
        "en": "Each picture stands for 1 shell"
      },
      "alt": {
        "es": "Cada dibujo vale 1 concha. Camila: 5 dibujos",
        "en": "Each picture stands for 1 shell. Camila: 5 pictures"
      }
    },
    "objects": [
      "shell"
    ],
    "quantities": [
      5
    ]
  },
  {
    "id": "cmulu2vtl036a4crh2414s2nv",
    "grade": "2_basico",
    "descriptor": {
      "kind": "pictograph",
      "source": "emoji_pictograph",
      "rows": [
        {
          "emoji": "🍅",
          "count": 5,
          "label": {
            "es": "Lunes",
            "en": "Monday"
          }
        },
        {
          "emoji": "🍅",
          "count": 3,
          "label": {
            "es": "Martes",
            "en": "Tuesday"
          }
        }
      ],
      "unitValue": 2,
      "keyLabel": {
        "es": "Cada dibujo vale 2 tomates",
        "en": "Each picture stands for 2 tomatoes"
      },
      "alt": {
        "es": "Cada dibujo vale 2 tomates. Lunes: 5 dibujos. Martes: 3 dibujos",
        "en": "Each picture stands for 2 tomatoes. Monday: 5 pictures. Tuesday: 3 pictures"
      }
    },
    "objects": [
      "tomato"
    ],
    "quantities": [
      10,
      6
    ]
  },
  {
    "id": "cmulu2vu6036z4crh3hs4npfz",
    "grade": "2_basico",
    "descriptor": {
      "kind": "pictograph",
      "source": "emoji_pictograph",
      "rows": [
        {
          "emoji": "water-bottle",
          "count": 3,
          "label": {
            "es": "Viernes",
            "en": "Friday"
          }
        }
      ],
      "unitValue": 5,
      "keyLabel": {
        "es": "Cada dibujo vale 5 botellas de agua",
        "en": "Each picture stands for 5 water bottles"
      },
      "alt": {
        "es": "Cada dibujo vale 5 botellas de agua. Viernes: 3 dibujos",
        "en": "Each picture stands for 5 water bottles. Friday: 3 pictures"
      }
    },
    "objects": [
      "water-bottle"
    ],
    "quantities": [
      15
    ]
  },
  {
    "id": "cmulu2vv0037j4crhfwc48mzq",
    "grade": "2_basico",
    "descriptor": {
      "kind": "pictograph",
      "source": "emoji_pictograph",
      "rows": [
        {
          "emoji": "water-bottle",
          "count": 5,
          "label": {
            "es": "Lunes",
            "en": "Monday"
          }
        },
        {
          "emoji": "water-bottle",
          "count": 3,
          "label": {
            "es": "Martes",
            "en": "Tuesday"
          }
        }
      ],
      "unitValue": 2,
      "keyLabel": {
        "es": "Cada dibujo vale 2 botellas",
        "en": "Each picture stands for 2 bottles"
      },
      "alt": {
        "es": "Cada dibujo vale 2 botellas. Lunes: 5 dibujos. Martes: 3 dibujos",
        "en": "Each picture stands for 2 bottles. Monday: 5 pictures. Tuesday: 3 pictures"
      }
    },
    "objects": [
      "water-bottle"
    ],
    "quantities": [
      10,
      6
    ]
  },
  {
    "id": "cmulu2vve037y4crhlj47kuut",
    "grade": "2_basico",
    "descriptor": {
      "kind": "pictograph",
      "source": "emoji_pictograph",
      "rows": [
        {
          "emoji": "🚗",
          "count": 5,
          "label": {
            "es": "Camila",
            "en": "Camila"
          }
        }
      ],
      "unitValue": 1,
      "keyLabel": {
        "es": "Cada dibujo vale 1 autito",
        "en": "Each picture stands for 1 toy car"
      },
      "alt": {
        "es": "Cada dibujo vale 1 autito. Camila: 5 dibujos",
        "en": "Each picture stands for 1 toy car. Camila: 5 pictures"
      }
    },
    "objects": [
      "car"
    ],
    "quantities": [
      5
    ]
  }
];
