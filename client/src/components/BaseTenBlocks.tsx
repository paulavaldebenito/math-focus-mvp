import { canCrossBaseTen } from '../lib/subtractionDrawing.js';
import type { Lang } from '../lib/i18n.js';
import { placeValue } from '../lib/placeValue.js';
import { BaseTenPiece } from './BaseTenPiece.js';
import { learningDigits } from '../lib/reviewedLearning.js';
import { useHideAnswerNumbers } from '../lib/hideAnswerNumbers.js';

/** `upTo`: the largest number in the operation, so every operand shows the same columns.
 * `showTotal`: write «= n» after the expanded form — only for operands already given in the
 * question, never when the drawn number is what the child must find. */
export function BaseTenBlocks({ n, lang, upTo = n, removed = 0, showTotal = false }: { n: number; lang: Lang; upTo?: number; removed?: number; showTotal?: boolean }) {
  const crossed = canCrossBaseTen(n, removed) ? removed : 0;
  // En los ejercicios marcados, los bloques quedan y los valores escritos (la respuesta) se ocultan.
  const hide = useHideAnswerNumbers();
  if (n > 9999) {
    const digits = learningDigits(n);
    const format = (value: number) => value.toLocaleString(lang === 'es' ? 'es-CL' : 'en-US');
    return <span className="base-ten-number" aria-label={digits.map(c => `${c.digit} × ${c.value}`).join(' + ')}>
      <span className="learning-place-columns">{digits.map(c => <span className="learning-place-column" key={c.value}><small>{format(c.value)}</small><strong>{hide ? '' : c.digit}</strong></span>)}</span>
      {!hide && <span className="base-ten-expanded">{digits.filter(c => c.digit).map(c => format(c.digit * c.value)).join(' + ')}{showTotal && <> = {format(n)}</>}</span>}
    </span>;
  }
  const { thousands, hundreds, tens, ones } = placeValue(n);
  const columns = [
    { count: thousands, value: 1000 as const, label: lang === 'es' ? 'M' : 'Th', name: lang === 'es' ? 'Millares' : 'Thousands' },
    { count: hundreds, value: 100 as const, label: lang === 'es' ? 'C' : 'H', name: lang === 'es' ? 'Centenas' : 'Hundreds' },
    { count: tens, value: 10 as const, label: lang === 'es' ? 'D' : 'T', name: lang === 'es' ? 'Decenas' : 'Tens' },
    { count: ones, value: 1 as const, label: lang === 'es' ? 'U' : 'O', name: lang === 'es' ? 'Unidades' : 'Ones' },
  ].filter(column => column.value === 1 || column.value <= Math.max(upTo, n));
  const parts = columns.map(column => column.count * column.value).filter(value => value !== 0);
  return <span className="base-ten-number" aria-label={`${n}: ${parts.join(' + ') || '0'}`}>
    <span className={`base-ten-columns cols-${columns.length}`} aria-hidden="true">
      {columns.map(({ count, value, label, name }) => <span className="base-ten-column" key={value}>
        <span className="base-ten-label" title={name}>{label}<small>{value.toLocaleString(lang === 'es' ? 'es-CL' : 'en-US')}</small></span>
        <span className={`base-ten-pieces base-ten-pieces-${value}`}>
          {Array.from({ length: count }, (_, index) => <span key={index} className={`base-ten-piece base-ten-piece-${value}${index >= count - Math.floor(crossed / value) % 10 ? " removed" : ""}`}>
            <BaseTenPiece value={value} />
          </span>)}
        </span>
        {!hide && <span className="base-ten-value">{count * value}</span>}
      </span>)}
    </span>
    {!hide && crossed === 0 && parts.length > 1 && <span className="base-ten-expanded">{parts.join(' + ')}{showTotal && <> = {n}</>}</span>}
  </span>;
}