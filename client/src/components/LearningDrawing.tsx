import { EquationBlank } from "./EquationBlank.js";
import { BaseTenSubtraction } from './BaseTenSubtraction.js';
import { canCrossBaseTen } from '../lib/subtractionDrawing.js';
import { BaseTenBlocks } from './BaseTenBlocks.js';
import { ReviewedFractionParts } from './ReviewedFractionParts.js';
import { IllustratedObject } from './IllustratedObject.js';
import { ExerciseVisual } from './ExerciseVisual.js';
import { FractionSumDrawing } from './FractionSumDrawing.js';
import { FractionNumber } from './FractionNumber.js';
import { fractionOperation, learningDigits, learningSteps, roundedNumber, type LearningDescriptor } from '../lib/reviewedLearning.js';
import type { Lang } from '../lib/i18n.js';
import { useHideAnswerNumbers } from '../lib/hideAnswerNumbers.js';

function PlaceNumber({ n, lang }: { n: number; lang: Lang }) {
  const hide = useHideAnswerNumbers();
  const columns = learningDigits(n);
  const format = (value: number) => value.toLocaleString(lang === 'es' ? 'es-CL' : 'en-US');
  return <figure className="learning-place-number">
    {!hide && <figcaption className="counting-equation">{format(n)}</figcaption>}
    {n <= 9999 ? <BaseTenBlocks n={n} lang={lang} /> : <div className="learning-place-columns" aria-label={columns.map(c => `${c.digit} × ${c.value}`).join(' + ')}>
      {columns.map(c => <span className="learning-place-column" key={c.value}>
        <small>{format(c.value)}</small><strong>{hide ? '' : c.digit}</strong>
      </span>)}
    </div>}
  </figure>;
}

/** Fracciones dibujadas como barras; en los ejercicios marcados la barra queda y la fracción escrita (la respuesta) no. */
function FractionFigures({ d, lang }: { d: Extract<LearningDescriptor, { kind: 'fractionFigures' }>; lang: Lang }) {
  const hide = useHideAnswerNumbers();
  return <div className="learning-fraction-figures">
    {d.note && <p className="learning-note">{d.note[lang]}</p>}
    {d.figures.map((f, i) => {
      if (f.den <= 0 || f.den > 100 || f.num < 0 || f.num > 100) return null;
      const count = Math.max(1, Math.ceil(f.num / f.den));
      const figures = Array.from({ length: count }, (_, whole) => ({ parts: f.den, shaded: Math.min(f.den, Math.max(0, f.num - whole * f.den)) }));
      const label = typeof f.label === 'string' ? f.label : f.label?.[lang];
      return <div key={i} className={`learning-fraction-quantity${f.den === 100 ? ' learning-hundred-parts' : ''}`}>
        {!hide && <div className="counting-equation fraction-equation">{label && <span>{label}: </span>}<FractionNumber num={f.num} den={f.den} lang={lang} /></div>}
        <ReviewedFractionParts lang={lang} fraction={{ kind: 'fraction-parts', shape: 'bar', figures }} />
      </div>;
    })}
  </div>;
}

