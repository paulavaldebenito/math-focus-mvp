import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { reviewedBarChart } from './reviewedBarCharts.js';
import { barChartLayout } from './barChartLayout.js';
import { barChartCases } from './reviewedBarCharts.fixtures.js';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { LangReactContext } from './i18n.js';

describe('Exact reviewed second-grade bar chart data', () => {
  for (const item of barChartCases) {
    for (const lang of ['es','en'] as const) {
      it(`preserves values, unit scale and category tones for ${item.id} in ${lang}`, () => {
        const src = {es:`/banco-imagenes/2_basico/es/${item.id}.svg`, en:`/banco-imagenes/2_basico/en/${item.id}.svg`};
        const chart = reviewedBarChart(src);
        if (!chart) throw new Error('Missing reviewed chart');
        expect(chart.rows.map(row => row.value)).toEqual(item.values);
        expect(chart.maximum).toBe(item.maximum);
        expect(chart.step).toBe(1);
        expect(chart.rows.map(row => row.tone)).toEqual(item.tones);
        const layout = barChartLayout(chart);
        expect(layout?.ticks).toEqual(Array.from({length:item.maximum+1},(_,value)=>value));
        expect(layout?.ratios).toEqual(item.values.map(value => value / item.maximum));
        const {container} = render(<LangReactContext.Provider value={{lang,setLang:()=>{}}}>
          <ExerciseIllustration image={{kind:'bar_chart',src,size:{es:{width:640,height:569},en:{width:640,height:569}},alt:{es:'Gráfico',en:'Chart'}}} visual={{kind:'combine',a:1,b:2,emoji:'🐶'}} />
        </LangReactContext.Provider>);
        expect(Array.from(container.querySelectorAll('.reviewed-bar-chart-value'),el=>Number(el.textContent))).toEqual(item.values);
        expect(reviewedBarChart({...src,en:'/unreviewed.svg'})).toBeNull();
        expect(reviewedBarChart({...src,es:src.es.replace('2_basico','3_basico')})).toBeNull();
      });
    }
  }
  it('rejects a value above the maximum instead of distorting it', () => {
    expect(barChartLayout({kind:'bar-chart',maximum:6,step:1,rows:[{value:7,label:{es:'A',en:'A'},tone:'first'}],alt:{es:'',en:''}})).toBeNull();
  });
  it('rejects an invalid scale instead of inventing its interval', () => {
    expect(barChartLayout({kind:'bar-chart',maximum:6,step:0,rows:[{value:4,label:{es:'A',en:'A'},tone:'first'}],alt:{es:'',en:''}})).toBeNull();
  });
});