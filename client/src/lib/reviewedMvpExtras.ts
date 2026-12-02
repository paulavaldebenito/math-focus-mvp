import type { ReviewedMvpPresentation } from './reviewedMvpPresentation.js';

/** Additional exact source-guarded object substitutions from the full MVP audit. */
export const reviewedMvpExtras: Record<string, ReviewedMvpPresentation> = {
  "cmtsx18qj007sftrh9aj0qdno": {
    "source": {
      "visual": {
        "a": 12,
        "b": 15,
        "kind": "combine",
        "emoji": "🎤"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el concierto tocaron 12 canciones lentas y 15 canciones rápidas. ¿Cuántas canciones tocaron en total?",
      "en": "They played 12 slow songs and 15 fast songs at the concert. How many songs did they play in total?"
    },
    "counting": {
      "a": 12,
      "b": 15,
      "kind": "combine",
      "emoji": "🎵",
      "tenFrames": true
    },
    "prompt": {
      "es": "En el concierto tocaron 12 canciones al principio y 15 después. Cada nota del dibujo representa una canción. ¿Cuántas canciones tocaron en total?",
      "en": "They played 12 songs at the beginning of the concert and 15 later. Each note in the drawing represents one song. How many songs did they play in all?"
    }
  },
  "cmulu2uq402354crhye7d50m3": {
    "source": {
      "visual": {
        "a": 23,
        "b": 15,
        "kind": "combine",
        "emoji": "🥟"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Con ayuda de un adulto se hornearon 23 empanadas de queso y 15 empanadas de pino. ¿Cuántas empanadas se hornearon en total?",
      "en": "With an adult's help, 23 cheese empanadas and 15 beef empanadas were baked. How many empanadas were baked in total?"
    },
    "counting": {
      "a": 23,
      "b": 15,
      "kind": "combine",
      "emoji": "pastry",
      "tenFrames": true
    },
    "prompt": {
      "es": "Con ayuda de un adulto se hornearon 23 empanadas en una bandeja y 15 en otra. ¿Cuántas empanadas se hornearon en total?",
      "en": "With an adult's help, 23 empanadas were baked on one tray and 15 on another. How many empanadas were baked in all?"
    }
  },
  "cmulu2upq022t4crhx00enn07": {
    "source": {
      "visual": {
        "a": 24,
        "b": 13,
        "kind": "combine",
        "emoji": "🥖"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Una panadería vendió 24 marraquetas en la mañana y 13 marraquetas en la tarde. ¿Cuántas marraquetas vendió en total?",
      "en": "A bakery sold 24 rolls in the morning and 13 rolls in the afternoon. How many rolls did it sell in total?"
    },
    "counting": {
      "a": 24,
      "b": 13,
      "kind": "combine",
      "emoji": "marraqueta",
      "tenFrames": true
    }
  },
  "cmulu2ure024b4crhfvuv151n": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "⛵",
        "total": 35,
        "removed": 12
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la caleta hay 35 botes y 12 salen a pescar. ¿Cuántos botes quedan en la orilla?",
      "en": "At the cove there are 35 boats and 12 go out fishing. How many boats are left on the shore?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "rowboat",
      "total": 35,
      "removed": 12,
      "tenFrames": true
    }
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
    "counting": {
      "a": 23,
      "b": 15,
      "kind": "combine",
      "emoji": "🍃",
      "tenFrames": true
    },
    "prompt": {
      "es": "Recoges 23 hojas en un sendero y 15 en otro. ¿Cuántas hojas recogiste?",
      "en": "You pick up 23 leaves on one path and 15 on another. How many leaves did you pick up?"
    }
  },
  "cmtsx18q9007kftrhsne5htia": {
    "source": {
      "visual": {
        "a": 63,
        "b": 26,
        "kind": "combine",
        "emoji": "🦙"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la reserva natural viven 63 guanacos y llegaron 26 más desde otra zona. ¿Cuántos guanacos hay ahora en total?",
      "en": "There are 63 guanacos living in the natural reserve and 26 more arrived from another area. How many guanacos are there now in total?"
    },
    "counting": {
      "a": 63,
      "b": 26,
      "kind": "combine",
      "emoji": "guanaco",
      "tenFrames": true
    }
  },
  "cmtsx18rg0084ftrhtvmkow7l": {
    "source": {
      "visual": {
        "a": 63,
        "b": 26,
        "kind": "combine",
        "emoji": "🎶"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el festival tocaron 63 canciones el primer día y 26 canciones el segundo día. ¿Cuántas canciones tocaron en total?",
      "en": "They played 63 songs on the first day of the festival and 26 songs on the second day. How many songs did they play in total?"
    },
    "counting": {
      "a": 63,
      "b": 26,
      "kind": "combine",
      "emoji": "🎵",
      "tenFrames": true
    },
    "prompt": {
      "es": "En el festival tocaron 63 canciones el primer día y 26 el segundo día. Cada nota del dibujo representa una canción. ¿Cuántas canciones tocaron en total?",
      "en": "They played 63 songs on the first day of the festival and 26 on the second. Each note in the drawing represents one song. How many songs did they play in all?"
    }
  },
  "cmulu2v4202gl4crh7qkmz7fj": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v4202gl4crh7qkmz7fj__grouped.png",
        "es": "/exercise-images/2b__cmulu2v4202gl4crh7qkmz7fj__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Hay 10 filas con 7 lechugas cada una en el huerto. ¿Cuántas lechugas hay en total?",
      "en": "There are 10 rows with 7 lettuces each in the garden. How many lettuces are there in total?"
    },
    "learning": {
      "kind": "arithmetic",
      "terms": [
        7,
        10
      ],
      "ops": [
        "×"
      ],
      "object": "sapling"
    },
    "prompt": {
      "es": "Hay 10 filas con 7 plantines cada una en el huerto. ¿Cuántos plantines hay en total?",
      "en": "There are 10 rows with 7 seedlings in each row in the garden. How many seedlings are there in all?"
    },
    "preferReviewedSteps": true
  }
};
