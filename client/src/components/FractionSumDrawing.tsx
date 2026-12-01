import { fractionBarSum } from '../lib/visualLearning.js';

/** Reuses the bank's equal-part bar artwork, without emoji squares or lost improper parts. */
export function FractionSumDrawing({ bars, removed = 0, showLabel = true }: { bars: Array<{ den: number; parts: number[] }>; removed?: number; showLabel?: boolean }) {
  return <div className="fraction-sum-drawing">
    {bars.map((bar, i) => {
      const sum = fractionBarSum(bar);
      if (!sum || bar.den > 50 || sum.numerator > 100) return null;
      const wholes = Math.max(1, Math.ceil(sum.numerator / bar.den));
      // A coloured bar does not specify an operation. Show its portions, never invent a sum.
      const equation = bar.parts.map(part => `${part}/${bar.den}`).join(', ');
      const boundaries = bar.parts.map((_, j) => bar.parts.slice(0, j + 1).reduce((a, b) => a + b, 0));
      return <figure className="fraction-sum-bar" key={i} role="img" aria-label={equation}>
        {showLabel && <figcaption className="counting-equation">{equation}</figcaption>}
        <div className="fraction-sum-wholes" aria-hidden="true">
          {Array.from({ length: wholes }, (_, whole) => <div className="reviewed-fraction-bar" key={whole}>
            {Array.from({ length: bar.den }, (_, part) => {
              const index = whole * bar.den + part;
              const group = boundaries.findIndex(end => index < end);
              const crossed = removed > 0 && index >= sum.numerator - removed && index < sum.numerator;
              return <span key={part} className={`fraction-part${group >= 0 ? ` shaded fraction-summand-${group % 3}` : ''}${crossed ? ' learning-fraction-removed' : ''}`} />;
            })}
          </div>)}
        </div>
      </figure>;
    })}
  </div>;
}