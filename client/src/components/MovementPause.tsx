import { useMemo, useState } from "react";
import { randomMovement } from "../lib/pauses.js";
import { t, type Lang } from "../lib/i18n.js";
import { BrickCompanionAvatar } from "./BrickCompanionAvatar.js";
import { MoveCounter, PauseFrame } from "./PauseFrame.js";
import { fractionText } from "../lib/fractionText.js";
import type { Companion } from "../lib/companions.js";

interface Props {
  lang: Lang;
  companion: Companion;
  /** Recibe la clave del ejercicio hecho, para no repetirlo en la sesión. */
  onDone: (exerciseKey: string) => void;
  /** Claves ya usadas en esta sesión — se elige otro ejercicio. */
  exclude?: readonly string[];
  /** Pausas que a este niño le ayudaron (se ofrecen más seguido). */
  prefer?: readonly string[];
  /** Curso del niño; la pausa ofrece movimientos simples en todos los niveles. */
  grade?: number;
}

export function MovementPause({ lang, companion, onDone, exclude = [], prefer = [], grade }: Props) {
  // Solo al montar: la pausa en curso no cambia aunque el padre re-renderice.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const exercise = useMemo(() => randomMovement(exclude, Math.random, grade, prefer), []);
  const [seated, setSeated] = useState(false);
  const [reps, setReps] = useState(0);
  const goal = 5;

  const instruction = seated
    ? lang === "en"
      ? exercise.seatedEn
      : exercise.seatedEs
    : lang === "en"
      ? exercise.en
      : exercise.es;

  return (
    <div className="pause-body">
      {/* La mascota hace el ejercicio junto al niño: su animación imita el
          movimiento (saltar, marchar, girar…), más suave si lo hace sentado/a.
          Decorativa (aria-hidden en el avatar); con "reducir movimiento"
          activado queda quieta (regla global de index.css). */}
      <div
        className={`mascot-exercise mascot-motion-${exercise.motion}${seated ? " seated" : ""}`}
        data-motion={exercise.motion}
      >
        <BrickCompanionAvatar companion={companion} mood="happy" />
        <span className="mascot-exercise-shadow" aria-hidden="true" />
      </div>
      <PauseFrame kind="movement" lang={lang} title={lang === "en" ? "Move with me" : "Muévete conmigo"} icon={exercise.icon}>
      <p className="hint-text">{t(lang, "pauseCheckSpace")}</p>
      <p className="movement-instruction">{fractionText(instruction, lang)}</p>
      <MoveCounter
        lang={lang}
        icon={exercise.icon}
        count={reps}
        goal={goal}
        label={lang === "en" ? "Tap after each move" : "Toca después de cada movimiento"}
        onTap={() => setReps((r) => Math.min(goal, r + 1))}
      />
      </PauseFrame>

      {!seated && (
        <button className="btn-secondary" type="button" onClick={() => setSeated(true)}>
          {t(lang, "pauseSkip")}
        </button>
      )}

      <button className="btn-primary" type="button" onClick={() => onDone(exercise.key)}>
        {t(lang, "pauseDone")}
      </button>
    </div>
  );
}
