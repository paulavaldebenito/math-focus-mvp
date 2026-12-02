import { BaseTenPiece } from "./BaseTenPiece.js";
import { IllustratedObject } from "./IllustratedObject.js";
import { BaseTenBlocks } from "./BaseTenBlocks.js";
import type { MulDivStory } from "../api/types.js";
import type { Lang } from "../lib/i18n.js";
import { distribution } from '../lib/visualLearning.js';

/**
 * Dibujos para multiplicar y dividir que calzan con su enunciado: la historia revisada (`story`) dice si
 * son precios, grupos, una cinta que se corta o algo que se reparte, y con qué dibujo.
 * El resultado explícito ayuda a comprender, sin cambiar respuestas ni servicios.
 */
const Dot = ({ empty = false }: { empty?: boolean }) => (
  <svg className={`md-dot${empty ? " empty" : ""}`} viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 2.2c4.6-.2 7.9 3.4 7.7 7.9-.2 4.4-3.6 7.8-8 7.7C5.3 17.7 2.1 14.3 2.3 9.9 2.5 5.6 5.6 2.4 10 2.2Z" />
  </svg>
);
const Thing = ({ object }: { object?: string }) => (object ? <span className="md-obj"><IllustratedObject emoji={object} /></span> : <Dot />);

export function mulDivFits(op: string, a: number, b: number): boolean {
  if (![a, b].every((n) => Number.isSafeInteger(n) && n > 0)) return false;
  if (op === "×") return b <= 10 && (a <= 10 || (a <= 999 && String(a).length > 1));
  if (op === "÷") return a <= 999 && b >= 2 && b <= 10;
  return false;
}

/** Cinta de `total` cm con una marca cada cm y una más gruesa cada 5, para medir y contar. */
function Ribbon({ total, parts }: { total: number; parts?: number }) {
  const w = 300, x = (cm: number) => 4 + (cm / total) * (w - 8);
  return (
    <svg className="md-ribbon" viewBox={`0 0 ${w} 46`} aria-hidden="true">
      <path className="md-ribbon-body" d={`M4 10 Q${w / 2} 7 ${w - 4} 10 L${w - 4} 30 Q${w / 2} 33 4 30 Z`} />
      {Array.from({ length: total + 1 }, (_, i) => (
        <path key={i} className="md-tick" d={`M${x(i)} 30v${i % 5 === 0 ? 8 : 4}`} />
      ))}
      <text x={x(0)} y="45" className="md-tick-label">0</text>
      <text x={x(total)} y="45" className="md-tick-label" textAnchor="end">{total}</text>
      {parts && Array.from({ length: parts - 1 }, (_, i) => (
        <path key={`p${i}`} className="md-cut" d={`M${x(((i + 1) * total) / parts)} 4v32`} />
      ))}
    </svg>
  );
}

export function MulDivModel({ op, a, b, story, lang }: { op: "×" | "÷"; a: number; b: number; story: MulDivStory; lang: Lang }) {
  if (!mulDivFits(op, a, b)) return null;
  const label = lang === "en" ? story.label.en : story.label.es;
  const split = distribution(a, b);
  const result = op === '×' ? a * b : split?.each;
  const frame = (body: React.ReactNode) => (
    <div className="md-model" role="img" aria-label={label}>
      {body}
      <div className="counting-equation">{a} {op} {b} = {result ?? '?'}{op === '÷' && split && split.remainder > 0 ? ` (${lang === 'es' ? 'sobran' : 'left over'} ${split.remainder})` : ''}</div>
      <div className="md-caption">{label}</div>
    </div>
  );

  if (op === "÷") {
    if (!split) return null;
    if (story.mode === "length") {
      // Se corta en trozos de b: un trozo de muestra arriba, la cinta entera abajo.
      return frame(<>
        <div className="md-piece" style={{ width: `${(b / a) * 300}px` }}>{b} cm</div>
        <Ribbon total={a} {...(split && split.remainder === 0 && split.each <= 30 ? { parts: split.each } : {})} />
      </>);
    }
    if (story.mode === "lengthShare") return frame(<Ribbon total={a} parts={b} />);
    if (story.mode === "priceShare") {
      return frame(<>
        <div className="md-price-total">${a}</div>
        <div className="md-rods">{Array.from({ length: b }, (_, i) => <span key={i} className="md-card"><Thing object={story.object} /><span>${a / b}</span></span>)}</div>
      </>);
    }
    const groups = story.mode === 'groupsOf' ? split?.each : b;
    const each = story.mode === 'groupsOf' ? b : split?.each;
    if (story.object && split && groups !== undefined && each !== undefined && groups <= 20 && a <= 100) {
      return frame(<>
        <div className="learning-distribution">
          {Array.from({ length: groups }, (_, group) => <div className="md-group learning-filled-group" key={group}>
            {Array.from({ length: each }, (_, i) => <Thing key={i} object={story.object} />)}
            <span className="learning-group-count">{each}</span>
          </div>)}
        </div>
        {split.remainder > 0 && <div className="md-group"><span>{lang === 'es' ? 'Sobran' : 'Left over'}: {split.remainder}</span>{Array.from({ length: split.remainder }, (_, i) => <Thing key={i} object={story.object} />)}</div>}
      </>);
    }
    // Más de 100 no se cuenta suelto: el total va en bloques de centenas, decenas y unidades.
    const total = a > 100
      ? <BaseTenBlocks n={a} lang={lang} />
      : <div className="md-pile">{Array.from({ length: a }, (_, i) => <Thing key={i} object={story.object} />)}</div>;
    if (story.mode === "groupsOf") {
      // Agrupar de a b: el total y un grupo de muestra con b lugares.
      return frame(<>
        {total}
        <div className="md-group dashed">{Array.from({ length: b }, (_, i) => <Dot key={i} empty />)}</div>
      </>);
    }
    // The answer can be visible: show all equal shares, not empty question marks.
    return frame(<>
      {total}
      <div className="learning-distribution">{Array.from({ length: b }, (_, i) => <div key={i} className="md-group mvp-share-group"><BaseTenBlocks n={split.each} lang={lang} /></div>)}</div>
      {split.remainder > 0 && <p className="learning-note">{lang === 'es' ? 'Sobran' : 'Left over'}: {split.remainder}</p>}
    </>);
  }

  if (a === 10) {
    if (story.mode === "price") {
      return frame(<div className="md-rods">{Array.from({ length: b }, (_, i) => (
        <span key={i} className="md-card"><Thing object={story.object} /><span>$10</span></span>
      ))}</div>);
    }
    return frame(<div className="md-group md-rods">{Array.from({ length: b }, (_, i) => <span key={i} className="md-rod"><BaseTenPiece value={10} /></span>)}</div>);
  }

  if (a <= 10) {
    return frame(<>{Array.from({ length: b }, (_, r) => (
      <div key={r} className="md-group md-row">{Array.from({ length: a }, (_, i) => <Thing key={i} object={story.object} />)}</div>
    ))}</>);
  }

  const parts = String(a).split("").map((d, i, all) => Number(d) * 10 ** (all.length - 1 - i)).filter((n) => n > 0);
  return frame(
    <div className="md-area">
      <span className="md-side">{b}</span>
      {parts.map((p) => (
        <div key={p} className="md-cell" style={{ flexGrow: Math.max(1, Math.log10(p) + 1) }}>
          <span className="md-top">{p}</span>
          <span>{p} × {b} = ?</span>
        </div>
      ))}
    </div>,
  );
}
