import type { ExercisePublic, WorkedStep } from '../api/types.js';
import type { CountingVisual } from './countingVisual.js';
import type { LearningDescriptor } from './reviewedLearning.js';
import { learningSteps } from './reviewedLearning.js';
import { arithmeticSteps } from './arithmeticSteps.js';
import { reviewedLearningFor } from './reviewedLearningBank.js';
import { mvpAidSteps, type MvpAid } from './mvpAid.js';
import { reviewedMvpExtras } from './reviewedMvpExtras.js';
import { reviewedMvpDiscreteFractions } from './reviewedMvpDiscreteFractions.js';
import { FEEDBACK_CORRECT_VARIANTS, FEEDBACK_RETRY_VARIANTS, type Lang } from './i18n.js';

type Bi = { es: string; en: string };
export interface ReviewedMvpPresentation {
  source: { visual: ExercisePublic['visual']; image: Bi | null };
  originalPrompt: Bi;
  counting?: CountingVisual;
  visual?: ExercisePublic['visual'];
  learning?: LearningDescriptor;
  aid?: MvpAid;
  prompt?: Bi;
  preferReviewedSteps?: boolean;
}
/** Literal audit findings. Never infer mathematical quantities from question prose. */
export const reviewedMvpPresentations: Record<string, ReviewedMvpPresentation> = {
  "cmtsx18kw003qftrh9hmxto0h": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "⚽",
        "total": 14,
        "removed": 6
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 14 tarjetas de jugadores y le regalaste 6 a tu amigo. ¿Cuántas tarjetas te quedan?",
      "en": "You had 14 player cards and gave 6 to your friend. How many cards do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "player-card",
      "total": 14,
      "removed": 6
    }
  },
  "cmulu2sji000i4crhywyvwlvj": {
    "source": {
      "visual": {
        "a": 5,
        "b": 5,
        "kind": "combine",
        "emoji": "⚽"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En un partido de práctica, 5 jugadores están en la cancha y otros 5 esperan en la banca. ¿Cuántos jugadores hay en total?",
      "en": "In a practice match, 5 players are on the field and another 5 wait on the bench. How many players are there in total?"
    },
    "counting": {
      "a": 5,
      "b": 5,
      "kind": "combine",
      "emoji": "person",
      "tenFrames": true
    }
  },
  "cmulu2skc001c4crhov1nc4ub": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "💧",
        "total": 15,
        "removed": 7
      },
      "image": null
    },
    "originalPrompt": {
      "es": "El equipo llevó 15 botellas de agua al partido y se tomaron 7. ¿Cuántas botellas quedan?",
      "en": "The team took 15 bottles of water to the match and 7 were drunk. How many bottles are left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "water-bottle",
      "total": 15,
      "removed": 7
    }
  },
  "cmulu2skg001h4crhv9ju4h20": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🔶",
        "total": 12,
        "removed": 5
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 12 conos en la cancha y se recogen 5. ¿Cuántos conos quedan?",
      "en": "There are 12 cones on the field and 5 are picked up. How many cones are left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "training-cone",
      "total": 12,
      "removed": 5
    }
  },
  "cmulu2snu00534crh3fchjtwk": {
    "source": {
      "visual": {
        "a": 8,
        "b": 5,
        "kind": "combine",
        "emoji": "🎤"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el coro hay 8 niñas y 5 niños. ¿Cuántos cantan en total?",
      "en": "In the choir there are 8 girls and 5 boys. How many sing in total?"
    },
    "counting": {
      "a": 8,
      "b": 5,
      "kind": "combine",
      "emoji": "person",
      "tenFrames": true
    }
  },
  "cmulu2sop00624crh699js7dj": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🥁",
        "total": 6,
        "removed": 2
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tienes 6 panderetas y prestas 2 a tus amigos. ¿Cuántas te quedan?",
      "en": "You have 6 tambourines and lend 2 to your friends. How many do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "tambourine",
      "total": 6,
      "removed": 2,
      "tenFrames": true
    }
  },
  "cmulu2sp8006m4crhjnt3tf33": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🎸",
        "total": 15,
        "removed": 7
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el estuche hay 15 púas de guitarra y se usan 7 en el ensayo. ¿Cuántas púas quedan en el estuche?",
      "en": "There are 15 guitar picks in the case and 7 are used at rehearsal. How many picks are left in the case?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "guitar-pick",
      "total": 15,
      "removed": 7
    }
  },
  "cmulu2spc006r4crh7ta608q2": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🎤",
        "total": 12,
        "removed": 5
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el coro hay 12 niños y 5 salen a tomar agua. ¿Cuántos niños quedan cantando?",
      "en": "There are 12 children in the choir and 5 go out to drink water. How many children are left singing?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "person",
      "total": 12,
      "removed": 5
    }
  },
  "cmulu2spp00764crh394s8j03": {
    "source": {
      "visual": {
        "a": 9,
        "b": 4,
        "kind": "combine",
        "emoji": "🎵"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 9 flautas en la caja azul y 4 flautas en la caja roja. ¿Cuántas flautas hay en total?",
      "en": "There are 9 flutes in the blue box and 4 flutes in the red box. How many flutes are there in total?"
    },
    "counting": {
      "a": 9,
      "b": 4,
      "kind": "combine",
      "emoji": "🪈",
      "tenFrames": true
    }
  },
  "cmulu2sqc007v4crhcdjc1r08": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🎵",
        "total": 20,
        "removed": 14
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la caja había 20 maracas y se usaron 14 en el baile. ¿Cuántas maracas quedan en la caja?",
      "en": "There were 20 maracas in the box and 14 were used in the dance. How many maracas are left in the box?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "🪇",
      "total": 20,
      "removed": 14
    }
  },
  "cmulu2su900bh4crhuxvtr60d": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🚀",
        "total": 14,
        "removed": 6
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tu nave lleva 14 cápsulas de comida y regalas 6 a la estación espacial. ¿Cuántas cápsulas te quedan?",
      "en": "Your ship carries 14 food pods and you give 6 to the space station. How many pods do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "food-capsule",
      "total": 14,
      "removed": 6
    }
  },
  "cmulu2sx600eo4crh0kofvbii": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🦕",
        "total": 16,
        "removed": 9
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 16 cartas de dinosaurios y le diste 9 a tu amigo. ¿Cuántas cartas te quedan?",
      "en": "You had 16 dinosaur cards and gave 9 to your friend. How many cards do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "dinosaur-card",
      "total": 16,
      "removed": 9
    }
  },
  "cmulu2sxr00fd4crh4nrw3ica": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🦴",
        "total": 19,
        "removed": 12
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Un museo tenía 19 esqueletos de dinosaurio y prestó 12 a otro museo. ¿Cuántos esqueletos le quedan?",
      "en": "A museum had 19 dinosaur skeletons and lent 12 to another museum. How many skeletons does it have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "dinosaur-skeleton",
      "total": 19,
      "removed": 12,
      "tenFrames": true
    }
  },
  "cmulu2t2200jt4crhv108y2dh": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🌻",
        "total": 20,
        "removed": 15
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 20 semillas de girasol y sembraste 15. ¿Cuántas semillas te quedan?",
      "en": "You had 20 sunflower seeds and planted 15. How many seeds do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "seed",
      "total": 20,
      "removed": 15
    }
  },
  "cmulu2t3400kx4crha3zxdxrj": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🌸",
        "total": 16,
        "removed": 9
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 16 semillas de flores y le diste 9 a tu vecina. ¿Cuántas semillas te quedan?",
      "en": "You had 16 flower seeds and gave 9 to your neighbor. How many seeds do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "seed",
      "total": 16,
      "removed": 9
    }
  },
  "cmulu2t5900na4crh3ohib6qz": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🚂",
        "total": 18,
        "removed": 11
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Un tren sale con 18 pasajeros y en la primera estación bajan 11. ¿Cuántos pasajeros quedan?",
      "en": "A train leaves with 18 passengers and 11 get off at the first station. How many passengers are left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "person",
      "total": 18,
      "removed": 11,
      "tenFrames": true
    }
  },
  "cmulu2t5e00nf4crhe2a78eur": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🚚",
        "total": 20,
        "removed": 14
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Un camión llevaba 20 cajas y descargó 14 en la bodega. ¿Cuántas cajas le quedan en el camión?",
      "en": "A truck was carrying 20 boxes and unloaded 14 at the warehouse. How many boxes are left on the truck?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "📦",
      "total": 20,
      "removed": 14
    }
  },
  "cmtsx18p0006oftrhe68571lg": {
    "source": {
      "visual": {
        "a": 12,
        "b": 15,
        "kind": "combine",
        "emoji": "⚽"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el estadio hay 12 hinchas con camiseta roja y 15 con camiseta azul. ¿Cuántos hinchas hay en total?",
      "en": "There are 12 fans wearing red jerseys and 15 wearing blue jerseys at the stadium. How many fans are there in total?"
    },
    "counting": {
      "a": 12,
      "b": 15,
      "kind": "combine",
      "emoji": "person",
      "tenFrames": true
    }
  },
  "cmtsx18pm0074ftrhaz6qdgwq": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "⚽",
        "total": 88,
        "removed": 45
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Había 88 personas en las graderías y 45 se fueron antes de que terminara el partido. ¿Cuántas personas se quedaron hasta el final?",
      "en": "There were 88 people in the stands and 45 left before the match ended. How many people stayed until the end?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "person",
      "total": 88,
      "removed": 45,
      "tenFrames": true
    }
  },
  "cmtsx18rl0088ftrhjroxsmlx": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🎤",
        "total": 88,
        "removed": 45
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Había 88 personas en el concierto y 45 se fueron antes de que terminara. ¿Cuántas personas se quedaron hasta el final?",
      "en": "There were 88 people at the concert and 45 left before it ended. How many people stayed until the end?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "person",
      "total": 88,
      "removed": 45,
      "tenFrames": true
    }
  },
  "cmulu2umj01zl4crho65tbs65": {
    "source": {
      "visual": {
        "a": 23,
        "b": 15,
        "kind": "combine",
        "emoji": "🥁"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el desfile van 23 niños con tambores y 15 niños con flautas. ¿Cuántos niños van en total?",
      "en": "In the parade there are 23 children with drums and 15 children with flutes. How many children are there in total?"
    },
    "counting": {
      "a": 23,
      "b": 15,
      "kind": "combine",
      "emoji": "person",
      "tenFrames": true
    }
  },
  "cmulu2umo01zp4crhiakthpo2": {
    "source": {
      "visual": {
        "a": 34,
        "b": 25,
        "kind": "combine",
        "emoji": "🎵"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Una tienda de música vendió 34 flautas en la mañana y 25 en la tarde. ¿Cuántas flautas vendió en total?",
      "en": "A music shop sold 34 flutes in the morning and 25 in the afternoon. How many flutes did it sell in total?"
    },
    "counting": {
      "a": 34,
      "b": 25,
      "kind": "combine",
      "emoji": "🪈",
      "tenFrames": true
    }
  },
  "cmulu2una020b4crh74bipcrc": {
    "source": {
      "visual": {
        "a": 63,
        "b": 26,
        "kind": "combine",
        "emoji": "🎵"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el festival del colegio participan 63 niños del coro y 26 niños de la banda. ¿Cuántos niños participan en total?",
      "en": "In the school festival 63 children from the choir and 26 children from the band take part. How many children take part in total?"
    },
    "counting": {
      "a": 63,
      "b": 26,
      "kind": "combine",
      "emoji": "person",
      "tenFrames": true
    }
  },
  "cmulu2uo202164crh7r2sunrw": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🪐",
        "total": 76,
        "removed": 32
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Había 76 visitantes en el planetario y salieron 32. ¿Cuántos visitantes quedan?",
      "en": "There were 76 visitors in the planetarium and 32 left. How many visitors are left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "person",
      "total": 76,
      "removed": 32,
      "tenFrames": true
    }
  },
  "cmulu2up602274crhhrcgr1x8": {
    "source": {
      "visual": {
        "a": 45,
        "b": 20,
        "kind": "combine",
        "emoji": "🦕"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 45 cartas de dinosaurios y un amigo te regaló 20 más. ¿Cuántas cartas tienes ahora?",
      "en": "You had 45 dinosaur cards and a friend gave you 20 more. How many cards do you have now?"
    },
    "counting": {
      "a": 45,
      "b": 20,
      "kind": "combine",
      "emoji": "dinosaur-card",
      "tenFrames": true
    }
  },
  "cmulu2us4024z4crhn1jedd66": {
    "source": {
      "visual": {
        "a": 45,
        "b": 20,
        "kind": "combine",
        "emoji": "🌻"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 45 semillas y una vecina te regaló 20 más. ¿Cuántas semillas tienes ahora?",
      "en": "You had 45 seeds and a neighbor gave you 20 more. How many seeds do you have now?"
    },
    "counting": {
      "a": 45,
      "b": 20,
      "kind": "combine",
      "emoji": "seed",
      "tenFrames": true
    }
  },
  "cmulu2usj025h4crhm2ueinst": {
    "source": {
      "visual": {
        "a": 45,
        "b": 20,
        "kind": "combine",
        "emoji": "🏅"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 45 stickers de deportes y un amigo te regaló 20 más. ¿Cuántos tienes ahora?",
      "en": "You had 45 sports stickers and a friend gave you 20 more. How many do you have now?"
    },
    "counting": {
      "a": 45,
      "b": 20,
      "kind": "combine",
      "emoji": "sticker",
      "tenFrames": true
    }
  },
  "cmulu2uso025m4crhvl2ip8q9": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🏃",
        "total": 76,
        "removed": 32
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Había 76 personas en el bus del club deportivo y bajaron 32. ¿Cuántas personas quedan?",
      "en": "There were 76 people on the sports club bus and 32 got off. How many people are left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "person",
      "total": 76,
      "removed": 32,
      "tenFrames": true
    }
  },
  "cmulu2usv025w4crh94qymv12": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🚂",
        "total": 76,
        "removed": 32
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Había 76 pasajeros en el tren y bajaron 32. ¿Cuántos pasajeros quedan?",
      "en": "There were 76 passengers on the train and 32 got off. How many passengers are left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "person",
      "total": 76,
      "removed": 32,
      "tenFrames": true
    }
  },
  "cmtsx18j6002hftrh806bi1sn": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🌟",
        "total": 16,
        "removed": 9
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 16 stickers y le diste 9 a tu amigo. ¿Cuántos te quedan?",
      "en": "You had 16 stickers and gave 9 to your friend. How many do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "sticker",
      "total": 16,
      "removed": 9
    }
  },
  "cmtsx18ob0066ftrh8cjen0mn": {
    "source": {
      "visual": {
        "a": 45,
        "b": 20,
        "kind": "combine",
        "emoji": "🌟"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 45 stickers y un amigo te regaló 20 más. ¿Cuántos tienes ahora?",
      "en": "You had 45 stickers and a friend gave you 20 more. How many do you have now?"
    },
    "counting": {
      "a": 45,
      "b": 20,
      "kind": "combine",
      "emoji": "sticker",
      "tenFrames": true
    }
  },
  "cmtsx18js002wftrh2fgwbus9": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🔴",
        "total": 18,
        "removed": 11
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tienes 18 canicas y regalas 11. ¿Cuántas te quedan?",
      "en": "You have 18 marbles and give away 11. How many do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "marble",
      "total": 18,
      "removed": 11,
      "tenFrames": true
    }
  },
  "cmulu2t2d00k34crhudjufa2u": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🐦",
        "total": 9,
        "removed": 3
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 9 gaviotas en la arena y 3 se van volando. ¿Cuántas gaviotas quedan?",
      "en": "There are 9 seagulls on the sand and 3 fly away. How many seagulls are left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "seagull",
      "total": 9,
      "removed": 3,
      "tenFrames": true
    }
  },
  "cmulu2ulh01yj4crhn2hbtxx5": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🐦",
        "total": 56,
        "removed": 23
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la playa hay 56 pelícanos y 23 se van volando. ¿Cuántos pelícanos quedan?",
      "en": "On the beach there are 56 pelicans and 23 fly away. How many pelicans are left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "pelican",
      "total": 56,
      "removed": 23,
      "tenFrames": true
    }
  },
  "cmtsx18qd007oftrh9j9dei88": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🦅",
        "total": 88,
        "removed": 45
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Había 88 aves migrando en la bandada y 45 se quedaron a descansar en un humedal. ¿Cuántas aves siguieron volando?",
      "en": "There were 88 birds migrating in the flock and 45 stopped to rest at a wetland. How many birds kept flying?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "bird",
      "total": 88,
      "removed": 45,
      "tenFrames": true
    }
  },
  "cmulu2sk200124crht47bei18": {
    "source": {
      "visual": {
        "a": 2,
        "b": 6,
        "kind": "combine",
        "emoji": "🃏"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Ema tiene 2 tarjetas de jugadores y le regalan 6 más. ¿Cuántas tarjetas tiene ahora?",
      "en": "Ema has 2 player cards and is given 6 more. How many cards does she have now?"
    },
    "counting": {
      "a": 2,
      "b": 6,
      "kind": "combine",
      "emoji": "player-card",
      "tenFrames": true
    }
  },
  "cmulu2skp001r4crhuezdgpuz": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🃏",
        "total": 16,
        "removed": 9
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 16 tarjetas de jugadores y le diste 9 a tu prima. ¿Cuántas tarjetas te quedan?",
      "en": "You had 16 player cards and gave 9 to your cousin. How many cards do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "player-card",
      "total": 16,
      "removed": 9
    }
  },
  "cmulu2ukf01xh4crhuzz9ej1a": {
    "source": {
      "visual": {
        "a": 45,
        "b": 20,
        "kind": "combine",
        "emoji": "🃏"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 45 tarjetas de jugadores y un amigo te regaló 20 más. ¿Cuántas tarjetas tienes ahora?",
      "en": "You had 45 player cards and a friend gave you 20 more. How many cards do you have now?"
    },
    "counting": {
      "a": 45,
      "b": 20,
      "kind": "combine",
      "emoji": "player-card",
      "tenFrames": true
    }
  },
  "cmulu2suq00c14crhzo5xopjx": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🪐",
        "total": 16,
        "removed": 9
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 16 stickers de planetas y le diste 9 a tu amigo. ¿Cuántos te quedan?",
      "en": "You had 16 planet stickers and gave 9 to your friend. How many do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "sticker",
      "total": 16,
      "removed": 9
    }
  },
  "cmtsx18lf0045ftrhreap0fi9": {
    "source": {
      "visual": {
        "a": 6,
        "b": 7,
        "kind": "combine",
        "emoji": "🐑"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el corral hay 6 ovejas y llegan 7 vacas más. ¿Cuántos animales hay en total?",
      "en": "There are 6 sheep in the pen and 7 more cows arrive. How many animals are there in total?"
    },
    "counting": {
      "a": 6,
      "b": 7,
      "kind": "combine",
      "emoji": "🐑",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🐑",
        "b": "🐄"
      }
    }
  },
  "cmtsx18lq004fftrh3rsle66a": {
    "source": {
      "visual": {
        "a": 9,
        "b": 9,
        "kind": "combine",
        "emoji": "🐔"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la granja hay 9 gallinas y 9 patos. ¿Cuántos animales hay en total?",
      "en": "There are 9 hens and 9 ducks on the farm. How many animals are there in total?"
    },
    "counting": {
      "a": 9,
      "b": 9,
      "kind": "combine",
      "emoji": "🐔",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🐔",
        "b": "🦆"
      }
    }
  },
  "cmulu2snm004t4crhnohhr9z9": {
    "source": {
      "visual": {
        "a": 6,
        "b": 7,
        "kind": "combine",
        "emoji": "🥁"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la banda hay 6 tambores y 7 flautas. ¿Cuántos instrumentos hay en total?",
      "en": "In the band there are 6 drums and 7 flutes. How many instruments are there in total?"
    },
    "counting": {
      "a": 6,
      "b": 7,
      "kind": "combine",
      "emoji": "🥁",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🥁",
        "b": "🪈"
      }
    }
  },
  "cmulu2so4005d4crhfx2z1hgz": {
    "source": {
      "visual": {
        "a": 9,
        "b": 9,
        "kind": "combine",
        "emoji": "🥁"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la banda del colegio hay 9 flautas y 9 tambores. ¿Cuántos instrumentos hay?",
      "en": "In the school band there are 9 flutes and 9 drums. How many instruments are there?"
    },
    "counting": {
      "a": 9,
      "b": 9,
      "kind": "combine",
      "emoji": "🪈",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🪈",
        "b": "🥁"
      }
    }
  },
  "cmulu2sol005x4crhe67jmabv": {
    "source": {
      "visual": {
        "a": 5,
        "b": 5,
        "kind": "combine",
        "emoji": "🎺"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el escenario hay 5 trompetas y 5 tambores. ¿Cuántos instrumentos hay?",
      "en": "On the stage there are 5 trumpets and 5 drums. How many instruments are there?"
    },
    "counting": {
      "a": 5,
      "b": 5,
      "kind": "combine",
      "emoji": "🎺",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🎺",
        "b": "🥁"
      }
    }
  },
  "cmulu2sox006c4crhdqxkt9e7": {
    "source": {
      "visual": {
        "a": 2,
        "b": 6,
        "kind": "combine",
        "emoji": "🎻"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el ensayo hay 2 violines y 6 guitarras. ¿Cuántos instrumentos hay en total?",
      "en": "At rehearsal there are 2 violins and 6 guitars. How many instruments are there in total?"
    },
    "counting": {
      "a": 2,
      "b": 6,
      "kind": "combine",
      "emoji": "🎻",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🎻",
        "b": "🎸"
      }
    }
  },
  "cmulu2spg006w4crh0ay1e9uf": {
    "source": {
      "visual": {
        "a": 6,
        "b": 8,
        "kind": "combine",
        "emoji": "🎵"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la caja hay 6 maracas y 8 cascabeles. ¿Cuántos instrumentos hay en total?",
      "en": "In the box there are 6 maracas and 8 jingle bells. How many instruments are there in total?"
    },
    "counting": {
      "a": 6,
      "b": 8,
      "kind": "combine",
      "emoji": "🪇",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🪇",
        "b": "jingle-bell"
      }
    }
  },
  "cmulu2sq4007l4crhhml6h3se": {
    "source": {
      "visual": {
        "a": 8,
        "b": 9,
        "kind": "combine",
        "emoji": "🎻"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la orquesta del colegio hay 8 violines y 9 trompetas. ¿Cuántos instrumentos hay en total?",
      "en": "In the school orchestra there are 8 violins and 9 trumpets. How many instruments are there in total?"
    },
    "counting": {
      "a": 8,
      "b": 9,
      "kind": "combine",
      "emoji": "🎻",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🎻",
        "b": "🎺"
      }
    }
  },
  "cmtsx18pr0078ftrhx4joj9qj": {
    "source": {
      "visual": {
        "a": 12,
        "b": 15,
        "kind": "combine",
        "emoji": "🦊"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la reserva hay 12 zorros y 15 conejos. ¿Cuántos animales hay en total?",
      "en": "There are 12 foxes and 15 rabbits in the reserve. How many animals are there in total?"
    },
    "counting": {
      "a": 12,
      "b": 15,
      "kind": "combine",
      "emoji": "🦊",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🦊",
        "b": "🐶"
      }
    },
    "prompt": {
      "es": "En el refugio hay 12 zorros y 15 perros. ¿Cuántos animales hay en total?",
      "en": "The shelter has 12 foxes and 15 dogs. How many animals are there in all?"
    }
  },
  "cmtsx18pw007cftrh3vkbxzvh": {
    "source": {
      "visual": {
        "a": 24,
        "b": 13,
        "kind": "combine",
        "emoji": "🐶"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "El veterinario atendió 24 perros en la mañana y 13 gatos en la tarde. ¿Cuántos animales atendió en total?",
      "en": "The vet treated 24 dogs in the morning and 13 cats in the afternoon. How many animals did they treat in total?"
    },
    "counting": {
      "a": 24,
      "b": 13,
      "kind": "combine",
      "emoji": "🐶",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🐶",
        "b": "🐱"
      }
    }
  },
  "cmulu2ukn01xr4crh6mw3pnfq": {
    "source": {
      "visual": {
        "a": 12,
        "b": 15,
        "kind": "combine",
        "emoji": "🐔"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En una granja hay 12 gallinas y 15 patos. ¿Cuántos animales hay en total?",
      "en": "On a farm there are 12 hens and 15 ducks. How many animals are there in total?"
    },
    "counting": {
      "a": 12,
      "b": 15,
      "kind": "combine",
      "emoji": "🐔",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🐔",
        "b": "🦆"
      }
    }
  },
  "cmulu2ul701yb4crhu8uemb9y": {
    "source": {
      "visual": {
        "a": 34,
        "b": 25,
        "kind": "combine",
        "emoji": "🦙"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el cerro hay 34 llamas y 25 alpacas. ¿Cuántos animales hay en total?",
      "en": "On the hill there are 34 llamas and 25 alpacas. How many animals are there in total?"
    },
    "counting": {
      "a": 34,
      "b": 25,
      "kind": "combine",
      "emoji": "🐑",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🐑",
        "b": "🐄"
      }
    },
    "prompt": {
      "es": "En una granja hay 34 ovejas y 25 vacas. ¿Cuántos animales hay en total?",
      "en": "A farm has 34 sheep and 25 cows. How many animals are there in all?"
    }
  },
  "cmulu2um101z54crhdwib6005": {
    "source": {
      "visual": {
        "a": 12,
        "b": 15,
        "kind": "combine",
        "emoji": "🥁"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la sala de ensayo hay 12 tambores y 15 flautas. ¿Cuántos instrumentos hay en total?",
      "en": "In the rehearsal room there are 12 drums and 15 flutes. How many instruments are there in total?"
    },
    "counting": {
      "a": 12,
      "b": 15,
      "kind": "combine",
      "emoji": "🥁",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🥁",
        "b": "🪈"
      }
    }
  },
  "cmulu2urq024n4crhqrqi5y58": {
    "source": {
      "visual": {
        "a": 34,
        "b": 25,
        "kind": "combine",
        "emoji": "🐦"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En el lago hay 34 patos y 25 gaviotas. ¿Cuántas aves hay en total?",
      "en": "At the lake there are 34 ducks and 25 seagulls. How many birds are there in total?"
    },
    "counting": {
      "a": 34,
      "b": 25,
      "kind": "combine",
      "emoji": "🦆",
      "tenFrames": true,
      "groupEmojis": {
        "a": "🦆",
        "b": "seagull"
      }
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
    "prompt": {
      "es": "Hay 9 peces en una pecera y 9 en otra. ¿Cuántos peces hay en total?",
      "en": "There are 9 fish in one tank and 9 in another. How many fish are there in all?"
    },
    "counting": {
      "a": 9,
      "b": 9,
      "kind": "combine",
      "emoji": "🐟",
      "tenFrames": true
    }
  },
  "cmulu2ult01yx4crhrtyem5c3": {
    "source": {
      "visual": {
        "a": 63,
        "b": 26,
        "kind": "combine",
        "emoji": "🐠"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En un acuario hay 63 peces de río y 26 peces de mar. ¿Cuántos peces hay en total?",
      "en": "In an aquarium there are 63 river fish and 26 sea fish. How many fish are there in total?"
    },
    "prompt": {
      "es": "Hay 63 peces en un acuario y 26 en otro. ¿Cuántos peces hay en total?",
      "en": "There are 63 fish in one aquarium and 26 in another. How many fish are there in all?"
    },
    "counting": {
      "a": 63,
      "b": 26,
      "kind": "combine",
      "emoji": "🐟",
      "tenFrames": true
    }
  },
  "cmulu2syw00gm4crh0gcx4b1f": {
    "source": {
      "visual": {
        "a": 3,
        "b": 4,
        "kind": "combine",
        "emoji": "🥟"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la fuente hay 3 empanadas de queso y 4 empanadas de pino. ¿Cuántas empanadas hay en total?",
      "en": "On the platter there are 3 cheese empanadas and 4 beef empanadas. How many empanadas are there in total?"
    },
    "prompt": {
      "es": "Hay 3 empanadas en una fuente y 4 en otra. ¿Cuántas empanadas hay en total?",
      "en": "There are 3 empanadas on one tray and 4 on another. How many empanadas are there in all?"
    },
    "counting": {
      "a": 3,
      "b": 4,
      "kind": "combine",
      "emoji": "pastry",
      "tenFrames": true
    }
  },
  "cmulu2sz600gw4crhuxvj1lqu": {
    "source": {
      "visual": {
        "a": 5,
        "b": 5,
        "kind": "combine",
        "emoji": "🥖"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Se amasaron 5 panes con semillas y 5 panes sin semillas. ¿Cuántos panes se amasaron en total?",
      "en": "5 loaves of bread with seeds and 5 loaves without seeds were baked. How many loaves were baked in total?"
    },
    "prompt": {
      "es": "Hay 5 marraquetas en una bandeja y 5 en otra. ¿Cuántas marraquetas hay en total?",
      "en": "There are 5 bread rolls on one tray and 5 on another. How many bread rolls are there in all?"
    },
    "counting": {
      "a": 5,
      "b": 5,
      "kind": "combine",
      "emoji": "marraqueta",
      "tenFrames": true
    }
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
    "prompt": {
      "es": "Hay 9 botes junto al muelle y 9 en la playa. ¿Cuántos botes hay en total?",
      "en": "There are 9 boats by the pier and 9 on the beach. How many boats are there in all?"
    },
    "counting": {
      "a": 9,
      "b": 9,
      "kind": "combine",
      "emoji": "rowboat",
      "tenFrames": true
    }
  },
  "cmulu2t3100ks4crhi4zz5gv6": {
    "source": {
      "visual": {
        "a": 6,
        "b": 8,
        "kind": "combine",
        "emoji": "🌊"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Desde la orilla cuentas 6 olas grandes y 8 olas chicas. ¿Cuántas olas contaste?",
      "en": "From the shore you count 6 big waves and 8 small waves. How many waves did you count?"
    },
    "prompt": {
      "es": "Hay 6 botes junto al muelle y 8 en la playa. ¿Cuántos botes hay en total?",
      "en": "There are 6 boats by the pier and 8 on the beach. How many boats are there in all?"
    },
    "counting": {
      "a": 6,
      "b": 8,
      "kind": "combine",
      "emoji": "rowboat",
      "tenFrames": true
    }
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
    "prompt": {
      "es": "Recoges 7 hojas en un sendero y 9 en otro. ¿Cuántas hojas recogiste?",
      "en": "You collect 7 leaves on one path and 9 on another. How many leaves did you collect?"
    },
    "counting": {
      "a": 7,
      "b": 9,
      "kind": "combine",
      "emoji": "🍃",
      "tenFrames": true
    }
  },
  "cmulu2t2w00kn4crhs8xoug9m": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🍂",
        "total": 15,
        "removed": 7
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tienes 15 hojas secas y pegas 7 en tu cuaderno de plantas. ¿Cuántas hojas te quedan?",
      "en": "You have 15 dry leaves and stick 7 in your plant notebook. How many leaves do you have left?"
    },
    "prompt": {
      "es": "Tienes 15 hojas y pegas 7 en tu cuaderno de plantas. ¿Cuántas hojas te quedan?",
      "en": "You have 15 leaves and stick 7 in your plant notebook. How many leaves do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "🍃",
      "total": 15,
      "removed": 7
    }
  },
  "cmulu2su500bc4crhem6wljx6": {
    "source": {
      "visual": {
        "a": 7,
        "b": 9,
        "kind": "combine",
        "emoji": "🧩"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Un puzle de un videojuego tiene 7 piezas rojas y 9 piezas azules. ¿Cuántas piezas tiene en total?",
      "en": "A video game puzzle has 7 red pieces and 9 blue pieces. How many pieces does it have in total?"
    },
    "prompt": {
      "es": "Un juego entrega 7 estrellas y 9 gemas. ¿Cuántos premios entrega en total?",
      "en": "A game gives you 7 stars and 9 gems. How many rewards does it give in all?"
    },
    "counting": {
      "a": 7,
      "b": 9,
      "kind": "combine",
      "emoji": "⭐",
      "tenFrames": true,
      "groupEmojis": {
        "a": "⭐",
        "b": "💎"
      }
    }
  },
  "cmulu2sre008u4crhxqhjp2an": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "⚡",
        "total": 20,
        "removed": 15
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 20 puntos de energía y usaste 15 para pasar un nivel. ¿Cuántos puntos de energía te quedan?",
      "en": "You had 20 energy points and used 15 to pass a level. How many energy points do you have left?"
    },
    "prompt": {
      "es": "Tenías 20 estrellas en un juego y usaste 15. ¿Cuántas estrellas te quedan?",
      "en": "You had 20 stars in a game and used 15. How many stars do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "⭐",
      "total": 20,
      "removed": 15
    }
  },
  "cmtsx18m9004uftrhu53md25s": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🎧",
        "total": 14,
        "removed": 6
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tenías 14 canciones en tu lista y borraste 6. ¿Cuántas canciones te quedan?",
      "en": "You had 14 songs in your playlist and deleted 6. How many songs are left?"
    },
    "prompt": {
      "es": "Tenías 14 partituras y regalaste 6. ¿Cuántas partituras te quedan?",
      "en": "You had 14 music sheets and gave away 6. How many music sheets do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "🎼",
      "total": 14,
      "removed": 6
    }
  },
  "cmtsx18ml0054ftrh1na35zf9": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🎧",
        "total": 20,
        "removed": 15
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Tu playlist tenía 20 canciones y borraste 15 que no te gustaron. ¿Cuántas canciones quedan?",
      "en": "Your playlist had 20 songs and you deleted 15 you didn't like. How many songs are left?"
    },
    "prompt": {
      "es": "Tenías 20 partituras y regalaste 15. ¿Cuántas partituras te quedan?",
      "en": "You had 20 music sheets and gave away 15. How many music sheets do you have left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "🎼",
      "total": 20,
      "removed": 15
    }
  },
  "cmulu2szf00h64crh4k10etag": {
    "source": {
      "visual": {
        "kind": "takeaway",
        "emoji": "🥖",
        "total": 10,
        "removed": 4
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la panadería del barrio había 10 marraquetas y se vendieron 4. ¿Cuántas marraquetas quedan?",
      "en": "At the neighborhood bakery there were 10 rolls and 4 were sold. How many rolls are left?"
    },
    "counting": {
      "kind": "takeaway",
      "emoji": "marraqueta",
      "total": 10,
      "removed": 4
    }
  },
  "cmulu2um501z94crhlimrpkh4": {
    "source": {
      "visual": {
        "a": 24,
        "b": 13,
        "kind": "combine",
        "emoji": "🎸"
      },
      "image": null
    },
    "originalPrompt": {
      "es": "En la caja hay 24 cuerdas de guitarra y 13 cuerdas de violín. ¿Cuántas cuerdas hay en total?",
      "en": "In the box there are 24 guitar strings and 13 violin strings. How many strings are there in total?"
    },
    "learning": {
      "kind": "arithmetic",
      "terms": [
        24,
        13
      ],
      "ops": [
        "+"
      ],
      "note": {
        "es": "Cantidad de cuerdas",
        "en": "Number of strings"
      }
    }
  },
  "cmun91ghu002ltwrhxp7xu2au": {
    "source": {
      "visual": {
        "end": null,
        "kind": "saltos",
        "legs": [
          {
            "back": false,
            "step": 10,
            "count": 7
          }
        ],
        "emoji": "🦘",
        "start": 0
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Un canguro está en el 0. Da 7 saltos hacia adelante. Cada salto es de 10. ¿En qué número queda?",
      "en": "A kangaroo is on 0. It takes 7 jumps forward. Each jump moves 10. Which number does it land on?"
    },
    "visual": {
      "end": null,
      "kind": "saltos",
      "legs": [
        {
          "back": false,
          "step": 10,
          "count": 7
        }
      ],
      "emoji": "🦊",
      "start": 0
    },
    "prompt": {
      "es": "Un zorro está en el 0. Da 7 saltos hacia adelante. Cada salto es de 10. ¿En qué número queda?",
      "en": "A fox is on 0. It takes 7 jumps forward. Each jump moves 10. Which number does it land on?"
    }
  },
  "cmun91gi2002qtwrhf17avt9g": {
    "source": {
      "visual": {
        "end": 45,
        "kind": "saltos",
        "legs": [
          {
            "back": false,
            "step": 5,
            "count": null
          }
        ],
        "emoji": "🦗",
        "start": 0
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Un grillo está en el 0. Salta hacia adelante hasta llegar justo al 45. Cada salto es de 5. ¿Cuántos saltos dio?",
      "en": "A cricket is on 0. It jumps forward until it lands exactly on 45. Each jump moves 5. How many jumps did it take?"
    },
    "visual": {
      "end": 45,
      "kind": "saltos",
      "legs": [
        {
          "back": false,
          "step": 5,
          "count": null
        }
      ],
      "emoji": "🦊",
      "start": 0
    },
    "prompt": {
      "es": "Un zorro está en el 0. Salta hacia adelante hasta llegar justo al 45. Cada salto es de 5. ¿Cuántos saltos dio?",
      "en": "A fox is on 0. It jumps forward until it lands exactly on 45. Each jump moves 5. How many jumps did it take?"
    }
  },
  "cmun91gib002vtwrhfdltsltg": {
    "source": {
      "visual": {
        "end": null,
        "kind": "saltos",
        "legs": [
          {
            "back": false,
            "step": 2,
            "count": 8
          }
        ],
        "emoji": "🦘",
        "start": 0
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Un canguro bebé parte en el 0. Da 8 saltos hacia adelante. En cada salto avanza 2 metros. ¿Cuántos metros avanza en total?",
      "en": "A baby kangaroo starts at 0. It takes 8 jumps forward. Each jump moves it 2 meters. How many meters does it move in total?"
    },
    "visual": {
      "end": null,
      "kind": "saltos",
      "legs": [
        {
          "back": false,
          "step": 2,
          "count": 8
        }
      ],
      "emoji": "🦊",
      "start": 0
    },
    "prompt": {
      "es": "Un zorro parte en el 0. Da 8 saltos hacia adelante. En cada salto avanza 2 metros. ¿Cuántos metros avanza en total?",
      "en": "A fox starts at 0. It takes 8 jumps forward. Each jump moves it 2 meters. How many meters does it move in total?"
    }
  },
  "cmun91hag003utwrhy0kxm3u6": {
    "source": {
      "visual": {
        "end": null,
        "kind": "saltos",
        "legs": [
          {
            "back": false,
            "step": 6,
            "count": 5
          }
        ],
        "emoji": "🦘",
        "start": 0
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Un canguro está en el 0. Da 5 saltos hacia adelante. Cada salto es de 6. ¿En qué número queda?",
      "en": "A kangaroo is on 0. It takes 5 jumps forward. Each jump moves 6. Which number does it land on?"
    },
    "visual": {
      "end": null,
      "kind": "saltos",
      "legs": [
        {
          "back": false,
          "step": 6,
          "count": 5
        }
      ],
      "emoji": "🦊",
      "start": 0
    },
    "prompt": {
      "es": "Un zorro está en el 0. Da 5 saltos hacia adelante. Cada salto es de 6. ¿En qué número queda?",
      "en": "A fox is on 0. It takes 5 jumps forward. Each jump moves 6. Which number does it land on?"
    }
  },
  "cmun91hal003ztwrh33hswigd": {
    "source": {
      "visual": {
        "end": 56,
        "kind": "saltos",
        "legs": [
          {
            "back": false,
            "step": 8,
            "count": null
          }
        ],
        "emoji": "🦗",
        "start": 0
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Un grillo está en el 0. Salta hacia adelante hasta llegar justo al 56. Cada salto es de 8. ¿Cuántos saltos dio?",
      "en": "A cricket is on 0. It jumps forward until it lands exactly on 56. Each jump moves 8. How many jumps did it take?"
    },
    "visual": {
      "end": 56,
      "kind": "saltos",
      "legs": [
        {
          "back": false,
          "step": 8,
          "count": null
        }
      ],
      "emoji": "🦊",
      "start": 0
    },
    "prompt": {
      "es": "Un zorro está en el 0. Salta hacia adelante hasta llegar justo al 56. Cada salto es de 8. ¿Cuántos saltos dio?",
      "en": "A fox is on 0. It jumps forward until it lands exactly on 56. Each jump moves 8. How many jumps did it take?"
    }
  },
  "cmun91he1004etwrh28sznaef": {
    "source": {
      "visual": {
        "end": 0,
        "kind": "saltos",
        "legs": [
          {
            "back": true,
            "step": null,
            "count": 9
          }
        ],
        "emoji": "🐸",
        "start": 63
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Un sapo está en el 63. Da 9 saltos hacia atrás, todos del mismo tamaño, y llega justo al 0. ¿De cuánto es cada salto?",
      "en": "A frog is on 63. It takes 9 jumps back, all the same size, and lands exactly on 0. How big is each jump?"
    },
    "visual": {
      "end": 0,
      "kind": "saltos",
      "legs": [
        {
          "back": true,
          "step": null,
          "count": 9
        }
      ],
      "emoji": "🦊",
      "start": 63
    },
    "prompt": {
      "es": "Un zorro está en el 63. Da 9 saltos hacia atrás, todos del mismo tamaño, y llega justo al 0. ¿De cuánto es cada salto?",
      "en": "A fox is on 63. It takes 9 jumps back, all the same size, and lands exactly on 0. How big is each jump?"
    }
  },
  "cmvjh3nv1004ea6rhvj2cgttf": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "Rodrigo dobla una hoja en 2 partes iguales y después dobla cada parte otra vez por la mitad. ¿En cuántas partes iguales quedó la hoja y qué fracción es cada parte?",
      "en": "Rodrigo folds a sheet into 2 equal parts, then folds each part in half again. How many equal parts does the sheet have now, and what fraction is each part?"
    },
    "learning": {
      "kind": "fractionFigures",
      "figures": [
        {
          "num": 1,
          "den": 2,
          "label": {
            "es": "Primer doblez",
            "en": "First fold"
          }
        },
        {
          "num": 1,
          "den": 4,
          "label": {
            "es": "Segundo doblez",
            "en": "Second fold"
          }
        }
      ]
    }
  },
  "cmulu2uwm02984crhqpwugetx": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2uwm02984crhqpwugetx__grouped.png",
        "es": "/exercise-images/2b__cmulu2uwm02984crhqpwugetx__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Sofía tiene 4 bolsas con 10 conchitas cada una y 6 conchitas sueltas. ¿Cuántas conchitas tiene en total?",
      "en": "Sofía has 4 bags with 10 shells each and 6 loose shells. How many shells does she have in total?"
    },
    "learning": {
      "kind": "arithmetic",
      "terms": [
        10,
        4,
        6
      ],
      "ops": [
        "×",
        "+"
      ],
      "object": "🐚"
    }
  },
  "cmulu2v4o02ha4crh3sr5h10s": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v4o02ha4crh3sr5h10s__grouped.png",
        "es": "/exercise-images/2b__cmulu2v4o02ha4crh3sr5h10s__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Hoy recoges 8 conchitas y mañana quieres recoger el doble. ¿Cuántas conchitas serán mañana?",
      "en": "Today you collect 8 shells and tomorrow you want to collect double. How many shells will that be tomorrow?"
    },
    "learning": {
      "kind": "arithmetic",
      "terms": [
        8,
        2
      ],
      "ops": [
        "×"
      ],
      "object": "🐚"
    }
  },
  "cmulu2wb803mo4crhbfxottjk": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "Cada bandeja lleva 6 muffins. ¿Cuántos muffins hay en 9 bandejas?",
      "en": "Each tray holds 6 muffins. How many muffins are there on 9 trays?"
    },
    "prompt": {
      "es": "Hay 9 bandejas con 6 cupcakes cada una. ¿Cuántos cupcakes hay en total?",
      "en": "There are 9 trays with 6 cupcakes on each. How many cupcakes are there in all?"
    }
  },
  "cmvjiu5tt002qaqrhb4jov8jd": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "En un grupo de 6 niños, 1/3 usa lentes. ¿Cuántos niños usan lentes?",
      "en": "In a group of 6 children, 1/3 wear glasses. How many children wear glasses?"
    },
    "aid": {
      "kind": "fractionSet",
      "total": 6,
      "num": 1,
      "den": 3,
      "object": "person"
    }
  },
  "cmvjiu62u003uaqrh2ar154t7": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "Un álbum tiene 12 láminas y Diego ya pegó 3/4 de ellas. ¿Cuántas láminas pegó?",
      "en": "An album has 12 stickers and Diego has already stuck in 3/4 of them. How many stickers did he stick in?"
    },
    "aid": {
      "kind": "fractionSet",
      "total": 12,
      "num": 3,
      "den": 4,
      "object": "sticker"
    }
  },
  "cmvhazyh600089lrhlaqe4cey": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmvhazyh600089lrhlaqe4cey__barras.png",
        "es": "/exercise-images/4b__cmvhazyh600089lrhlaqe4cey__barras.png"
      }
    },
    "originalPrompt": {
      "es": "En una fiesta hay 12 globos y 1/3 de ellos son rojos. ¿Cuántos globos rojos hay?",
      "en": "There are 12 balloons at a party, and 1/3 of them are red. How many balloons are red?"
    },
    "aid": {
      "kind": "fractionSet",
      "total": 12,
      "num": 1,
      "den": 3,
      "object": "🎈"
    },
    "prompt": {
      "es": "En una fiesta hay 12 globos y se regala 1/3 de ellos. ¿Cuántos globos se regalan?",
      "en": "At a party there are 12 balloons and 1/3 of them are given away. How many balloons are given away?"
    },
    "preferReviewedSteps": true
  },
  "cmvjj4ty8003uicrhp0aqjryt": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "De 20 estudiantes, 15 llevaron colación. ¿Qué fracción del curso llevó colación? Escríbela simplificada.",
      "en": "Of 20 students, 15 brought a snack. What fraction of the class brought a snack? Write it simplified."
    },
    "aid": {
      "kind": "fractionSet",
      "total": 20,
      "num": 3,
      "den": 4,
      "object": "person"
    }
  },
  "cmvjiu60d003kaqrh2x1qvzvg": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "En una recta de 0 a 1 dividida en 10 saltos iguales, ¿cuántos saltos hay desde el 0 hasta 7/10?",
      "en": "On a number line from 0 to 1 split into 10 equal jumps, how many jumps are there from 0 to 7/10?"
    },
    "aid": {
      "kind": "fractionLine",
      "num": 7,
      "den": 10,
      "start": 0,
      "end": 1
    }
  },
  "cmvjiu66b0049aqrhpu108muu": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "¿Entre qué números está 3/8 en la recta numérica?",
      "en": "Between which numbers is 3/8 on the number line?"
    },
    "aid": {
      "kind": "fractionLine",
      "num": 3,
      "den": 8,
      "start": 0,
      "end": 1
    }
  },
  "cmvjjdwqz002wnirh6gezc2uq": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "¿Entre qué números enteros está 11/4 en la recta numérica?",
      "en": "Between which whole numbers is 11/4 on the number line?"
    },
    "aid": {
      "kind": "fractionLine",
      "num": 11,
      "den": 4,
      "start": 2,
      "end": 3
    }
  },
  "cmvjjdx290045nirh7o5arda8": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "¿Qué número mixto está justo en la mitad entre 2 y 3 en la recta numérica?",
      "en": "Which mixed number is exactly halfway between 2 and 3 on the number line?"
    },
    "aid": {
      "kind": "fractionLine",
      "num": 5,
      "den": 2,
      "start": 2,
      "end": 3
    }
  },
  "cmulu2v2v02f74crhw1l1oxk6": {
    "source": {
      "visual": {
        "op": "×",
        "kind": "bloques",
        "story": {
          "mode": "groups",
          "label": {
            "en": "7 trays of 10 = ?",
            "es": "7 bandejas de 10 empanadas = ?"
          }
        },
        "terms": [
          10,
          7
        ],
        "repeat": true
      },
      "image": null
    },
    "originalPrompt": {
      "es": "Hay 7 bandejas con 10 empanadas cada una. ¿Cuántas empanadas hay en total?",
      "en": "There are 7 trays with 10 empanadas on each. How many empanadas are there in total?"
    },
    "preferReviewedSteps": true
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
    "preferReviewedSteps": true
  },
  "cmulu2uxq029s4crhn90ags8a": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2uxq029s4crhn90ags8a__grouped.png",
        "es": "/exercise-images/2b__cmulu2uxq029s4crhn90ags8a__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada jugador lleva 2 botines. ¿Cuántos botines hay para 7 jugadores?",
      "en": "Each player wears 2 soccer cleats. How many cleats are there for 7 players?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2uz202bb4crhf09k9z96": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2uz202bb4crhf09k9z96__grouped.png",
        "es": "/exercise-images/2b__cmulu2uz202bb4crhf09k9z96__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada pato tiene 2 patas. ¿Cuántas patas hay en 7 patos?",
      "en": "Each duck has 2 legs. How many legs are there in 7 ducks?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2uzv02ca4crhk1zac3na": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2uzv02ca4crhk1zac3na__grouped.png",
        "es": "/exercise-images/2b__cmulu2uzv02ca4crhk1zac3na__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada tambor se toca con 2 baquetas. ¿Cuántas baquetas se necesitan para 7 tambores?",
      "en": "Each drum is played with 2 drumsticks. How many drumsticks are needed for 7 drums?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v0m02d44crhrvs3hlji": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v0m02d44crhrvs3hlji__grouped.png",
        "es": "/exercise-images/2b__cmulu2v0m02d44crhrvs3hlji__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada control de juego usa 2 pilas. ¿Cuántas pilas se necesitan para 7 controles?",
      "en": "Each game controller uses 2 batteries. How many batteries are needed for 7 controllers?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v1302dj4crh2936qga9": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v1302dj4crh2936qga9__grouped.png",
        "es": "/exercise-images/2b__cmulu2v1302dj4crh2936qga9__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada astronauta lleva 2 guantes. ¿Cuántos guantes hay en 7 astronautas?",
      "en": "Each astronaut wears 2 gloves. How many gloves are there on 7 astronauts?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v1z02e84crhfp02mk6o": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v1z02e84crhfp02mk6o__grouped.png",
        "es": "/exercise-images/2b__cmulu2v1z02e84crhfp02mk6o__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada nido tiene 2 huevos. ¿Cuántos huevos hay en 7 nidos?",
      "en": "Each nest has 2 eggs. How many eggs are there in 7 nests?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v3402fh4crhpoa8413k": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v3402fh4crhpoa8413k__grouped.png",
        "es": "/exercise-images/2b__cmulu2v3402fh4crhpoa8413k__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada galleta lleva 2 chispas de chocolate. ¿Cuántas chispas hay en 7 galletas?",
      "en": "Each cookie has 2 chocolate chips. How many chips are there in 7 cookies?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v4b02gv4crh7xun9sxg": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v4b02gv4crh7xun9sxg__grouped.png",
        "es": "/exercise-images/2b__cmulu2v4b02gv4crh7xun9sxg__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada ave tiene 2 patas. ¿Cuántas patas hay en 7 aves?",
      "en": "Each bird has 2 legs. How many legs are there in 7 birds?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2uxt029x4crh59rhp8ye": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "Cada equipo de baby fútbol usa 5 camisetas. ¿Cuántas camisetas usan 6 equipos?",
      "en": "Each small-sided soccer team uses 5 jerseys. How many jerseys do 6 teams use?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2uz602bg4crhuxa1iwrk": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2uz602bg4crhuxa1iwrk__grouped.png",
        "es": "/exercise-images/2b__cmulu2uz602bg4crhuxa1iwrk__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un cuidador le da 5 zanahorias a cada conejo. ¿Cuántas zanahorias necesita para 6 conejos?",
      "en": "A keeper gives 5 carrots to each rabbit. How many carrots does he need for 6 rabbits?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v0102cf4crh8vcbhyht": {
    "source": {
      "visual": null,
      "image": null
    },
    "originalPrompt": {
      "es": "En una banda, cada fila tiene 5 tambores. ¿Cuántos tambores hay en 6 filas?",
      "en": "In a marching band, each row has 5 drums. How many drums are there in 6 rows?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v2202ed4crhxpjou38f": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v2202ed4crhxpjou38f__grouped.png",
        "es": "/exercise-images/2b__cmulu2v2202ed4crhxpjou38f__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada caja trae 5 dinosaurios de juguete. ¿Cuántos dinosaurios hay en 6 cajas?",
      "en": "Each box comes with 5 toy dinosaurs. How many dinosaurs are there in 6 boxes?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v4f02h04crhz5z98o5z": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v4f02h04crhz5z98o5z__grouped.png",
        "es": "/exercise-images/2b__cmulu2v4f02h04crhz5z98o5z__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada flor de un jardín tiene 5 pétalos. ¿Cuántos pétalos hay en 6 flores?",
      "en": "Each flower in a garden has 5 petals. How many petals are there in 6 flowers?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v5q02ij4crh1e0x9hfx": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v5q02ij4crh1e0x9hfx__grouped.png",
        "es": "/exercise-images/2b__cmulu2v5q02ij4crh1e0x9hfx__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada tren tiene 5 vagones. ¿Cuántos vagones hay en 6 trenes?",
      "en": "Each train has 5 cars. How many cars are there in 6 trains?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2uxy02a24crhp7wlkiw3": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2uxy02a24crhp7wlkiw3__grouped.png",
        "es": "/exercise-images/2b__cmulu2uxy02a24crhp7wlkiw3__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un sobre trae 10 tarjetas de jugadores. ¿Cuántas tarjetas hay en 4 sobres?",
      "en": "One pack has 10 player cards. How many cards are there in 4 packs?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2uz902bl4crhykab19oy": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2uz902bl4crhykab19oy__grouped.png",
        "es": "/exercise-images/2b__cmulu2uz902bl4crhykab19oy__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada caja de galletas para perros trae 10 galletas. ¿Cuántas galletas hay en 4 cajas?",
      "en": "Each box of dog biscuits has 10 biscuits. How many biscuits are there in 4 boxes?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v0602ck4crhf53usb70": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v0602ck4crhf53usb70__grouped.png",
        "es": "/exercise-images/2b__cmulu2v0602ck4crhf53usb70__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Cada caja trae 10 púas de guitarra. ¿Cuántas púas hay en 4 cajas?",
      "en": "Each box has 10 guitar picks. How many picks are there in 4 boxes?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v0r02d94crhia2kw4oo": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v0r02d94crhia2kw4oo__grouped.png",
        "es": "/exercise-images/2b__cmulu2v0r02d94crhia2kw4oo__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un nivel da 10 monedas por completarlo. ¿Cuántas monedas juntas al completar 4 niveles?",
      "en": "A level gives 10 coins for completing it. How many coins do you get for completing 4 levels?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v1802do4crh7pam9phz": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v1802do4crh7pam9phz__grouped.png",
        "es": "/exercise-images/2b__cmulu2v1802do4crh7pam9phz__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Una caja de la nave trae 10 tubos de comida espacial. ¿Cuántos tubos hay en 4 cajas?",
      "en": "One box on the ship holds 10 tubes of space food. How many tubes are there in 4 boxes?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v2702ei4crh8dh0aypc": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v2702ei4crh8dh0aypc__grouped.png",
        "es": "/exercise-images/2b__cmulu2v2702ei4crh8dh0aypc__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un paquete trae 10 cartas de dinosaurios. ¿Cuántas cartas hay en 4 paquetes?",
      "en": "One pack comes with 10 dinosaur cards. How many cards are there in 4 packs?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v3702fm4crhfegkusnp": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v3702fm4crhfegkusnp__grouped.png",
        "es": "/exercise-images/2b__cmulu2v3702fm4crhfegkusnp__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un paquete trae 10 galletas. ¿Cuántas galletas hay en 4 paquetes?",
      "en": "One package has 10 cookies. How many cookies are there in 4 packages?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v4k02h54crhb7kqntzv": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v4k02h54crhb7kqntzv__grouped.png",
        "es": "/exercise-images/2b__cmulu2v4k02h54crhb7kqntzv__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un paquete trae 10 semillas. ¿Cuántas semillas hay en 4 paquetes?",
      "en": "A packet has 10 seeds. How many seeds are there in 4 packets?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v5402hu4crhf4ypycrs": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v5402hu4crhf4ypycrs__grouped.png",
        "es": "/exercise-images/2b__cmulu2v5402hu4crhf4ypycrs__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un paquete trae 10 conos de entrenamiento. ¿Cuántos conos hay en 4 paquetes?",
      "en": "A pack has 10 training cones. How many cones are there in 4 packs?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v5v02io4crhmnqjkokw": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v5v02io4crhmnqjkokw__grouped.png",
        "es": "/exercise-images/2b__cmulu2v5v02io4crhmnqjkokw__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Una caja trae 10 autitos de juguete. ¿Cuántos autitos hay en 4 cajas?",
      "en": "One box comes with 10 toy cars. How many cars are there in 4 boxes?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2uyc02ah4crhglcun9ar": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2uyc02ah4crhglcun9ar__grouped.png",
        "es": "/exercise-images/2b__cmulu2uyc02ah4crhglcun9ar__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Camila tiene 3 mallas con 5 balones cada una y presta 4 balones a otro equipo. ¿Cuántos balones le quedan?",
      "en": "Camila has 3 net bags with 5 balls each and lends 4 balls to another team. How many balls does she have left?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2uzi02bv4crhztcu1mmm": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2uzi02bv4crhztcu1mmm__grouped.png",
        "es": "/exercise-images/2b__cmulu2uzi02bv4crhztcu1mmm__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Camila tiene 3 bolsas con 5 zanahorias cada una y le da 4 zanahorias a su caballo. ¿Cuántas zanahorias le quedan?",
      "en": "Camila has 3 bags with 5 carrots each and gives 4 carrots to her horse. How many carrots does she have left?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v0e02cu4crhq4xnheil": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v0e02cu4crhq4xnheil__grouped.png",
        "es": "/exercise-images/2b__cmulu2v0e02cu4crhq4xnheil__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Camila tiene 3 cajas con 5 maracas cada una y presta 4 maracas a otro curso. ¿Cuántas maracas le quedan?",
      "en": "Camila has 3 boxes with 5 maracas each and lends 4 maracas to another class. How many maracas does she have left?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v0u02de4crhuvcu10pu": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v0u02de4crhuvcu10pu__grouped.png",
        "es": "/exercise-images/2b__cmulu2v0u02de4crhuvcu10pu__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Camila tiene 3 mapas con 5 gemas escondidas cada uno y ya usó 4 gemas para abrir una puerta. ¿Cuántas gemas le quedan?",
      "en": "Camila has 3 maps with 5 hidden gems each and already used 4 gems to open a door. How many gems does she have left?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v1q02dy4crhfiefhspf": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v1q02dy4crhfiefhspf__grouped.png",
        "es": "/exercise-images/2b__cmulu2v1q02dy4crhfiefhspf__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Camila tiene 3 cajas con 5 estrellas de papel cada una y regala 4 estrellas. ¿Cuántas estrellas le quedan?",
      "en": "Camila has 3 boxes with 5 paper stars each and gives away 4 stars. How many stars does she have left?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v2c02en4crhu2zc0kqd": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v2c02en4crhu2zc0kqd__grouped.png",
        "es": "/exercise-images/2b__cmulu2v2c02en4crhu2zc0kqd__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Camila tiene 3 bolsas con 5 dinosaurios de juguete cada una y regala 4 dinosaurios. ¿Cuántos dinosaurios le quedan?",
      "en": "Camila has 3 bags with 5 toy dinosaurs each and gives away 4 dinosaurs. How many dinosaurs does she have left?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v3l02g14crhu704dply": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v3l02g14crhu704dply__grouped.png",
        "es": "/exercise-images/2b__cmulu2v3l02g14crhu704dply__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Camila tiene 3 bolsas con 5 galletas cada una y regala 4 galletas. ¿Cuántas galletas le quedan?",
      "en": "Camila has 3 bags with 5 cookies each and gives away 4 cookies. How many cookies does she have left?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v4t02hf4crhqp82pl98": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v4t02hf4crhqp82pl98__grouped.png",
        "es": "/exercise-images/2b__cmulu2v4t02hf4crhqp82pl98__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Camila tiene 3 bolsas con 5 semillas cada una y planta 4 semillas. ¿Cuántas semillas le quedan?",
      "en": "Camila has 3 bags with 5 seeds each and plants 4 seeds. How many seeds does she have left?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v5d02i44crhc756apgs": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v5d02i44crhc756apgs__grouped.png",
        "es": "/exercise-images/2b__cmulu2v5d02i44crhc756apgs__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Camila tiene 3 bolsas con 5 pelotas de tenis de mesa cada una y presta 4 pelotas a un compañero. ¿Cuántas pelotas le quedan?",
      "en": "Camila has 3 bags with 5 table tennis balls each and lends 4 balls to a classmate. How many balls does she have left?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v6202iy4crherk7k83m": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v6202iy4crherk7k83m__grouped.png",
        "es": "/exercise-images/2b__cmulu2v6202iy4crherk7k83m__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Camila tiene 3 cajas con 5 autitos cada una y regala 4 autitos. ¿Cuántos autitos le quedan?",
      "en": "Camila has 3 boxes with 5 toy cars in each one and gives away 4 cars. How many cars does she have left?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2uzn02c04crhn8ne1131": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2uzn02c04crhn8ne1131__grouped.png",
        "es": "/exercise-images/2b__cmulu2uzn02c04crhn8ne1131__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "En una granja hay 8 corrales y en cada uno hay 2 cabras. También hay 3 cabras en el pasto. ¿Cuántas cabras hay en total?",
      "en": "On a farm there are 8 pens and each one has 2 goats. There are also 3 goats on the grass. How many goats are there in total?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2v3q02g64crh0ds912yf": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/2b__cmulu2v3q02g64crh0ds912yf__grouped.png",
        "es": "/exercise-images/2b__cmulu2v3q02g64crh0ds912yf__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "En la feria hay 8 bandejas y en cada una hay 2 tortas. También hay 3 tortas sobre el mostrador. ¿Cuántas tortas hay en total?",
      "en": "At the fair there are 8 trays with 2 cakes on each. There are also 3 cakes on the counter. How many cakes are there in total?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2w8x03k64crh1o9fpwh4": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/3b__cmulu2w8x03k64crh1o9fpwh4__grouped.png",
        "es": "/exercise-images/3b__cmulu2w8x03k64crh1o9fpwh4__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un álbum de fútbol tiene 9 páginas con espacio para 6 láminas cada una. Ya tienes 20 láminas pegadas. ¿Cuántas láminas faltan por pegar?",
      "en": "A soccer sticker album has 9 pages with room for 6 stickers each. You already have 20 stickers stuck in. How many stickers are left to stick in?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2w9o03l04crhq3vzpf1p": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/3b__cmulu2w9o03l04crhq3vzpf1p__grouped.png",
        "es": "/exercise-images/3b__cmulu2w9o03l04crhq3vzpf1p__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un cancionero tiene 9 páginas con 6 canciones cada una, todas llenas. Ya ensayaste 20 canciones. ¿Cuántas canciones te faltan por ensayar?",
      "en": "A songbook has 9 pages with 6 songs on each one, all full. You have already rehearsed 20 songs. How many songs are left to rehearse?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2wa203lf4crhsiz0r8lk": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/3b__cmulu2wa203lf4crhsiz0r8lk__grouped.png",
        "es": "/exercise-images/3b__cmulu2wa203lf4crhsiz0r8lk__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un juego tiene 9 niveles con 6 monedas escondidas cada uno, todas por encontrar. Ya encontraste 20 monedas. ¿Cuántas monedas faltan por encontrar?",
      "en": "A game has 9 levels with 6 hidden coins each, all to be found. You have already found 20 coins. How many coins are left to find?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2wag03lu4crhl5t1q8fd": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/3b__cmulu2wag03lu4crhl5t1q8fd__grouped.png",
        "es": "/exercise-images/3b__cmulu2wag03lu4crhl5t1q8fd__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un álbum del espacio tiene 9 páginas con 6 láminas cada una, todas llenas. Ya tienes 20 láminas pegadas. ¿Cuántas láminas faltan por pegar?",
      "en": "A space album has 9 pages with 6 cards on each one, all full. You have already stuck in 20 cards. How many cards are left to stick in?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2was03m94crhkw4kdvyv": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/3b__cmulu2was03m94crhkw4kdvyv__grouped.png",
        "es": "/exercise-images/3b__cmulu2was03m94crhkw4kdvyv__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un álbum de dinosaurios tiene 9 páginas con 6 láminas cada una, todas llenas. Ya tienes 20 láminas pegadas. ¿Cuántas láminas faltan por pegar?",
      "en": "A dinosaur album has 9 pages with 6 stickers each, all full. You have already stuck in 20 stickers. How many stickers are left to stick in?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2wbm03n34crhio7lx3ij": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/3b__cmulu2wbm03n34crhio7lx3ij__grouped.png",
        "es": "/exercise-images/3b__cmulu2wbm03n34crhio7lx3ij__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Una bandeja tiene 9 filas con 6 cupcakes cada una, todas llenas. Ya hay 20 cupcakes decorados. ¿Cuántos cupcakes faltan por decorar?",
      "en": "A tray has 9 rows with 6 cupcakes each, all full. 20 cupcakes are already decorated. How many cupcakes are left to decorate?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2wck03o24crhzlqi9193": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/3b__cmulu2wck03o24crhzlqi9193__grouped.png",
        "es": "/exercise-images/3b__cmulu2wck03o24crhzlqi9193__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un cuaderno de hojas secas tiene 9 páginas con 6 espacios cada una, todas para llenar. Ya pegaste 20 hojas. ¿Cuántas hojas faltan por pegar?",
      "en": "A notebook for dry leaves has 9 pages with 6 spaces on each one, all to be filled. You have already stuck in 20 leaves. How many leaves are left to stick in?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2wcx03oh4crhsxewvk37": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/3b__cmulu2wcx03oh4crhsxewvk37__grouped.png",
        "es": "/exercise-images/3b__cmulu2wcx03oh4crhsxewvk37__grouped.png"
      }
    },
    "originalPrompt": {
      "es": "Un álbum de láminas deportivas tiene 9 páginas con 6 láminas cada una, todas llenas. Ya tienes 20 láminas pegadas. ¿Cuántas láminas faltan por pegar?",
      "en": "A sports sticker album has 9 pages with 6 stickers each, all full. You have already stuck in 20 stickers. How many stickers are left to stick in?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xnj04y64crhnobepfv9": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xnj04y64crhnobepfv9__sharing.png",
        "es": "/exercise-images/4b__cmulu2xnj04y64crhnobepfv9__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Repartes 50 láminas repetidas de fútbol en partes iguales entre 6 amigos. ¿Cuántas láminas sobran?",
      "en": "You share 50 duplicate soccer stickers equally among 6 friends. How many stickers are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xo704yv4crhoamjtwfd": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xo704yv4crhoamjtwfd__sharing.png",
        "es": "/exercise-images/4b__cmulu2xo704yv4crhoamjtwfd__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Repartes 50 púas de guitarra en partes iguales entre 6 amigos. ¿Cuántas púas sobran?",
      "en": "You share 50 guitar picks equally among 6 friends. How many picks are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xox04zp4crhaf9zmtws": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xox04zp4crhaf9zmtws__sharing.png",
        "es": "/exercise-images/4b__cmulu2xox04zp4crhaf9zmtws__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Repartes 50 estrellas de papel en partes iguales entre 6 amigos. ¿Cuántas estrellas sobran?",
      "en": "You share 50 paper stars equally among 6 friends. How many stars are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xpa05044crh5zynr30e": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xpa05044crh5zynr30e__sharing.png",
        "es": "/exercise-images/4b__cmulu2xpa05044crh5zynr30e__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Repartes 50 láminas de dinosaurios en partes iguales entre 6 amigos. ¿Cuántas láminas sobran?",
      "en": "You share 50 dinosaur stickers equally among 6 friends. How many stickers are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xq805184crhhxyspva4": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xq805184crhhxyspva4__sharing.png",
        "es": "/exercise-images/4b__cmulu2xq805184crhhxyspva4__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Repartes 50 cupcakes en partes iguales entre 6 amigos. ¿Cuántos cupcakes sobran?",
      "en": "You share 50 cupcakes equally among 6 friends. How many cupcakes are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xr8052c4crhw5fnuhiq": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xr8052c4crhw5fnuhiq__sharing.png",
        "es": "/exercise-images/4b__cmulu2xr8052c4crhw5fnuhiq__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Repartes 50 semillas en partes iguales entre 6 amigos. ¿Cuántas semillas sobran?",
      "en": "You share 50 seeds equally among 6 friends. How many seeds are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xrm052r4crh3mmu9hc7": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xrm052r4crh3mmu9hc7__sharing.png",
        "es": "/exercise-images/4b__cmulu2xrm052r4crh3mmu9hc7__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Repartes 50 botellas de agua en partes iguales entre 6 equipos. ¿Cuántas botellas sobran?",
      "en": "You share 50 water bottles equally among 6 teams. How many bottles are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xry05364crhhg5xy3kl": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xry05364crhhg5xy3kl__sharing.png",
        "es": "/exercise-images/4b__cmulu2xry05364crhhg5xy3kl__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Repartes 50 autitos de juguete en partes iguales entre 6 amigos. ¿Cuántos autitos sobran?",
      "en": "You share 50 toy cars equally among 6 friends. How many cars are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2yl205v34crht8v1mrle": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/5b__cmulu2yl205v34crht8v1mrle__sharing.png",
        "es": "/exercise-images/5b__cmulu2yl205v34crht8v1mrle__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Se reparten 350 conos de entrenamiento en partes iguales entre 8 clubes. ¿Cuántos conos sobran?",
      "en": "350 training cones are shared equally among 8 clubs. How many cones are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2ylg05vi4crhzg2rbzrc": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/5b__cmulu2ylg05vi4crhzg2rbzrc__sharing.png",
        "es": "/exercise-images/5b__cmulu2ylg05vi4crhzg2rbzrc__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Se reparten 350 kilos de alimento en partes iguales entre 8 corrales. ¿Cuántos kilos sobran?",
      "en": "350 kilograms of food are shared equally among 8 pens. How many kilograms are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2yls05vx4crhxe9jsvha": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/5b__cmulu2yls05vx4crhxe9jsvha__sharing.png",
        "es": "/exercise-images/5b__cmulu2yls05vx4crhxe9jsvha__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Se reparten 350 púas de guitarra en partes iguales entre 8 cursos. ¿Cuántas púas sobran?",
      "en": "350 guitar picks are shared equally among 8 classes. How many picks are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2ymk05wr4crhd339rqs5": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/5b__cmulu2ymk05wr4crhd339rqs5__sharing.png",
        "es": "/exercise-images/5b__cmulu2ymk05wr4crhd339rqs5__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Se reparten 350 mapas de estrellas en partes iguales entre 8 cursos. ¿Cuántos mapas sobran?",
      "en": "350 star maps are shared equally among 8 classes. How many maps are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2ymw05x64crhoftlju0i": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/5b__cmulu2ymw05x64crhoftlju0i__sharing.png",
        "es": "/exercise-images/5b__cmulu2ymw05x64crhoftlju0i__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Se reparten 350 láminas de dinosaurios en partes iguales entre 8 cursos. ¿Cuántas láminas sobran?",
      "en": "350 dinosaur stickers are shared equally among 8 classes. How many stickers are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2yo805yp4crh25lz9x7l": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/5b__cmulu2yo805yp4crh25lz9x7l__sharing.png",
        "es": "/exercise-images/5b__cmulu2yo805yp4crh25lz9x7l__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Se reparten 350 galletas en partes iguales entre 8 cursos para la feria. ¿Cuántas galletas sobran?",
      "en": "350 cookies are shared equally among 8 classes for the fair. How many cookies are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2ypb05zt4crhp66rn004": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/5b__cmulu2ypb05zt4crhp66rn004__sharing.png",
        "es": "/exercise-images/5b__cmulu2ypb05zt4crhp66rn004__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Se reparten 350 plantines en partes iguales entre 8 colegios. ¿Cuántos plantines sobran?",
      "en": "350 seedlings are shared equally among 8 schools. How many seedlings are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2ypy06084crhusec2rqx": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/5b__cmulu2ypy06084crhusec2rqx__sharing.png",
        "es": "/exercise-images/5b__cmulu2ypy06084crhusec2rqx__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Se reparten 350 cintas de gimnasia en partes iguales entre 8 cursos. ¿Cuántas cintas sobran?",
      "en": "350 gymnastics ribbons are shared equally among 8 classes. How many ribbons are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2yqd060n4crh8aoqix2i": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/5b__cmulu2yqd060n4crh8aoqix2i__sharing.png",
        "es": "/exercise-images/5b__cmulu2yqd060n4crh8aoqix2i__sharing.png"
      }
    },
    "originalPrompt": {
      "es": "Se reparten 350 pasajeros en partes iguales entre 8 buses. ¿Cuántos pasajeros sobran?",
      "en": "350 passengers are shared equally among 8 buses. How many passengers are left over?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xep04pk4crhi6nbubtt": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xep04pk4crhi6nbubtt__components.png",
        "es": "/exercise-images/4b__cmulu2xep04pk4crhi6nbubtt__components.png"
      }
    },
    "originalPrompt": {
      "es": "Un club tiene 2.450 socios. Cada mes se inscriben 100 socios nuevos durante 3 meses. ¿Cuántos socios tiene ahora?",
      "en": "A club has 2,450 members. Every month 100 new members sign up for 3 months. How many members does it have now?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xex04pu4crhr4f2ow1u": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xex04pu4crhr4f2ow1u__components.png",
        "es": "/exercise-images/4b__cmulu2xex04pu4crhr4f2ow1u__components.png"
      }
    },
    "originalPrompt": {
      "es": "Un zoológico recibió 2.450 visitantes hasta ayer. En cada uno de los siguientes 3 días llegan 100 visitantes más. ¿Cuántos visitantes ha recibido en total?",
      "en": "A zoo received 2,450 visitors up to yesterday. On each of the next 3 days, 100 more visitors come. How many visitors has it received in total?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xf904q94crh5xj2tuxk": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xf904q94crh5xj2tuxk__components.png",
        "es": "/exercise-images/4b__cmulu2xf904q94crh5xj2tuxk__components.png"
      }
    },
    "originalPrompt": {
      "es": "Diego tiene 2.450 puntos en un juego de ritmo. Gana 100 puntos por cada canción que completa y completa 3 canciones. ¿Cuántos puntos tiene ahora?",
      "en": "Diego has 2,450 points in a rhythm game. He earns 100 points for each song he completes and he completes 3 songs. How many points does he have now?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xfs04qt4crh141gou8e": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xfs04qt4crh141gou8e__components.png",
        "es": "/exercise-images/4b__cmulu2xfs04qt4crh141gou8e__components.png"
      }
    },
    "originalPrompt": {
      "es": "Diego tiene 2.450 puntos en un juego. Gana 100 puntos por cada misión que completa y completa 3 misiones. ¿Cuántos puntos tiene ahora?",
      "en": "Diego has 2,450 points in a game. He earns 100 points for each mission he completes and he completes 3 missions. How many points does he have now?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xgl04rd4crhcbc2po4p": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xgl04rd4crhcbc2po4p__components.png",
        "es": "/exercise-images/4b__cmulu2xgl04rd4crhcbc2po4p__components.png"
      }
    },
    "originalPrompt": {
      "es": "Diego tiene 2.450 puntos en un videojuego de naves espaciales. Gana 100 puntos por cada misión que completa y completa 3 misiones. ¿Cuántos puntos tiene ahora?",
      "en": "Diego has 2,450 points in a spaceship video game. He earns 100 points for each mission he completes and he completes 3 missions. How many points does he have now?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xhb04s74crh5eijdrip": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xhb04s74crh5eijdrip__components.png",
        "es": "/exercise-images/4b__cmulu2xhb04s74crh5eijdrip__components.png"
      }
    },
    "originalPrompt": {
      "es": "Un huerto comunitario tiene 2.450 semillas en bodega. Recibe 100 semillas por cada donación y recibe 3 donaciones. ¿Cuántas semillas tiene ahora?",
      "en": "A community garden has 2,450 seeds in storage. It gets 100 seeds for each donation and receives 3 donations. How many seeds does it have now?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xhq04sm4crhjzxo2e14": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xhq04sm4crhjzxo2e14__components.png",
        "es": "/exercise-images/4b__cmulu2xhq04sm4crhjzxo2e14__components.png"
      }
    },
    "originalPrompt": {
      "es": "Diego tiene 2.450 puntos en la olimpiada escolar. Gana 100 puntos por cada prueba que supera y supera 3 pruebas. ¿Cuántos puntos tiene ahora?",
      "en": "Diego has 2,450 points at the school games. He earns 100 points for each event he completes and he completes 3 events. How many points does he have now?"
    },
    "preferReviewedSteps": true
  },
  "cmulu2xi404t14crhd8pqr6iw": {
    "source": {
      "visual": null,
      "image": {
        "en": "/exercise-images/4b__cmulu2xi404t14crhd8pqr6iw__components.png",
        "es": "/exercise-images/4b__cmulu2xi404t14crhd8pqr6iw__components.png"
      }
    },
    "originalPrompt": {
      "es": "En un juego de carreras de autos, Diego tiene 2.450 puntos. Gana 100 puntos por cada pista que completa y completa 3 pistas. ¿Cuántos puntos tiene ahora?",
      "en": "In a car racing game, Diego has 2,450 points. He earns 100 points for each track he completes and he completes 3 tracks. How many points does he have now?"
    },
    "preferReviewedSteps": true
  }
};
Object.assign(reviewedMvpPresentations, reviewedMvpExtras);
Object.assign(reviewedMvpPresentations, reviewedMvpDiscreteFractions);
function stable(value: unknown): string {
  return JSON.stringify(value ?? null, (_key, v: unknown) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b))) : v);
}
export function reviewedMvpPresentationFor(id: string | undefined, image: ExercisePublic['image'], visual: ExercisePublic['visual']) {
  if (!id) return undefined;
  const entry = reviewedMvpPresentations[id];
  if (!entry || stable(visual) !== stable(entry.source.visual)) return undefined;
  const paths = image && 'src' in image ? image.src : null;
  return stable(paths) === stable(entry.source.image) ? entry : undefined;
}
export function reviewedMvpSteps(entry: ReviewedMvpPresentation, id: string, visual: ExercisePublic['visual']): WorkedStep[] {
  if (!entry.preferReviewedSteps) return [];
  if (entry.aid) return mvpAidSteps(entry.aid);
  if (entry.counting) return arithmeticSteps(entry.counting);
  const d = entry.learning ?? reviewedLearningFor(id);
  if (d?.kind === 'arithmetic') {
    // A two-stage story needs one clear line per action, not every digit column twice.
    if (d.ops.length > 1) return learningSteps(d);
    const steps: WorkedStep[] = [];
    let total = d.terms[0];
    if (total === undefined) return [];
    for (const [i, op] of d.ops.entries()) {
      const next = d.terms[i + 1];
      if (next === undefined) return [];
      const parts = arithmeticSteps({ kind: 'bloques', terms: [total, next], op, repeat: op === '×' });
      if (!parts.length) return [];
      steps.push(...parts);
      total = op === '+' ? total + next : op === '−' ? total - next : op === '×' ? total * next : Math.floor(total / next);
    }
    return steps;
  }
  return d ? learningSteps(d) : arithmeticSteps(entry.visual ?? visual);
}

type ReviewedQuestion = Pick<ExercisePublic, 'id' | 'image' | 'visual'>;
export function reviewedMvpFeedbackText(exercise: ReviewedQuestion, lang: Lang, correct: boolean, fallback: string): string {
  const entry = reviewedMvpPresentationFor(exercise.id, exercise.image, exercise.visual);
  if (!entry?.prompt && !entry?.preferReviewedSteps) return fallback;
  return (correct ? FEEDBACK_CORRECT_VARIANTS[lang][0] : FEEDBACK_RETRY_VARIANTS[lang][1]) ?? fallback;
}
export function reviewedMvpHint(exercise: ReviewedQuestion, lang: Lang, fallback: string): string {
  const entry = reviewedMvpPresentationFor(exercise.id, exercise.image, exercise.visual);
  if (!entry) return fallback;
  const first = reviewedMvpSteps({ ...entry, preferReviewedSteps: true }, exercise.id, exercise.visual)[0];
  return first?.[lang] ?? fallback;
}
