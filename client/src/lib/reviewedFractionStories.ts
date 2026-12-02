import type { ExercisePublic } from '../api/types.js';
import type { Lang } from './i18n.js';
import type { LearningDescriptor } from './reviewedLearning.js';

type FractionStory = {
  prompt: Record<Lang, string>;
  imageSrc: Record<Lang, string>;
  partsDisjoint: true;
  learning: Extract<LearningDescriptor, { kind: 'fractionOperation' }>;
  correctOptionId: string;
};

/** Reviewed against the bank's original 7/12 answers. No quantity or grading changes. */
export const reviewedFractionStories: Record<string, FractionStory> = {
  cmulu2zte07344crhqlzcqhzg: {
    prompt: {
      es: 'Ana tocó 1/4 de una partitura y Beto otro 1/3, sin repetir partes. ¿Qué fracción tocaron entre los dos?',
      en: 'Ana played 1/4 of a piece of music and Beto another 1/3, without repeating any parts. What fraction did they play together?',
    },
    imageSrc: { es: '/exercise-images/6b__cmulu2zte07344crhqlzcqhzg__barras.png', en: '/exercise-images/6b__cmulu2zte07344crhqlzcqhzg__barras.png' },
    partsDisjoint: true,
    learning: { kind: 'fractionOperation', a: [1, 4], b: [1, 3], op: '+' },
    correctOptionId: 'cmulu2zte07354crhmu2rua4u',
  },
  cmulu2ztm073e4crhkt3mkfc9: {
    prompt: {
      es: 'Un jugador completó 1/4 de un mapa y otro 1/3 del mismo mapa, en zonas distintas. ¿Qué fracción completaron?',
      en: 'One player completed 1/4 of a map and another completed 1/3 of the same map, in different areas. What fraction did they complete?',
    },
    imageSrc: { es: '/exercise-images/6b__cmulu2ztm073e4crhkt3mkfc9__barras.png', en: '/exercise-images/6b__cmulu2ztm073e4crhkt3mkfc9__barras.png' },
    partsDisjoint: true,
    learning: { kind: 'fractionOperation', a: [1, 4], b: [1, 3], op: '+' },
    correctOptionId: 'cmulu2ztn073f4crh9m8l62my',
  },
  cmulu2ztz073t4crh9xd2i94k: {
    prompt: {
      es: 'Ana pintó 1/4 de un mural del espacio y Beto otro 1/3, en zonas distintas. ¿Qué fracción pintaron?',
      en: 'Ana painted 1/4 of a space mural and Beto another 1/3, in different areas. What fraction did they paint?',
    },
    imageSrc: { es: '/exercise-images/6b__cmulu2ztz073t4crh9xd2i94k__barras.png', en: '/exercise-images/6b__cmulu2ztz073t4crh9xd2i94k__barras.png' },
    partsDisjoint: true,
    learning: { kind: 'fractionOperation', a: [1, 4], b: [1, 3], op: '+' },
    correctOptionId: 'cmulu2ztz073u4crhiuhnv4g2',
  },
  cmulu2zwd076g4crhcg4rrlfw: {
    prompt: {
      es: 'Ana sembró 1/4 de un huerto y Beto otro 1/3, en zonas distintas. ¿Qué fracción sembraron?',
      en: 'Ana planted 1/4 of a garden and Beto another 1/3, in different areas. What fraction did they plant?',
    },
    imageSrc: { es: '/exercise-images/6b__cmulu2zwd076g4crhcg4rrlfw__barras.png', en: '/exercise-images/6b__cmulu2zwd076g4crhcg4rrlfw__barras.png' },
    partsDisjoint: true,
    learning: { kind: 'fractionOperation', a: [1, 4], b: [1, 3], op: '+' },
    correctOptionId: 'cmulu2zwe076h4crhv8aei6az',
  },
  cmulu2zxa077f4crhugcgmdxu: {
    prompt: {
      es: 'Ana recorrió 1/4 de una ruta en bicicleta y Beto otro 1/3, en tramos distintos. ¿Qué fracción recorrieron?',
      en: 'Ana cycled 1/4 of a route and Beto another 1/3, on different sections. What fraction did they cover?',
    },
    imageSrc: { es: '/exercise-images/6b__cmulu2zxa077f4crhugcgmdxu__barras.png', en: '/exercise-images/6b__cmulu2zxa077f4crhugcgmdxu__barras.png' },
    partsDisjoint: true,
    learning: { kind: 'fractionOperation', a: [1, 4], b: [1, 3], op: '+' },
    correctOptionId: 'cmulu2zxb077g4crh30d4yt5j',
  },
};

export function reviewedFractionStoryFor(id: string | undefined, image: ExercisePublic['image']) {
  const story = id === undefined ? undefined : reviewedFractionStories[id];
  if (!story || !image || !('src' in image)) return undefined;
  return image.src.es === story.imageSrc.es && image.src.en === story.imageSrc.en ? story : undefined;
}