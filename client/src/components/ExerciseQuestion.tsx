import type { ComponentProps } from 'react';
import { t, useLang } from '../lib/i18n.js';
import { exerciseQuestionText } from '../lib/exerciseQuestionText.js';
import { fractionText } from '../lib/fractionText.js';
import { ExerciseIllustration } from './ExerciseIllustration.js';

type Props = ComponentProps<typeof ExerciseIllustration> & {
  prompt: string;
  promptEn?: string | null;
  /** Optional game-style badge: current challenge number and session total. */
  challenge?: { current: number; total: number };
  /** Aviso que va dentro del cuadro, arriba del enunciado (p. ej. «Tu amigo resolvió este problema:»). */
  lead?: string;
};

/** All question screens read in the same order: question, drawing, answers. */
export function ExerciseQuestion({ prompt, promptEn, challenge, lead, ...illustration }: Props) {
  const { lang } = useLang();
  return <div className="question-quest">
    {challenge && (
      <p className="question-quest-badge" aria-label={`${t(lang, 'challengeLabel')} ${challenge.current} ${t(lang, 'challengeOf')} ${challenge.total}`}>
        <span aria-hidden="true">⭐</span> {t(lang, 'challengeLabel')} {challenge.current}
        <span className="question-quest-total"> / {challenge.total}</span>
      </p>
    )}
    <h1 className="question-quest-title">{lead && <span className="question-quest-lead">{lead}</span>}{fractionText(exerciseQuestionText(lang, { prompt, ...(promptEn == null ? {} : { promptEn }), ...illustration }), lang)}</h1>
    <div className="question-quest-art"><ExerciseIllustration {...illustration} /></div>
  </div>;
}