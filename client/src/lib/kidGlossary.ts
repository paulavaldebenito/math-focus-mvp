import type { Lang } from './i18n.js';

/** Short, kid-friendly meanings added once, right after the first technical word of a question. */
const TERMS: Record<Lang, [RegExp, string][]> = {
  es: [
    [/aristas?/iu, 'los bordes rectos de la figura'],
    [/vértices?/iu, 'las esquinas'],
    [/perímetro/iu, 'lo que mide todo el borde'],
    [/numerador/iu, 'el número de arriba'],
    [/denominador/iu, 'el número de abajo'],
    [/equivalentes?/iu, 'que valen lo mismo'],
    [/número mixto/iu, 'enteros y una parte, como 2 y 1/4'],
  ],
  en: [
    [/edges?/iu, 'the straight borders of the shape'],
    [/vertex|vertices/iu, 'the corners'],
    [/perimeter/iu, 'the length all the way around'],
    [/numerator/iu, 'the top number'],
    [/denominator/iu, 'the bottom number'],
    [/equivalent/iu, 'worth the same'],
    [/mixed number/iu, 'wholes and a part, like 2 and 1/4'],
  ],
};

export function withKidGlossary(lang: Lang, text: string): string {
  let out = text;
  for (const [re, meaning] of TERMS[lang]) {
    const m = new RegExp(`(?<!\\p{L})(?:${re.source})(?!\\p{L})(?!\\s*\\()`, 'iu').exec(out);
    if (!m || out.includes(meaning)) continue;
    const end = m.index + m[0].length;
    out = `${out.slice(0, end)} (${meaning})${out.slice(end)}`;
  }
  return out;
}
