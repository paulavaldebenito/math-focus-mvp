import { useEffect, useState } from "react";
import * as endpoints from "../api/endpoints.js";
import type { PauseInsights } from "../api/endpoints.js";
import type { Lang } from "../lib/i18n.js";
import { BREATHING_EXERCISES, MOVEMENT_EXERCISES, MATH_MOVEMENT_EXERCISES } from "../lib/pauses.js";

const pct = (x: number | null) => (x === null ? "—" : `${Math.round(x * 100)}%`);

function pauseName(key: string, lang: Lang) {
  const b = BREATHING_EXERCISES.find((e) => e.key === key);
  if (b) return `${b.icon} ${(b[lang] ?? b.es).title}`;
  const m = [...MOVEMENT_EXERCISES, ...MATH_MOVEMENT_EXERCISES].find((e) => e.key === key);
  return m ? `${m.icon} ${lang === "en" ? "Movement" : "Movimiento"}` : key;
}

/** Métrica de éxito de las pausas para la familia: aciertos antes vs después. */
export function PauseEffectPanel({ childId, lang }: { childId: string; lang: Lang }) {
  const [data, setData] = useState<PauseInsights | null>(null);
  useEffect(() => {
    let alive = true;
    Promise.resolve()
      .then(() => endpoints.getPauseInsights?.(childId))
      .then((r) => alive && r && setData(r))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [childId]);
  if (!data) return null;
  const es = lang !== "en";
  const o = data.overall;
  const top = data.items.filter((i) => i.measured > 0).slice(0, 3);
  return (
    <section className="dash-section" aria-labelledby="dash-pauses-title">
      <h2 id="dash-pauses-title" className="dash-section-title">{es ? "¿Le ayudan las pausas?" : "Do pauses help?"}</h2>
      <p className="hint-text">
        {es
          ? `Tomó ${data.accepted} de ${data.offered} pausas ofrecidas.`
          : `Took ${data.accepted} of ${data.offered} pauses offered.`}
      </p>
      {o.measured === 0 ? (
        <p className="hint-text">
          {es ? "Aún no hay suficientes respuestas antes y después de una pausa para medirlo." : "Not enough answers around pauses yet."}
        </p>
      ) : (
        <>
          <p className="pause-effect-main">
            {es ? "Aciertos antes de la pausa" : "Correct before the pause"}: <strong>{pct(o.before)}</strong> →{" "}
            {es ? "después" : "after"}: <strong>{pct(o.after)}</strong>
          </p>
          <ul className="pause-effect-list">
            {top.map((i) => (
              <li key={i.key}>
                {pauseName(i.key, lang)}: {pct(i.before)} → {pct(i.after)} ({i.measured} {es ? "veces" : "times"})
              </li>
            ))}
          </ul>
          <p className="hint-text">
            {es
              ? "Compara las 3 respuestas antes y las 3 después de cada pausa. Las que más le ayudan se le ofrecen más seguido."
              : "Compares the 3 answers before and after each pause. The most helpful ones are offered more often."}
          </p>
        </>
      )}
    </section>
  );
}
