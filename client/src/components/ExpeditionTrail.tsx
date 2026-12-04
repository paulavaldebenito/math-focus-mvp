// Diagnóstico como expedición (specs/029): cada respuesta —cualquiera, también «Todavía no lo sé»—
// es un paso de la mascota hacia una meta del interés del niño. Nunca muestra si la respuesta estuvo
// bien o mal: es un diagnóstico, no una prueba.
import { IllustratedObject } from "./IllustratedObject.js";

/** Huella de conejo dibujada a mano (dos patas largas atrás, dos chicas adelante), con el mismo
 * trazo irregular de las fichas de la app. Marca cada paso ya dado del diagnóstico. */
function RabbitTrack() {
  return (
    <svg className="rabbit-track" viewBox="0 0 24 24" aria-hidden="true">
      {/* Patas traseras: largas, lado a lado y adelante (así salta un conejo). */}
      <path d="M6.2 1.6c1.6-.2 2.6 1.6 2.7 4.4.1 2.9-.7 6-2.1 6.3-1.5.3-2.8-2.3-2.9-5.3-.1-2.9.8-5.2 2.3-5.4Z" />
      <path d="M17.6 1.6c1.5.2 2.4 2.5 2.3 5.4-.1 3-1.4 5.6-2.9 5.3-1.4-.3-2.2-3.4-2.1-6.3.1-2.8 1.1-4.6 2.7-4.4Z" />
      {/* Patas delanteras: chicas y redondas, una detrás de la otra. */}
      <path d="M10.4 14.2c1.2-.1 2.1.8 2.1 2s-.8 2.2-2 2.2-2.1-.9-2.1-2.1.8-2 2-2.1Z" />
      <path d="M13.4 19c1.2 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .8-2 2-2Z" />
    </svg>
  );
}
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
          <span key={i} className={`expedition-step${i < at ? " done" : ""}${i === at ? " current" : ""}`} aria-hidden="true">
            {i < at ? <RabbitTrack /> : null}
          </span>
        ))}
        <span className="expedition-goal" aria-hidden="true">
          <IllustratedObject emoji={goal} />
        </span>
        <span
          className="expedition-walker"
          aria-hidden="true"
          style={{ left: `${((Math.min(at, total - 1) + 0.5) / (total + 1)) * 100}%` }}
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
