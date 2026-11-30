import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ExerciseIllustration } from '../components/ExerciseIllustration.js';
import { reviewedIllustration } from './reviewedIllustrations.js';
import type { ExerciseVisualDescriptor } from '../api/types.js';
import { LangReactContext } from './i18n.js';
const cases: Array<[string, ExerciseVisualDescriptor, number, number]> = [
  ['cmtsx18m9004uftrhu53md25s', { kind: 'takeaway', total: 14, removed: 6, emoji: '🎵' }, 14, 6],
  ['cmtsx18ml0054ftrh1na35zf9', { kind: 'takeaway', total: 20, removed: 15, emoji: '🎵' }, 20, 15],
  ['cmulu2sp4006h4crhp6dmispi', { kind: 'combine', a: 7, b: 6, emoji: '🎵' }, 13, 0],
  ['cmulu2soc005n4crhcohrs12a', { kind: 'combine', a: 3, b: 4, emoji: '🎵' }, 7, 0],
  ['cmulu2sre008u4crhxqhjp2an', { kind: 'takeaway', total: 20, removed: 15, emoji: 'counter' }, 20, 15],
  ['cmulu2str00ax4crh1gchvq8w', { kind: 'combine', a: 8, b: 9, emoji: 'counter' }, 17, 0],
  ['cmulu2skl001m4crhecg7c6bb', { kind: 'combine', a: 6, b: 8, emoji: 'counter' }, 14, 0],
  ['cmulu2slc002b4crhpfcbudt9', { kind: 'combine', a: 8, b: 9, emoji: 'counter' }, 17, 0],
  ['cmtsx18me004zftrhonsvha00', { kind: 'combine', a: 9, b: 9, emoji: '🎵' }, 18, 0],
  ['cmulu2stv00b24crh5y4ge5m2', { kind: 'takeaway', total: 19, removed: 12, emoji: 'race-track' }, 19, 12],
  ['cmulu2ste00ai4crhz4w65bhk', { kind: 'combine', a: 9, b: 4, emoji: 'game-platform' }, 13, 0],
  [
    "cmtsx18eu0009ftrhq7sr27q6",
    {
      "kind": "combine",
      "a": 6,
      "b": 7,
      "emoji": "counter"
    },
    13,
    0
  ],
  [
    "cmtsx18f8000eftrhakfbmmfu",
    {
      "kind": "takeaway",
      "total": 20,
      "removed": 20,
      "emoji": "counter"
    },
    20,
    20
  ],
  [
    "cmtsx18fj000jftrh9asm8y1x",
    {
      "kind": "combine",
      "a": 8,
      "b": 5,
      "emoji": "counter"
    },
    13,
    0
  ],
  [
    "cmtsx18gf000tftrhfygd1s4r",
    {
      "kind": "combine",
      "a": 9,
      "b": 9,
      "emoji": "counter"
    },
    18,
    0
  ],
  [
    "cmtsx18h00013ftrhz8ypk5dd",
    {
      "kind": "combine",
      "a": 3,
      "b": 4,
      "emoji": "counter"
    },
    7,
    0
  ],
  [
    "cmtsx18h80018ftrhnvm5z7zw",
    {
      "kind": "takeaway",
      "total": 9,
      "removed": 3,
      "emoji": "counter"
    },
    9,
    3
  ],
  [
    "cmtsx18hf001dftrhke4q50u9",
    {
      "kind": "combine",
      "a": 5,
      "b": 5,
      "emoji": "counter"
    },
    10,
    0
  ],
  [
    "cmtsx18hu001nftrhnc8x8esf",
    {
      "kind": "takeaway",
      "total": 10,
      "removed": 4,
      "emoji": "counter"
    },
    10,
    4
  ],
  [
    "cmtsx18i6001sftrhzf0a2fnp",
    {
      "kind": "combine",
      "a": 2,
      "b": 6,
      "emoji": "counter"
    },
    8,
    0
  ],
  [
    "cmtsx18ie001xftrhzk6nkluu",
    {
      "kind": "combine",
      "a": 7,
      "b": 6,
      "emoji": "counter"
    },
    13,
    0
  ],
  [
    "cmtsx18ir0027ftrhx0zhqlt2",
    {
      "kind": "takeaway",
      "total": 12,
      "removed": 5,
      "emoji": "counter"
    },
    12,
    5
  ],
  [
    "cmtsx18iz002cftrhu1s1grtm",
    {
      "kind": "combine",
      "a": 6,
      "b": 8,
      "emoji": "counter"
    },
    14,
    0
  ],
  [
    "cmtsx18jb002mftrh0sl478uy",
    {
      "kind": "combine",
      "a": 9,
      "b": 4,
      "emoji": "counter"
    },
    13,
    0
  ],
  [
    "cmtsx18jl002rftrh5z7kbkxy",
    {
      "kind": "takeaway",
      "total": 20,
      "removed": 8,
      "emoji": "counter"
    },
    20,
    8
  ],
  [
    "cmtsx18jy0031ftrhp3m38q0w",
    {
      "kind": "combine",
      "a": 8,
      "b": 9,
      "emoji": "counter"
    },
    17,
    0
  ],
  [
    "cmtsx18k30036ftrhwiedrcc1",
    {
      "kind": "takeaway",
      "total": 19,
      "removed": 12,
      "emoji": "counter"
    },
    19,
    12
  ],
  [
    "cmtsx18kg003gftrht3f686ey",
    {
      "kind": "combine",
      "a": 7,
      "b": 9,
      "emoji": "counter"
    },
    16,
    0
  ],
  [
    "cmtsx18ru008dftrhd6swlec4",
    {
      "kind": "compare",
      "a": 3,
      "b": 9,
      "emoji": "counter"
    },
    12,
    0
  ],
  [
    "cmtsx18s1008gftrhwiugs034",
    {
      "kind": "compare",
      "a": 15,
      "b": 6,
      "emoji": "counter"
    },
    21,
    0
  ],
  [
    "cmtsx18s4008jftrhg50dxsyw",
    {
      "kind": "compare",
      "a": 8,
      "b": 2,
      "emoji": "counter"
    },
    10,
    0
  ],
  [
    "cmtsx18sa008mftrhg4sdolqa",
    {
      "kind": "compare",
      "a": 4,
      "b": 17,
      "emoji": "counter"
    },
    21,
    0
  ],
  ['cmtsx18j6002hftrh806bi1sn', {"kind": "takeaway", "total": 16, "removed": 9, "emoji": "sticker"}, 16, 9],
  ['cmulu2snq004y4crhp8fbmk08', {"kind": "takeaway", "total": 20, "removed": 20, "emoji": "🎼"}, 20, 20],
  ['cmulu2sny00584crh6meikvqr', {"kind": "takeaway", "total": 14, "removed": 6, "emoji": "jingle-bell"}, 14, 6],
  ['cmulu2so8005i4crhm4ika666', {"kind": "takeaway", "total": 20, "removed": 15, "emoji": "🎼"}, 20, 15],
  ['cmulu2sop00624crh699js7dj', {"kind": "takeaway", "total": 6, "removed": 2, "emoji": "tambourine"}, 6, 2],
  ['cmulu2sot00674crh9n1xxxb2', {"kind": "takeaway", "total": 10, "removed": 4, "emoji": "chair"}, 10, 4],
  ['cmulu2sp8006m4crhjnt3tf33', {"kind": "takeaway", "total": 15, "removed": 7, "emoji": "guitar-pick"}, 15, 7],
  ['cmulu2spv007b4crh0mejjv2x', {"kind": "takeaway", "total": 20, "removed": 8, "emoji": "chair"}, 20, 8],
  ['cmulu2sq8007q4crh3mx8we3t', {"kind": "takeaway", "total": 19, "removed": 12, "emoji": "chair"}, 19, 12],
  ['cmulu2sru00944crh88rgcmxq', {"kind": "takeaway", "total": 9, "removed": 3, "emoji": "treasure-chest"}, 9, 3],
  ['cmulu2sry00994crhf68qrhhy', {"kind": "combine", "a": 5, "b": 5, "emoji": "game-controller"}, 10, 0],
  ['cmulu2su900bh4crhuxvtr60d', {"kind": "takeaway", "total": 14, "removed": 6, "emoji": "food-capsule"}, 14, 6],
  ['cmulu2sue00bm4crhdl42xkb9', {"kind": "takeaway", "total": 20, "removed": 15, "emoji": "space-tool"}, 20, 15],
  ['cmulu2sum00bw4crhejfewzvx', {"kind": "takeaway", "total": 15, "removed": 7, "emoji": "food-tube"}, 15, 7],
  ['cmulu2suq00c14crhzo5xopjx', {"kind": "takeaway", "total": 16, "removed": 9, "emoji": "sticker"}, 16, 9],
  ['cmulu2sx600eo4crh0kofvbii', {"kind": "takeaway", "total": 16, "removed": 9, "emoji": "dinosaur-card"}, 16, 9],
  ['cmulu2sxr00fd4crh4nrw3ica', {"kind": "takeaway", "total": 19, "removed": 12, "emoji": "dinosaur-skeleton"}, 19, 12],
  ['cmulu2sxv00fi4crh324xklna', {"kind": "takeaway", "total": 20, "removed": 14, "emoji": "paintbrush"}, 20, 14],
  ['cmulu2szf00h64crh4k10etag', {"kind": "takeaway", "total": 10, "removed": 4, "emoji": "marraqueta"}, 10, 4],
  ['cmulu2szw00hq4crhi5wiptrn', {"kind": "takeaway", "total": 12, "removed": 5, "emoji": "pastry"}, 12, 5],
  ['cmulu2t0g00ia4crh0nfuj088', {"kind": "takeaway", "total": 20, "removed": 8, "emoji": "pancake"}, 20, 8],
  ['cmulu2t0w00ip4crhc5uvbill', {"kind": "takeaway", "total": 19, "removed": 12, "emoji": "🍕"}, 19, 12],
  ['cmulu2t3r00lm4crhrdakibjk', {"kind": "takeaway", "total": 14, "removed": 6, "emoji": "basketball"}, 14, 6],
  ['cmulu2t3w00lr4crhy88ah88i', {"kind": "takeaway", "total": 20, "removed": 15, "emoji": "gymnastics-ribbon"}, 20, 15],
  ['cmulu2t3z00lw4crh3n8qufsa', {"kind": "takeaway", "total": 6, "removed": 2, "emoji": "🏐"}, 6, 2],
  ['cmulu2t4700m64crh3jfs2inm', {"kind": "takeaway", "total": 16, "removed": 9, "emoji": "🏅"}, 16, 9],
  ['cmulu2t4d00mb4crhw2oralan', {"kind": "takeaway", "total": 18, "removed": 11, "emoji": "table-tennis-paddle"}, 18, 11],
  ['cmulu2t4i00mg4crhqkalvfz5', {"kind": "takeaway", "total": 20, "removed": 14, "emoji": "swim-cap"}, 20, 14],
  ['cmulu2t5900na4crh3ohib6qz', {"kind": "takeaway", "total": 18, "removed": 11, "emoji": "person"}, 18, 11],
  ['cmulu2slk002l4crh1z87xy9g', {"kind": "takeaway", "total": 20, "removed": 14, "emoji": "🎟️"}, 20, 14],
  ['cmulu2t6o00nt4crhvcq79qpp', {"kind": "compare", "a": 4, "b": 17, "emoji": "ball"}, 21, 0],
  ['cmulu2tcn00rw4crh45zqdh3m', {"kind": "compare", "a": 4, "b": 17, "emoji": "🍰"}, 21, 0],
  ['cmulu2tdx00so4crhhjlp1nl2', {"kind": "compare", "a": 4, "b": 17, "emoji": "sapling"}, 21, 0],
];

