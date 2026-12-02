import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FractionNumber } from './FractionNumber.js';

describe('FractionNumber', () => {
  it('shows the numerator above the bar and the denominator below it', () => {
    const { container } = render(<FractionNumber num={3} den={8} lang="es" />);
    const top = container.querySelector('.fraction-number-top');
    const bottom = container.querySelector('.fraction-number-bottom');
    const bar = container.querySelector('.fraction-number-bar');
    expect(top?.textContent).toBe('3');
    expect(bottom?.textContent).toBe('8');
    expect(bar).not.toBeNull();
    expect(container.textContent).not.toContain('3/8');
  });

  it('keeps a spoken label that does not read the slash', () => {
    render(<FractionNumber num={7} den={12} lang="es" />);
    expect(screen.getByRole('img').getAttribute('aria-label')).toBe('7 sobre 12');
  });

  it('reads the fraction in English when the app is in English', () => {
    render(<FractionNumber num={1} den={4} lang="en" />);
    expect(screen.getByRole('img').getAttribute('aria-label')).toBe('1 over 4');
  });
});
