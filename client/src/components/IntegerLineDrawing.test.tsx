import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IntegerLineDrawing } from './IntegerLineDrawing.js';

const aid = { left: 3, right: -5, op: 'add' as const, min: -10, max: 10, tick: 2 };

describe('IntegerLineDrawing', () => {
  it('shows the incomplete operation and a five-step move left to −2', () => {
    render(<IntegerLineDrawing aid={aid} lang="es" />);
    expect(screen.getByText('3 + (−5) =')).toBeInTheDocument();
    expect(screen.getByText('−5')).toBeInTheDocument();
    expect(screen.getByText(/Retrocede 5 pasos a la izquierda/)).toBeInTheDocument();
    expect(screen.getByLabelText(/3 \+ \(−5\) = −2/)).toBeInTheDocument();
  });

  it('explains subtracting a negative as a move to the right in English', () => {
    render(<IntegerLineDrawing aid={{ ...aid, left: 5, right: -2, op: 'subtract' }} lang="en" />);
    expect(screen.getByText('5 − (−2) =')).toBeInTheDocument();
    expect(screen.getByText(/Subtracting a negative reverses the direction/)).toBeInTheDocument();
    // El dibujo no escribe el resultado: el niño lo lee en la recta.
    expect(screen.queryByText(/Land on 7/)).toBeNull();
  });
});
