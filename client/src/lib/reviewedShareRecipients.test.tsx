import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { reviewedShareRecipients } from './reviewedShareRecipients.js';
import { reviewedMvpPresentationFor } from './reviewedMvpPresentation.js';
import { LearningDrawing } from '../components/LearningDrawing.js';
import type { ExercisePublic } from '../api/types.js';

function originalImage(paths: { es: string; en: string }): ExercisePublic['image'] {
  return { kind: 'counting', src: paths, size: { es: { width: 1250, height: 1024 }, en: { width: 1250, height: 1024 } }, alt: { es: 'Reparto', en: 'Sharing' } };
}

describe('reviewed sharing recipients', () => {
  it('20 carrots are shared among exactly 4 rabbits with 5 carrots each', () => {
    const entry = reviewedShareRecipients['cmulu2wei03pl4crhhkyyquif'];
    expect(entry?.learning).toMatchObject({ terms: [20, 4], object: '🥕', recipient: { object: '🐇' } });
    if (!entry?.learning || !entry.alternativeImage) throw new Error('Missing reviewed rabbit entry');
    expect(reviewedMvpPresentationFor('cmulu2wei03pl4crhhkyyquif', null, entry.source.visual)).toBe(entry);
    expect(reviewedMvpPresentationFor('cmulu2wei03pl4crhhkyyquif', originalImage(entry.alternativeImage), entry.source.visual)).toBe(entry);
    const { container, getAllByRole } = render(<LearningDrawing descriptor={entry.learning} lang="es" />);
    expect(getAllByRole('img', { name: /^Conejo [1-4]$/ })).toHaveLength(4);
    expect(container.querySelectorAll('.learning-recipient-quantity .md-obj')).toHaveLength(20);
    for (const group of container.querySelectorAll('.learning-recipient-quantity')) expect(group.querySelectorAll('.md-obj')).toHaveLength(5);
  });
  it('84 strawberries stay strawberries and the 4 receivers are cakes', () => {
    const entry = reviewedShareRecipients['cmulu2xpr050o4crh3bhwx6ds'];
    expect(entry?.learning).toMatchObject({ terms: [84, 4], object: '🍓', recipient: { object: '🎂' } });
    if (!entry?.learning) throw new Error('Missing reviewed cake entry');
    const { container, getAllByRole } = render(<LearningDrawing descriptor={entry.learning} lang="en" />);
    expect(getAllByRole('img', { name: /^Cake [1-4]$/ })).toHaveLength(4);
    expect(container.querySelectorAll('.learning-recipient-quantity .md-obj')).toHaveLength(84);
  });
  it('rejects an altered visual or either altered localized image path', () => {
    const id = 'cmulu2wei03pl4crhhkyyquif';
    const entry = reviewedShareRecipients[id];
    if (!entry?.alternativeImage) throw new Error('Missing source');
    expect(reviewedMvpPresentationFor(id, originalImage(entry.alternativeImage), null)).toBeUndefined();
    expect(reviewedMvpPresentationFor(id, originalImage({ ...entry.alternativeImage, en: '/different.png' }), entry.source.visual)).toBeUndefined();
    expect(reviewedMvpPresentationFor(id, originalImage({ ...entry.alternativeImage, es: '/different.png' }), entry.source.visual)).toBeUndefined();
  });
});