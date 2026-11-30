import type { ExerciseVisualDescriptor } from '../api/types.js';

/** Reviewed frontend-only artwork; the API and mathematical values stay unchanged. */
export type CountingVisual = ExerciseVisualDescriptor & {
  groupEmojis?: { a: string; b: string };
  tenFrames?: boolean;
};