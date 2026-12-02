import { describe, expect, it } from 'vitest';
import { reviewedGeometrySteps, reviewedGeometryImage } from './reviewedGeometrySteps.js';
import { geometryStepSources } from './reviewedGeometryStepsData.js';

const img = (src: string) => ({ kind: 'shape', size: { es: { width: 1, height: 1 }, en: { width: 1, height: 1 } }, src: { es: src, en: src }, alt: { es: '', en: '' } });

describe('pasos revisados de geometría', () => {
  it('el triángulo 60° y 50° termina en 70°', () => {
    const [id, [, es]] = Object.entries(geometryStepSources).find(([, s]) => s[1]?.includes('cmuli7jou01nk6krhybfiwywv'))!;
    expect(reviewedGeometrySteps(id, img(es!)).at(-1)!.es).toContain('= 70°');
  });
  it('no se aplica si la imagen cambió', () => {
    const [id] = Object.entries(geometryStepSources).find(([, s]) => s[1] !== null)!;
    expect(reviewedGeometrySteps(id, img('/otra.png'))).toEqual([]);
  });
  it('las preguntas sin imagen reciben un dibujo existente solo si no traen otro', () => {
    expect(reviewedGeometryImage('cmvpjq7fq000eggrh1c5f5m3r', null, null)?.src.es).toContain('shape.png');
    expect(reviewedGeometryImage('cmvpjq7fq000eggrh1c5f5m3r', img('/x.png'), null)).toBeUndefined();
  });
});
