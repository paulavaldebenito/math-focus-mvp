import type { ComponentProps } from 'react';
import { useLang } from '../lib/i18n.js';
import { exerciseQuestionText } from '../lib/exerciseQuestionText.js';
import { ExerciseIllustration } from './ExerciseIllustration.js';

type Props = ComponentProps<typeof ExerciseIllustration> & {
  prompt: string;
  promptEn?: string | null;
};

/** All question screens read in the same order: question, drawing, answers. */
export function ExerciseQuestion({ prompt, promptEn, ...illustration }: Props) {
  const { lang } = useLang();
  return <>
    <h1>{exerciseQuestionText(lang, { prompt, ...(promptEn == null ? {} : { promptEn }), ...illustration })}</h1>
    <ExerciseIllustration {...illustration} />
  </>;
}