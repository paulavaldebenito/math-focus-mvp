import type { CSSProperties } from 'react';
import type { ReviewedBarChartDescriptor } from '../lib/reviewedBarCharts.js';
import { barChartLayout } from '../lib/barChartLayout.js';
import { fractionText } from '../lib/fractionText.js';

export function ReviewedBarChart({chart, lang}: {chart: ReviewedBarChartDescriptor; lang: 'es'|'en'}) {
  const layout = barChartLayout(chart);
  if (!layout) return null;
  const sizing = {'--chart-columns': chart.rows.length, '--chart-intervals': chart.maximum / chart.step} as CSSProperties;
  return <figure className="reviewed-bar-chart" role="img" aria-label={chart.alt[lang]} style={sizing}>
    <div className="reviewed-bar-chart-plot" aria-hidden="true">
      <div className="reviewed-bar-chart-axis">
        {layout.ticks.map(value => <span key={value} data-tick={value} style={{bottom: `${value / chart.maximum * 100}%`}}>{value}</span>)}
      </div>
      <div className="reviewed-bar-chart-grid">
        <div className="reviewed-bar-chart-bars">
          {chart.rows.map((row, index) => <div key={index} className={`reviewed-bar-chart-bar reviewed-bar-chart-bar--${row.tone}`} data-value={row.value} data-tone={row.tone} style={{height: `${(layout.ratios[index] ?? 0) * 100}%`}}>
            <span className="reviewed-bar-chart-value">{fractionText(String(row.value), lang)}</span>
          </div>)}
        </div>
      </div>
    </div>
    <div className="reviewed-bar-chart-labels" aria-hidden="true">
      {chart.rows.map((row, index) => <span key={index}>{row.label[lang]}</span>)}
    </div>
  </figure>;
}