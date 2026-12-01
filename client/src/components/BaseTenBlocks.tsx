import type { Lang } from '../lib/i18n.js';
import { placeValue } from '../lib/placeValue.js';
import { BaseTenPiece } from './BaseTenPiece.js';

/** `upTo`: the largest number in the operation, so every operand shows the same columns. */
export function BaseTenBlocks({ n, lang, upTo = n }: { n: number; lang: Lang; upTo?: number }) {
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
          {Array.from({ length: count }, (_, index) => <span key={index} className={`base-ten-piece base-ten-piece-${value}`}>
            <BaseTenPiece value={value} />
          </span>)}
        </span>
        <span className="base-ten-value">{count * value}</span>
      </span>)}
    </span>
    {parts.length > 1 && <span className="base-ten-expanded">{parts.join(' + ')} = {n}</span>}
  </span>;
}