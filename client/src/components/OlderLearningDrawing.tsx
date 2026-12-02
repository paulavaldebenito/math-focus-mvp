import type { ReactNode } from 'react';
import { formulaText, type BalanceAid, type FormulaAid, type ObjectAid, type CakeFigure } from '../lib/olderLearning.js';
import './OlderLearningDrawing.css';
import { PencilDiagram } from './PencilDiagram.js';

type Lang = 'es' | 'en';
export function BalanceDrawing({ aid, lang }: { aid: BalanceAid; lang: Lang }) {
  const note = lang === 'es' ? 'Ambos lados valen lo mismo. Haz lo mismo en los dos lados.' : 'Both sides have the same value. Do the same on both sides.';
  return <figure className="older-learning" role="img" aria-label={`${aid.equation}. ${note}`}>
    <PencilDiagram className="older-diagram" viewBox="0 0 420 230">
      <path className="older-front" d="M179 215 L210 84 L241 215 Z" />
      <path className="older-outline" d="M156 215 Q210 212 264 215 M58 72 Q210 70 362 72" />
      <circle className="older-top" cx="210" cy="72" r="9" />
      <path className="older-outline" d="M94 73 L40 173 M94 73 L148 173 M326 73 L272 173 M326 73 L380 173" />
      <path className="older-top" d="M36 173 Q94 224 152 173 Z M268 173 Q326 224 384 173 Z" />
      <text className="older-text" x="94" y="157" textAnchor="middle">{aid.left}</text>
      <text className="older-text" x="326" y="157" textAnchor="middle">{aid.right}</text>
      <text className="older-text" x="210" y="45" textAnchor="middle">=</text>
    </PencilDiagram>
    <figcaption className="older-equation">{aid.equation}</figcaption>
    <p className="older-help">{note}</p>
  </figure>;
}

function MeasuredShape({ aid, lang, scaleMax }: { aid: FormulaAid; lang: Lang; scaleMax?: number }) {
  const [length, width, height] = aid.dimensions ?? [];
  if (length === undefined || width === undefined) return null;
  const unit = aid.unit ?? '';
  const solid = height !== undefined;
  const maximum = scaleMax ?? Math.max(length, width, height ?? 0);
  const w = 180 * length / maximum;
  const h = solid ? 180 * height / maximum : 180 * width / maximum;
  const dx = solid ? 80 * width / Math.max(length, width, height) : 0;
  const dy = solid ? 50 * width / Math.max(length, width, height) : 0;
  const x = (420 - w - dx) / 2;
  const y = solid ? 85 : 40;
  const name = aid.shape === 'cookie' ? (lang === 'es' ? 'Galleta' : 'Cookie') : aid.shape === 'box' ? (lang === 'es' ? 'Caja' : 'Box') : solid ? (lang === 'es' ? 'Cuerpo geométrico' : 'Solid shape') : (lang === 'es' ? 'Figura geométrica' : 'Shape');
  const measures = `${length} × ${width}${height === undefined ? '' : ` × ${height}`} ${unit}`;
  return <figure role="img" aria-label={`${name}: ${measures}`}>
    <PencilDiagram className="older-diagram" viewBox={`0 0 420 ${Math.ceil(y + h + 50)}`}>
      {solid && <>
        <path className="older-top" d={`M${x} ${y} L${x + dx} ${y - dy} L${x + w + dx} ${y - dy} L${x + w} ${y} Z`} />
        <path className="older-side" d={`M${x + w} ${y} L${x + w + dx} ${y - dy} L${x + w + dx} ${y + h - dy} L${x + w} ${y + h} Z`} />
      </>}
      <path className={aid.shape === 'cookie' ? 'older-cookie' : 'older-front'} d={`M${x} ${y} L${x + w} ${y} L${x + w} ${y + h} L${x} ${y + h} Z`} />
      {!solid && aid.shape !== 'cookie' && length <= 15 && width <= 15 && <>
        {Array.from({ length: Math.max(0, length - 1) }, (_, i) => <line className="older-grid" key={`x${i}`} x1={x + (i + 1) * w / length} x2={x + (i + 1) * w / length} y1={y} y2={y + h} />)}
        {Array.from({ length: Math.max(0, width - 1) }, (_, i) => <line className="older-grid" key={`y${i}`} x1={x} x2={x + w} y1={y + (i + 1) * h / width} y2={y + (i + 1) * h / width} />)}
      </>}
      {aid.shape === 'cookie' && Array.from({ length: 6 }, (_, i) => <circle className="older-top" key={i} cx={x + w * (.2 + (i % 3) * .3)} cy={y + h * (.3 + Math.floor(i / 3) * .4)} r="4" />)}
      {aid.shape === 'box' && <path className="older-outline" d={`M${x + w / 2} ${y} l${dx} -${dy} M${x} ${y + h * .25} Q${x + w / 2} ${y + h * .25 + 2} ${x + w} ${y + h * .25}`} />}
      <text className="older-text" x={x + w / 2} y={y + h + 29} textAnchor="middle">{length} {unit}</text>
      <text className="older-text" x={x - 12} y={y + h / 2} textAnchor="end">{solid ? height : width} {unit}</text>
      {solid && <text className="older-text" x={x + w + dx / 2} y={y - dy - 14} textAnchor="middle">{width} {unit}</text>}
    </PencilDiagram>
    {aid.example && <figcaption className="older-help">{lang === 'es' ? 'Este cuadrado de 1 m por 1 m cubre 1 m².' : 'This 1 m by 1 m square covers 1 m².'}</figcaption>}
  </figure>;
}

