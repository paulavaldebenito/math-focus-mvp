import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { fractionText } from './fractionText.js';

describe('fractionText', () => {
  it('writes a fraction inside a sentence as a vertical figure', () => {
    const { container } = render(<p>{fractionText('Ana tocó 1/4 de una partitura.', 'es')}</p>);
    expect(container.querySelector('.fraction-number-top')?.textContent).toBe('1');
    expect(container.querySelector('.fraction-number-bottom')?.textContent).toBe('4');
    expect(container.textContent).not.toContain('1/4');
  });

  it('leaves a sentence without fractions untouched', () => {
    const { container } = render(<p>{fractionText('¿Cuánto es 12 + 5?', 'es')}</p>);
    expect(container.textContent).toBe('¿Cuánto es 12 + 5?');
    expect(container.querySelector('.fraction-number')).toBeNull();
  });

  it('writes every fraction of a worked step vertically', () => {
    const { container } = render(<p>{fractionText('3/12 + 4/12 = 7/12', 'es')}</p>);
    expect(container.querySelectorAll('.fraction-number')).toHaveLength(3);
    expect(container.textContent).not.toContain('/');
  });
});
