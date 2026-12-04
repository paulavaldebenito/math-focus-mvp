import type { CountingVisual } from './countingVisual.js';
import type { LearningDescriptor } from './reviewedLearning.js';
import type { BankCards } from '../components/BankCardsDrawing.js';

/**
 * Revisión del banco MVP (2026-12-03): en vez de bloques de base 10, el dibujo muestra el objeto del enunciado.
 * `counting`: decenas en marcos de 10 con el objeto + unidades sueltas. `learning`: grupos iguales, con el
 * objeto que forma cada grupo (`group`) y lo que se cuenta (`object`; «counter» cuando no hay dibujo aprobado).
 * Solo se usan dibujos ya aprobados en IllustratedObject.
 */
type Patch = { counting?: CountingVisual; learning?: { object?: string; group?: string }; descriptor?: LearningDescriptor; cards?: BankCards };
const price72 = (object: string): Patch => ({ cards: { total: '$72', count: 8, object, each: '$?', equation: '72 ÷ 8' } });
const groups = (perGroup: number, count: number, object: string, group?: string): Patch => ({ descriptor: { kind: 'arithmetic', terms: [perGroup, count], ops: ['×'], object, ...(group ? { group } : {}) } });
const tens = (n: number, ones: number, emoji: string): Patch => ({ counting: { kind: 'combine', a: n * 10, b: ones, emoji, tenFrames: true } });
const g = (group: string | undefined, object = 'counter'): Patch => ({ learning: group ? { group, object } : { object } });

