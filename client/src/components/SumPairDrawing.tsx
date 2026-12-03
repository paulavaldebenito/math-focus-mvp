import type { SumPair } from '../lib/reviewedSumPairs.js';
import { IllustratedObject } from './IllustratedObject.js';

/** Two countable groups, with no total or correctness information. */
export function SumPairDrawing({ pair }: { pair: SumPair }) {
  return <span className="sum-pair-drawing" aria-hidden="true">
    {[pair.a, pair.b].map((quantity, group) => <span className="sum-pair-operand" key={group}>
      {group === 1 && <span className="sum-pair-plus">+</span>}
      <span className="sum-pair-count">{quantity}</span>
      <span className="sum-pair-objects">
        {Array.from({ length: quantity }, (_, i) => <IllustratedObject key={i} emoji={pair.object} />)}
      </span>
    </span>)}
  </span>;
}
/** The target total only (e.g. 13 objects): the question never shows which pair is correct. */
export function SumTargetDrawing({ pair }: { pair: SumPair }) {
  const total = pair.a + pair.b;
  return <span className="sum-pair-drawing sum-pair-target" role="img" aria-label={String(total)}>
    <span className="sum-pair-operand">
      <span className="sum-pair-count">{total}</span>
      <span className="sum-pair-objects">
        {Array.from({ length: total }, (_, i) => <IllustratedObject key={i} emoji={pair.object} />)}
      </span>
    </span>
  </span>;
}
