import { Button } from "../components/ui/Button.js";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BaseTenPiece } from "../components/BaseTenPiece.js";
import { IllustratedObject } from "../components/IllustratedObject.js";
import * as endpoints from "../api/endpoints.js";
import type { ReviewNode, SkillNode, TopicKey, TopicPath } from "../api/types.js";
import { localize, t, useLang } from "../lib/i18n.js";
import { playBack, playClick, playSelect } from "../lib/sound.js";
import { shortSkillName } from "../lib/skillShortNames.js";

interface Props {
  childId: string;
  /** Ambos nombres (no el ya localizado): la práctica sigue el idioma aunque se cambie después. */
  onSelect: (skill: {
    id: string;
    name: string;
    nameEn: string | null;
  }) => void;
  onBack: () => void;
}

// Un ícono por eje, solo decorativo — las MathSkill no traen uno propio.
const AXIS_ICONS: Record<string, string> = {
  "Números y operaciones": "🔢",
  "Patrones y álgebra": "🔁",
  Geometría: "📐",
  Medición: "📏",
  "Datos y probabilidades": "📊",
};

// Caminos de reforzamiento (MVP): un tema por camino, sin nombrar cursos.
// Íconos sin emoji: el signo con la letra de la app o la barra de decena de los ejercicios.
const sign = (text: string) => <span className="topic-sign">{text}</span>;
const TOPICS: Record<TopicKey, { icon: ReactNode; es: string; en: string }> = {
  suma_resta: { icon: sign("+ −"), es: "Suma y resta", en: "Addition and subtraction" },
  valor_posicional: { icon: <span className="topic-sign topic-piece"><BaseTenPiece value={10} /></span>, es: "Decenas y unidades", en: "Tens and ones" },
  multiplicacion: { icon: sign("×"), es: "Multiplicación", en: "Multiplication" },
  division: { icon: sign("÷"), es: "División", en: "Division" },
  fracciones: { icon: sign("½"), es: "Fracciones", en: "Fractions" },
  geometria: { icon: sign("△"), es: "Geometría y medidas", en: "Geometry and measurement" },
  algebra: { icon: sign("x ="), es: "Ecuaciones e inecuaciones", en: "Equations and inequalities" },
  enteros: { icon: sign("−3"), es: "Números negativos", en: "Negative numbers" },
};

