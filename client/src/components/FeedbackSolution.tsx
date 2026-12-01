import type { ComponentProps } from 'react';
import type { ExercisePublic } from '../api/types.js';
import { arithmeticSteps } from '../lib/arithmeticSteps.js';
import { WorkedSolution } from './WorkedSolution.js';
import { reviewedLearningFor } from '../lib/reviewedLearningBank.js';
import { learningSteps } from '../lib/reviewedLearning.js';
import { reviewedSumPairSteps } from '../lib/reviewedSumPairs.js';
import { matchesLearningSource } from '../lib/reviewedLearningSources.js';

export function FeedbackSolution({ exerciseId, image, visual, steps, ...props }: Omit<ComponentProps<typeof WorkedSolution>, 'steps' | 'open'> & { exerciseId?: string; image?: ExercisePublic['image']; visual?: ExercisePublic['visual']; steps?: ComponentProps<typeof WorkedSolution>['steps'] | null }) {
  const learning = matchesLearningSource(exerciseId, image) ? reviewedLearningFor(exerciseId) : undefined;
  const arithmetic = arithmeticSteps(visual);
  const resolved = steps?.length ? steps : learning ? learningSteps(learning) : arithmetic.length ? arithmetic : reviewedSumPairSteps(exerciseId);
  return resolved.length ? <WorkedSolution {...props} steps={resolved} open /> : null;
}