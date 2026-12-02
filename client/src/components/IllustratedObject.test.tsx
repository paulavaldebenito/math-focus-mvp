import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { IllustratedObject } from './IllustratedObject.js';

describe('IllustratedObject hand-drawn substitutions', () => {
  it('uses the existing counter artwork for every reviewed colour', () => {
    for (const [emoji, className] of Object.entries({ '🔴': 'art-red', '🔵': 'art-blue', '🟢': 'art-green', '🟣': 'art-purple', '🟠': 'art-orange', '🟡': 'art-yellow' })) {
      const { container, unmount } = render(<IllustratedObject emoji={emoji} />);
      expect(container.querySelectorAll(`img.${className}`), emoji).toHaveLength(1);
      expect(container.textContent, emoji).toBe('');
      unmount();
    }
  });
  it('distinguishes neutral gray fish from colorful fish with the same existing artwork', () => {
    for (const [emoji, className] of [['🐟', 'art-gray'], ['🐠', 'art-orange']]) {
      const { container } = render(<IllustratedObject emoji={emoji} />);
      expect(container.querySelectorAll(`img.${className}`), emoji).toHaveLength(1);
      expect(container.textContent, emoji).toBe('');
    }
  });
  it('distinguishes gold and silver medals with the same existing medal artwork', () => {
    const gold = render(<IllustratedObject emoji="🥇" />);
    expect(gold.container.querySelectorAll('img.illustrated-object')).toHaveLength(1);
    expect(gold.container.textContent).toBe('');
    const silver = render(<IllustratedObject emoji="🥈" />);
    expect(silver.container.querySelectorAll('img.art-silver')).toHaveLength(1);
    expect(silver.container.textContent).toBe('');
  });
});

describe('new hand-drawn MVP objects', () => {
  it.each(['🧩', 'puzzle-red', 'puzzle-blue', '🌊', 'wave-large', 'wave-small', '🪁', '🏃', '🤸', '🦘', '🐸', '🐤', '🐇', '🐢', 'keyboard'])('draws %s as artwork, not emoji', key => {
    const { container } = render(<IllustratedObject emoji={key} />);
    expect(container.querySelector('img')).not.toBeNull();
    expect(container.textContent).toBe('');
  });
});
