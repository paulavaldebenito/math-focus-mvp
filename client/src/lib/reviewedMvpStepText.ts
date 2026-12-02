import type { ExercisePublic } from '../api/types.js';
import type { Lang } from './i18n.js';
import { reviewedMvpPresentationFor } from './reviewedMvpPresentation.js';

/** Reviewed copied nouns only. Never alter the friend's numbers, operations or line indices. */
const copiedNouns: Record<string, { es: string[]; en: string[] }> = {};
const groups: Array<{ ids: string[]; es: string[]; en: string[] }> = [
  { ids: ['cmvjiu5fg000xaqrhz4xjjfei'], es: ['rojos'], en: ['Red pencils', 'red pencils'] },
  { ids: ['cmvjiu5oc0021aqrhmmkn0st6'], es: ['de menta', 'dulces'], en: ['mint ones', 'candies'] },
  { ids: ['cmvjk8l3m001dp9rhrxb9ck58'], es: ['Rojos y azules', 'Verdes', 'verdes'], en: ['Red and blue', 'Green', 'green ones'] },
  { ids: ['cmulu2v2v02f74crhw1l1oxk6', 'cmulu2v4202gl4crh7qkmz7fj'], es: ['huevos'], en: [] },
  { ids: ['cmulu2uxq029s4crhn90ags8a', 'cmulu2uz202bb4crhf09k9z96', 'cmulu2uzv02ca4crhk1zac3na', 'cmulu2v0m02d44crhrvs3hlji', 'cmulu2v1302dj4crh2936qga9', 'cmulu2v1z02e84crhfp02mk6o', 'cmulu2v3402fh4crhpoa8413k', 'cmulu2v4b02gv4crh7xun9sxg'], es: ['ruedas'], en: [] },
  { ids: ['cmulu2uxt029x4crh59rhp8ye', 'cmulu2uz602bg4crhuxa1iwrk', 'cmulu2v0102cf4crh8vcbhyht', 'cmulu2v2202ed4crhxpjou38f', 'cmulu2v4f02h04crhz5z98o5z', 'cmulu2v5q02ij4crh1e0x9hfx'], es: ['dedos'], en: [] },
  { ids: ['cmulu2uxy02a24crhp7wlkiw3', 'cmulu2uz902bl4crhykab19oy', 'cmulu2v0602ck4crhf53usb70', 'cmulu2v0r02d94crhia2kw4oo', 'cmulu2v1802do4crh7pam9phz', 'cmulu2v2702ei4crh8dh0aypc', 'cmulu2v3702fm4crhfegkusnp', 'cmulu2v4k02h54crhb7kqntzv', 'cmulu2v5402hu4crhf4ypycrs', 'cmulu2v5v02io4crhmnqjkokw', 'cmulu2yl205v34crht8v1mrle', 'cmulu2ylg05vi4crhzg2rbzrc', 'cmulu2yls05vx4crhxe9jsvha', 'cmulu2ymk05wr4crhd339rqs5', 'cmulu2ymw05x64crhoftlju0i', 'cmulu2yo805yp4crh25lz9x7l', 'cmulu2ypb05zt4crhp66rn004', 'cmulu2ypy06084crhusec2rqx', 'cmulu2yqd060n4crh8aoqix2i'], es: ['lápices'], en: [] },
  { ids: ['cmulu2uyc02ah4crhglcun9ar', 'cmulu2uzi02bv4crhztcu1mmm', 'cmulu2v0e02cu4crhq4xnheil', 'cmulu2v0u02de4crhuvcu10pu', 'cmulu2v1q02dy4crhfiefhspf', 'cmulu2v2c02en4crhu2zc0kqd', 'cmulu2v3l02g14crhu704dply', 'cmulu2v4t02hf4crhqp82pl98', 'cmulu2v5d02i44crhc756apgs', 'cmulu2v6202iy4crherk7k83m'], es: ['dulces'], en: [] },
  { ids: ['cmulu2uzn02c04crhn8ne1131', 'cmulu2v3q02g64crh0ds912yf'], es: ['niños'], en: [] },
  { ids: ['cmulu2w8x03k64crh1o9fpwh4', 'cmulu2w9o03l04crhq3vzpf1p', 'cmulu2wa203lf4crhsiz0r8lk', 'cmulu2wag03lu4crhl5t1q8fd', 'cmulu2was03m94crhkw4kdvyv', 'cmulu2wbm03n34crhio7lx3ij', 'cmulu2wck03o24crhzlqi9193', 'cmulu2wcx03oh4crhsxewvk37'], es: ['fotos'], en: ['photos'] },
  { ids: ['cmulu2xnj04y64crhnobepfv9', 'cmulu2xo704yv4crhoamjtwfd', 'cmulu2xox04zp4crhaf9zmtws', 'cmulu2xpa05044crh5zynr30e', 'cmulu2xq805184crhhxyspva4', 'cmulu2xr8052c4crhw5fnuhiq', 'cmulu2xrm052r4crh3mmu9hc7', 'cmulu2xry05364crhhg5xy3kl'], es: ['galletas'], en: [] },
  { ids: ['cmulu2xep04pk4crhi6nbubtt', 'cmulu2xex04pu4crhr4f2ow1u', 'cmulu2xf904q94crh5xj2tuxk', 'cmulu2xfs04qt4crh141gou8e', 'cmulu2xgl04rd4crhcbc2po4p', 'cmulu2xhb04s74crh5eijdrip', 'cmulu2xhq04sm4crhjzxo2e14', 'cmulu2xi404t14crhd8pqr6iw'], es: ['puntos'], en: ['points'] },
];
for (const group of groups) for (const id of group.ids) copiedNouns[id] = { es: group.es, en: group.en };

export function reviewedMvpStepText(exercise: Pick<ExercisePublic, 'id' | 'image' | 'visual'>, lang: Lang, text: string): string {
  if (!reviewedMvpPresentationFor(exercise.id, exercise.image, exercise.visual)) return text;
  const nouns = copiedNouns[exercise.id]?.[lang];
  if (!nouns) return text;
  return nouns.reduce((result, noun) => result.split(noun).join(lang === 'es' ? 'objetos' : 'objects'), text);
}