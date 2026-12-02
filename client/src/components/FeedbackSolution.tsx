import type { ComponentProps } from 'react';
import type { ExercisePublic } from '../api/types.js';
import { arithmeticSteps } from '../lib/arithmeticSteps.js';
import { WorkedSolution } from './WorkedSolution.js';
import { reviewedLearningFor } from '../lib/reviewedLearningBank.js';
import { learningSteps } from '../lib/reviewedLearning.js';
import { reviewedSumPairSteps } from '../lib/reviewedSumPairs.js';
import { matchesLearningSource } from '../lib/reviewedLearningSources.js';
import { reviewedMvpPresentationFor, reviewedMvpSteps } from '../lib/reviewedMvpPresentation.js';

export function FeedbackSolution({ exerciseId, image, visual, steps, ...props }: Omit<ComponentProps<typeof WorkedSolution>, 'steps' | 'open'> & { exerciseId?: string; image?: ExercisePublic['image']; visual?: ExercisePublic['visual']; steps?: ComponentProps<typeof WorkedSolution>['steps'] | null }) {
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
  return resolved.length ? <WorkedSolution {...props} steps={resolved} open /> : null;
}