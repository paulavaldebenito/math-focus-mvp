import { reviewedGroupedBarChartsSixthGrade } from './reviewedGroupedBarChartsSixthGrade.js';
import type { ReviewedGroupedBarChartDescriptor } from './groupedBarChartLayout.js';

export function reviewedGroupedBarChart(src: Record<'es' | 'en', string>): ReviewedGroupedBarChartDescriptor | null {
  for (const [id, chart] of Object.entries(reviewedGroupedBarChartsSixthGrade)) {
    if ((['es', 'en'] as const).every(lang => src[lang] === `/banco-imagenes/6_basico/${lang}/${id}.svg`)) return chart;
  }
  return null;
}