export const reviewedBankReview: Record<string, Patch> = {
  // Valor posicional 2°: «4 cajas con 10 … y 6 sueltos».
  cmulu2uun02754crh59o08n3k: tens(6, 4, '🥚'),
  cmulu2uve027z4crhildqlwtz: tens(6, 4, '🪙'),
  cmuli7idi00au6krhz2miw5iw: tens(4, 6, '✏️'),
  cmulu2uuw027f4crhdvlixk3e: tens(4, 6, '🍪'),
  cmulu2uv6027p4crh0niytncb: tens(4, 6, 'jingle-bell'),
  cmulu2uvk02844crh9b6hxsje: tens(4, 6, '🪙'),
  cmulu2uvy028j4crhatkcxomf: tens(4, 6, '🚀'),
  cmulu2uw4028o4crh4kjs14eq: tens(4, 6, '🦕'),
  cmulu2uwd028y4crhkdlhvwuq: tens(4, 6, '🍪'),
  cmulu2uwm02984crhqpwugetx: tens(4, 6, '🐚'),
  cmulu2uwu029i4crhzzkm3hlm: tens(4, 6, 'ball'),
  cmulu2uwy029n4crhqmbtwzrw: tens(4, 6, '🚗'),
  cmulu2uui02704crhrmzd1l2j: groups(10, 3, '🥚', '📦'),
  // Suma y resta 2°: decenas con el objeto, como #271 (patos y gaviotas).
  cmulu2um501z94crhlimrpkh4: { counting: { kind: 'combine', a: 24, b: 13, emoji: 'counter', groupEmojis: { a: 'counter-red', b: 'counter-blue' }, tenFrames: true } },
  cmun91g7y001mtwrhc74rlef5: { counting: { kind: 'combine', a: 24, b: 18, emoji: '👏', tenFrames: true } },
  cmulu2unu020w4crhr0t05dj8: { counting: { kind: 'takeaway', total: 76, removed: 32, emoji: 'person', tenFrames: true } },
  // Multiplicación 2°: cada grupo es el objeto del enunciado.
  cmulu2uyk02ar4crhypctvh06: g('🐇'),
  cmulu2uyw02b64crhkq22awrw: g('🐔'),
  cmulu2v2v02f74crhw1l1oxk6: groups(10, 7, 'pastry', 'tray'),
  cmuli7ieg00bu6krhju9oilzc: g('🚲'),
  cmuli7iem00bz6krhr5xke1eb: g(undefined),
  cmuli7iew00c96krh8aht6m84: g(undefined),
  cmuli7if000ce6krhb3bywjku: g(undefined),
  cmuli7ie600bk6krhwuxjkm4r: groups(10, 7, 'counter'),
  cmulu2uxq029s4crhn90ags8a: g('person', '👟'),
  cmulu2uy302a74crhdegfmh3g: g(undefined, '⚽'),
  cmulu2uz202bb4crhf09k9z96: g('🦆'),
  cmulu2uz902bl4crhykab19oy: g('📦', '🍪'),
  cmulu2uzv02ca4crhk1zac3na: g('🥁'),
  cmulu2v0m02d44crhrvs3hlji: g('game-controller'),
  cmulu2v1302dj4crh2936qga9: g('person'),
  cmulu2v3402fh4crhpoa8413k: g('🍪'),
  cmulu2v4b02gv4crh7xun9sxg: g('bird'),
  cmulu2v4f02h04crhz5z98o5z: g('🌻'),
  cmulu2v5102hp4crh8e6hc0lg: g('🚲'),
  cmulu2v5n02ie4crho3573wzn: g('🚲'),
  cmulu2v5q02ij4crh1e0x9hfx: g('🚂'),
  cmuli7ifa00co6krh4enolik7: g(undefined),
  cmulu2v5d02i44crhc756apgs: g(undefined, 'ball'),
  // Multiplicación 3°.
  cmuli7ipg00n06krhwvmnnnks: g(undefined),
  cmulu2wbs03n84crhm119vlvl: g(undefined, '🌱'),
  cmuli7ipt00nf6krhkdlzxkkl: g(undefined),
  cmuli7ipw00nk6krhtgu05x4t: g(undefined),
  cmuli7iqc00nz6krhoc082q3i: g(undefined, '📷'),
  cmulu2w8x03k64crh1o9fpwh4: g(undefined, 'sticker'),
  cmulu2w9103kb4crho7b76okx: g(undefined, '🐇'),
  cmulu2w9403kg4crhcriootey: g(undefined, '🐤'),
  cmulu2w9b03kl4crhrwiwjluh: g(undefined, '📷'),
  cmulu2w9k03kv4crhshl37ywc: g(undefined),
  cmulu2w9o03l04crhq3vzpf1p: g(undefined, '🎵'),
  cmulu2wa203lf4crhsiz0r8lk: g(undefined, '🪙'),
  cmulu2wag03lu4crhl5t1q8fd: g(undefined, 'sticker'),
  cmulu2was03m94crhkw4kdvyv: g(undefined, 'sticker'),
  cmulu2wbm03n34crhio7lx3ij: g(undefined, '🧁'),
  cmulu2wck03o24crhzlqi9193: g(undefined, '🍃'),
  cmulu2wct03oc4crhb29jx072: g('📦', 'ball'),
  cmulu2wcx03oh4crhsxewvk37: g(undefined, 'sticker'),
  cmulu2wd903ow4crhtlr6qrq0: g(undefined, '📷'),
  // Precios y kilos: tarjetas con el objeto del enunciado, sin bloques ni textos técnicos.
  cmulu2wee03pg4crhzjb9tcuj: price72('🎀'),
  cmulu2wfd03qk4crhdldovl47: price72('🎼'),
  cmulu2wgb03ro4crh5wx80cca: price72('🚀'),
  cmulu2wjn03vf4crhntvpmibo: price72('🚗'),
  cmulu2v5y02it4crhntbgnl7c: { cards: { total: '$?', count: 6, object: '🎟️', each: '$10', equation: '10 × 6' } },
  cmulu2whw03th4crhs9khz0nx: { cards: { total: '48 kg', count: 8, object: '📦', each: '? kg', equation: '48 ÷ 8' } },
  // «8 × □ = 56»: sin escribir «8 × 7 = 56»; 56 fichas en grupos de 8, como las otras divisiones.
  cmuli7ipp00na6krhkug3g3v7: { descriptor: { kind: 'arithmetic', terms: [56, 8], ops: ['÷'], divisionMode: 'groupsOf', object: 'counter' } },
  // División 3°: restas repetidas y repartos con fichas agrupadas.
  // «A 18 le restas 3 una y otra vez»: cada resta de 3 es un grupo de 3 — la misma agrupación que en las otras divisiones.
  cmuli7ird00oz6krhj5a6eh2y: { descriptor: { kind: 'arithmetic', terms: [18, 3], ops: ['÷'], divisionMode: 'groupsOf', object: 'counter', note: { es: 'Cada vez que restas 3, sacas un grupo de 3.', en: 'Each time you subtract 3, you take out a group of 3.' } } },
  cmulu2wev03q04crhl5w339ii: g(undefined),
  cmuli7irq00pe6krhnqcwobqa: g(undefined),
};

export function bankReviewLearning(id: string | undefined, d: LearningDescriptor): LearningDescriptor {
  const patch = id ? reviewedBankReview[id]?.learning : undefined;
  if (!patch || d.kind !== 'arithmetic') return d;
  return { ...d, object: d.object ?? patch.object, ...(patch.group ? { group: patch.group } : {}) };
}
