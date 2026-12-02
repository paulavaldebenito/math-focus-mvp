import { BaseTenSubtraction } from './BaseTenSubtraction.js';
import { canCrossBaseTen } from '../lib/subtractionDrawing.js';
import { IllustratedObject } from "./IllustratedObject.js";
import { BaseTenBlocks } from "./BaseTenBlocks.js";
import { BaseTenPiece } from "./BaseTenPiece.js";
import { MulDivModel, mulDivFits } from "./MulDivModel.js";
import type { ReactNode } from "react";
import type { EmojiModelVisual } from "../api/types.js";
import type { Lang } from "../lib/i18n.js";
import { distribution, missingQuantity } from '../lib/visualLearning.js';
import { FractionSumDrawing } from './FractionSumDrawing.js';

/**
 * Dibujos con emojis para pensar la operación (specs/040): partes, grupos, bloques 💯 🔟, dos grupos,
 * porcentajes y fracciones. En reforzamiento, los datos explícitos también pueden mostrar la solución.
 */
const NEUTRAL = "🔵";
const UNKNOWN = "❓";

/// Más de 20 objetos sueltos no se pueden contar de un vistazo: se agrupan de a 10 en «🔟». Al repartir o
/// agrupar (`loose`) van sueltos en filas de 10, para que el montón y los grupos usen el mismo objeto.
function Quantity({ n, emoji, loose = false }: { n: number; emoji: string; loose?: boolean }) {
  const items: ReactNode[] = [];
  const tens = n > 20 && !loose ? Math.floor(n / 10) : 0;
  for (let i = 0; i < tens; i++) items.push(<span key={`t${i}`} className="em-ten"><BaseTenPiece value={10} /></span>);
  for (let i = 0; i < n - tens * 10; i++) items.push(<span key={`u${i}`}><IllustratedObject emoji={emoji} /></span>);
  return <span className={`em-qty${loose ? " loose" : ""}`}>{items}</span>;
}

/// Un número como bloques: 💯 centenas, 🔟 decenas y unidades sueltas, con el número escrito debajo.
function Blocks({ n, lang }: { n: number; unit?: string; lang: Lang }) {
  return <BaseTenBlocks n={n} lang={lang} />;
}

const Ask = () => <span className="em-ask">{UNKNOWN}</span>;

