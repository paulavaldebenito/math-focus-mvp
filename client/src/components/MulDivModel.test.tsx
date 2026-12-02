import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { MulDivModel, mulDivFits } from './MulDivModel.js';
const L = (es: string) => ({ es, en: es });
describe('dibujos de multiplicar y dividir coherentes con el enunciado', () => {
  it('6 helados de $10: seis helados con su precio sin revelar el total', () => {
    const { container } = render(<MulDivModel op="×" a={10} b={6} story={{ mode: 'price', object: '🍦', label: L('6 helados de $10 = ?') }} lang="es" />);
    expect(container.querySelectorAll('.md-card')).toHaveLength(6);
    expect(container.textContent).toContain('10 × 6 =');
    expect(container.textContent).not.toContain('60');
    expect(container.querySelector('.equation-blank')).toBeInTheDocument();
  });
  it('7 bandejas de 10: siete decenas', () => {
    const { container } = render(<MulDivModel op="×" a={10} b={7} story={{ mode: 'groups', label: L('7 bandejas de 10 = ?') }} lang="es" />);
    expect(container.querySelectorAll('.md-rod')).toHaveLength(7);
  });
  it('cinta de 45 cm en trozos de 9: cinta con 45 cm marcados y un trozo de 9, sin decir cuántos', () => {
    const { container } = render(<MulDivModel op="÷" a={45} b={9} story={{ mode: 'length', label: L('45 cm en trozos de 9 cm') }} lang="es" />);
    expect(container.querySelectorAll('.md-tick')).toHaveLength(46);
    expect(container.querySelector('.md-piece')?.textContent).toBe('9 cm');
    expect(container.querySelectorAll('.md-cut')).toHaveLength(4);
  });
  it('cordón de 78 cm en 6 partes: 5 cortes iguales', () => {
    const { container } = render(<MulDivModel op="÷" a={78} b={6} story={{ mode: 'lengthShare', label: L('78 cm en 6 partes') }} lang="es" />);
    expect(container.querySelectorAll('.md-cut')).toHaveLength(5);
  });
  it('84 monedas para 4: 84 monedas repartidas en cuatro grupos', () => {
    const { container } = render(<MulDivModel op="÷" a={84} b={4} story={{ mode: 'share', object: '🪙', label: L('84 monedas para 4') }} lang="es" />);
    expect(container.querySelectorAll('.learning-distribution .md-obj')).toHaveLength(84);
    expect(container.querySelectorAll('.learning-filled-group')).toHaveLength(4);
  });
  it('245 en cajas de 6: bloques y una caja de muestra de 6 lugares', () => {
    const { container } = render(<MulDivModel op="÷" a={245} b={6} story={{ mode: 'groupsOf', label: L('245 en grupos de 6') }} lang="es" />);
    expect(container.querySelectorAll('.md-dot.empty')).toHaveLength(6);
    expect(container.querySelectorAll('.md-pile')).toHaveLength(0);
  });
  it('números que no se pueden contar usan el dibujo de bloques', () => {
    expect(mulDivFits('÷', 1245, 6)).toBe(false);
  });
});
