import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { groupedBarChartLayout, type ReviewedGroupedBarChartDescriptor } from './groupedBarChartLayout.js';
import { reviewedGroupedBarChart } from './reviewedGroupedBarCharts.js';
import { groupedBarChartCases } from './reviewedGroupedBarCharts.fixtures.js';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { LangReactContext } from './i18n.js';

describe('Reviewed grouped bar chart quantities', () => {
  for (const item of groupedBarChartCases) {
    for (const lang of ['es', 'en'] as const) {
      it(`retains every series/category quantity for ${item.id} in ${lang}`, () => {
        const src = { es: `/banco-imagenes/${item.grade}/es/${item.id}.svg`, en: `/banco-imagenes/${item.grade}/en/${item.id}.svg` };
        const chart = reviewedGroupedBarChart(src);
        if (!chart) throw new Error('Missing reviewed grouped chart');
        expect(chart.series.map(series => series.values)).toEqual(item.values);
        expect(chart.series.map(series => series.tone)).toEqual(item.tones);
        expect(chart.maximum).toBe(item.maximum);
        expect(chart.step).toBe(item.step);
        expect(groupedBarChartLayout(chart)?.ticks).toEqual(item.ticks);
        expect(groupedBarChartLayout(chart)?.ratios).toEqual(item.values.map(values => values.map(value => value / item.maximum)));
        const { container } = render(<LangReactContext.Provider value={{ lang, setLang: () => {} }}>
          <ExerciseIllustration image={{ kind: 'bar_chart', src, size: { es: { width: 640, height: 670 }, en: { width: 640, height: 670 } }, alt: { es: '', en: '' } }} visual={{ kind: 'combine', a: 1, b: 2, emoji: '🐶' }} />
        </LangReactContext.Provider>);
        for (const [index, values] of item.values.entries()) {
          expect(Array.from(container.querySelectorAll(`.reviewed-grouped-bar-chart-group [data-series="${index}"]`), el => Number(el.getAttribute('data-value')))).toEqual(values);
        }
        expect(reviewedGroupedBarChart({ ...src, en: '/unreviewed.svg' })).toBeNull();
        expect(reviewedGroupedBarChart({ es: src.es.replace('6_basico', '5_basico'), en: src.en.replace('6_basico', '5_basico') })).toBeNull();
      });
    }
  }
  const base: ReviewedGroupedBarChartDescriptor = { kind: 'grouped-bar-chart', maximum: 5, step: 1, categories: [{ es: '', en: '' }, { es: '', en: '' }], series: [{ label: { es: '', en: '' }, values: [2, 3], tone: 'red' }, { label: { es: '', en: '' }, values: [4, 1], tone: 'blue' }], alt: { es: '', en: '' } };
  it('rejects a missing category value instead of padding it with zero', () => {
    expect(groupedBarChartLayout({ ...base, series: [{ label: { es: '', en: '' }, values: [2], tone: 'red' }] })).toBeNull();
  });
  it('rejects values beyond the axis instead of clipping them', () => {
    expect(groupedBarChartLayout({ ...base, series: [{ label: { es: '', en: '' }, values: [2, 6], tone: 'red' }] })).toBeNull();
  });
  it('keeps red-team and blue-team totals separate', () => {
    const chart = reviewedGroupedBarChart({ es: '/banco-imagenes/6_basico/es/cmuli7js201r36krhp52wm51y.svg', en: '/banco-imagenes/6_basico/en/cmuli7js201r36krhp52wm51y.svg' });
    if (!chart) throw new Error('Missing reviewed grouped chart');
    expect(chart.series.map(series => series.values.reduce((a, b) => a + b, 0))).toEqual([10, 8]);
  });
});