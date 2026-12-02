import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { DistinctGroupsDrawing } from '../components/DistinctGroupsDrawing.js';
import { BaseTenSubtraction } from '../components/BaseTenSubtraction.js';
import { reviewedDistinctGroups } from './reviewedDistinctGroups.js';
import { reviewedMvpPresentationFor, reviewedMvpSteps } from './reviewedMvpPresentation.js';
import { canCrossBaseTen } from './subtractionDrawing.js';
import { illustratedVariants } from '../components/IllustratedObject.js';
describe('reviewed group coherence', () => {
  it('shows exactly eight red jerseys and seven blue jerseys out of fifteen', () => {
    const e = reviewedDistinctGroups['cmulu2tln00zg4crhuq4wy3qz'];
    if (!e?.groups || e.groups.kind !== 'partWhole') throw new Error('Missing jersey review');
    expect(e.groups.total).toBe(15);
    expect([e.groups.a.n, e.groups.b.n]).toEqual([8, 7]);
    expect([e.groups.a.object, e.groups.b.object]).toEqual(['jersey-red', 'jersey-blue']);
    const { container } = render(<DistinctGroupsDrawing groups={e.groups} lang="es" />);
    expect(container.querySelectorAll('img.art-jersey-red')).toHaveLength(8);
    expect(container.querySelectorAll('img.art-jersey-blue')).toHaveLength(7);
  });
  for (const [id, e] of Object.entries(reviewedDistinctGroups)) it(`preserves reviewed groups and steps: ${id}`, () => {
    const g = e.groups;
    if (!g) throw new Error('Missing groups');
    const v = e.source.visual;
    if (v?.kind === 'faltante' && g.kind === 'partWhole') expect([g.a.n, g.a.n + g.b.n]).toEqual([v.known, v.total]);
    else if (v?.kind === 'combine') expect([g.a.n, g.b.n]).toEqual([v.a, v.b]);
    else if (v?.kind === 'dosgrupos') expect([g.a.n, g.b.n]).toEqual([v.a.n, v.b.n]);
    else if (v === null && e.source.image && g.kind === 'sum') expect(e.originalPrompt?.es).toContain(`${g.a.n} ${g.a.label.es.split(' ')[0].toLowerCase()}`);
    else throw new Error('Unreviewed source');
    expect(reviewedMvpSteps(e, id, v).length).toBeGreaterThan(0);
    const sourceImage = e.source.image ? { kind: 'rows', src: e.source.image, alt: { es: '', en: '' }, size: { es: { width: 1, height: 1 }, en: { width: 1, height: 1 } } } : null;
    expect(reviewedMvpPresentationFor(id, sourceImage, v)).toBe(e);
    expect(reviewedMvpPresentationFor(id, null, { kind: 'faltante', known: 8, total: 16, emoji: '👕' })).toBeUndefined();
    if (e.alternativeImage) {
      const image = { kind: 'part_whole', src: e.alternativeImage, alt: { es: '', en: '' }, size: { es: { width: 1, height: 1 }, en: { width: 1, height: 1 } } };
      expect(reviewedMvpPresentationFor(id, image, v)).toBe(e);
      expect(reviewedMvpPresentationFor(id, { ...image, src: { ...e.alternativeImage, en: '/wrong.png' } }, v)).toBeUndefined();
    }
  });
  it('uses only hand-drawn objects within every reviewed group drawing', () => {
    for (const [id, e] of Object.entries(reviewedDistinctGroups)) {
      if (!e.groups) throw new Error(`Missing groups: ${id}`);
      const { container, unmount } = render(<DistinctGroupsDrawing groups={e.groups} lang="es" />);
      expect(container.querySelectorAll('img'), id).toHaveLength(e.groups.a.n + e.groups.b.n);
      expect(container.textContent, id).not.toMatch(/\p{Extended_Pictographic}/u);
      unmount();
    }
  });
  it('uses natural hand-drawn artwork for both star and apple colour groups', () => {
    for (const id of ['cmulu2tan00ql4crhka3gni80', 'cmulu2tdk00sf4crhkey2bihf']) {
      const e = reviewedDistinctGroups[id];
      if (!e?.groups) throw new Error(`Missing colour review: ${id}`);
      const { container } = render(<DistinctGroupsDrawing groups={e.groups} lang="es" />);
      expect(container.querySelectorAll('img')).toHaveLength(20);
      expect(container.textContent).not.toMatch(/⭐|🍎/u);
    }
  });
  it('labels separated objects with the action and grammatical gender from each story', () => {
    const expected: Record<string, [string, string]> = {
      cmuli7i2r002x6krht3ui493f: ['Regaladas', 'Given away'],
      cmulu2tls00zl4crhco6gnv5c: ['Prestadas', 'Lent'],
      cmulu2tmm010k4crh69pxwaxx: ['Dadas', 'Given'],
      cmulu2tn801194crhetahqf4u: ['Regalados', 'Given away'],
      cmulu2tnw011y4crh70dmwjmw: ['Regaladas', 'Given away'],
      cmulu2tod012i4crhn944bxet: ['Regalados', 'Given away'],
      cmulu2tov01324crht3t6100p: ['Regaladas', 'Given away'],
      cmulu2tpc013m4crh3j39gfh1: ['Regaladas', 'Given away'],
      cmulu2tq2014g4crh10zw82d7: ['Plantadas', 'Planted'],
      cmulu2tqj01504crhsxz02mna: ['Prestadas', 'Lent'],
      cmulu2tr3015k4crhcrahw3o1: ['Prestados', 'Lent'],
    };
    for (const [id, labels] of Object.entries(expected)) {
      const g = reviewedDistinctGroups[id]?.groups;
      expect(g?.kind, id).toBe('partWhole');
      if (g?.kind === 'partWhole') expect([g.b.label.es, g.b.label.en], id).toEqual(labels);
    }
    expect(JSON.stringify(reviewedDistinctGroups)).not.toContain('Apartados');
  });
  it('uses third-person labels for another person and second person only for tú stories', () => {
    const thirdPerson = [
      'cmuli7i3d00376krh7kdezsjs', 'cmulu2tm200zv4crhmpzwkqpf', 'cmulu2tm501004crheon8i8sc',
      'cmulu2tmw010u4crhtter0afp', 'cmulu2tng011j4crhgmap2u2w', 'cmulu2to401284crhbknwjt5q',
      'cmulu2tol012s4crhh04mk36i', 'cmulu2tp4013c4crhb8eqozhm', 'cmulu2tpl013w4crhnm4ijti8',
      'cmulu2tqu015a4crhy86nw0xp', 'cmulu2trb015u4crhrhi3ej85',
    ];
    for (const id of thirdPerson) {
      const g = reviewedDistinctGroups[id]?.groups;
      expect(g?.a.label.es, id).toBe('Ya tiene');
      expect(g?.a.label.en, id).toBe('Already has');
    }
    for (const id of ['cmulu2tnl011o4crhqvuq36qn', 'cmulu2tpp01414crh9uwie02a']) {
      expect(reviewedDistinctGroups[id]?.groups?.a.label.es, id).toBe('Ya tienes');
    }
    expect(reviewedDistinctGroups['cmuli7i0x001t6krhjv4vtmvm']?.groups?.a.label.es).toBe('Cantidad inicial');
  });
  it('draws 11 controllers and 7 keyboards with different artwork', () => {
    const g = reviewedDistinctGroups['cmulu2to001234crhh09io1dx']?.groups;
    if (!g || g.kind !== 'partWhole') throw new Error('Missing keyboard review');
    expect([g.a.n, g.a.object, g.b.n, g.b.object, g.total]).toEqual([11, 'game-controller', 7, 'keyboard', 18]);
    const { container } = render(<DistinctGroupsDrawing groups={g} lang="es" />);
    const [a, b] = [0, 1].map(i => container.querySelectorAll('.distinct-group').item(i)?.querySelector('img')?.getAttribute('src'));
    expect(a).toBeTruthy();
    expect(a).not.toBe(b);
  });
  it('draws 7 red and 9 blue puzzle pieces, and 6 big and 8 small waves', () => {
    const p = reviewedDistinctGroups['cmulu2su500bc4crhem6wljx6']?.groups;
    const w = reviewedDistinctGroups['cmulu2t3100ks4crhi4zz5gv6']?.groups;
    expect([p?.a.n, p?.a.object, p?.b.n, p?.b.object]).toEqual([7, 'puzzle-red', 9, 'puzzle-blue']);
    expect([w?.a.n, w?.a.object, w?.b.n, w?.b.object]).toEqual([6, 'wave-large', 8, 'wave-small']);
  });
  it('keeps 63 green trees and 26 red trees in exact ten-object frames', () => {
    const e = reviewedDistinctGroups['cmulu2usb02594crhpgl0srgb'];
    if (!e?.groups) throw new Error('Missing tree review');
    expect([e.groups.a.object, e.groups.b.object]).toEqual(['tree-green', 'tree-red']);
    expect(illustratedVariants['tree-green']?.base).toBe('sapling');
    expect(illustratedVariants['tree-red']?.base).toBe('sapling');
    const { container } = render(<DistinctGroupsDrawing groups={e.groups} lang="es" />);
    expect(container.querySelectorAll('.distinct-group').item(0)?.querySelectorAll('img')).toHaveLength(63);
    expect(container.querySelectorAll('.distinct-group').item(1)?.querySelectorAll('img')).toHaveLength(26);
    expect(container.querySelectorAll('.counting-ten-frame')).toHaveLength(8);
    expect(container.querySelectorAll('.counting-ten-frame img')).toHaveLength(80);
  });
  it('crosses one ten out of twelve, leaving two units', () => {
    const { container } = render(<BaseTenSubtraction total={12} removed={10} lang="es" />);
    expect(container.querySelectorAll('.base-ten-piece-10')).toHaveLength(1);
    expect(container.querySelectorAll('.base-ten-piece-10.removed')).toHaveLength(1);
    expect(container.querySelectorAll('.base-ten-piece-1:not(.removed)')).toHaveLength(2);
    expect(container.querySelectorAll('.base-ten-columns')).toHaveLength(1);
  });
  it('does not cross whole tens when exchanging is required', () => {
    expect(canCrossBaseTen(12, 10)).toBe(true);
    expect(canCrossBaseTen(12, 5)).toBe(false);
    expect(canCrossBaseTen(3, 5)).toBe(false);
  });
});
