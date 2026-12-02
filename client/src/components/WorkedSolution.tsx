import type { StepFigure, WorkedStep, WrongStep } from "../api/types.js";
import { localize, t, type Lang } from "../lib/i18n.js";
import { FractionNumber } from "./FractionNumber.js";
import { fractionText } from "../lib/fractionText.js";

interface Props {
  lang: Lang;
  steps: WorkedStep[];
  /** Si el niño se equivocó: el paso donde se desvió, que se marca en ese lugar. */
  wrongStep?: WrongStep | null;
  /** Abierto de entrada (tras un error); cerrado y desplegable tras un acierto. */
  open?: boolean;
  /** De quién es el paso equivocado: del niño o del amigo de la ronda "encuentra el paso". */
  whose?: "you" | "friend";
}

/**
 * Desarrollo paso a paso (specs/015). Tras un error, marca el paso donde la
 * respuesta del niño se desvió (❌ lo que hizo / ✅ cómo era) dentro del
 * desarrollo correcto, para que vea exactamente dónde se equivocó.
 */
export function WorkedSolution({ lang, steps, wrongStep, open = true, whose = "you" }: Props) {
  const list = (
    <ol className="worked-steps">
      {steps.map((s, i) => (
        <li key={i} className={wrongStep && wrongStep.step === i ? "worked-step worked-step-wrong" : "worked-step"}>
          {wrongStep && wrongStep.step === i ? (
            <>
              <p className="worked-yours">
                <span aria-hidden="true">❌</span> <b>{t(lang, whose === "friend" ? "workedFriendStep" : "workedYourStep")}:</b> {fractionText(localize(lang, wrongStep.es, wrongStep.en), lang)}
              </p>
              <p className="worked-right">
                <span aria-hidden="true">✅</span> <b>{t(lang, "workedShouldBe")}:</b> {fractionText(localize(lang, s.es, s.en), lang)}
              </p>
            </>
          ) : (
            fractionText(localize(lang, s.es, s.en), lang)
          )}
          {s.figure && <PartsFigure figure={s.figure} lang={lang} />}
        </li>
      ))}
    </ol>
  );
  if (!open) {
    return (
      <details className="worked">
        <summary>{t(lang, "workedSeeAll")}</summary>
        {list}
      </details>
    );
  }
  return (
    <section className="worked" aria-label={t(lang, "workedTitle")}>
      <p className="worked-title">{t(lang, "workedTitle")}</p>
      {list}
    </section>
  );
}

/**
 * El mismo entero partido en distintas cantidades de partes iguales, con una parte marcada en cada
 * uno (specs/026): se ve que mientras más partes, más chica es cada una. Decorativo: el paso ya lo
 * dice en texto.
 */
export function PartsFigure({ figure, lang = "es" }: { figure: StepFigure; lang?: Lang }) {
  const W = 240;
  const H = 120;
  const cancha = figure.motivo !== "barra";
  return (
    <div className="parts-figure" aria-hidden="true">
      {figure.dens.map((den) => (
        <figure key={den} className="parts-figure-item">
          <svg viewBox={`0 0 ${W} ${H}`}>
            <rect x="1" y="1" width={W - 2} height={H - 2} rx="6" fill={cancha ? "#5DAE5A" : "#F4EEE2"} stroke={cancha ? "#3E8A3C" : "#134A63"} strokeWidth="2" />
            <rect x="1" y="1" width={(W - 2) / den} height={H - 2} rx="6" fill="#F2B33D" opacity="0.9" />
            {cancha && (
              <g fill="none" stroke="#fff" strokeWidth="2" opacity="0.85">
                <circle cx={W / 2} cy={H / 2} r="18" />
                <rect x="1" y={H / 2 - 26} width="22" height="52" />
                <rect x={W - 23} y={H / 2 - 26} width="22" height="52" />
              </g>
            )}
            {Array.from({ length: den - 1 }, (_, k) => {
              const x = 1 + ((W - 2) / den) * (k + 1);
              return <line key={k} x1={x} y1="1" x2={x} y2={H - 1} stroke="#134A63" strokeWidth="3" strokeDasharray="7 5" />;
            })}
          </svg>
          <figcaption className="parts-figure-fraction"><FractionNumber num={1} den={den} lang={lang} size="sm" /></figcaption>
        </figure>
      ))}
    </div>
  );
}