export function EmojiModel({ visual, lang }: { visual: EmojiModelVisual; lang: Lang }) {
  const fmt = (n: number) => n.toLocaleString(lang === "en" ? "en-US" : "es-CL");

  switch (visual.kind) {
    case "faltante": {
      const missing = missingQuantity(visual.known, visual.total);
      return (
        <div className="em-model" role="img" aria-label={`${fmt(visual.known)} + ${missing ?? '?'} = ${fmt(visual.total)}`}>
          {visual.known > 20 ? <BaseTenBlocks n={visual.known} lang={lang} /> : <Quantity n={visual.known} emoji={visual.emoji} />}
          <span className="em-op">+</span>
          {missing === null ? <Ask /> : <span className="em-labeled"><span className="em-num">{missing}</span>{missing > 20 ? <BaseTenBlocks n={missing} lang={lang} /> : <Quantity n={missing} emoji={visual.emoji} />}</span>}
          <span className="em-op">=</span>
          <span className="em-num">{fmt(visual.total)}</span>
        </div>
      );
    }

    case "grupos": {
      const e = visual.emoji;
      if (visual.unknown === "total") {
        return (
          <div className="em-model" role="img" aria-label={`${visual.groups} × ${visual.each} = ?`}>
            {Array.from({ length: (visual.groups ?? 0) }, (_, i) => (
              <span key={i} className="em-group">
                <Quantity n={(visual.each ?? 0)} emoji={e} />
              </span>
            ))}
            <span className="em-op">=</span>
            <span className="em-num">{(visual.groups ?? 0) * (visual.each ?? 0)}</span>
          </div>
        );
      }
      const divisor = visual.unknown === 'each' ? visual.groups : visual.each;
      const split = visual.total === undefined || divisor === undefined ? null : distribution(visual.total, divisor);
      const groupCount = visual.unknown === 'each' ? divisor : split?.each;
      const perGroup = visual.unknown === 'each' ? split?.each : divisor;
      if (split && groupCount !== undefined && perGroup !== undefined && groupCount <= 20 && (visual.total ?? 0) <= 100) {
        const result = split.each;
        return <div className="em-model em-col" role="img" aria-label={`${visual.total} ÷ ${divisor} = ${result}${split.remainder ? ` (${split.remainder})` : ''}`}>
          <div className="counting-equation">{visual.total} ÷ {divisor} = {result}</div>
          <div className="learning-distribution">
            {Array.from({ length: groupCount }, (_, i) => <span className="em-group em-labeled" key={i}>
              {visual.container && <span className="learning-container"><IllustratedObject emoji={visual.container} /></span>}
              <Quantity n={perGroup} emoji={e} loose />
              <span className="em-caption">{perGroup}</span>
            </span>)}
          </div>
          {split.remainder > 0 && <span className="em-labeled"><span>{lang === 'es' ? 'Sobran' : 'Left over'}: {split.remainder}</span><Quantity n={split.remainder} emoji={e} loose /></span>}
        </div>;
      }
      if (visual.unknown === "each") {
        // Repartir: el montón y los grupos esperando, cada uno con ❓.
        return (
          <div className="em-model em-col" role="img" aria-label={`${visual.total} ÷ ${visual.groups} = ?`}>
            <span className="em-pile">
              <Quantity n={(visual.total ?? 0)} emoji={e} loose />
            </span>
            <span className="em-arrow" aria-hidden="true">
              ⬇️
            </span>
            <span className="em-row">
              {Array.from({ length: (visual.groups ?? 0) }, (_, i) => (
                <span key={i} className="em-slot">
                  <span><IllustratedObject emoji={visual.container ?? ""} /></span>
                  <Ask />
                </span>
              ))}
            </span>
          </div>
        );
      }
      // Agrupar: el montón y un grupo de muestra; ¿cuántos grupos así?
      return (
        <div className="em-model em-col" role="img" aria-label={`${visual.total} ÷ ${visual.each} = ?`}>
          <span className="em-pile">
            <Quantity n={(visual.total ?? 0)} emoji={e} loose />
          </span>
          <span className="em-arrow" aria-hidden="true">
            ⬇️
          </span>
          <span className="em-row">
            <span className="em-group">
              <Quantity n={(visual.each ?? 0)} emoji={e} />
            </span>
            <span className="em-op">×</span>
            <Ask />
          </span>
        </div>
      );
    }

    case "bloques": {
      const [a, b] = visual.terms;
      if (visual.op === '−' && canCrossBaseTen(a, b)) return <BaseTenSubtraction total={a} removed={b} lang={lang} />;
      if (visual.op === '+' || visual.op === '−') {
        return <div className="em-model base-ten-operation" role="img" aria-label={`${fmt(a)} ${visual.op} ${fmt(b)} = ?`}>
          <BaseTenBlocks n={a} upTo={Math.max(a, b)} lang={lang} />
          <span className="base-ten-operator" aria-hidden="true">{visual.op}</span>
          <BaseTenBlocks n={b} upTo={Math.max(a, b)} lang={lang} />
          <span className="base-ten-unknown" aria-hidden="true">= {visual.op === '+' ? a + b : a - b}</span>
        </div>;
      }
      if ((visual.op === "×" || visual.op === "÷") && visual.story && mulDivFits(visual.op, a, b)) {
        return <MulDivModel op={visual.op} a={a} b={b} story={visual.story} lang={lang} />;
      }
      const unit = NEUTRAL;
      if (visual.op === "×" && visual.repeat) {
        return (
          <div className="em-model em-col" role="img" aria-label={`${b} × ${a} = ?`}>
            {Array.from({ length: b }, (_, i) => (
              <Blocks key={i} n={a} unit={unit} lang={lang} />
            ))}
            <span className="em-row">
              <span className="em-op">=</span>
              <Ask />
            </span>
          </div>
        );
      }
      // Un término por fila: así los bloques largos no se cortan a mitad de la operación.
      return (
        <div className="em-model em-col" role="img" aria-label={`${fmt(a)} ${visual.op} ${fmt(b)} = ?`}>
          <Blocks n={a} unit={unit} lang={lang} />
          <span className="em-row">
            <span className="em-op">{visual.op}</span>
            {visual.op === "÷" && visual.container && b <= 10 ? (
              <span className="em-blocks">
                <span className="em-blocks-row">
                  {Array.from({ length: b }, (_, i) => (
                    <span key={i}><IllustratedObject emoji={visual.container ?? ""} /></span>
                  ))}
                </span>
                <span className="em-caption">{fmt(b)}</span>
              </span>
            ) : visual.op === "×" || visual.op === "÷" ? (
              <span className="em-num">{fmt(b)}</span>
            ) : (
              <Blocks n={b} unit={unit} lang={lang} />
            )}
          </span>
          <span className="em-row">
            <span className="em-op">=</span>
            <span className="em-num">{visual.op === '×' ? a * b : b > 0 ? `${Math.floor(a / b)}${a % b ? ` (${lang === 'es' ? 'sobran' : 'left over'} ${a % b})` : ''}` : '?'}</span>
          </span>
        </div>
      );
    }

    case "dosgrupos":
      return (
        <div className="em-model em-col em-left" role="img" aria-label={`${visual.a.label[lang]}: ${visual.a.n}; ${visual.b.label[lang]}: ${visual.b.n}`}>
          {[visual.a, visual.b].map((g, i) => (
            <span key={i} className="em-labeled">
              <span className="em-label">{g.label[lang]}</span>
              {/* Sin cambiar por el emoji del interés: aquí el color dice qué grupo es (🔴 rojos, 🔵 azules). */}
              <Quantity n={g.n} emoji={g.emoji} />
            </span>
          ))}
        </div>
      );

    case "porcentaje": {
      const filled = Math.round((visual.percent * visual.cells) / 100);
      const total = `${visual.money ? "$" : ""}${fmt(visual.total)}`;
      return (
        <div className="em-model em-col" role="img" aria-label={`${visual.percent}% de ${total}`}>
          <span className="em-pct-bar" aria-hidden="true">
            {Array.from({ length: visual.cells }, (_, i) => (
              <span key={i} className={`em-pct-cell${i < filled ? " filled" : ""}`} />
            ))}
          </span>
          <span className="em-caption">
            <span className="em-pct-cell em-pct-cell-key filled" aria-hidden="true" /> = {visual.percent}% · 100% = {total}
          </span>
        </div>
      );
    }

    case "fraccion":
      return <FractionSumDrawing bars={visual.bars} lang={lang} />;
  }
}
