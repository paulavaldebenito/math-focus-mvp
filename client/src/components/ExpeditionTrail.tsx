// Diagnóstico como expedición (specs/029): cada respuesta —cualquiera, también «Todavía no lo sé»—
// es un paso de la mascota hacia una meta del interés del niño. Nunca muestra si la respuesta estuvo
// bien o mal: es un diagnóstico, no una prueba.
import { IllustratedObject } from "./IllustratedObject.js";
interface Props {
  answered: number;
  max: number;
  walkerEmoji: string;
  goal: string;
  /** Frase de ánimo después del último paso (no evalúa la respuesta). */
  cheer?: string | null;
}

export function ExpeditionTrail({ answered, max, walkerEmoji, goal, cheer }: Props) {
  const total = Math.max(1, max);
  const at = Math.min(answered, total);
  return (
    <div className="expedition">
      <div className="expedition-trail" role="img" aria-label={`${at} / ${total}`}>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`expedition-step${i < at ? " done" : ""}`} aria-hidden="true">
            {i < at ? <IllustratedObject emoji="🐾" /> : "·"}
          </span>
        ))}
        <span className="expedition-goal" aria-hidden="true">
          <IllustratedObject emoji={goal} />
        </span>
        <span
          className="expedition-walker"
          aria-hidden="true"
          style={{ left: `calc(${(at / (total + 1)) * 100}% )` }}
        >
          {walkerEmoji ? <IllustratedObject emoji={walkerEmoji} /> : ""}
        </span>
      </div>
      <p className="expedition-cheer" aria-live="polite">
        {cheer ?? " "}
      </p>
    </div>
  );
}
