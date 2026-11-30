import type { ComponentProps } from 'react';
import type { ExercisePublic } from '../api/types.js';
import { arithmeticSteps } from '../lib/arithmeticSteps.js';
import { WorkedSolution } from './WorkedSolution.js';

export function FeedbackSolution({ visual, steps, ...props }: Omit<ComponentProps<typeof WorkedSolution>, 'steps' | 'open'> & { visual?: ExercisePublic['visual']; steps?: ComponentProps<typeof WorkedSolution>['steps'] | null }) {
  const resolved = steps?.length ? steps : arithmeticSteps(visual);
  return resolved.length ? <WorkedSolution {...props} steps={resolved} open /> : null;
}