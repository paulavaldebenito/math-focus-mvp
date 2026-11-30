import type { ReviewedBarChartDescriptor } from './reviewedBarCharts.js';

/** Zero-origin proportional geometry; invalid data is never silently rounded. */
export function barChartLayout(chart: ReviewedBarChartDescriptor) {
  if (!Number.isFinite(chart.maximum) || chart.maximum <= 0 || !Number.isInteger(chart.maximum) || !Number.isInteger(chart.step) || chart.step <= 0 || chart.step > chart.maximum || chart.rows.length === 0 || chart.rows.some(row => !Number.isFinite(row.value) || row.value < 0 || row.value > chart.maximum)) {
    return null;
  }
  return {
    ticks: Array.from({length: Math.floor(chart.maximum / chart.step) + 1}, (_, index) => index * chart.step),
    ratios: chart.rows.map(row => row.value / chart.maximum),
  };
}