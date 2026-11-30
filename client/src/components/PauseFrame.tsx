import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Lang } from "../lib/i18n.js";

/** Marco común de las pausas de respiración y movimiento: misma tarjeta,
 * misma etiqueta, mismo contador interactivo y misma barra de tiempo. */
export function PauseFrame({
  kind,
  lang,
  title,
  icon,
  children,
  totalSec,
}: {
  kind: "breathing" | "movement";
  lang: Lang;
  title: string;
  icon: string;
  children: ReactNode;
  /** Si existe, la barra avanza sola durante ese tiempo. */
  totalSec?: number;
}) {
  const chip =
    kind === "breathing" ? (lang === "en" ? "Breathing" : "Respiración") : lang === "en" ? "Movement" : "Movimiento";
  return (
    <section className={`pause-frame pause-frame-${kind}`} aria-label={title}>
      <span className="pause-chip">
        {kind === "breathing" ? "🌬️" : "🤸"} {chip}
      </span>
      <h2 className="pause-title">
        <span aria-hidden="true">{icon}</span> {title}
      </h2>
      {children}
      {totalSec ? (
        <div className="pause-timebar" aria-hidden="true">
          <span style={{ animationDuration: `${totalSec}s` }} />
        </div>
      ) : null}
    </section>
  );
}

/** Contador que el niño toca para acompañar el ejercicio (respiraciones o repeticiones). */
export function TapCounter({
  count,
  goal,
  label,
  onTap,
}: {
  count: number;
  goal: number;
  label: string;
  onTap: () => void;
}) {
  return (
    <div className="tap-counter">
      <button type="button" className="tap-counter-btn" onClick={onTap} aria-label={`${label}: ${count}`}>
        <span className="tap-counter-num" key={count}>
          {count}
        </span>
      </button>
      <p className="tap-counter-label">{label}</p>
      <div className="tap-counter-dots" aria-hidden="true">
        {Array.from({ length: goal }, (_, i) => (
          <span key={i} className={i < count ? "on" : undefined} />
        ))}
      </div>
    </div>
  );
}

/** Burbuja que crece al tomar aire y se achica al soltarlo, con palabras e íconos
 * grandes en vez de números, pensada para niños pequeños. El niño la toca al soltar el aire. */
export function BreathPacer({
  lang,
  count,
  goal,
  onTap,
  inSec = 4,
  outSec = 4,
}: {
  lang: Lang;
  count: number;
  goal: number;
  onTap: () => void;
  inSec?: number;
  outSec?: number;
}) {
  const [phase, setPhase] = useState<"in" | "out">("in");
  useEffect(() => {
    const t = setTimeout(() => setPhase((p) => (p === "in" ? "out" : "in")), (phase === "in" ? inSec : outSec) * 1000);
    return () => clearTimeout(t);
  }, [phase, inSec, outSec]);
  const label = lang === "en" ? "Tap each time you breathe out" : "Toca cada vez que sueltas el aire";
  const cue =
    phase === "in"
      ? { icon: "👃", text: lang === "en" ? "Breathe in" : "Toma aire" }
      : { icon: "🌬️", text: lang === "en" ? "Breathe out" : "Suelta el aire" };
  return (
    <div className="breath-pacer">
      <button
        type="button"
        className={`breath-bubble breath-${phase}`}
        style={{ transitionDuration: `${phase === "in" ? inSec : outSec}s` }}
        onClick={onTap}
        aria-label={`${label}: ${count}`}
      >
        <span className="breath-bubble-icon" aria-hidden="true">{cue.icon}</span>
        <span className="breath-bubble-text" aria-live="polite">{cue.text}</span>
      </button>
      <p className="tap-counter-label">{label}</p>
      <div className="breath-balloons" aria-hidden="true">
        {Array.from({ length: goal }, (_, i) => (
          <span key={i} className={i < count ? "on" : undefined}>🎈</span>
        ))}
      </div>
    </div>
  );
}

/** Contador de movimiento para niños pequeños: botón grande con el ícono del
 * ejercicio y estrellas que se encienden, sin números. */
export function MoveCounter({ lang, icon, count, goal, label, onTap }: { icon: string; count: number; goal: number; label: string; onTap: () => void; lang: Lang }) {
  const doneAll = count >= goal;
  return (
    <div className="move-counter">
      <button type="button" className={`move-btn${doneAll ? " all" : ""}`} onClick={onTap} aria-label={`${label}: ${count}`}>
        <span className="move-btn-icon" key={count} aria-hidden="true">{doneAll ? "🏆" : icon}</span>
        <span className="move-btn-text">{doneAll ? (lang === "en" ? "You did it!" : "¡Lo lograste!") : lang === "en" ? "Done one!" : "¡Hecho!"}</span>
      </button>
      <p className="tap-counter-label">{label}</p>
      <div className="move-stars" aria-hidden="true">
        {Array.from({ length: goal }, (_, i) => (
          <span key={i} className={i < count ? "on" : undefined}>⭐</span>
        ))}
      </div>
    </div>
  );
}