const expectedAssets: Record<string, string> = {
  cmtsx18m9004uftrhu53md25s: 'illustrated-note',
  cmtsx18ml0054ftrh1na35zf9: 'illustrated-note',
  cmulu2sp4006h4crhp6dmispi: 'illustrated-note',
  cmulu2soc005n4crhcohrs12a: 'illustrated-note',
  cmtsx18me004zftrhonsvha00: 'illustrated-note',
  cmulu2so8005i4crhm4ika666: 'illustrated-sheet-music',
  cmulu2sot00674crh9n1xxxb2: 'illustrated-chair',
  cmulu2spv007b4crh0mejjv2x: 'illustrated-chair',
  cmulu2sq8007q4crh3mx8we3t: 'illustrated-chair',
  cmulu2suq00c14crhzo5xopjx: 'illustrated-sticker',
  cmulu2sx600eo4crh0kofvbii: 'illustrated-dinosaur-card',
  cmulu2szw00hq4crhi5wiptrn: 'illustrated-pastry',
  cmulu2t3z00lw4crh3n8qufsa: 'illustrated-volleyball',
  cmulu2t4700m64crh3jfs2inm: 'illustrated-medal',
  cmulu2tcn00rw4crh45zqdh3m: 'illustrated-cake',
  cmulu2tdx00so4crhhjlp1nl2: 'illustrated-sapling',
  cmulu2t6o00nt4crhvcq79qpp: 'illustrated-ball',
  cmulu2slk002l4crh1z87xy9g: 'illustrated-ticket',
  cmulu2t5900na4crh3ohib6qz: 'illustrated-person',
  cmulu2t4i00mg4crhqkalvfz5: 'illustrated-swim-cap',
  cmulu2t4d00mb4crhw2oralan: 'illustrated-table-tennis-paddle',
  cmulu2t3w00lr4crhy88ah88i: 'illustrated-gymnastics-ribbon',
  cmulu2t3r00lm4crhrdakibjk: 'illustrated-basketball',
  cmulu2t0w00ip4crhc5uvbill: 'illustrated-pizza',
  cmulu2t0g00ia4crh0nfuj088: 'illustrated-pancake',
  cmulu2szf00h64crh4k10etag: 'illustrated-marraqueta',
  cmulu2sxr00fd4crh4nrw3ica: 'illustrated-dinosaur-skeleton',
  cmulu2sum00bw4crhejfewzvx: 'illustrated-food-tube',
  cmulu2sue00bm4crhdl42xkb9: 'illustrated-space-tool',
  cmulu2sry00994crhf68qrhhy: 'illustrated-game-controller',
  cmulu2sru00944crh88rgcmxq: 'illustrated-treasure-chest',
  cmulu2sp8006m4crhjnt3tf33: 'illustrated-guitar-pick',
  cmulu2sop00624crh699js7dj: 'illustrated-tambourine',
  cmulu2sny00584crh6meikvqr: 'illustrated-jingle-bell',
  cmulu2snq004y4crhp8fbmk08: 'illustrated-sheet-music',
  cmtsx18j6002hftrh806bi1sn: 'illustrated-sticker',
  cmulu2sxv00fi4crh324xklna: 'illustrated-paintbrush',
  cmulu2su900bh4crhuxvtr60d: 'illustrated-food-capsule',
  cmulu2ste00ai4crhz4w65bhk: 'illustrated-game-platform',
  cmulu2stv00b24crh5y4ge5m2: 'illustrated-race-track',
};

describe('Reviewed first-grade counting objects', () => {
 for (const [id, descriptor, count, removed] of cases) {
  for (const lang of ['es','en'] as const) {
   it(`preserves the exact object and quantities for ${id} in ${lang}`, () => {
    const src={es:`/banco-imagenes/1_basico/es/${id}.svg`,en:`/banco-imagenes/1_basico/en/${id}.svg`};
    expect(reviewedIllustration(src)).toEqual(descriptor);
    const {container}=render(<LangReactContext.Provider value={{lang,setLang:()=>{}}}><ExerciseIllustration image={{kind:'counting',src,size:{es:{width:640,height:502},en:{width:640,height:502}},alt:{es:'Conteo',en:'Counting'}}}/></LangReactContext.Provider>);
    expect(container.querySelectorAll('.illustrated-object')).toHaveLength(count);
    const expectedAsset = expectedAssets[id];
    if (expectedAsset) expect(container.querySelector('.illustrated-object')?.getAttribute('src')).toContain(expectedAsset);
    expect(container.querySelectorAll('.removed')).toHaveLength(removed);
    expect(reviewedIllustration({...src,en:'/unreviewed.svg'})).toBeNull();
   });
  }
 }
});
