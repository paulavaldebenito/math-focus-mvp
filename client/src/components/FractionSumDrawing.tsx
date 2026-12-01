import { fractionBarSum } from '../lib/visualLearning.js';
import { FractionNumber } from './FractionNumber.js';
import type { Lang } from '../lib/i18n.js';

/** Reuses the bank's equal-part bar artwork, without emoji squares or lost improper parts. */
export function FractionSumDrawing({ bars, removed = 0, showLabel = true, lang = 'es' }: { bars: Array<{ den: number; parts: number[] }>; removed?: number; showLabel?: boolean; lang?: Lang }) {
  const read = (part: number, den: number) => (lang === 'es' ? `${part} sobre ${den}` : `${part} over ${den}`);
  return <div className="fraction-sum-drawing">
    {bars.map((bar, i) => {
      const sum = fractionBarSum(bar);
      if (!sum || bar.den > 50 || sum.numerator > 100) return null;
      const wholes = Math.max(1, Math.ceil(sum.numerator / bar.den));
      // A coloured bar does not specify an operation. Show its portions, never invent a sum.
      const equation = bar.parts.map(part => read(part, bar.den)).join(', ');
      const boundaries = bar.parts.map((_, j) => bar.parts.slice(0, j + 1).reduce((a, b) => a + b, 0));
      return <figure className="fraction-sum-bar" key={i} role="img" aria-label={equation}>
        {showLabel && <figcaption className="counting-equation fraction-equation">
          {bar.parts.map((part, j) => <span className="fraction-equation-item" key={j}>
            {j > 0 && <span className="fraction-equation-sep">,</span>}
            <FractionNumber num={part} den={bar.den} lang={lang} />
          </span>)}
        </figcaption>}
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
