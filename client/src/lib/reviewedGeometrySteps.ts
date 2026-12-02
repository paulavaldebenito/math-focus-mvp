import type { ExercisePublic, WorkedStep } from '../api/types.js';
import { isEmojiPictograph } from '../api/types.js';
import { geometryBorrowedImages, geometryStepGroups, geometryStepSources } from './reviewedGeometryStepsData.js';

/** Reviewed geometry steps, applied only when both localized image paths still match the reviewed source. */
export function reviewedGeometrySteps(id: string | undefined, image: ExercisePublic['image'] | null | undefined): readonly WorkedStep[] {
  const source = id ? geometryStepSources[id] : undefined;
  if (!source) return [];
  const [group, es, en] = source;
  if (es === null) { if (image) return []; }
  else if (!image || isEmojiPictograph(image) || image.src.es !== es || image.src.en !== en) return [];
  return geometryStepGroups[group] ?? [];
}

/** Existing hand-drawn bank image for an exact reviewed geometry question that has none. */
export function reviewedGeometryImage(id: string | undefined, image: unknown, visual: unknown) {
  return id && !image && !visual ? geometryBorrowedImages[id] : undefined;
}
