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
export function JumpsTrack({ visual: authoredVisual, lang, hideMidNumbers = false }: { visual: JumpsVisual; lang: Lang; hideMidNumbers?: boolean }) {
  const visual = learningJumps(authoredVisual);
  const n = (x: number) => x.toLocaleString(lang === "en" ? "en-US" : "es-CL");
  const walker = (
    <span className="jumps-walker" aria-hidden="true">
      <IllustratedObject emoji={visual.emoji} />
    </span>
  );
  // `undefined`: un paso intermedio sin número (se cuenta); `null`: lo que se pregunta («?»).
  const stop = (key: string, value: number | null | undefined, kind: string, withWalker = false) => (
    <span className={`jumps-stop ${kind}${value === null ? " unknown" : ""}${value === undefined ? " blank" : ""}`} key={key}>
      {withWalker && walker}
      <span className="jumps-num">{value === null ? "?" : value === undefined ? "" : n(value)}</span>
    </span>
  );

  // Tramos seguidos en la misma dirección van en una sola fila; la fila se parte solo cuando cambia.
  const rows: ReactNode[] = [];
  let position: number | null = visual.start;
  let run: { back: boolean; items: ReactNode[] } | null = null;
  const flush = () => {
    if (!run) return;
    const items = run.back ? [...run.items].reverse() : run.items;
    rows.push(<div className="jumps-track" key={rows.length}>{items}</div>);
    run = null;
  };
  visual.legs.forEach((leg, i) => {
    const authored = authoredVisual.legs[i];
    const shownStep = authored?.step ?? null;
    const step = shownStep === null ? "?" : `${leg.back ? "−" : "+"}${n(shownStep)}`;
    if (!run || run.back !== leg.back) {
      flush();
      run = { back: leg.back, items: [stop(`from-${i}`, position, i === 0 ? "start" : "mid", i === 0)] };
    }
    if (leg.count !== null && leg.count <= MAX_ARCS) {
      for (let j = 0; j < leg.count; j++) {
        run.items.push(
          <span className={`jumps-arc${leg.back ? " to-back" : ""}${step.length > 3 ? " long" : ""}`} key={`${i}-${j}`}>
            <span className="jumps-step">{step}</span>
          </span>,
        );
      }
    } else {
      run.items.push(
        <span className={`jumps-arc wide${leg.back ? " to-back" : ""}`} key={`${i}-w`}>
          <span className="jumps-step">
            {authored?.count == null ? "?" : n(leg.count ?? 0)} {lang === "en" ? "jumps" : "saltos"}
            <br />
            {lang === "en" ? "of" : "de"} {step}
          </span>
        </span>,
      );
    }
    position = position !== null && leg.step !== null && leg.count !== null
      ? position + (leg.back ? -1 : 1) * leg.step * leg.count : null;
    const last = i === visual.legs.length - 1;
    // Lo que se pregunta nunca se escribe: el final sin dato es «?», y en los conteos los pasos intermedios
    // quedan vacíos para que el niño los cuente.
    const to = last ? (authoredVisual.end === null ? null : position) : hideMidNumbers ? undefined : position;
    run.items.push(stop(`to-${i}`, to, last ? "end" : "mid"));
  });
  flush();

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
