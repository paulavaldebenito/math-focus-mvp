import type { ReviewedFractionPartsDescriptor, FractionFigure } from '../lib/reviewedFractionParts.js';
import { fractionText } from '../lib/fractionText.js';

const name = (f: FractionFigure, lang: 'es' | 'en') => typeof f.label === 'string' ? f.label : f.label?.[lang];
const text = {
  es: (f: FractionFigure) => `${f.label ? name(f, 'es') + ': ' : ''}${f.shaded} de ${f.parts} partes iguales coloreadas`,
  en: (f: FractionFigure) => `${f.label ? name(f, 'en') + ': ' : ''}${f.shaded} of ${f.parts} equal parts coloured`,
};

function wedge(i: number, n: number): string {
  const r = 46, a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
  const p = (a: number) => `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;
  return `M50 50 L${p(a0)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)} Z`;
}

export function ReviewedFractionParts({ fraction, lang }: { fraction: ReviewedFractionPartsDescriptor; lang: 'es' | 'en' }) {
  const label = fraction.figures.map(f => text[lang](f)).join('. ');
  return <figure className="reviewed-fraction" role="img" aria-label={label}>
    {fraction.figures.map((f, fi) => <div key={fi} className="reviewed-fraction-figure">
      {fraction.shape === 'circle'
        ? <svg viewBox="0 0 100 100" className="reviewed-fraction-circle" aria-hidden="true">
            {Array.from({ length: f.parts }, (_, i) => <path key={i} d={wedge(i, f.parts)} className={i < f.shaded ? 'fraction-part shaded' : 'fraction-part'} />)}
          </svg>
        : <div className="reviewed-fraction-bar" aria-hidden="true">
            {Array.from({ length: f.parts }, (_, i) => <span key={i} className={i < f.shaded ? 'fraction-part shaded' : 'fraction-part'} />)}
          </div>}
      {f.label && <span className="reviewed-fraction-label">{fractionText(name(f, lang) ?? '', lang)}</span>}
    </div>)}
  </figure>;
}
