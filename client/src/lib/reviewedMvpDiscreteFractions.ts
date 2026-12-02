import type { ReviewedMvpPresentation } from './reviewedMvpPresentation.js';

/** Reviewed fractions of literal object collections, without inventing coloured artwork. */
export const reviewedMvpDiscreteFractions: Record<string, ReviewedMvpPresentation> = {
  "cmvjiu5fg000xaqrhz4xjjfei": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "En una caja hay 8 lápices y 5 son rojos. ¿Qué fracción de los lápices es roja?",
      "en": "A box has 8 pencils and 5 are red. What fraction of the pencils is red?"
    },
    "aid": {
      "kind": "fractionSet",
      "total": 8,
      "num": 5,
      "den": 8,
      "object": "✏️"
    },
    "prompt": {
      "es": "Hay 8 lápices y apartas 5 para guardar. ¿Qué fracción de los lápices apartaste?",
      "en": "There are 8 pencils and you set aside 5 to put away. What fraction of the pencils did you set aside?"
    },
    "preferReviewedSteps": true
  },
  "cmvjiu5n8001waqrho38nq7zg": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "En un curso hay 10 estudiantes: 4 llegan en bicicleta y el resto camina. ¿Qué fracción del curso camina?",
      "en": "A class has 10 students: 4 come by bike and the rest walk. What fraction of the class walks?"
    },
    "aid": {
      "kind": "fractionSet",
      "total": 10,
      "num": 6,
      "den": 10,
      "object": "person"
    }
  },
  "cmvjiu5oc0021aqrhmmkn0st6": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "En una bolsa hay 12 dulces: 6 de frutilla, 2 de menta y 4 de limón. ¿Qué fracción de los dulces es de menta?",
      "en": "A bag has 12 candies: 6 strawberry, 2 mint and 4 lemon. What fraction of the candies is mint?"
    },
    "aid": {
      "kind": "fractionSet",
      "total": 12,
      "num": 2,
      "den": 12,
      "object": "🍪"
    },
    "prompt": {
      "es": "Hay 12 galletas. Separas 6 para Ana, 2 para Beto y 4 para Ema. ¿Qué fracción de las galletas es para Beto?",
      "en": "There are 12 cookies. You set aside 6 for Ana, 2 for Beto and 4 for Ema. What fraction of the cookies is for Beto?"
    },
    "preferReviewedSteps": true
  },
  "cmvjiu61g003paqrhvf0qn62l": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "¿En qué situación se usa la fracción 3/5?",
      "en": "In which situation do we use the fraction 3/5?"
    },
    "aid": {
      "kind": "fractionSet",
      "total": 5,
      "num": 3,
      "den": 5,
      "object": "✏️"
    }
  },
  "cmvjk8l3m001dp9rhrxb9ck58": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "En una caja hay 10 lápices: 3 rojos, 3 azules y el resto verdes. ¿Qué fracción de los lápices es verde?",
      "en": "A box has 10 pencils: 3 red, 3 blue and the rest green. What fraction of the pencils is green?"
    },
    "aid": {
      "kind": "fractionSet",
      "total": 10,
      "num": 4,
      "den": 10,
      "object": "✏️"
    },
    "prompt": {
      "es": "Hay 10 lápices. Guardas 3 en un estuche y 3 en otro. ¿Qué fracción de los lápices queda sin guardar?",
      "en": "There are 10 pencils. You put 3 in one pencil case and 3 in another. What fraction of the pencils has not been put away?"
    },
    "preferReviewedSteps": true
  }
};
