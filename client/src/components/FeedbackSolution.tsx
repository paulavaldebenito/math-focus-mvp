import type { ComponentProps } from 'react';
import type { ExercisePublic } from '../api/types.js';
import { isIntegerVisual } from '../api/types.js';
import { integerSteps } from '../lib/integerOperations.js';
import { arithmeticSteps } from '../lib/arithmeticSteps.js';
import { WorkedSolution } from './WorkedSolution.js';
import { reviewedLearningFor } from '../lib/reviewedLearningBank.js';
import { learningSteps } from '../lib/reviewedLearning.js';
import { reviewedSumPairSteps } from '../lib/reviewedSumPairs.js';
import { matchesLearningSource } from '../lib/reviewedLearningSources.js';
import { reviewedMvpPresentationFor, reviewedMvpSteps } from '../lib/reviewedMvpPresentation.js';
import { olderLearningData } from '../lib/olderLearningData.js';
import { matchesOlderSource, balanceSteps, formulaText } from '../lib/olderLearning.js';
import { reviewedGeometrySteps } from '../lib/reviewedGeometrySteps.js';
import { reviewedInequalityFor, inequalitySteps } from '../lib/reviewedInequalities.js';

export function FeedbackSolution({ exerciseId, image, visual, steps, ...props }: Omit<ComponentProps<typeof WorkedSolution>, 'steps' | 'open'> & { exerciseId?: string; image?: ExercisePublic['image']; visual?: ExercisePublic['visual']; steps?: ComponentProps<typeof WorkedSolution>['steps'] | null }) {
  if (isIntegerVisual(visual)) return <WorkedSolution {...props} steps={steps?.length ? steps : integerSteps(visual)} open />;
  const inequality = reviewedInequalityFor(exerciseId, image, visual);
  if (inequality) return <WorkedSolution {...props} steps={steps?.length ? steps : inequalitySteps(inequality)} open />;
  const aid = exerciseId ? olderLearningData[exerciseId] : undefined;
  if (aid && matchesOlderSource(aid, image, visual)) {
    if (aid.kind === 'balance') {
      const resolved = steps?.length ? steps : balanceSteps(aid);
      return <WorkedSolution {...props} steps={resolved} open />;
    }
    if (aid.kind === 'formula') {
      const es = formulaText(aid.topic, 'es');
      const en = formulaText(aid.topic, 'en');
      const extraEs = aid.secondary ? `${formulaText(aid.secondary, 'es').formula}. ` : '';
      const extraEn = aid.secondary ? `${formulaText(aid.secondary, 'en').formula}. ` : '';
      const formula = { es: `${es.formula}. ${extraEs}${es.note}`, en: `${en.formula}. ${extraEn}${en.note}` };
      // Preserve authored steps and their wrong-step indices by keeping the aid outside that list.
      return <><p className="older-help">{props.lang === 'es' ? formula.es : formula.en}</p>{steps?.length ? <WorkedSolution {...props} steps={steps} open /> : null}</>;
    }
  }
  const revision = reviewedMvpPresentationFor(exerciseId, image, visual);
  const reviewedSteps = revision && exerciseId ? reviewedMvpSteps(revision, exerciseId, visual) : [];
  if (reviewedSteps.length) {
    // The old wrong-step index belongs to the old story, not to this reviewed explanation.
    const { wrongStep: _oldWrongStep, ...reviewedProps } = props;
    return <WorkedSolution {...reviewedProps} steps={reviewedSteps} open />;
  }
  const learning = matchesLearningSource(exerciseId, image) ? reviewedLearningFor(exerciseId) : undefined;
  const arithmetic = arithmeticSteps(visual);
  const resolved = steps?.length ? steps : learning ? learningSteps(learning) : arithmetic.length ? arithmetic : reviewedSumPairSteps(exerciseId);
  const geometry = resolved.length ? [] : reviewedGeometrySteps(exerciseId, image);
  if (geometry.length) return <WorkedSolution {...props} steps={[...geometry]} open />;
  return resolved.length ? <WorkedSolution {...props} steps={resolved} open /> : null;
}