import type { ReviewedPieChartDescriptor } from '../lib/reviewedPieCharts.js';
import { fractionText } from '../lib/fractionText.js';

function arc(start: number, size: number): string {
  if (size >= 100) return 'M50 4 A46 46 0 1 1 49.99 4 Z';
  const pt = (p: number) => { const a = p / 100 * 2 * Math.PI - Math.PI / 2; return `${(50 + 46 * Math.cos(a)).toFixed(2)} ${(50 + 46 * Math.sin(a)).toFixed(2)}`; };
  return `M50 50 L${pt(start)} A46 46 0 ${size > 50 ? 1 : 0} 1 ${pt(start + size)} Z`;
}

export function ReviewedPieChart({ chart, lang }: { chart: ReviewedPieChartDescriptor; lang: 'es' | 'en' }) {
  let start = 0;
  const alt = chart.sectors.map(s => `${s.label[lang]}${s.value ? ': ' + s.value : ''}`).join('. ');
  return <figure className="reviewed-pie" role="img" aria-label={alt}>
    <svg viewBox="0 0 100 100" className="reviewed-pie-plot" aria-hidden="true">
      {chart.sectors.map((s, i) => { const d = arc(start, s.percent); start += s.percent; return <path key={i} d={d} className={`reviewed-pie-sector reviewed-pie-sector--${s.tone}`} data-percent={s.percent} />; })}
    </svg>
    <ul className="reviewed-pie-legend" aria-hidden="true">
      {chart.sectors.map((s, i) => <li key={i}><span className={`reviewed-pie-swatch reviewed-pie-sector--${s.tone}`} />{s.label[lang]}{s.value && <strong>{fractionText(s.value, lang)}</strong>}</li>)}
    </ul>
  </figure>;
}