export function SkillPathScreen({ childId, onSelect, onBack }: Props) {
  const { lang } = useLang();
  const [skills, setSkills] = useState<SkillNode[] | null>(null);
  // Repaso de cursos anteriores (specs/020): va primero. El niño ve solo el nombre, nunca el curso.
  const [review, setReview] = useState<ReviewNode[]>([]);
  const [topics, setTopics] = useState<TopicPath[] | null>(null);
  const [error, setError] = useState(false);
  const started = useRef(false);

  function load() {
    setError(false);
    endpoints
      .getSkillPath(childId)
      .then((res) => {
        setSkills(res.skills);
        setReview(res.review ?? []);
        setTopics(res.topics && res.topics.length > 0 ? res.topics : null);
      })
      .catch(() => setError(true));
  }

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [childId]);

  if (error) {
    return (
      <main className="screen">
        <p className="error-text" role="alert">
          {t(lang, "mapLoadErr")}
        </p>
        <Button
          className="btn-primary"
          type="button"
          onClick={() => {
            playClick();
            load();
          }}
        >
          {t(lang, "retryButton")}
        </Button>
      </main>
    );
  }

  if (!skills) {
    return (
      <main className="screen" aria-busy="true">
        <p>{t(lang, "loading")}</p>
      </main>
    );
  }

  // El primer nodo "available" (todavía no completado) es "el que sigue" —
  // el único con la insignia pulsante de "¡Empezar!". Los ya completados se
  // pueden volver a jugar, pero no llevan esa insignia (ya no son "lo nuevo").
  // Mientras quede repaso por hacer, «el que sigue» es el primer nodo abierto del repaso.
  const reviewPending = review.some((r) => r.status !== "completed");
  const currentId = reviewPending
    ? review.find((r) => r.status === "available")?.id
    : topics
      ? topics.flatMap((tp) => tp.steps).find((st) => st.status === "available")?.id
      : (skills.find((s) => s.status === "available" && !s.afterReview)?.id ??
      skills.find((s) => s.status === "available")?.id);

  // Un solo botón grande arriba lleva a «lo que sigue»: el niño no tiene que buscarlo en el mapa.
  const nextStep = currentId
    ? [...review, ...(topics ? topics.flatMap((tp) => tp.steps) : skills)].find((st) => st.id === currentId)
    : undefined;

  const node = (
    skill: {
      id: string;
      name: string;
      nameEn: string | null;
      status: SkillNode["status"] | "upcoming";
    },
    icon: ReactNode,
    side: "left" | "right",
    note?: string,
    fullName = false,
  ) => {
    // «upcoming» (curso siguiente) se ve en el mapa, pero no se abre: no es una barrera, es un «todavía no».
    const clickable = skill.status !== "locked" && skill.status !== "upcoming";
    const displayName = fullName ? localize(lang, skill.name, skill.nameEn) : shortSkillName(lang, skill.name, skill.nameEn);
    const statusText =
      skill.status === "locked"
        ? t(lang, "mapLockedNode")
        : skill.status === "upcoming"
          ? t(lang, "mapUpcomingNode")
          : skill.status === "completed"
            ? t(lang, "mapCompletedNode")
            : t(lang, "mapStartNode");
    return (
      <div className={`skill-node-row skill-node-${side}`}>
        <Button
          type="button"
          className={`skill-node skill-node-${skill.status}`}
          disabled={!clickable}
          aria-label={`${displayName} — ${statusText}`}
          onClick={() => {
            if (!clickable) return;
            playSelect();
            onSelect({ id: skill.id, name: skill.name, nameEn: skill.nameEn });
          }}
        >
          <span className="skill-node-icon" aria-hidden="true">
            {typeof icon === "string" ? <IllustratedObject emoji={skill.status === "locked" ? "🔒" : icon} /> : icon}
          </span>
          {skill.status === "completed" && (
            <span className="skill-node-crown" aria-hidden="true">
              <IllustratedObject emoji="⭐" />
            </span>
          )}
        </Button>
        <div className="skill-node-label">
          <p>{displayName}</p>
          {skill.id === currentId && (
            <span className="skill-node-cta">{t(lang, "mapStartNode")}</span>
          )}
          {skill.status === "upcoming" && (
            <span className="skill-node-upcoming-tag">{t(lang, "mapUpcomingNode")}</span>
          )}
          {note && skill.id !== currentId && (
            <span className="skill-node-after-review">{note}</span>
          )}
        </div>
      </div>
    );
  };

  let lastAxis: string | null = null;

  return (
    <main className="screen screen-wide map-screen">
      <Button
        className="btn-secondary map-back"
        type="button"
        onClick={() => {
          playBack();
          onBack();
        }}
      >
        ← {t(lang, "mapBack")}
      </Button>
      <h1>{t(lang, "mapTitle")}</h1>

      {nextStep && (
        <Button
          type="button"
          className="map-continue"
          onClick={() => {
            playClick();
            onSelect({ id: nextStep.id, name: nextStep.name, nameEn: nextStep.nameEn });
          }}
        >
          ▶ {t(lang, "mapContinue")}
        </Button>
      )}

      {reviewPending && (
        <section className="skill-review" aria-labelledby="skill-review-title">
          <h2 id="skill-review-title" className="skill-axis-header">
            {t(lang, "mapReviewTitle")}
          </h2>
          <p className="skill-review-hint">{t(lang, "mapReviewHint")}</p>
          <div className="skill-path">
            {review.map((r, i) => (
              <div key={r.id} className="skill-path-item">
                {node(r, "🔁", i % 2 === 0 ? "left" : "right")}
              </div>
            ))}
          </div>
        </section>
      )}

      {topics ? (
        topics.map((topic) => {
          const done = topic.steps.filter((s) => s.status === "completed").length;
          const pct = topic.steps.length > 0 ? Math.round((done / topic.steps.length) * 100) : 0;
          return (
            <section key={topic.key} className={`skill-topic${topic.steps.length > 0 && done === topic.steps.length ? " skill-topic-complete" : ""}`} aria-labelledby={`topic-${topic.key}`}>
              <div className="skill-topic-head">
                <h2 id={`topic-${topic.key}`} className="skill-axis-header">
                  <span aria-hidden="true">{TOPICS[topic.key].icon}</span> {TOPICS[topic.key][lang]}
                </h2>
                <p className="skill-topic-progress">
                  {topic.steps.length > 0 && done === topic.steps.length && <span className="skill-topic-check" aria-hidden="true">✓ </span>}
                  {done} {t(lang, "mapTopicProgressOf")} {topic.steps.length}
                </p>
              </div>
              <div className="skill-topic-track" aria-hidden="true">
                <span className="skill-topic-fill" style={{ width: `${pct}%` }} />
              </div>
              <div className="skill-path">
                {topic.steps.map((step, i) => {
                  // Si dos peldaños del camino tienen el mismo nombre corto, se muestra el nombre completo.
                  const short = shortSkillName(lang, step.name, step.nameEn);
                  const repeated = topic.steps.filter((o) => shortSkillName(lang, o.name, o.nameEn) === short).length > 1;
                  return (
                    <div key={step.id} className="skill-path-item">
                      {node(step, TOPICS[topic.key].icon, i % 2 === 0 ? "left" : "right", undefined, repeated)}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })
      ) : (
      <div className="skill-path">
        {skills.map((skill, i) => {
          const showAxisHeader = skill.axis !== lastAxis;
          lastAxis = skill.axis;
          // AXIS_ICONS y el agrupamiento de encabezados usan siempre el eje en
          // español (clave canónica, estable) — solo el TEXTO mostrado se
          // localiza, para no depender de tener el ícono repetido por idioma.
          const displayAxis = localize(lang, skill.axis, skill.axisEn);
          return (
            <div key={skill.id} className="skill-path-item">
              {showAxisHeader && (
                <h2 className="skill-axis-header">
                  <IllustratedObject emoji={AXIS_ICONS[skill.axis] ?? "⭐"} /> {displayAxis}
                </h2>
              )}
              {node(
                skill,
                AXIS_ICONS[skill.axis] ?? "⭐",
                i % 2 === 0 ? "left" : "right",
                skill.afterReview && skill.status === "available"
                  ? t(lang, "mapAfterReview")
                  : undefined,
              )}
            </div>
          );
        })}
      </div>
      )}
    </main>
  );
}
