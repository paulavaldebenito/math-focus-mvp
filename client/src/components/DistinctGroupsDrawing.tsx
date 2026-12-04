import { EquationBlank } from './EquationBlank.js';
import { IllustratedObject } from './IllustratedObject.js';
import { distinctGroupSteps, type DistinctGroups } from '../lib/distinctGroups.js';
import type { Lang } from '../lib/i18n.js';
export function DistinctGroupsDrawing({ groups: d, lang }: { groups: DistinctGroups; lang: Lang }) {
  if (!distinctGroupSteps(d).length) return null;
  return <figure className={`distinct-groups${d.kind === "compare" ? " distinct-comparison" : ""}`} aria-label={`${d.a.label[lang]}: ${d.a.n}; ${d.b.label[lang]}: ${d.b.n}`}>
    <div className="distinct-groups-grid">{[d.a, d.b].map((g, i) => <div className="distinct-group" key={i}>
      <div className={`distinct-group-objects${g.n > 20 ? " distinct-group-tens" : ""}`}>{g.n > 20 ? <>
        {Array.from({ length: Math.floor(g.n / 10) }, (_, ten) => <span className="counting-ten-frame" key={`ten-${ten}`}>{Array.from({ length: 10 }, (_, unit) => <span className="pictorial-icon" key={unit}><IllustratedObject emoji={g.object} /></span>)}</span>)}
        {Array.from({ length: g.n % 10 }, (_, unit) => <span className="distinct-group-object" key={`unit-${unit}`}><IllustratedObject emoji={g.object} /></span>)}
      </> : Array.from({ length: g.n }, (_, unit) => <span className="distinct-group-object" key={unit}><IllustratedObject emoji={g.object} /></span>)}</div>
      {/* Sin rótulos «Grupo: n»: el dibujo muestra la cantidad y el niño la cuenta (revisión banco 2026-12-03). */}
    </div>)}</div>
    {/* La operación va sin resultado: el niño lo descubre con el dibujo. */}
    <figcaption className="counting-equation">{d.kind === 'sum' ? <>{d.a.n} + {d.b.n} = <EquationBlank /></> : d.kind === 'partWhole' ? <>{d.total} − {d.a.n} = <EquationBlank /></> : <>{d.a.n} <EquationBlank /> {d.b.n}</>}</figcaption>
  </figure>;
}
