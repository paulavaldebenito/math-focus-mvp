import { EquationBlank } from "./EquationBlank.js";
import { IllustratedObject } from "./IllustratedObject.js";
import type { ReactNode } from "react";
import type { CountingVisual } from "../lib/countingVisual.js";

const DEFAULT_EMOJI = "🔵";
/** Sobre este umbral, un objeto por unidad deja de ser legible (2° básico
 * llega hasta ~90) — se cambia a bloques de decena + unidad, la misma
 * estrategia que ya enseñan las pistas ("separa decenas y unidades"). Nunca
 * se activa para 1° básico (tope 20), así que su representación no cambia. */
const BLOCK_THRESHOLD = 20;
// Cada ícono aparece con un pequeño retraso respecto al anterior — más vivo
// que aparecer todos de golpe. Tope para que un ejercicio con muchos objetos
// no demore visiblemente en terminar de aparecer.
const POP_DELAY_STEP_MS = 35;
const POP_DELAY_MAX_MS = 350;

function popDelay(i: number): string {
  return `${Math.min(i * POP_DELAY_STEP_MS, POP_DELAY_MAX_MS)}ms`;
}

interface Props {
  visual: CountingVisual;
}

/**
 * Renderiza una cantidad como objetos individuales (n ≤ 20) o como bloques
 * de decena ("10") + unidades sueltas (n > 20). `removedCount`, si se pasa,
 * marca esa cantidad como tachada — descompuesta en su propia decena/unidad
 * para que lo tachado nunca cruce una columna (coherente con "sin reserva").
 */
function renderQuantity(n: number, removed: number, emoji: string, keyPrefix: string, tenFrames = false): ReactNode {
  // Hasta 100, las decenas se dibujan con el objeto del enunciado (marcos de 10), no como fichas «10».
  if (tenFrames || (n > BLOCK_THRESHOLD && n <= 100)) {
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const removedTens = Math.floor(removed / 10);
    const removedOnes = removed % 10;
    return <>
      {Array.from({ length: tens }, (_, i) => <span key={`${keyPrefix}-frame-${i}`} className="counting-ten-frame">
        {Array.from({ length: 10 }, (_, j) => <span key={j} className={`pictorial-icon ${i >= tens - removedTens ? 'removed' : ''}`}><IllustratedObject emoji={emoji} /></span>)}
      </span>)}
      {Array.from({ length: ones }, (_, i) => <span key={`${keyPrefix}-unit-${i}`} className={`pictorial-icon ${i >= ones - removedOnes ? 'removed' : ''}`}><IllustratedObject emoji={emoji} /></span>)}
    </>;
  }
  if (n > BLOCK_THRESHOLD) {
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const removedTens = Math.floor(removed / 10);
    const removedOnes = removed % 10;
    return (
      <>
        {Array.from({ length: tens }, (_, i) => (
          <span
            key={`${keyPrefix}-t${i}`}
            className={`pictorial-ten ${i >= tens - removedTens ? "removed" : ""}`}
            style={{ animationDelay: popDelay(i) }}
          >
            10
          </span>
        ))}
        {Array.from({ length: ones }, (_, i) => (
          <span
            key={`${keyPrefix}-o${i}`}
            className={`pictorial-icon ${i >= ones - removedOnes ? "removed" : ""}`}
            style={{ animationDelay: popDelay(tens + i) }}
          >
            <IllustratedObject emoji={emoji} />
          </span>
        ))}
      </>
    );
  }

  return Array.from({ length: n }, (_, i) => (
    <span
      key={`${keyPrefix}-${i}`}
      className={`pictorial-icon ${i >= n - removed ? "removed" : ""}`}
      style={{ animationDelay: popDelay(i) }}
    >
      <IllustratedObject emoji={emoji} />
    </span>
  ));
}

/**
 * Representación concreta antes que simbólica (principio "Representar" del
 * currículum): grupos de objetos a combinar, o un grupo del que se quita una
 * cantidad — con emoji, al estilo de math-focus-app. Decorativa a propósito
 * (aria-hidden): el enunciado en texto y la narración por voz siguen siendo
 * el contenido accesible principal.
 */
export function ExerciseVisual({ visual }: Props) {
  // El objeto pertenece al enunciado: ni los intereses ni el juego lo sustituyen.
  const emoji = visual.emoji ?? DEFAULT_EMOJI;

  if (visual.kind === "combine") {
    return (
      <div className="counting-operation" aria-hidden="true">
        <div className="counting-equation">{visual.a} + {visual.b} = <EquationBlank /></div>
        <div className="pictorial-row counting-operands">
        <span className="pictorial-group">{renderQuantity(visual.a, 0, visual.groupEmojis?.a ?? emoji, "a", visual.tenFrames)}</span>
        <span className="pictorial-op">+</span>
        <span className="pictorial-group">{renderQuantity(visual.b, 0, visual.groupEmojis?.b ?? emoji, "b", visual.tenFrames)}</span>
        </div>
      </div>
    );
  }

  if (visual.kind === "takeaway") {
    return (
      <div className="counting-operation" aria-hidden="true">
        <div className="pictorial-row counting-takeaway">
        {renderQuantity(visual.total, visual.removed, emoji, "t", visual.tenFrames)}
        </div>
        <div className="counting-equation">{visual.total} − {visual.removed} = <EquationBlank /></div>
      </div>
    );
  }

  return (
    <div className="pictorial-row" aria-hidden="true">
      <span className="pictorial-group">{renderQuantity(visual.a, 0, emoji, "a")}</span>
      <span className="pictorial-op">vs</span>
      <span className="pictorial-group">{renderQuantity(visual.b, 0, emoji, "b")}</span>
    </div>
  );
}
