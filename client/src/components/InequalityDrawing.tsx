import { inequalitySolution, type InequalityAid } from '../lib/reviewedInequalities.js';
import { formatInteger } from '../lib/integerOperations.js';
import { PencilDiagram } from './PencilDiagram.js';
import './OlderLearningDrawing.css';
import './InequalityDrawing.css';

export function InequalityDrawing({ aid, lang }: { aid: InequalityAid; lang: 'es' | 'en' }) {
  const solution = inequalitySolution(aid);
  const { boundary, included, direction } = solution;
  const x = (value: number) => 40 + 340 * (value - aid.min) / (aid.max - aid.min);
  const end = direction === 'left' ? 25 : 395;
  const ticks = Array.from({ length: Math.floor((aid.max - aid.min) / aid.tick) + 1 }, (_, i) => aid.min + i * aid.tick);
  const note = lang === 'es'
    ? `${included ? 'El círculo lleno incluye' : 'El círculo vacío no incluye'} el ${formatInteger(boundary)}. La flecha señala los números que sirven.`
    : `The ${included ? 'filled' : 'open'} circle ${included ? 'includes' : 'excludes'} ${formatInteger(boundary)}. The arrow points to the numbers that work.`;
  return <figure className="older-learning" aria-label={`${aid.expression}. ${solution.sign} ${formatInteger(boundary)}. ${note}`}>
    <figcaption className="older-equation">{aid.expression}</figcaption>
    <PencilDiagram className="older-diagram" viewBox="0 0 420 150">
      <path className="older-outline" d="M22 66 L398 66 M30 59 L22 66 L30 73 M390 59 L398 66 L390 73" />
      {ticks.map(value => <g key={value}>
        <line className="older-outline" x1={x(value)} x2={x(value)} y1="58" y2="74" />
        <text className="inequality-label" x={x(value)} y="98" textAnchor="middle">{formatInteger(value)}</text>
      </g>)}
      <path className="inequality-ray" d={`M${x(boundary)} 40 L${end} 40 M${end + (direction === 'left' ? 10 : -10)} 32 L${end} 40 L${end + (direction === 'left' ? 10 : -10)} 48`} />
      <line className="older-grid" x1={x(boundary)} x2={x(boundary)} y1="48" y2="68" />
      <circle className={`inequality-endpoint${included ? ' inequality-endpoint-included' : ''}`} cx={x(boundary)} cy="40" r="8" />
      {!ticks.includes(boundary) && <text className="inequality-label" x={x(boundary)} y="125" textAnchor="middle">{formatInteger(boundary)}</text>}
    </PencilDiagram>
    <p className="older-help">{note}</p>
  </figure>;
}