export function FormulaDrawing({ aid, lang, children }: { aid: FormulaAid; lang: Lang; children?: ReactNode }) {
  const help = formulaText(aid.topic, lang);
  return <section className="older-learning">
    {aid.comparisons ? aid.comparisons.map((shape, i) => <div key={i}>
      <p className="older-help">{shape.label[lang]}</p>
      <MeasuredShape aid={{ ...aid, shape: 'rectangle', dimensions: shape.dimensions, unit: shape.unit }} lang={lang} scaleMax={Math.max(...(aid.comparisons ?? []).flatMap(s => s.dimensions))} />
    </div>) : aid.shape ? <MeasuredShape aid={aid} lang={lang} /> : children}
    <div className="older-formula"><p className="older-equation">{help.formula}</p>
      {aid.secondary && <p className="older-equation">{formulaText(aid.secondary, lang).formula}</p>}
      {aid.dimensions && !aid.example && <p className="older-equation">{aid.topic === 'perimeter' ? `2 × (${aid.dimensions[0]} + ${aid.dimensions[1]})` : aid.dimensions.join(' × ')} = __</p>}
      <p className="older-help">{help.note}</p>
    </div>
  </section>;
}

function Cake({ figure }: { figure: CakeFigure }) {
  const parts = Array.from({ length: figure.parts }, (_, i) => {
    const point = (a: number) => `${90 + 70 * Math.cos(a)} ${90 + 70 * Math.sin(a)}`;
    const start = i * 2 * Math.PI / figure.parts - Math.PI / 2;
    const end = (i + 1) * 2 * Math.PI / figure.parts - Math.PI / 2;
    const middle = (start + end) / 2;
    const cx = 90 + 45 * Math.cos(middle), cy = 90 + 45 * Math.sin(middle);
    const removed = i < figure.shaded && i >= figure.shaded - (figure.removed ?? 0);
    return <g key={i}>
      <path className={`older-cake-part${i < figure.shaded ? ' older-cake-part-selected' : ''}`} d={`M90 90 L${point(start)} A70 70 0 ${end - start > Math.PI ? 1 : 0} 1 ${point(end)} Z`} />
      {removed && <path className="older-cross" d={`M${cx - 8} ${cy - 8} l16 16 M${cx - 8} ${cy + 8} l16 -16`} />}
    </g>;
  });
  return <PencilDiagram viewBox="0 0 180 195">
    <path className="older-side" d="M20 90 L20 113 A70 70 0 0 0 160 113 L160 90 Z" />
    <path className="older-outline" d="M21 111 Q90 182 159 111" />
    {parts}
    <circle className="older-outline" cx="90" cy="90" r="72" />
  </PencilDiagram>;
}

export function ObjectDrawing({ aid, lang }: { aid: ObjectAid; lang: Lang }) {
  const name = lang === 'es' ? { tin: 'tarro', cakeBox: 'caja de torta', cake: 'torta' } : { tin: 'tin', cakeBox: 'cake box', cake: 'cake' };
  return <figure className="older-learning older-objects" role="img" aria-label={`${aid.copies} ${name[aid.shape]}. ${aid.figures?.map(f => lang === 'es' ? `${f.shaded} de ${f.parts} partes; ${f.removed ?? 0} tachadas.` : `${f.shaded} of ${f.parts} parts; ${f.removed ?? 0} crossed out.`).join(' ') ?? ''}`}>
    {Array.from({ length: aid.copies }, (_, i) => {
      const f = aid.figures?.[i];
      return <div key={i} className="older-object">
        {aid.shape === 'cake' && f ? <Cake figure={f} /> : <PencilDiagram viewBox="0 0 180 195">
          {aid.shape === 'tin' ? <>
            <path className="older-front" d="M35 63 L35 151 A55 18 0 0 0 145 151 L145 63 Z" />
            <ellipse className="older-top" cx="90" cy="63" rx="55" ry="18" />
            <ellipse className="older-outline" cx="90" cy="63" rx="48" ry="12" />
            <path className="older-outline" d="M36 85 Q90 113 144 85 M36 133 Q90 159 144 133" />
            {aid.lid && <><ellipse className="older-top" cx="90" cy="22" rx="55" ry="18" /><path className="older-grid" d="M90 43 L90 36" /></>}
          </> : <>
            <path className="older-top" d="M25 68 L62 30 L153 30 L116 68 Z" />
            <path className="older-side" d="M116 68 L153 30 L153 123 L116 161 Z" />
            <path className="older-front" d="M25 68 L116 68 L116 161 L25 161 Z" />
            <path className="older-outline" d="M25 83 L116 83 L153 45 M52 118 L88 118 L88 141 L52 141 Z M52 118 Q70 101 88 118" />
          </>}
        </PencilDiagram>}
        {f?.label && <p className="older-help">{f.label[lang]}</p>}
      </div>;
    })}
  </figure>;
}