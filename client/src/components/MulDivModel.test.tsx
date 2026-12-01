import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MulDivModel, mulDivFits } from './MulDivModel.js';
describe('dibujos de multiplicar y dividir', () => {
  it('6 helados de $10: seis decenas en un solo cuadro, sin el resultado', () => {
    const { container } = render(<MulDivModel op="×" a={10} b={6} lang="es" />);
    expect(container.querySelectorAll('.md-rods .md-rod')).toHaveLength(6);
    expect(container.textContent).not.toContain('60');
  });
  it('4 × 7: cuatro grupos de siete puntos', () => {
    const { container } = render(<MulDivModel op="×" a={7} b={4} lang="es" />);
    const rows = container.querySelectorAll('.md-row');
    expect(rows).toHaveLength(4);
    rows.forEach((r) => expect(r.querySelectorAll('.md-dot')).toHaveLength(7));
  });
  it('45 ÷ 9: 45 puntos y un grupo vacío de 9, sin decir cuántos grupos', () => {
    const { container } = render(<MulDivModel op="÷" a={45} b={9} lang="es" />);
    expect(container.querySelectorAll('.md-pile .md-dot')).toHaveLength(45);
    expect(container.querySelectorAll('.md-dot.empty')).toHaveLength(9);
    expect(screen.queryByText(/\b5\b/)).toBeNull();
  });
  it('números que no se pueden contar usan el dibujo de bloques', () => {
    expect(mulDivFits('÷', 245, 6)).toBe(false);
  });
});
