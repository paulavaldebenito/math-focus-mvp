import type { EngineDecision } from "../api/types.js";
import { localize, type Lang } from "../lib/i18n.js";

/**
 * «Cómo se ajustó su práctica y por qué» (specs/026): cada decisión del motor adaptativo
 * explicada en lenguaje simple para la familia, con el código de la regla que la tomó y el cambio
 * de nivel tal como quedaron registrados. Las reglas son fijas y revisables
 * (server/src/adaptive/adaptiveEngine.ts): ninguna decisión la toma una IA.
 */
const COPY = {
  es: {
    title: "Cómo se ajustó su práctica y por qué",
    intro: "Eureka ajusta la práctica con reglas fijas y revisables, no con inteligencia artificial. Cada ajuste queda registrado con la regla que lo decidió.",
    empty: "Todavía no hay ajustes: aparecen después de unas cuantas respuestas.",
    why: "Por qué",
    rule: "Regla",
    level: "nivel",
    lowered: (n: number) => `Bajó al nivel ${n}, con ejercicios más simples`,
    lowestAlready: "Ya estaba en el nivel más simple: Eureka revisa si le falta una base de cursos anteriores",
    loweredWhy: "Se equivocó 2 veces seguidas en la idea del problema (no en un cálculo). Conviene afirmar el concepto antes de seguir.",
    raised: (n: number) => `Subió al nivel ${n}`,
    topAlready: "Sigue en el nivel más alto",
    raisedWhy: "Acertó 3 seguidas sin usar pistas: está listo para un desafío mayor.",
    fast: "Le sugerimos revisar antes de responder",
    fastWhy: "Respondió muy rápido y se equivocó. Parar un segundo ayuda a acertar.",
    hints: "Mantiene el nivel y se le explica de otra forma",
    hintsWhy: "Usó pistas en las 2 últimas preguntas.",
    pause: "Le ofrecimos una pausa",
    pauseWhy: "3 respuestas incorrectas seguidas pueden ser cansancio. La pausa es opcional.",
    placement: "Prueba de ubicación",
  },
  en: {
    title: "How practice was adjusted, and why",
    intro: "Eureka adjusts practice with fixed, reviewable rules, not artificial intelligence. Every adjustment is recorded with the rule that made it.",
    empty: "No adjustments yet: they show up after a few answers.",
    why: "Why",
    rule: "Rule",
    level: "level",
    lowered: (n: number) => `Moved down to level ${n}, with simpler exercises`,
    lowestAlready: "Already at the simplest level: Eureka checks whether a foundation from earlier grades is missing",
    loweredWhy: "Two mistakes in a row in the idea of the problem (not a calculation). It helps to firm up the concept before moving on.",
    raised: (n: number) => `Moved up to level ${n}`,
    topAlready: "Stays at the highest level",
    raisedWhy: "Three right in a row without hints: ready for a bigger challenge.",
    fast: "We suggested checking before answering",
    fastWhy: "Answered very quickly and got it wrong. Pausing a second helps.",
    hints: "Same level, explained another way",
    hintsWhy: "Used hints on the last 2 questions.",
    pause: "We offered a break",
    pauseWhy: "Three wrong answers in a row can mean tiredness. The break is optional.",
    placement: "Placement check",
  },
};

/** Qué pasó y por qué, en lenguaje simple. Una regla desconocida muestra el motivo registrado. */
export function explainDecision(lang: Lang, d: EngineDecision): { what: string; why: string } {
  const c = COPY[lang];
  switch (d.ruleCode) {
    case "TWO_CONCEPTUAL_ERRORS":
      return { what: d.newLevel < d.previousLevel ? c.lowered(d.newLevel) : c.lowestAlready, why: c.loweredWhy };
    case "THREE_CORRECT_NO_HELP":
      return { what: d.newLevel > d.previousLevel ? c.raised(d.newLevel) : c.topAlready, why: c.raisedWhy };
    case "FAST_THEN_WRONG":
      return { what: c.fast, why: c.fastWhy };
    case "REPEATED_HINTS":
      return { what: c.hints, why: c.hintsWhy };
    case "FATIGUE_SIGNAL":
      return { what: c.pause, why: c.pauseWhy };
    case "INITIAL_ASSESSMENT":
      return { what: c.placement, why: d.reason };
    default:
      return { what: d.ruleCode, why: d.reason };
  }
}

export function EngineDecisionsPanel({ decisions, lang }: { decisions: EngineDecision[]; lang: Lang }) {
  const c = COPY[lang];
  const when = (iso: string) =>
    new Date(iso).toLocaleString(lang === "en" ? "en-US" : "es-CL", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  return (
    <section className="dash-section" aria-labelledby="dash-decisions-title">
      <h2 id="dash-decisions-title" className="dash-section-title">{c.title}</h2>
      <p className="hint-text">{c.intro}</p>
      {decisions.length === 0 ? (
        <p className="hint-text">{c.empty}</p>
      ) : (
        <ul className="dash-decisions">
          {decisions.map((d) => {
            const { what, why } = explainDecision(lang, d);
            return (
              <li key={`${d.createdAt}-${d.ruleCode}`} className={`dash-decision dash-decision-${d.newLevel < d.previousLevel ? "down" : d.newLevel > d.previousLevel ? "up" : "same"}`}>
                <p className="dash-decision-meta">
                  <span>{when(d.createdAt)}</span>
                  {d.skill && <span>{localize(lang, d.skill.name, d.skill.nameEn)}</span>}
                </p>
                <p className="dash-decision-what">{what}</p>
                <p>
                  <strong>{c.why}:</strong> {why}
                </p>
                <p className="dash-decision-rule">
                  {c.rule} <code>{d.ruleCode}</code> · {c.level} {d.previousLevel} → {d.newLevel}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
