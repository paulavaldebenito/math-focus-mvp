import type { CSSProperties } from 'react';
import { groupedBarChartLayout, type ReviewedGroupedBarChartDescriptor } from '../lib/groupedBarChartLayout.js';

export function ReviewedGroupedBarChart({ chart, lang }: { chart: ReviewedGroupedBarChartDescriptor; lang: 'es' | 'en' }) {
  const layout = groupedBarChartLayout(chart);
  if (!layout) return null;
  const sizing = {
    '--chart-columns': chart.categories.length,
    '--chart-series': chart.series.length,
    '--chart-intervals': chart.maximum / chart.step,
  } as CSSProperties;
  return <figure className="reviewed-bar-chart reviewed-grouped-bar-chart" role="img" aria-label={chart.alt[lang]} style={sizing}>
    <div className="reviewed-grouped-bar-chart-legend" aria-hidden="true">
      {chart.series.map((series, index) => <span key={index} data-series={index}>
        <i className={`reviewed-bar-chart-bar reviewed-bar-chart-bar--${series.tone}`} />
        <span>{series.label[lang]}</span>
      </span>)}
    </div>
    <div className="reviewed-bar-chart-plot" aria-hidden="true">
      <div className="reviewed-bar-chart-axis">
        {layout.ticks.map(value => <span key={value} data-tick={value} style={{ bottom: `${value / chart.maximum * 100}%` }}>{value}</span>)}
      </div>
      <div className="reviewed-bar-chart-grid">
        <div className="reviewed-bar-chart-bars">
          {chart.categories.map((category, categoryIndex) => <div className="reviewed-grouped-bar-chart-group" key={categoryIndex} data-category={categoryIndex}>
            {chart.series.map((series, seriesIndex) => <div key={seriesIndex}
              className={`reviewed-bar-chart-bar reviewed-bar-chart-bar--${series.tone}`}
              data-category={category[lang]} data-series={seriesIndex} data-value={series.values[categoryIndex]} data-tone={series.tone}
              style={{ height: `${(layout.ratios[seriesIndex]?.[categoryIndex] ?? 0) * 100}%` }}>
              <span className="reviewed-bar-chart-value">{series.values[categoryIndex]}</span>
            </div>)}
          </div>)}
        </div>
      </div>
    </div>
    <div className="reviewed-bar-chart-labels" aria-hidden="true">
      {chart.categories.map((category, index) => <span key={index}>{category[lang]}</span>)}
    </div>
  </figure>;
}