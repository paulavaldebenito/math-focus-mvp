import { EquationBlank } from './EquationBlank.js';
import { FractionNumber } from './FractionNumber.js';
import { IllustratedObject } from './IllustratedObject.js';
import { fractionLinePosition, fractionSetCounts, type MvpAid } from '../lib/mvpAid.js';
import type { Lang } from '../lib/i18n.js';

export function MvpLearningAid({ aid, lang }: { aid: MvpAid; lang: Lang }) {
  if (aid.kind === 'fractionSet') {
    const c = fractionSetCounts(aid.total, aid.num, aid.den);
    if (!c) return null;
    return <figure className="mvp-fraction-set" role="img" aria-label={lang === 'es' ? `${c.total} objetos en ${c.groups} grupos de ${c.each}. Tomamos ${c.selectedGroups} grupos.` : `${c.total} objects in ${c.groups} groups of ${c.each}. Take ${c.selectedGroups} groups.`}>
      <figcaption className="counting-equation fraction-equation"><FractionNumber num={aid.num} den={aid.den} lang={lang} /><span>{lang === 'es' ? 'de' : 'of'} {c.total} = <EquationBlank /></span></figcaption>
      <div className="learning-distribution">{Array.from({ length: c.groups }, (_, group) => <div key={group} className={`em-group mvp-set-group${group < c.selectedGroups ? ' mvp-set-selected' : ''}`}>
        <div className="mvp-set-objects">{Array.from({ length: c.each }, (_, unit) => <IllustratedObject emoji={aid.object} key={unit} />)}</div><span>{c.each}</span>
      </div>)}</div>
    </figure>;
  }
  const p = fractionLinePosition(aid.num, aid.den, aid.start, aid.end);
  if (!p) return null;
  const x = (ratio: number) => 24 + ratio * 352;
  return <figure className="mvp-fraction-line" role="img" aria-label={lang === 'es' ? `Recta de ${aid.start} a ${aid.end}: punto en ${aid.num} sobre ${aid.den}.` : `Number line from ${aid.start} to ${aid.end}: point at ${aid.num} over ${aid.den}.`}>
    <figcaption className="counting-equation fraction-equation"><FractionNumber num={aid.num} den={aid.den} lang={lang} /></figcaption>
    <svg viewBox="0 0 400 90" aria-hidden="true">
      <path className="mvp-line-axis" d="M24 36 Q200 35 376 36" />
      {Array.from({ length: p.intervals + 1 }, (_, tick) => <line className="mvp-line-tick" key={tick} x1={x(tick / p.intervals)} x2={x(tick / p.intervals)} y1={tick % aid.den === 0 ? 23 : 29} y2={tick % aid.den === 0 ? 49 : 43} />)}
      {Array.from({ length: aid.end - aid.start + 1 }, (_, whole) => <text className="mvp-line-label" key={whole} x={x(whole / (aid.end - aid.start))} y={72} textAnchor="middle">{aid.start + whole}</text>)}
      <circle className="mvp-line-point" cx={x(p.ratio)} cy="36" r="7" />
    </svg>
    <p className="learning-note">{aid.den} {lang === 'es' ? 'partes iguales por entero' : 'equal parts per whole'}</p>
  </figure>;
}