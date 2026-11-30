import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { reviewedBarChart } from './reviewedBarCharts.js';
import { barChartLayout } from './barChartLayout.js';
import { upperBarChartCases } from './reviewedUpperBarCharts.fixtures.js';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { LangReactContext } from './i18n.js';

describe('Reviewed upper-grade chart quantities and scales', () => {
  for (const item of upperBarChartCases) {
    for (const lang of ['es', 'en'] as const) {
      it(`preserves original values and scale for ${item.id} in ${lang}`, () => {
        const src = { es: `/banco-imagenes/${item.grade}/es/${item.id}.svg`, en: `/banco-imagenes/${item.grade}/en/${item.id}.svg` };
        const chart = reviewedBarChart(src);
        if (!chart) throw new Error('Missing reviewed chart');
        expect(chart.rows.map(row => row.value)).toEqual(item.values);
        expect(chart.maximum).toBe(item.maximum);
        expect(chart.step).toBe(item.step);
        expect(barChartLayout(chart)?.ticks).toEqual(item.ticks);
        expect(barChartLayout(chart)?.ratios).toEqual(item.values.map(value => value / item.maximum));
        expect(chart.rows.map(row => row.tone)).toEqual(item.tones);
        const { container } = render(<LangReactContext.Provider value={{ lang, setLang: () => {} }}>
          <ExerciseIllustration image={{ kind: 'bar_chart', src, size: { es: { width: 640, height: 569 }, en: { width: 640, height: 569 } }, alt: { es: '', en: '' } }} visual={{ kind: 'combine', a: 1, b: 2, emoji: '🐶' }} />
        </LangReactContext.Provider>);
        expect(Array.from(container.querySelectorAll('.reviewed-bar-chart-value'), el => Number(el.textContent))).toEqual(item.values);
        expect(reviewedBarChart({ ...src, en: '/unreviewed.svg' })).toBeNull();
        expect(reviewedBarChart({ ...src, es: src.es.replace(item.grade, '5_basico') })).toBeNull();
      });
    }
  }
  it('preserves 50 points between 40 and 60 on a twenty-point scale', () => {
    const chart = reviewedBarChart({ es: '/banco-imagenes/4_basico/es/cmuli7j8a016p6krhyrc791vj.svg', en: '/banco-imagenes/4_basico/en/cmuli7j8a016p6krhyrc791vj.svg' });
    if (!chart) throw new Error('Missing reviewed chart');
    expect(chart.rows.map(row => row.value)).toEqual([50, 80]);
    expect(barChartLayout(chart)?.ticks).toEqual([0, 20, 40, 60, 80]);
  });
  it('rejects fractional scale steps instead of silently changing the axis', () => {
    expect(barChartLayout({ kind: 'bar-chart', maximum: 10, step: 0.5, rows: [{ value: 5, label: { es: '', en: '' }, tone: 'first' }], alt: { es: '', en: '' } })).toBeNull();
  });
});