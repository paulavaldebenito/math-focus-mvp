import { describe, expect, it } from 'vitest';
import { olderLearningData } from './olderLearningData.js';
import { balanceSteps, balanceValue, geometryMeasure, matchesOlderSource } from './olderLearning.js';
import ids from '../../../server/prisma/seed/ids/ids_ejercicios.json';

function aidFor(id: string) {
  const aid = olderLearningData[id];
  if (!aid) throw new Error(`Missing reviewed aid ${id}`);
  return aid;
}

describe('Reviewed bank support for older learners', () => {
  it('x + 5 = 12 keeps both sides equal with x = 7', () => {
    const aid = aidFor('cmuli7jnj01m56krhey3zpvso');
    if (aid.kind !== 'balance') throw new Error('Expected balance');
    expect([aid.left, aid.right]).toEqual(['x + 5', '12']);
    expect(balanceValue(aid)).toBe(7);
    expect(aid.a * 7 + aid.b).toBe(aid.c);
  });
  it('each literal balance solution occurs in its original bank choices', () => {
    const bank = new Map(ids.map(row => [row.id, row]));
    for (const [id, aid] of Object.entries(olderLearningData)) {
      if (aid.kind !== 'balance' || aid.task !== 'solve') continue;
      const row = bank.get(id);
      if (!row) throw new Error(`Missing original row ${id}`);
      const choices = Object.keys(row.options).filter(label => /^\$?[\d.]+$/.test(label)).map(label => Number(label.replace(/[^\d-]/g, '')));
      expect(choices, id).toContain(balanceValue(aid));
      expect(aid.a * balanceValue(aid) + aid.b, id).toBe(aid.c);
    }
  });
  it('equation-choice questions keep their task instead of asking for x', () => {
    const aid = aidFor('cmuli7jeh01d26krhwm322ceb');
    if (aid.kind !== 'balance') throw new Error('Expected balance');
    expect(aid.task).toBe('write');
    expect(aid.equation).toBe('n + 19 = 32');
    expect(balanceSteps(aid)).toHaveLength(2);
  });
  it('5 by 3 cm has area 15 and a 3 cm cube has volume 27', () => {
    const area = aidFor('cmuli7j68014g6krhbemyci4h');
    const volume = aidFor('cmuli7jq401oz6krhm2a8p11v');
    if (area.kind !== 'formula' || volume.kind !== 'formula') throw new Error('Expected formulas');
    expect(geometryMeasure(area)).toBe(15);
    expect(geometryMeasure(volume)).toBe(27);
  });
  it('a square cookie with side 7 cm keeps perimeter 28, not area 49', () => {
    const aid = aidFor('cmulu2z7j06hg4crhqik9p4zv');
    if (aid.kind !== 'formula') throw new Error('Expected formula');
    expect(aid.topic).toBe('perimeter');
    expect(geometryMeasure(aid)).toBe(28);
  });
  it('cake portions and crossed portions preserve 7/9 minus 2/9', () => {
    const aid = aidFor('cmulu2zul074i4crhom41mrjl');
    if (aid.kind !== 'object') throw new Error('Expected cake');
    expect(aid.shape).toBe('cake');
    expect(aid.figures).toEqual([{ parts: 9, shaded: 7, removed: 2 }]);
  });
  it('same perimeter does not mean same area: 6 × 2 and 4 × 4', () => {
    const aid = aidFor('cmvpjtd4r002cggrhlhc5mmk2');
    if (aid.kind !== 'formula' || !aid.comparisons) throw new Error('Expected comparison');
    const measures = aid.comparisons.map(s => geometryMeasure({ ...aid, dimensions: s.dimensions }));
    expect(measures).toEqual([12, 16]);
    expect(aid.secondary).toBe('perimeter');
  });
  it('three cube-shaped cake boxes remain three distinct objects', () => {
    const aid = aidFor('cmulu2wxl048r4crhnf2rpqm6');
    if (aid.kind !== 'object') throw new Error('Expected boxes');
    expect(aid.copies).toBe(3);
    expect(aid.shape).toBe('cakeBox');
  });
  it('overrides require BOTH original localized paths and never replace new structured data', () => {
    const aid = aidFor('cmuli7j68014g6krhbemyci4h');
    const path = aid.paths[0];
    if (!path) throw new Error('Missing source');
    const image = { kind: 'rectangle', size: { es: { width: 100, height: 100 }, en: { width: 100, height: 100 } }, src: path, alt: { es: '', en: '' } };
    expect(matchesOlderSource(aid, image, null)).toBe(true);
    expect(matchesOlderSource(aid, { ...image, src: { ...path, en: '/other.svg' } }, null)).toBe(false);
    expect(matchesOlderSource(aid, null, null)).toBe(false);
    expect(matchesOlderSource(aid, image, { kind: 'bloques', terms: [12, 5], op: '+' })).toBe(false);
  });
});
