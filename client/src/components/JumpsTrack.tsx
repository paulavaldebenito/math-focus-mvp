import type { ReactNode } from "react";
import type { JumpsVisual } from "../api/types.js";
import type { Lang } from "../lib/i18n.js";
import { IllustratedObject } from './IllustratedObject.js';
import { learningJumps } from '../lib/visualLearning.js';

/// Every validated jump stays visible; long routes wrap instead of collapsing into one arc.
const MAX_ARCS = 100;

/**
 * Saltos en la recta numérica (specs/038): quien salta parte en su número y cada salto es un arco con su
 * tamaño (+2 / −2). Lo que se pregunta se dibuja «?» — nunca el valor que el niño debe encontrar.
 * Cada tramo es una fila de la recta que se lee siempre de menor (izquierda) a mayor (derecha): un tramo
 * hacia atrás se dibuja desde donde llega hasta donde parte, aunque la fila se parta en varias líneas.
 */
export function JumpsTrack({ visual: authoredVisual, lang }: { visual: JumpsVisual; lang: Lang }) {
  const visual = learningJumps(authoredVisual);
  const n = (x: number) => x.toLocaleString(lang === "en" ? "en-US" : "es-CL");
  const walker = (
    <span className="jumps-walker" aria-hidden="true">
      <IllustratedObject emoji={visual.emoji} />
    </span>
  );
  const stop = (key: string, value: number | null, kind: string, withWalker = false) => (
    <span className={`jumps-stop ${kind}${value === null ? " unknown" : ""}`} key={key}>
      {withWalker && walker}
      <span className="jumps-num">{value === null ? "?" : n(value)}</span>
    </span>
  );

  const rows: ReactNode[] = [];
  let position: number | null = visual.start;
  visual.legs.forEach((leg, i) => {
    const authored = authoredVisual.legs[i];
    const shownStep = authored?.step ?? null;
    const step = shownStep === null ? "?" : `${leg.back ? "−" : "+"}${n(shownStep)}`;
    const from = position;
    position = position !== null && leg.step !== null && leg.count !== null
      ? position + (leg.back ? -1 : 1) * leg.step * leg.count : null;
    const last = i === visual.legs.length - 1;
    const to = last && authoredVisual.end === null ? null : position;
    const arcs: ReactNode[] = [];
    if (leg.count !== null && leg.count <= MAX_ARCS) {
      for (let j = 0; j < leg.count; j++) {
        arcs.push(
          <span className={`jumps-arc${leg.back ? " to-back" : ""}`} key={`${i}-${j}`}>
            <span className="jumps-step">{step}</span>
          </span>,
        );
      }
    } else {
      arcs.push(
        <span className={`jumps-arc wide${leg.back ? " to-back" : ""}`} key={`${i}-w`}>
          <span className="jumps-step">
            {authored?.count == null ? "?" : n(leg.count ?? 0)} {lang === "en" ? "jumps" : "saltos"}
            <br />
            {lang === "en" ? "of" : "de"} {step}
          </span>
        </span>,
      );
    }
    const fromStop = stop(`from-${i}`, from, i === 0 ? "start" : "mid", i === 0);
    const toStop = stop(`to-${i}`, to, last ? "end" : "mid");
    rows.push(
      <div className="jumps-track" key={i}>
        {leg.back ? [toStop, ...arcs, fromStop] : [fromStop, ...arcs, toStop]}
      </div>,
    );
  });

  const total = authoredVisual.legs.map((l) => `${l.count === null ? "?" : l.count} × ${l.step === null ? "?" : `${l.back ? "−" : "+"}${l.step}`}`).join(lang === "en" ? ", then " : ", después ");
  const label =
    lang === "en"
      ? `Number line: starts at ${n(visual.start)}, jumps ${total}, ends at ${authoredVisual.end === null ? "?" : n(authoredVisual.end)}`
      : `Recta numérica: parte en ${n(visual.start)}, salta ${total}, llega a ${authoredVisual.end === null ? "?" : n(authoredVisual.end)}`;

  return (
    <div className="jumps-rows" role="img" aria-label={label}>
      {rows}
    </div>
  );
}
