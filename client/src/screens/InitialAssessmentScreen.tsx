import { AnswerOption } from "../components/AnswerOption.js";
import { Button } from "../components/ui/Button.js";
import { useEffect, useRef, useState } from "react";
import * as endpoints from "../api/endpoints.js";
import { ApiError } from "../api/client.js";
import type { ExercisePublic, InitialAssessmentResult, PlacementStep } from "../api/types.js";
import { ExerciseQuestion } from "../components/ExerciseQuestion.js";
import { exerciseQuestionText } from "../lib/exerciseQuestionText.js";
import { BrickCompanionAvatar } from "../components/BrickCompanionAvatar.js";
import { BreathingPause } from "../components/BreathingPause.js";
import { companionByKey, type Companion } from "../lib/companions.js";
import { interestByKey } from "../lib/interests.js";
import { cancelSpeech, speak, speechSupported } from "../lib/speech.js";
import { playClick, playConfirm, playReady, playSelect } from "../lib/sound.js";
import { ExpeditionTrail } from "../components/ExpeditionTrail.js";
import { BalloonAnswer } from "../components/games/BalloonAnswer.js";
import { MazeAnswer } from "../components/games/MazeAnswer.js";
import { fitsGame } from "../lib/answerMode.js";
import { Confetti } from "../components/Confetti.js";
import { sceneFor } from "../lib/gameScenes.js";
import { clearPlacement, readPlacement, savePlacement } from "../lib/progressMemory.js";
import { localize, t, useLang } from "../lib/i18n.js";

interface Props {
  childId: string;
  onDone: (result: InitialAssessmentResult) => void;
}

// "breathing-offer"/"breathing" van primero: un momento de calma antes de
// arrancar el control, siempre saltable (reutiliza los mismos textos y el
// mismo componente de respiración que la pausa previa a la práctica — misma
// idea, distinto momento). No hay sesión creada todavía en este punto, así
// que a diferencia de las pausas de la práctica, esta no se registra como
// PauseEvent ni otorga estrella: es puramente un momento de calma.
// "camp"/"camp-breathing": a mitad del camino, una pausa opcional (specs/029).
type Stage = "breathing-offer" | "breathing" | "intro" | "question" | "camp" | "camp-breathing" | "outro";

/** Desde cuántas preguntas posibles se ofrece el campamento de mitad de camino. */
const CAMP_MIN_QUESTIONS = 10;

/**
 * Evaluación de ubicación adaptativa (specs/020-ubicacion-adaptativa): las preguntas llegan de a una
 * porque la siguiente depende de la respuesta (el servidor baja de curso si hace falta). El niño
 * nunca ve de qué curso es cada pregunta.
 */
