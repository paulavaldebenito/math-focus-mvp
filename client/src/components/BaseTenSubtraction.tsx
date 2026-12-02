import { EquationBlank } from "./EquationBlank.js";
import { BaseTenBlocks } from './BaseTenBlocks.js';
import { canCrossBaseTen } from '../lib/subtractionDrawing.js';
import type { Lang } from '../lib/i18n.js';
export function BaseTenSubtraction({ total, removed, lang }: { total: number; removed: number; lang: Lang }) {
  if (!canCrossBaseTen(total, removed)) return null;
  return <figure className="base-ten-subtraction" aria-label={`${total} − ${removed} = ${total - removed}`}>
    <BaseTenBlocks n={total} removed={removed} lang={lang} />
    <figcaption className="counting-equation">{total} − {removed} = <EquationBlank /></figcaption>
  </figure>;
}
