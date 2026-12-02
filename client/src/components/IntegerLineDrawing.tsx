import { formatInteger, integerExpression, integerMovement, integerOperation, type IntegerAid } from '../lib/integerOperations.js';
import { PencilDiagram } from './PencilDiagram.js';
import './OlderLearningDrawing.css';
import './IntegerLineDrawing.css';

/** One reviewed operation on an explicit number line: origin, direction, jump and landing. */
export function IntegerLineDrawing({ aid, lang }: { aid: IntegerAid; lang: 'es' | 'en' }) {
  const { delta, result } = integerOperation(aid);
  const x = (value: number) => 34 + 352 * (value - aid.min) / (aid.max - aid.min);
  const ticks = Array.from({ length: Math.floor((aid.max - aid.min) / aid.tick) + 1 }, (_, index) => aid.min + index * aid.tick);
  const startX = x(aid.left);
  const endX = x(result);
  const middleX = (startX + endX) / 2;
  const sign = delta < 0 ? -1 : 1;
  const jump = `${delta < 0 ? '−' : '+'}${Math.abs(delta)}`;
  const arcPeak = Math.max(24, 60 - Math.min(52, Math.abs(endX - startX) * 0.35));
  const note = `${lang === 'es' ? 'Parte en' : 'Start at'} ${formatInteger(aid.left)}. ${integerMovement(aid, lang)}`;

  return <figure className="older-learning integer-learning" aria-label={`${integerExpression(aid, true)}. ${note}`}>
    <figcaption className="older-equation">{integerExpression(aid)}</figcaption>
    <PencilDiagram className="older-diagram" viewBox="0 0 420 140">
      <path className="older-outline" d="M22 82 L398 82 M30 75 L22 82 L30 89 M390 75 L398 82 L390 89" />
      {ticks.map(value => <g key={value}>
        <line className={value === 0 ? 'integer-zero' : 'older-grid'} x1={x(value)} x2={x(value)} y1="74" y2="90" />
        <text className="integer-label" x={x(value)} y="111" textAnchor="middle">{formatInteger(value)}</text>
      </g>)}
      <line className="older-grid" x1={startX} x2={startX} y1="62" y2="82" />
      <line className="older-grid" x1={endX} x2={endX} y1="62" y2="82" />
      {delta !== 0 && <>
        <path className="integer-jump" d={`M${startX} 60 Q${middleX} ${arcPeak} ${endX} 60`} />
        <path className="integer-jump" d={`M${endX - sign * 10} 52 L${endX} 60 L${endX - sign * 10} 68`} />
        <text className="integer-jump-label" x={middleX} y={Math.max(14, arcPeak - 8)} textAnchor="middle">{jump}</text>
      </>}
      <circle className="integer-start" cx={startX} cy="60" r="7" />
      <circle className="integer-end" cx={endX} cy="60" r="8" />
    </PencilDiagram>
    <p className="older-help">{note} {lang === 'es' ? `Llega a ${formatInteger(result)}.` : `Land on ${formatInteger(result)}.`}</p>
  </figure>;
}