export function InitialAssessmentScreen({ childId, onDone }: Props) {
  const { lang } = useLang();
  const [current, setCurrent] = useState<ExercisePublic | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [progress, setProgress] = useState({ answered: 0, max: 1 });
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [stage, setStage] = useState<Stage>("breathing-offer");
  const [companion, setCompanion] = useState<Companion>(companionByKey(null));
  // Interés ya elegido en ChooseInterestScreen (paso previo al control para
  // un niño nuevo) — solo para temar el dibujo del ejercicio, igual que en
  // PracticeScreen; nunca cambia qué ejercicio llega.
  const [childInterests, setChildInterests] = useState<string[]>([]);
  const [pendingResult, setPendingResult] = useState<InitialAssessmentResult | null>(null);
  const questionShownAt = useRef<number>(Date.now());
  // Bloqueo síncrono contra el doble toque (el estado `submitting` llega un render tarde).
  const inFlight = useRef(false);
  // Respuesta que no se pudo enviar (red): se reintenta la misma.
  const [failed, setFailed] = useState<{ selectedOptionId?: string; dontKnow?: true; responseTimeMs: number } | null>(null);
  const started = useRef(false);
  // Expedición (specs/029): frase de ánimo tras cada paso (nunca dice si estuvo bien o mal) y si ya
  // se ofreció el campamento.
  const [cheer, setCheer] = useState<string | null>(null);
  const campOffered = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    // Al recargar (o si el celular cerró la pestaña al cambiar de app) se retoma la misma evaluación en
    // la pregunta que faltaba responder, sin perder lo ya respondido (revisión 2026-12-04).
    const saved = readPlacement(childId);
    if (saved) {
      setSessionId(saved.sessionId);
      setCurrent(saved.exercise);
      setProgress({ answered: saved.answered, max: saved.max });
      setStage("question");
      setLoaded(true);
    } else {
      endpoints
        .startPlacement(childId)
        .then((step) => {
          setSessionId(step.sessionId);
          applyStep(step);
          setLoaded(true);
        })
        .catch(() => setError(t(lang, "assessmentLoadErr")));
    }

    endpoints
      .getHomeSummary(childId)
      .then((summary) => {
        setCompanion(companionByKey(summary.companion));
        setChildInterests(summary.interests ?? []);
      })
      .catch(() => {
        // El compañero y el interés son decorativos acá — si falla, se usa
        // el default (mascota genérica, dibujo sin temar).
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [childId]);

  useEffect(() => {
    // Solo una vez empezadas las preguntas: si recarga en la pausa o la intro, las vuelve a ver.
    if (sessionId && current && (stage === "question" || stage === "camp"))
      savePlacement(childId, { sessionId, exercise: current, answered: progress.answered, max: progress.max });
  }, [childId, sessionId, current, progress, stage]);

  useEffect(() => {
    // El tiempo de respuesta empieza cuando la pregunta está en pantalla (también al volver del campamento).
    if (stage === "question") questionShownAt.current = Date.now();
  }, [current, stage]);

  function applyStep(step: PlacementStep) {
    setSelectedOptionId(null);
    if (step.done) {
      setPendingResult(step);
      setCurrent(null);
      setStage((s) => (s === "question" ? "outro" : s));
      return;
    }
    setCurrent(step.exercise);
    setProgress({ answered: step.answered, max: step.maxQuestions });
  }

  useEffect(() => {
    // La narración ya no se dispara sola al mostrar la pregunta (voz
    // robótica no pedida). Se mantiene solo la limpieza: si el niño pidió
    // "Escuchar de nuevo" y cambia de ejercicio o sale de la pantalla, se
    // corta esa lectura en vez de dejarla sonando encima de la siguiente.
    return () => cancelSpeech();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, stage]);

  // Meta de la expedición según el interés del niño (🌋 el volcán, 🏟️ el estadio…).
  const scene = sceneFor(null, childInterests);

  if (error) {
    return (
      <main className="screen">
        <p className="error-text" role="alert">
          {error}
        </p>
      </main>
    );
  }

  if (!loaded) {
    return (
      <main className="screen" aria-busy="true">
        <p>{t(lang, "loading")}</p>
      </main>
    );
  }

  if (stage === "breathing-offer") {
    return (
      <main className="screen">
        <BrickCompanionAvatar companion={companion} />
        <div className="pause-card">
          <h1>{t(lang, "prePauseTitle")}</h1>
          <p>{t(lang, "prePauseQuestion")}</p>
        </div>
        <Button
          className="btn-primary"
          type="button"
          onClick={() => {
            playConfirm();
            setStage("breathing");
          }}
        >
          {t(lang, "pauseAccept")}
        </Button>
        <Button
          className="btn-secondary"
          type="button"
          onClick={() => {
            playClick();
            setStage("intro");
          }}
        >
          {t(lang, "prePauseSkip")}
        </Button>
      </main>
    );
  }

  if (stage === "breathing") {
    return (
      <main className="screen">
        <BreathingPause lang={lang} companion={companion} onDone={() => setStage("intro")} />
      </main>
    );
  }

  if (stage === "intro") {
    return (
      <main className="screen">
        <BrickCompanionAvatar companion={companion} />
        <h1>{t(lang, "assessmentIntroTitle")}</h1>
        <ExpeditionTrail answered={0} max={Math.min(progress.max, 15)} walkerEmoji={companion.emoji} goal={scene.expedition.goal} />
        <Button
          className="btn-primary"
          type="button"
          onClick={() => {
            playConfirm();
            // Caso raro: no hubo preguntas que hacer (banco vacío); se pasa directo al cierre.
            setStage(pendingResult && !current ? "outro" : "question");
          }}
        >
          {t(lang, "assessmentIntroStart")}
        </Button>
      </main>
    );
  }

  if (stage === "camp-breathing") {
    return (
      <main className="screen">
        <BreathingPause lang={lang} companion={companion} onDone={() => setStage("question")} />
      </main>
    );
  }

  if (stage === "camp") {
    return (
      <main className="screen">
        <ExpeditionTrail answered={progress.answered} max={progress.max} walkerEmoji={companion.emoji} goal={scene.expedition.goal} />
        <BrickCompanionAvatar companion={companion} mood="happy" />
        <h1>
          <span aria-hidden="true">⛺ </span>
          {t(lang, "assessmentCampTitle")}
        </h1>
        <p>{t(lang, "assessmentCampBody")}</p>
        <Button
          className="btn-primary"
          type="button"
          onClick={() => {
            playConfirm();
            setStage("camp-breathing");
          }}
        >
          {t(lang, "assessmentCampBreathe")}
        </Button>
        <Button
          className="btn-secondary"
          type="button"
          onClick={() => {
            playClick();
            setStage("question");
          }}
        >
          {t(lang, "assessmentCampGo")}
        </Button>
      </main>
    );
  }

  if (stage === "outro") {
    return (
      <main className="screen">
        <Confetti />
        <BrickCompanionAvatar companion={companion} mood="happy" />
        <h1>{t(lang, "assessmentOutroTitle")}</h1>
        <p className="expedition-badge">
          <span aria-hidden="true">🧭 </span>
          {t(lang, "assessmentBadge")}
        </p>
        <Button
          className="btn-primary"
          type="button"
          onClick={() => {
            playConfirm();
            clearPlacement(childId);
            if (pendingResult) onDone(pendingResult);
          }}
        >
          {t(lang, "assessmentOutroContinue")}
        </Button>
      </main>
    );
  }

  async function send(answer: { selectedOptionId?: string; dontKnow?: true; responseTimeMs: number }) {
    if (!current || !sessionId || inFlight.current) return;
    inFlight.current = true;
    setSubmitting(true);
    setSelectedOptionId(answer.selectedOptionId ?? null);
    setFailed(null);
    try {
      const step = await endpoints.answerPlacement(childId, sessionId, { exerciseId: current.id, ...answer });
      if (step.done) {
        clearPlacement(childId);
        playReady();
        setPendingResult(step);
        setStage("outro");
      } else {
        applyStep(step);
        // Ánimo que no evalúa: cualquier respuesta es un paso. «Todavía no lo sé» se celebra aparte.
        const cheers = t(lang, "assessmentCheers").split("|");
        setCheer(answer.dontKnow ? t(lang, "assessmentCheerDontKnow") : (cheers[step.answered % cheers.length] ?? cheers[0] ?? ""));
        if (!campOffered.current && step.maxQuestions >= CAMP_MIN_QUESTIONS && step.answered >= Math.ceil(step.maxQuestions / 2)) {
          campOffered.current = true;
          setStage("camp");
        }
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        // La respuesta sí llegó antes (se perdió la confirmación): se retoma con una evaluación nueva.
        try {
          const step = await endpoints.startPlacement(childId);
          setSessionId(step.sessionId);
          applyStep(step);
        } catch {
          setError(t(lang, "assessmentSubmitErr"));
        }
      } else setFailed(answer);
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  function handleAnswer(optionId: string) {
    if (inFlight.current) return;
    playSelect();
    void send({ selectedOptionId: optionId, responseTimeMs: Date.now() - questionShownAt.current });
  }

  if (!current) {
    return (
      <main className="screen" aria-busy="true">
        <p>{t(lang, "authSubmitting")}</p>
      </main>
    );
  }

  // Mismo patrón que PracticeScreen: el interés solo temiza el dibujo del
  // ejercicio (acento de color, emoji si el contenido es neutro) — nunca
  // cambia qué ejercicio llega, eso lo decide el servidor.
  const interest = interestByKey(childInterests[0]);
  // Rotación de formas de responder (specs/034): globos → laberinto → botones. Si no cabe, botones.
  const rotation = (["globos", "laberinto", "botones"] as const)[progress.answered % 3] ?? "botones";
  const answerView = rotation !== "botones" && fitsGame(current, lang, rotation) ? rotation : "botones";
  const accentStyle = interest
    ? ({ "--interest-color": interest.color, "--interest-accent": interest.color } as React.CSSProperties)
    : undefined;

  return (
    <main className="screen exercise-screen" aria-busy={submitting}>
      <BrickCompanionAvatar companion={companion} size="sm" />

      {/* Avance como expedición: un paso por respuesta (el largo depende de las respuestas, nunca pasa
          del tope). La frase de ánimo nunca dice si la anterior estuvo bien o mal (specs/029). */}
      <ExpeditionTrail
        answered={progress.answered}
        max={progress.max}
        walkerEmoji={companion.emoji}
        goal={scene.expedition.goal}
        cheer={cheer}
      />

      <div className="focus-frame" key={current.id} style={accentStyle}>
        <span className="fc-bl" aria-hidden="true" />
        <span className="fc-br" aria-hidden="true" />

        <ExerciseQuestion exerciseId={current.id} prompt={current.prompt} promptEn={current.promptEn} image={current.image} visual={current.visual} options={current.options} />

        {speechSupported && (
          <Button
            className="btn-listen"
            type="button"
            onClick={() => {
              playClick();
              speak(exerciseQuestionText(lang, current), lang);
            }}
          >
            {t(lang, "listenAgain")}
          </Button>
        )}

        <div className="form">
          {/* Formas de responder que se alternan solas (specs/034): globos, laberinto y botones. Mismas
              alternativas y mismo tiempo de respuesta (el del toque); nunca se muestra si acertó. Si una
              pregunta no cabe en el juego, se responde con botones. */}
          {answerView === "globos" && (
            <BalloonAnswer key={current.id} options={current.options} lang={lang} phase="question" selectedOptionId={null} isCorrect={undefined} scene={scene} onAnswer={(id) => void handleAnswer(id)} />
          )}
          {answerView === "laberinto" && (
            <MazeAnswer key={current.id} options={current.options} lang={lang} phase="question" selectedOptionId={null} isCorrect={undefined} scene={scene} walkerEmoji={companion.emoji} onAnswer={(id) => void handleAnswer(id)} />
          )}
          {answerView === "botones" &&
            current.options.map((opt) => (
            <AnswerOption
              key={opt.id}
              exerciseId={current.id}
              optionId={opt.id}
              className="option-btn"
              selected={opt.id === selectedOptionId}
              pending={submitting && opt.id === selectedOptionId}
              type="button"
              disabled={submitting}
              onClick={() => void handleAnswer(opt.id)}
            >
              {localize(lang, opt.label, opt.labelEn)}
            </AnswerOption>
            ))}
          {/* Mejor que adivinar: cuenta como «todavía no» y la evaluación baja a algo más fácil. */}
          <Button
            className="btn-link assessment-dont-know"
            type="button"
            disabled={submitting}
            onClick={() => {
              playClick();
              void send({ dontKnow: true, responseTimeMs: Date.now() - questionShownAt.current });
            }}
          >
            {t(lang, "assessmentDontKnow")}
          </Button>
        </div>
        {failed && (
          <div className="error-text" role="alert">
            <p>{t(lang, "assessmentRetryErr")}</p>
            <Button className="btn-primary" type="button" onClick={() => void send(failed)}>
              {t(lang, "retryButton")}
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
