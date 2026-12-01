import { describe, expect, it } from 'vitest';
import type { ExercisePublic } from '../api/types.js';
import { fractionOperation } from './reviewedLearning.js';
import { reviewedLearningFor } from './reviewedLearningBank.js';
import { matchesLearningSource } from './reviewedLearningSources.js';
import { reviewedFractionStories, reviewedFractionStoryFor } from './reviewedFractionStories.js';

const cases = [
  ['cmulu2zte07344crhqlzcqhzg', 'cmulu2zte07354crhmu2rua4u'],
  ['cmulu2ztm073e4crhkt3mkfc9', 'cmulu2ztn073f4crh9m8l62my'],
  ['cmulu2ztz073t4crh9xd2i94k', 'cmulu2ztz073u4crhiuhnv4g2'],
  ['cmulu2zwd076g4crhcg4rrlfw', 'cmulu2zwe076h4crhv8aei6az'],
  ['cmulu2zxa077f4crhugcgmdxu', 'cmulu2zxb077g4crh30d4yt5j'],
] as const;

describe('reviewed disjoint fraction stories preserve bank answers', () => {
  it.each(cases)('%s retains the original answer option and seven twelfths', (id, optionId) => {
    const story = reviewedFractionStories[id];
    if (!story) throw new Error('Missing reviewed fraction story');
    expect(story.correctOptionId).toBe(optionId);
    expect(fractionOperation(story.learning.a, story.learning.b, story.learning.op)).toEqual({ den: 12, left: 3, right: 4, num: 7, simplified: [7, 12] });
    expect(reviewedLearningFor(id)).toEqual(story.learning);
  });

  it('requires both localized source paths for the clarified story and learning aid', () => {
    const id = 'cmulu2zte07344crhqlzcqhzg';
    const src = '/exercise-images/6b__cmulu2zte07344crhqlzcqhzg__barras.png';
    const image: ExercisePublic['image'] = {
      kind: 'fractions', src: { es: src, en: src }, alt: { es: '', en: '' },
      size: { es: { width: 1000, height: 450 }, en: { width: 1000, height: 450 } },
    };
    expect(reviewedFractionStoryFor(id, image)?.learning.a).toEqual([1, 4]);
    expect(matchesLearningSource(id, image)).toBe(true);
    const mismatch = { ...image, src: { es: src, en: '/different.png' } };
    expect(reviewedFractionStoryFor(id, mismatch)).toBeUndefined();
    expect(matchesLearningSource(id, mismatch)).toBe(false);
    expect(reviewedFractionStoryFor(id, null)).toBeUndefined();
    expect(matchesLearningSource(id, null)).toBe(false);
  });
});