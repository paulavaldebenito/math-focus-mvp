import { Fragment } from 'react';
import { FractionNumber } from '../components/FractionNumber.js';
import type { Lang } from './i18n.js';

const FRACTION_PATTERN = /(\d+)\s*\/\s*(\d+)/g;

/**
 * Escribe las fracciones de un texto en formato vertical: número arriba, raya horizontal y número
 * abajo. El texto plano (con la barra «3/8») se conserva para la lectura en voz alta.
 */
export function fractionText(text: string, lang: Lang) {
  const pieces: Array<string | { num: number; den: number }> = [];
  let last = 0;
  FRACTION_PATTERN.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = FRACTION_PATTERN.exec(text))) {
    if (match.index > last) pieces.push(text.slice(last, match.index));
    pieces.push({ num: Number(match[1]), den: Number(match[2]) });
    last = match.index + match[0].length;
  }
  if (last < text.length) pieces.push(text.slice(last));
  return pieces.map((piece, i) => typeof piece === 'string'
    ? <Fragment key={i}>{piece}</Fragment>
    : <FractionNumber key={i} num={piece.num} den={piece.den} lang={lang} size="sm" />);
}
