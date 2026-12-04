import { reviewedPromptWording } from './reviewedPromptWording.js';
import type { ComponentProps } from 'react';
import type { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { localize, type Lang } from './i18n.js';
import { withKidGlossary } from './kidGlossary.js';
import { reviewedFractionStoryFor } from './reviewedFractionStories.js';
import { reviewedMvpPresentationFor } from './reviewedMvpPresentation.js';

type Question = {
  id?: string;
  exerciseId?: string;
  prompt: string;
  promptEn?: string | null;
  image?: ComponentProps<typeof ExerciseIllustration>['image'];
  visual?: ComponentProps<typeof ExerciseIllustration>['visual'];
};

// Reviewed wording only: remove duplicated emoji rows without changing data.
const birdQuestions: Record<string, Record<Lang, string>> = {
  cmulu2ug701up4crhhdg948oe: {
    es: 'Cada dibujo vale 1 ave. Hay 5 gaviotas, 8 patos y 4 cisnes. ¿Cuántos patos más que gaviotas hay?',
    en: 'Each picture stands for 1 bird. There are 5 seagulls, 8 ducks and 4 swans. How many more ducks than seagulls are there?',
  },
  cmulu2ugb01uu4crh8s3dqiuu: {
    es: 'Cada dibujo vale 1 ave. Hay 5 gaviotas, 8 patos y 4 cisnes. ¿Cuántas aves hay en total?',
    en: 'Each picture stands for 1 bird. There are 5 seagulls, 8 ducks and 4 swans. How many birds are there in total?',
  },
};

/** The heading and read-aloud use exactly the same reviewed question. */
export function exerciseQuestionText(lang: Lang, question: Question): string {
  return withKidGlossary(lang, baseQuestionText(lang, question));
}

function baseQuestionText(lang: Lang, question: Question): string {
  const wording = reviewedPromptWording[question.exerciseId ?? question.id ?? ''];
  if (wording && lang === 'es' && question.prompt === wording.from) return wording.es;
  const image = question.image;
  const revision = reviewedMvpPresentationFor(question.exerciseId ?? question.id, image, question.visual);
  if (revision?.prompt && question.prompt === revision.originalPrompt.es) return revision.prompt[lang];
  const fractionStory = reviewedFractionStoryFor(question.exerciseId ?? question.id, image);
  if (fractionStory) return fractionStory.prompt[lang];
  if (image && 'src' in image) {
    for (const [id, text] of Object.entries(birdQuestions)) {
      if ((['es', 'en'] as const).every(language => image.src[language] === `/banco-imagenes/1_basico/${language}/${id}.svg`)) {
        return text[lang];
      }
    }
  }
  return localize(lang, question.prompt, question.promptEn);
}