/** Bank-specific teaching aids share existing artwork, not guessed prompts or new images. */
export function LearningDrawing({ descriptor: d, lang }: { descriptor: LearningDescriptor; lang: Lang }) {
  const fmt = (n: number) => n.toLocaleString(lang === 'es' ? 'es-CL' : 'en-US');
  if (d.kind === 'place') return <div className="learning-drawing">{d.numbers.map((n, i) => <PlaceNumber key={i} n={n} lang={lang} />)}</div>;
  if (d.kind === 'round') {
    const r = roundedNumber(d.number, d.unit);
    if (!r) return null;
    return <figure className="learning-round">
      <figcaption className="counting-equation">{d.number.toLocaleString(lang === 'es' ? 'es-CL' : 'en-US')} ≈ <EquationBlank /></figcaption>
      <div className="learning-round-line"><span>{r.low.toLocaleString(lang === 'es' ? 'es-CL' : 'en-US')}</span><span>↔</span><span>{r.high.toLocaleString(lang === 'es' ? 'es-CL' : 'en-US')}</span></div>
      <div className="learning-round-distances">{d.number - r.low} · {r.high - d.number}</div>
    </figure>;
  }
  if (d.kind === 'digits') {
    return <figure className="learning-digits"><div className="learning-digit-pieces">{d.digits.map((digit, i) => <span key={i}>{digit}</span>)}</div><figcaption className="counting-equation">→ <EquationBlank /></figcaption></figure>;
  }
  if (d.kind === 'partition') return <figure className="learning-partition">
    <div><span>{lang === 'es' ? 'Iguales' : 'Equal'}</span><div className="reviewed-fraction-bar">{Array.from({ length: 4 }, (_, i) => <span className="fraction-part shaded" key={i} />)}</div></div>
    <div><span>{lang === 'es' ? 'Distintas' : 'Unequal'}</span><div className="reviewed-fraction-bar learning-unequal">{Array.from({ length: 4 }, (_, i) => <span className="fraction-part shaded" key={i} />)}</div></div>
  </figure>;
  if (d.kind === 'fractionFigures') return <FractionFigures d={d} lang={lang} />;
  if (d.kind === 'fractionOperation') {
    const r = fractionOperation(d.a, d.b, d.op);
    if (!r) return null;
    return <div className="learning-fraction-operation">
      <div className="counting-equation fraction-equation"><FractionNumber num={d.a[0]} den={d.a[1]} lang={lang} /><span className="fraction-equation-op">{d.op === '-' ? '−' : '+'}</span><FractionNumber num={d.b[0]} den={d.b[1]} lang={lang} /><span className="fraction-equation-op">=</span><EquationBlank /></div>
      <FractionSumDrawing showLabel={false} lang={lang} bars={[{ den: r.den, parts: d.op === '+' ? [r.left, r.right] : [r.left] }]} {...(d.op === '-' ? { removed: r.right } : {})} />
    </div>;
  }
  const steps = learningSteps(d);
  if (!steps.length) return null;
  let current = d.terms[0] ?? 0;
  return <div className="learning-arithmetic">
    {d.note && <p className="learning-note">{d.note[lang]}</p>}
    {d.ops.map((op, i) => {
      const a = current, b = d.terms[i + 1] ?? 0;
      const result = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : Math.floor(a / b);
      const remainder = op === '÷' ? a % b : 0;
      current = result;
      const groupCount = op === '×' ? b : d.divisionMode === 'share' ? b : result;
      const perGroup = op === '×' ? a : d.divisionMode === 'share' ? result : b;
      const groups = (op === '×' || (op === '÷' && d.divisionMode && d.divisionMode !== 'abstract')) && groupCount <= 20 && perGroup <= 20 && a * (op === '×' ? b : 1) <= 100;
      // «… ya tienes 20 pegadas»: lo que se quita en el paso siguiente se tacha sobre los mismos grupos.
      const crossed = op === '×' && d.ops[i + 1] === '−' && d.object ? Math.min(d.terms[i + 2] ?? 0, a * b) : 0;
      const recipient = op === '÷' && d.divisionMode === 'share' ? d.recipient : undefined;
      if (recipient && Number.isSafeInteger(b) && b > 0 && b <= 20) {
        return <figure key={i} className="learning-arithmetic-step">
          <div className="learning-distribution">
            {Array.from({ length: b }, (_, group) => <div className="em-group learning-recipient-group" key={group}>
              <span className="learning-recipient" role="img" aria-label={`${recipient.label[lang]} ${group + 1}`}><IllustratedObject emoji={recipient.object} /></span>
              <span className="learning-recipient-quantity">
                {d.object && a <= 100 ? Array.from({ length: result }, (_, unit) => <span className="md-obj" key={unit}><IllustratedObject emoji={d.object ?? ''} /></span>) : <BaseTenBlocks n={result} lang={lang} />}
              </span>
            </div>)}
          </div>
          <figcaption className="counting-equation">{fmt(a)} ÷ {fmt(b)} = <EquationBlank /></figcaption>
          {remainder > 0 && <div className="learning-remainder">{d.object && a <= 100 && Array.from({ length: remainder }, (_, unit) => <span className="md-obj" key={unit}><IllustratedObject emoji={d.object ?? ''} /></span>)}</div>}
        </figure>;
      }
      if (d.object && a <= 20 && b <= 20 && (op === '+' || op === '−')) {
        return <ExerciseVisual key={i} visual={op === '+' ? { kind: 'combine', a, b, emoji: d.object } : { kind: 'takeaway', total: a, removed: b, emoji: d.object }} />;
      }
      // Segundo paso de «9 páginas de 6… ya tienes 20»: lo que se quita ya va tachado sobre los grupos.
      if (op === '−' && i > 0 && d.ops[i - 1] === '×' && d.object) return null;
      if (op === '−' && canCrossBaseTen(a, b)) return <BaseTenSubtraction key={i} total={a} removed={b} lang={lang} />;
      return <figure key={i} className="learning-arithmetic-step">
        <figcaption className="counting-equation">{fmt(a)} {op} {fmt(b)} = <EquationBlank /></figcaption>
        {groups ? <div className="learning-distribution">{Array.from({ length: groupCount }, (_, group) => <span className="em-group" key={group}>
          {d.group && <span className="learning-recipient"><IllustratedObject emoji={d.group} /></span>}
          {Array.from({ length: perGroup }, (_, unit) => <span className={`md-obj${group * perGroup + unit >= groupCount * perGroup - crossed ? ' removed' : ''}`} key={unit}><IllustratedObject emoji={d.object ?? 'counter'} /></span>)}
        </span>)}</div> : <div className="learning-operands"><BaseTenBlocks n={a} lang={lang} /><span className="base-ten-operator">{op}</span><BaseTenBlocks n={b} lang={lang} /></div>}
        {groups && remainder > 0 && <div className="learning-remainder">{d.object && Array.from({ length: remainder }, (_, unit) => <span className="md-obj" key={unit}><IllustratedObject emoji={d.object ?? ''} /></span>)}</div>}
      </figure>;
    })}
  </div>;
}