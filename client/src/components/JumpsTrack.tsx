import type { ReactNode } from "react";
import type { JumpsVisual } from "../api/types.js";
import type { Lang } from "../lib/i18n.js";
import { IllustratedObject } from './IllustratedObject.js';
import { learningJumps } from '../lib/visualLearning.js';

/// Más arcos que esto no caben en un celular: el tramo se dibuja como un solo arco «15 saltos de −1».
const MAX_ARCS = 10;

/**
 * Saltos en la recta numérica (specs/038): quien salta parte en su número y cada salto es un arco con su
 * tamaño (+2 / −2). Lo que se pregunta se dibuja «?». Con un solo tramo hacia atrás la recta se lee de
 * derecha a izquierda, como en una recta de verdad (los números menores a la izquierda).
 */
export function JumpsTrack({ visual: authoredVisual, lang }: { visual: JumpsVisual; lang: Lang }) {
  const visual = learningJumps(authoredVisual);
  const n = (x: number) => x.toLocaleString(lang === "en" ? "en-US" : "es-CL");
  const back = visual.legs.length === 1 && visual.legs[0]?.back;
  const items: ReactNode[] = [
    <span className="jumps-stop start" key="start">
      <span className="jumps-walker" aria-hidden="true">
        <IllustratedObject emoji={visual.emoji} />
      </span>
      <span className="jumps-num">{n(visual.start)}</span>
    </span>,
  ];
  let position: number | null = visual.start;
  visual.legs.forEach((leg, i) => {
    const step = leg.step === null ? "?" : `${leg.back ? "−" : "+"}${n(leg.step)}`;
    if (leg.count !== null && leg.count <= MAX_ARCS) {
      for (let j = 0; j < leg.count; j++) {
        items.push(
          <span className={`jumps-arc${leg.back ? " to-back" : ""}`} key={`${i}-${j}`}>
            <span className="jumps-step">{step}</span>
          </span>,
        );
      }
    } else {
      items.push(
        <span className={`jumps-arc wide${leg.back ? " to-back" : ""}`} key={`${i}-w`}>
          <span className="jumps-step">
            {leg.count === null ? "?" : n(leg.count)} {lang === "en" ? "jumps" : "saltos"}
            <br />
            {lang === "en" ? "of" : "de"} {step}
          </span>
        </span>,
      );
    }
    position = position !== null && leg.step !== null && leg.count !== null
      ? position + (leg.back ? -1 : 1) * leg.step * leg.count : null;
    if (i < visual.legs.length - 1) {
      items.push(
        <span className="jumps-stop mid" key={`mid-${i}`}>
          <span className="jumps-num">{position === null ? '?' : n(position)}</span>
        </span>,
      );
    }
  });
  items.push(
    <span className={`jumps-stop end${visual.end === null ? " unknown" : ""}`} key="end">
      <span className="jumps-num">{visual.end === null ? "?" : n(visual.end)}</span>
    </span>,
  );

  const total = visual.legs.map((l) => `${l.count === null ? "?" : l.count} × ${l.step === null ? "?" : `${l.back ? "−" : "+"}${l.step}`}`).join(lang === "en" ? ", then " : ", después ");
  const label =
    lang === "en"
      ? `Number line: starts at ${n(visual.start)}, jumps ${total}, ends at ${visual.end === null ? "?" : n(visual.end)}`
      : `Recta numérica: parte en ${n(visual.start)}, salta ${total}, llega a ${visual.end === null ? "?" : n(visual.end)}`;

  return (
    <div className={`jumps-track${back ? " back" : ""}`} role="img" aria-label={label}>
      {items}
    </div>
  );
}
