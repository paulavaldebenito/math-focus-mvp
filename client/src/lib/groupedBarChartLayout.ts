import { barChartLayout } from './barChartLayout.js';
import type { BarChartTone } from './reviewedBarCharts.js';

export interface ReviewedGroupedBarChartDescriptor {
  kind: 'grouped-bar-chart';
  maximum: number;
  step: number;
  categories: Array<Record<'es' | 'en', string>>;
  series: Array<{ label: Record<'es' | 'en', string>; values: number[]; tone: BarChartTone }>;
  alt: Record<'es' | 'en', string>;
}

/** Each series retains one value per category; incomplete data is never padded. */
export function groupedBarChartLayout(chart: ReviewedGroupedBarChartDescriptor) {
  if (chart.categories.length === 0 || chart.series.length === 0 || chart.series.some(series => series.values.length !== chart.categories.length)) return null;
  const layout = barChartLayout({
    kind: 'bar-chart', maximum: chart.maximum, step: chart.step, alt: chart.alt,
    rows: chart.series.flatMap(series => series.values.map(value => ({ value, label: series.label, tone: series.tone }))),
  });
  if (!layout) return null;
  return {
    ticks: layout.ticks,
    ratios: chart.series.map(series => series.values.map(value => value / chart.maximum)),
  };
}