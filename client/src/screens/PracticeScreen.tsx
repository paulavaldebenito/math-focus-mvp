import { AnswerOption } from "../components/AnswerOption.js";
import { Button } from "../components/ui/Button.js";
import { useEffect, useRef, useState } from "react";
import * as endpoints from "../api/endpoints.js";
import type { CheckInInput } from "../api/endpoints.js";
import type { AttemptResult, NextExercisePublic } from "../api/types.js";
import { ExerciseIllustration } from "../components/ExerciseIllustration.js";
import { ExerciseImage } from "../components/ExerciseImage.js";
import { isSchemaImage } from "../lib/schemaImages.js";
import { BreathingPause } from "../components/BreathingPause.js";
import { ChampionBoard } from "../components/ChampionBoard.js";
import { MovementPause } from "../components/MovementPause.js";
import { MoodCheckIn } from "../components/MoodCheckIn.js";
import {
  BrickCompanionAvatar,
  type CompanionMood,
} from "../components/BrickCompanionAvatar.js";
import { Confetti } from "../components/Confetti.js";
import { MascotMoment } from "../components/MascotMoment.js";
import { SessionReflection } from "../components/SessionReflection.js";
import { SocialCheckIn } from "../components/SocialCheckIn.js";
import { WorkedSolution } from "../components/WorkedSolution.js";
import { StoryWheel } from "../components/games/StoryWheel.js";
import { BalloonAnswer } from "../components/games/BalloonAnswer.js";
import { MazeAnswer } from "../components/games/MazeAnswer.js";
import { ClimbProgress } from "../components/games/ClimbProgress.js";
import { fitsGame } from "../lib/answerMode.js";
import { isFractions3D } from "../api/types.js";
import { sceneFor } from "../lib/gameScenes.js";
import type { ReflectionQuestion } from "../api/types.js";
import { wrongFeedbackText } from "../lib/feedback.js";
import {
  companionByKey,
  companionName,
  type Companion,
} from "../lib/companions.js";
import { interestByKey } from "../lib/interests.js";
import { cancelSpeech, speak, speechSupported } from "../lib/speech.js";
import {
  playClick,
  playComplete,
  playCombo,
  playCorrect,
  playHint,
  playLevelUp,
  playMascotChirp,
  playRetry,
  playStar,
} from "../lib/sound.js";
import {
  DIAGNOSIS_CHIPS,
  FEEDBACK_CORRECT_VARIANTS,
  localize,
  t,
  useLang,
  type Lang,
} from "../lib/i18n.js";
import { shortSkillName } from "../lib/skillShortNames.js";

const QUESTIONS_PER_SESSION = 6;
// A mitad de sesión se ofrece un recreo con movimiento/respiración aunque no
// haya señal de cansancio — antes la única pausa "segura" era la del inicio.
const MIDPOINT_CHECKPOINT = Math.ceil(QUESTIONS_PER_SESSION / 2);

interface Props {
  childId: string;
  startingLevel: number;
  /** Nodo del mapa de habilidades que se practica (mapa de habilidades).
   * Sin él, la sesión es "de todo el curso" (compatibilidad hacia atrás). */
  mathSkillId?: string;
  /** Solo para mostrar como subtítulo — la habilidad real la decide el servidor. */
  skillName?: string;
  /** Traducción al inglés del nombre de la habilidad — null cae al español. */
  skillNameEn?: string | null;
  /** Curso del niño (1-6): las pausas de movimiento repasan contenidos de su nivel. */
  grade?: number;
  onSessionComplete: () => void;
}

type Phase =
  | "loading"
  | "check-in"
  | "pre-pause-offer"
  | "pre-pause-breathing"
  | "pre-pause-movement"
  | "spin"
  | "question"
  | "feedback"
  | "pause-offer"
  | "pause-breathing"
  | "pause-movement"
  | "done"
  | "error";

/**
 * Feedback de una ronda "detecta el error": a diferencia de wrongFeedbackText
 * (que le habla al niño sobre SU error), acá se confirma o corrige su
 * diagnóstico sobre una respuesta ajena — siempre en base a `correctCode`,
 * revelado recién en la respuesta del servidor (nunca antes de diagnosticar).
 */
function spotErrorFeedbackText(
  lang: Lang,
  isCorrect: boolean,
  correctCode: string,
): string {
  const chip = DIAGNOSIS_CHIPS[lang][correctCode] ?? correctCode;
  const prefix = t(
    lang,
    isCorrect ? "spotErrorCorrectPrefix" : "spotErrorWrongPrefix",
  );
  return `${prefix} ${chip}.`;
}

/** Formas de responder que el niño puede elegir (specs/027). "botones" = Normal. */
const ANSWER_MODES = [
  "botones",
  "ruleta",
  "globos",
  "escalera",
  "laberinto",
] as const;
type AnswerMode = (typeof ANSWER_MODES)[number];
const MODE_LABEL: Record<
  AnswerMode,
  | "answerModeNormal"
  | "answerModeWheel"
  | "answerModeBalloons"
  | "answerModeClimb"
  | "answerModeMaze"
> = {
  botones: "answerModeNormal",
  ruleta: "answerModeWheel",
  globos: "answerModeBalloons",
  escalera: "answerModeClimb",
  laberinto: "answerModeMaze",
};
const CLIMB_THINK_MS = 900;

/**
 * Colores del escenario de la historia (specs/027), como variables CSS para `.game-scene`. Si la ruleta
 * cayó en «Sorpresa» (historia neutra), se pasa sin intereses para usar el escenario neutro.
 */
function sceneStyle(
  theme: string | null,
  interests: readonly string[],
): React.CSSProperties {
  const scene = sceneFor(theme, interests);
  return {
    "--scene-sky-top": scene.sky[0],
    "--scene-sky-bottom": scene.sky[1],
  } as React.CSSProperties;
}

export function PracticeScreen({
  childId,
  startingLevel,
  mathSkillId,
  skillName,
  skillNameEn,
  grade,
  onSessionComplete,
}: Props) {
  const { lang } = useLang();
  const [phase, setPhase] = useState<Phase>("loading");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [reflectionDone, setReflectionDone] = useState(false);
  // Ejercicios de pausa (respiración o movimiento) ya hechos en esta sesión:
  // la siguiente pausa elige otro, nunca repite el mismo.
  const [usedPauseKeys, setUsedPauseKeys] = useState<string[]>([]);
  const checkInDueRef = useRef(false);
  // Pregunta lúdica del cierre que tocó en esta sesión (rota entre sesiones).
  const [reflectionQuestion, setReflectionQuestion] =
    useState<ReflectionQuestion>("weather");
  const [exercise, setExercise] = useState<NextExercisePublic | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [result, setResult] = useState<AttemptResult | null>(null);
  // Cómo cambió su práctica con esta respuesta (motor adaptativo, specs/026): se le cuenta al niño
  // con cariño, sin números de rendimiento.
  const [levelMove, setLevelMove] = useState<"up" | "down" | "review" | null>(
    null,
  );
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [level, setLevel] = useState(startingLevel);
  const [starsThisSession, setStarsThisSession] = useState(0);
  const [scoreReady, setScoreReady] = useState(false);
  // Para el reporte de fin de sesión (pulido "estilo Duolingo"): cuántas de
  // las QUESTIONS_PER_SESSION fueron correctas, y la racha de días que ya
  // traía el niño al empezar (se lee una sola vez, no cambia durante la
  // sesión — la sesión actual recién se cuenta al volver a Inicio).
  const [correctThisSession, setCorrectThisSession] = useState(0);
  const [dayStreak, setDayStreak] = useState(0);
  const [companion, setCompanion] = useState<Companion>(companionByKey(null));
  // Nombre propio que el niño le puso a su mascota — null usa el nombre por
  // defecto del personaje (ver companionName en lib/companions.ts).
  const [mascotName, setMascotName] = useState<string | null>(null);
  const [mood, setMood] = useState<CompanionMood>("idle");
  // Intereses del niño (elegidos en ChooseInterestScreen) — solo para temar
  // esta pantalla (camino de misión, acento de color); nunca cambia qué
  // ejercicio llega, eso ya lo decide el servidor.
  const [childInterests, setChildInterests] = useState<string[]>([]);
  // Por qué se está ofreciendo la pausa actual: decide el texto mostrado en
  // la fase "pause-offer" (nunca crea fases nuevas, solo cambia el copy).
  const [pauseFlavor, setPauseFlavor] = useState<"fatigue" | "checkpoint">(
    "fatigue",
  );
  // Aciertos seguidos EN ESTA SESIÓN — puramente presentacional (combo/racha
  // visible al niño). Nunca se persiste ni influye en el motor adaptativo:
  // esa sigue siendo la única fuente de verdad para nivel y pausas.
  const [streak, setStreak] = useState(0);
  // Momento destacado de la mascota: grande, festejante, "de vez en cuando"
  // — cuando se otorga la estrella bonus de racha (cada 3 aciertos seguidos,
  // ver bonusStarAwarded/applyCorrectEffects) o al completar una pausa de
  // respiración/movimiento (siempre gana una estrella, ver recordPauseEvent).
  // null = no se muestra; el texto cambia según cuál de los dos motivos fue.
  // Puramente visual: se cierra sola (ver MascotMoment) y nunca cambia nivel
  // ni estrellas por sí mismo — la estrella ya se otorgó antes de mostrarlo.
  const [mascotMoment, setMascotMoment] = useState<"streak" | "pause" | null>(
    null,
  );
  const [feedbackVariant, setFeedbackVariant] = useState("");
  const questionShownAt = useRef<number>(Date.now());
  // Cómo prefiere responder (specs/027): "botones" de siempre o "ruleta" de historias. Se recuerda en
  // este navegador por niño; es una comodidad, la práctica funciona igual sin guardarlo.
  const answerModeKey = `eureka.answerMode.${childId}`;
  const [answerMode, setAnswerMode] = useState<AnswerMode>(() => {
    try {
      const saved = localStorage.getItem(answerModeKey);
      return (ANSWER_MODES as readonly string[]).includes(saved ?? "")
        ? (saved as AnswerMode)
        : "botones";
    } catch {
      return "botones";
    }
  });
  // Cómo se está respondiendo la pregunta en pantalla (si no cabe en un globo, se ve con botones):
  // es lo que se guarda en el intento.
  const shownModeRef = useRef<AnswerMode>("botones");
  // Escalera: comodín «Mitad» (una vez por práctica), alternativas ocultas y la elegida en suspenso.
  const [fiftyUsed, setFiftyUsed] = useState(false);
  const [hiddenOptionIds, setHiddenOptionIds] = useState<string[]>([]);
  const [thinkingId, setThinkingId] = useState<string | null>(null);
  // Escalera: un resultado por pregunta respondida (la mascota sube con cada respuesta; los aciertos
  // ganan estrella en su escalón). La cima es terminar la práctica, nunca acertar todo.
  const [climbResults, setClimbResults] = useState<boolean[]>([]);
  // Guardias síncronas contra el doble toque y el doble envío (el estado cambia recién al renderizar).
  const tapLockRef = useRef(false);
  const answeringRef = useRef(false);
  const phaseRef = useRef<Phase>("loading");
  // La pregunta en pantalla llegó por un giro de la ruleta: se registra así en el intento y se viste con
  // el escenario de su historia.
  const spunRef = useRef(false);
  // Pregunta ya pedida por la ruleta, esperando que termine de girar para mostrarse.
  const pendingFromWheel = useRef<NextExercisePublic | null>(null);
  const sessionStarted = useRef(false);
  const sessionCompleted = useRef(false);
  // Guarda cómo reintentar la última acción que falló, para que la pantalla
  // de error pueda ofrecer "Intentar de nuevo" en vez de dejar al niño
  // varado a mitad de sesión.
  const retryActionRef = useRef<() => void>(() => {});

  function bootstrapSession() {
    endpoints
      .getHomeSummary(childId)
      .then((summary) => {
        setCompanion(companionByKey(summary.companion));
        setMascotName(summary.mascotName);
        setChildInterests(summary.interests ?? []);
        // La ruleta necesita intereses: sin ellos, el modo guardado vuelve a Normal.
        if ((summary.interests ?? []).length === 0)
          setAnswerMode((m) => (m === "ruleta" ? "botones" : m));
        setDayStreak(summary.streak);
      })
      .catch(() => {
        // El compañero y el interés son decorativos en esta pantalla — si
        // falla, se usa el default (mascota genérica, camino sin temar).
      });

    endpoints
      .startSession(childId, mathSkillId)
      .then(
        ({
          sessionId: id,
          currentLevel,
          checkInDue,
          reflectionQuestion: rq,
        }) => {
          setSessionId(id);
          if (rq) setReflectionQuestion(rq);
          // Las preguntas de ánimo van solo en la primera práctica del día.
          checkInDueRef.current = checkInDue === true;
          setLevel(currentLevel);
          return endpoints.getNextExercise(childId, id);
        },
      )
      .then((ex) => {
        setExercise(ex);
        setPhase(checkInDueRef.current ? "check-in" : "pre-pause-offer");
        questionShownAt.current = Date.now();
      })
      .catch(() => {
        retryActionRef.current = bootstrapSession;
        setPhase("error");
      });
  }

  useEffect(() => {
    // Guardia contra doble invocación (React StrictMode en desarrollo, o un
    // remount rápido): sin esto, se crea una Session duplicada en el
    // servidor por cada montaje adicional del componente.
    if (sessionStarted.current) return;
    sessionStarted.current = true;
    bootstrapSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [childId]);

  useEffect(() => {
    // La narración ya no se dispara sola al mostrar la pregunta (voz
    // robótica no pedida). Se mantiene solo la limpieza: si el niño pidió
    // "Escuchar de nuevo" y cambia de ejercicio o sale de la pantalla, se
    // corta esa lectura en vez de dejarla sonando encima de la siguiente.
    return () => cancelSpeech();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, exercise]);

  useEffect(() => {
    if (phase !== "done" || sessionCompleted.current || !sessionId) return;
    sessionCompleted.current = true;
    setStarsThisSession((s) => s + 1);
    playComplete();
    void endpoints
      .completeSession(sessionId)
      // El premio de puntaje (specs/035) se pide recién con la práctica cerrada en el servidor.
      .then(() => setScoreReady(true))
      .catch(() => {
        // El cierre de sesión nunca bloquea la vuelta al inicio, aunque falle.
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, sessionId]);

  function showExercise(ex: NextExercisePublic, fromWheel: boolean) {
    spunRef.current = fromWheel;
    tapLockRef.current = false;
    answeringRef.current = false;
    setHiddenOptionIds([]);
    setThinkingId(null);
    setExercise(ex);
    setSelectedOptionId(null);
    setHintsUsed(0);
    setShowHint(false);
    setMood("idle");
    setMascotMoment(null);
    setPhase("question");
    // El tiempo de respuesta empieza recién aquí, nunca durante el giro.
    questionShownAt.current = Date.now();
  }

  const wheelOn = () => answerMode === "ruleta" && childInterests.length > 0;

  async function loadNextExercise(currentSessionId: string) {
    // Con la ruleta, el giro pide la pregunta (ver StoryWheel). Las pausas ya pasaron antes de llegar aquí.
    if (wheelOn()) {
      setMascotMoment(null);
      setPhase("spin");
      return;
    }
    try {
      showExercise(
        await endpoints.getNextExercise(childId, currentSessionId),
        false,
      );
    } catch {
      retryActionRef.current = () => void loadNextExercise(currentSessionId);
      setPhase("error");
    }
  }

  async function spinForExercise(requestedTheme: string) {
    if (!sessionId) return null;
    try {
      const ex = await endpoints.getNextExercise(
        childId,
        sessionId,
        requestedTheme,
      );
      pendingFromWheel.current = ex;
      return ex.theme ?? null;
    } catch (err) {
      const current = sessionId;
      retryActionRef.current = () => void loadNextExercise(current);
      setPhase("error");
      throw err;
    }
  }

  function chooseAnswerMode(mode: AnswerMode) {
    setAnswerMode(mode);
    try {
      localStorage.setItem(answerModeKey, mode);
    } catch {
      // Sin almacenamiento (ventana privada): la elección vale solo para esta práctica.
    }
  }

  // Efectos comunes a cualquier respuesta correcta, sea de resolver un
  // ejercicio o de acertar el diagnóstico en una ronda "detecta el error" —
  // streak/combo/mascota/estrellas se sienten igual sin importar la mecánica.
  function applyCorrectEffects(res: AttemptResult) {
    const newStreak = streak + 1;
    setStreak(newStreak);
    playCorrect(newStreak % 2);
    // A partir de 2 seguidos suena además un pequeño arpegio de combo —
    // nunca al revés: romper la racha nunca suena distinto ni se anuncia.
    if (newStreak >= 2) playCombo();
    setTimeout(playMascotChirp, 180);
    setMood("happy");
    // La estrella bonus (racha de 3) es ADEMÁS de la estrella normal del
    // acierto — nunca la reemplaza, nunca se quita si se corta la racha.
    setStarsThisSession((s) => s + (res.bonusStarAwarded ? 2 : 1));
    if (res.bonusStarAwarded) {
      playStar();
      // La mascota festeja en grande solo acá — "de vez en cuando" (cada 3
      // aciertos seguidos), nunca en cada acierto, para que se sienta como
      // una sorpresa especial y no como una repetición cansadora.
      setMascotMoment("streak");
    }
    setCorrectThisSession((c) => c + 1);
  }

  // `tappedAt`: en la escalera la respuesta se revela después de un breve suspenso, pero el tiempo de
  // respuesta es el del toque (specs/027).
  async function handleAnswer(optionId: string, tappedAt?: number) {
    if (!exercise || exercise.mode === "spot_error" || !sessionId) return;
    if (answeringRef.current) return;
    answeringRef.current = true;
    const tapTime = tappedAt ?? Date.now();
    setSelectedOptionId(optionId);
    setMascotMoment(null);
    const responseTimeMs = tapTime - questionShownAt.current;

    try {
      const res = await endpoints.submitAttempt(sessionId, {
        exerciseId: exercise.id,
        selectedOptionId: optionId,
        responseTimeMs,
        hintsUsed,
        answerMode: spunRef.current ? "ruleta" : shownModeRef.current,
      });
      setResult(res);
      if (res.action.type === "RAISE_LEVEL") playLevelUp();
      setLevelMove(
        res.level > level
          ? "up"
          : res.level < level
            ? "down"
            : res.action.type === "LOWER_LEVEL" && (res.reviewAdded ?? 0) > 0
              ? "review"
              : null,
      );
      setLevel(res.level);
      setThinkingId(null);
      setClimbResults((r) => [...r, res.isCorrect]);
      setPhase("feedback");
      if (res.isCorrect) {
        const variants = FEEDBACK_CORRECT_VARIANTS[lang];
        setFeedbackVariant(
          res.feedback
            ? localize(lang, res.feedback, res.feedbackEn)
            : variants[Math.floor(Math.random() * variants.length)]!,
        );
        applyCorrectEffects(res);
      } else {
        setFeedbackVariant(wrongFeedbackText(lang, res));
        setStreak(0);
        playRetry();
        setMood("encourage");
      }
    } catch {
      answeringRef.current = false;
      // El reintento usa el mismo momento del toque: el tiempo no suma la pantalla de error.
      retryActionRef.current = () => void handleAnswer(optionId, tapTime);
      setPhase("error");
    }
  }

  async function handleSpotErrorAnswer(chosenCode: string) {
    if (!exercise || exercise.mode !== "spot_error" || !sessionId) return;
    if (answeringRef.current) return;
    answeringRef.current = true;
    setSelectedOptionId(chosenCode);
    setMascotMoment(null);

    try {
      const res = await endpoints.submitSpotErrorAttempt(sessionId, {
        exerciseId: exercise.id,
        wrongOptionId: exercise.wrongOptionId,
        chosenCode,
      });
      setResult(res);
      setLevelMove(null);
      setLevel(res.level);
      setPhase("feedback");
      setFeedbackVariant(
        spotErrorFeedbackText(lang, res.isCorrect, res.correctCode!),
      );
      if (res.isCorrect) {
        applyCorrectEffects(res);
      } else {
        setStreak(0);
        playRetry();
        setMood("encourage");
      }
    } catch {
      answeringRef.current = false;
      retryActionRef.current = () => void handleSpotErrorAnswer(chosenCode);
      setPhase("error");
    }
  }

  async function handleFindStepAnswer(line: number) {
    if (!exercise || exercise.mode !== "find_step" || !sessionId) return;
    if (answeringRef.current) return;
    answeringRef.current = true;
    setSelectedOptionId(String(line));
    setMascotMoment(null);
    try {
      const res = await endpoints.submitFindStepAttempt(sessionId, {
        exerciseId: exercise.id,
        wrongOptionId: exercise.wrongOptionId,
        chosenLine: line,
      });
      setResult(res);
      setLevelMove(null);
      setLevel(res.level);
      setPhase("feedback");
      // Sin el feedback de la alternativa: está escrito para quien la eligió
      // ("revisa qué operación hiciste") y aquí el error es del amigo.
      setFeedbackVariant(
        t(lang, res.isCorrect ? "findStepCorrect" : "findStepWrong"),
      );
      if (res.isCorrect) {
        applyCorrectEffects(res);
      } else {
        setStreak(0);
        playRetry();
        setMood("encourage");
      }
    } catch {
      answeringRef.current = false;
      retryActionRef.current = () => void handleFindStepAnswer(line);
      setPhase("error");
    }
  }

  async function handleContinueAfterFeedback() {
    const nextCount = answeredCount + 1;
    setAnsweredCount(nextCount);

    if (result?.action.type === "OFFER_PAUSE") {
      // Señal real de cansancio del motor adaptativo — tiene prioridad sobre
      // el recreo de mitad de sesión: nunca se ofrecen dos pausas seguidas.
      setPauseFlavor("fatigue");
      setPhase("pause-offer");
      return;
    }

    if (nextCount === MIDPOINT_CHECKPOINT) {
      setPauseFlavor("checkpoint");
      setPhase("pause-offer");
      return;
    }

    await proceedToNextOrDone(nextCount);
  }

  async function proceedToNextOrDone(count: number) {
    if (!sessionId) return;
    if (count >= QUESTIONS_PER_SESSION) {
      setPhase("done");
      return;
    }
    await loadNextExercise(sessionId);
  }

  async function recordPauseEvent(
    kind: "respiracion" | "movimiento",
    accepted: boolean,
    exerciseKey?: string,
  ) {
    if (exerciseKey)
      setUsedPauseKeys((keys) =>
        keys.includes(exerciseKey) ? keys : [...keys, exerciseKey],
      );
    if (!sessionId) return;
    try {
      await endpoints.submitPauseEvent(sessionId, {
        kind,
        accepted,
        ...(exerciseKey && { exerciseKey }),
      });
      if (accepted) {
        setStarsThisSession((s) => s + 1);
        playStar();
      }
    } catch {
      // La pausa nunca bloquea el progreso, incluso si el registro falla.
    }
  }

  async function handleDeclinePause() {
    await recordPauseEvent("respiracion", false);
    await proceedToNextOrDone(answeredCount);
  }

  async function handlePauseDone(
    kind: "respiracion" | "movimiento",
    exerciseKey: string,
  ) {
    await recordPauseEvent(kind, true, exerciseKey);
    await proceedToNextOrDone(answeredCount);
    // Se marca DESPUÉS de avanzar (nunca antes): loadNextExercise limpia
    // mascotMoment al empezar a cargar la siguiente pregunta — si se
    // marcara antes, esa limpieza lo taparía de inmediato.
    setMascotMoment("pause");
  }

  // Primera pregunta, después de la pausa inicial: con la ruleta se gira también para esta (la ya
  // pedida al empezar se descarta; el servidor no la cuenta hasta que se responde).
  function startFirstQuestion() {
    if (wheelOn()) {
      setPhase("spin");
      return;
    }
    setPhase("question");
    questionShownAt.current = Date.now();
  }

  async function handleSkipPrePause() {
    await recordPauseEvent("respiracion", false);
    startFirstQuestion();
  }

  async function handleCheckInDone(answer: CheckInInput | null) {
    // Nunca bloquea: si el registro falla, sigue igual. Saltar también se
    // registra (cuerpo vacío) para no volver a preguntarle hoy.
    if (sessionId) {
      try {
        await endpoints.submitCheckIn(sessionId, answer ?? {});
      } catch {
        // El autorreporte es opcional — un error no interrumpe la práctica.
      }
    }
    setPhase("pre-pause-offer");
  }

  async function handlePrePauseDone(
    kind: "respiracion" | "movimiento",
    exerciseKey: string,
  ) {
    await recordPauseEvent(kind, true, exerciseKey);
    startFirstQuestion();
    setMascotMoment("pause");
  }

  if (phase === "loading") {
    return (
      <main className="screen" aria-busy="true">
        <p>{t(lang, "preparingPractice")}</p>
      </main>
    );
  }

  if (phase === "error") {
    return (
      <main className="screen">
        <p className="error-text" role="alert">
          {t(lang, "genericError")}
        </p>
        <Button
          className="btn-primary"
          type="button"
          onClick={() => {
            playClick();
            retryActionRef.current();
          }}
        >
          {t(lang, "retryButton")}
        </Button>
      </main>
    );
  }

  if (phase === "check-in") {
    return (
      <main className="screen">
        <BrickCompanionAvatar companion={companion} />
        <MoodCheckIn
          lang={lang}
          onDone={(answer) => void handleCheckInDone(answer)}
        />
      </main>
    );
  }

  if (phase === "pre-pause-offer") {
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
            playClick();
            setPhase("pre-pause-breathing");
          }}
        >
          {t(lang, "pauseAccept")}
        </Button>
        <Button
          className="btn-secondary"
          type="button"
          onClick={() => {
            playClick();
            setPhase("pre-pause-movement");
          }}
        >
          {t(lang, "pauseMovementOption")}
        </Button>
        <Button
          className="btn-secondary"
          type="button"
          onClick={() => {
            playClick();
            void handleSkipPrePause();
          }}
        >
          {t(lang, "prePauseSkip")}
        </Button>
      </main>
    );
  }

  if (phase === "pre-pause-breathing") {
    return (
      <main className="screen">
        <BreathingPause
          lang={lang}
          companion={companion}
          exclude={usedPauseKeys}
          onDone={(key) => void handlePrePauseDone("respiracion", key)}
        />
      </main>
    );
  }

  if (phase === "pre-pause-movement") {
    return (
      <main className="screen">
        <MovementPause
          lang={lang}
          companion={companion}
          grade={grade}
          exclude={usedPauseKeys}
          onDone={(key) => void handlePrePauseDone("movimiento", key)}
        />
      </main>
    );
  }

  if (phase === "pause-offer") {
    // A mitad de sesión, la mascota aparece grande y festejante como parte
    // de la oferta de recreo — no es una pantalla nueva, solo un momento más
    // destacado de la que ya existía (nunca en la pausa por cansancio: ahí
    // el foco es ofrecer calma, no una celebración).
    const isCheckpoint = pauseFlavor === "checkpoint";
    return (
      <main className="screen">
        <BrickCompanionAvatar
          companion={companion}
          mood={isCheckpoint ? "happy" : "idle"}
          size={isCheckpoint ? "lg" : "sm"}
        />
        <div className="pause-card">
          <h1>{t(lang, isCheckpoint ? "checkpointTitle" : "pauseTitle")}</h1>
          <p>
            {t(lang, isCheckpoint ? "checkpointQuestion" : "pauseQuestion")}
          </p>
          {isCheckpoint && (
            <p className="mascot-cheer">{t(lang, "checkpointMascotCheer")}</p>
          )}
        </div>
        <Button
          className="btn-primary"
          type="button"
          onClick={() => {
            playClick();
            setPhase("pause-breathing");
          }}
        >
          {t(lang, "pauseAccept")}
        </Button>
        <Button
          className="btn-secondary"
          type="button"
          onClick={() => {
            playClick();
            setPhase("pause-movement");
          }}
        >
          {t(lang, "pauseMovementOption")}
        </Button>
        <Button
          className="btn-secondary"
          type="button"
          onClick={() => {
            playClick();
            void handleDeclinePause();
          }}
        >
          {t(lang, "pauseDecline")}
        </Button>
      </main>
    );
  }

  if (phase === "pause-breathing") {
    return (
      <main className="screen">
        <BreathingPause
          lang={lang}
          companion={companion}
          exclude={usedPauseKeys}
          onDone={(key) => void handlePauseDone("respiracion", key)}
        />
      </main>
    );
  }

  if (phase === "pause-movement") {
    return (
      <main className="screen">
        <MovementPause
          lang={lang}
          companion={companion}
          grade={grade}
          exclude={usedPauseKeys}
          onDone={(key) => void handlePauseDone("movimiento", key)}
        />
      </main>
    );
  }

  if (phase === "done") {
    return (
      <main className="screen">
        <Confetti />
        <BrickCompanionAvatar companion={companion} mood="happy" />
        <h1>{t(lang, "sessionDoneTitle")}</h1>
        <p>{t(lang, "sessionDoneBody")}</p>
        {answerMode === "escalera" && climbResults.length > 0 && (
          <ClimbProgress
            steps={QUESTIONS_PER_SESSION}
            results={climbResults}
            scene={sceneFor(null, childInterests)}
            walkerEmoji={companion.emoji}
            lang={lang}
          />
        )}
        <div className="stat-row">
          <div className="stat">
            <span className="value">★ {starsThisSession}</span>
            <span className="label">{t(lang, "starsEarnedThisSession")}</span>
          </div>
          <div className="stat">
            <span className="value">
              {correctThisSession}/{QUESTIONS_PER_SESSION}
            </span>
            <span className="label">{t(lang, "sessionCorrectCount")}</span>
          </div>
        </div>
        {scoreReady && sessionId && <ChampionBoard sessionId={sessionId} lang={lang} />}
        {dayStreak > 0 && (
          <span className="streak-pill">
            🔥 {dayStreak}{" "}
            {t(lang, dayStreak === 1 ? "streakDay" : "streakDays")}
          </span>
        )}
        <p className="hint-text">
          {t(lang, "sessionDoneHabitatPrefix")}{" "}
          {companionName(companion, lang, mascotName)}.
        </p>
        {sessionId && (
          <SessionReflection
            lang={lang}
            question={reflectionQuestion}
            onSubmit={(input) =>
              endpoints
                .submitReflection(sessionId, input)
                .finally(() => setReflectionDone(true))
            }
          />
        )}
        {/* Pregunta social de la semana (specs/018): después de la reflexión, una vez por semana y solo con consentimiento. */}
        {reflectionDone && <SocialCheckIn childId={childId} lang={lang} />}
        <Button
          className="btn-primary"
          type="button"
          onClick={() => {
            playClick();
            onSessionComplete();
          }}
        >
          {t(lang, "backHome")}
        </Button>
      </main>
    );
  }

  if (!exercise) return null;

  // Interés elegido por el niño (el primero de hasta 3) para temar esta
  // sesión: emoji del camino de misión y acento de color de la tarjeta.
  // Sin interés elegido (perfil viejo, o aún no eligió), queda undefined y
  // todo cae a su apariencia neutra de siempre.
  const interest = interestByKey(childInterests[0]);
  const accentStyle = interest
    ? ({
        "--interest-color": interest.color,
        "--interest-accent": interest.color,
      } as React.CSSProperties)
    : undefined;

  // Cómo se ve esta pregunta: el juego elegido si la pregunta cabe en él; si no, botones (sin aviso).
  // Las rondas «detecta el error» y «¿en qué paso?» tienen su propia mecánica.
  const solving = exercise.mode === undefined || exercise.mode === "solve";
  const gameView: AnswerMode =
    !solving || spunRef.current
      ? "botones"
      : answerMode === "escalera"
        ? isFractions3D(exercise.visual)
          ? "botones"
          : "escalera"
        : (answerMode === "globos" || answerMode === "laberinto") &&
            fitsGame(exercise, lang, answerMode)
          ? answerMode
          : "botones";
  phaseRef.current = phase;
  const answered = thinkingId !== null || selectedOptionId !== null;
  shownModeRef.current = gameView;
  const scene = sceneFor(exercise.theme ?? null, childInterests);

  return (
    <main
      className="screen practice-screen exercise-screen"
      aria-busy={phase === "question" && answered}
    >
      {mascotMoment && (
        <MascotMoment
          companion={companion}
          message={t(
            lang,
            mascotMoment === "pause"
              ? "pauseCelebrationMessage"
              : "mascotStreakMessage",
          )}
          onDone={() => setMascotMoment(null)}
        />
      )}
      {/* Encabezado compacto (specs/028): mascota, tema, nivel y avance en una franja, para que la pregunta
          y sus alternativas quepan en la primera pantalla en celular, tablet y computador. */}
      <header className="practice-header">
        <BrickCompanionAvatar
          companion={companion}
          mood={phase === "feedback" ? mood : "idle"}
          size="sm"
        />
        <div className="practice-header-info">
          {skillName && (
            <p className="skill-name-chip">
              {shortSkillName(lang, skillName, skillNameEn)}
            </p>
          )}
          <p className="hint-text practice-level">
            {t(lang, "level")} {level}
          </p>
        </div>

        {answerMode === "escalera" ? (
          <ClimbProgress
            steps={QUESTIONS_PER_SESSION}
            results={climbResults}
            scene={sceneFor(exercise.theme ?? null, childInterests)}
            walkerEmoji={companion.emoji}
            lang={lang}
          />
        ) : (
          <div className="quest-path" aria-hidden="true" style={accentStyle}>
            {Array.from({ length: QUESTIONS_PER_SESSION }, (_, i) => (
              <span
                key={i}
                className={`quest-step${i < answeredCount ? " done" : ""}${i === answeredCount ? " current" : ""}`}
              >
                {interest ? interest.emoji : "⭐"}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Se elige antes de responder o al ver la respuesta (vale para la siguiente). Nunca durante el
          giro ni después del toque: así una pregunta no cambia de forma a medias (specs/027). */}
      {((phase === "question" && !answered) || phase === "feedback") && (
        <div
          className="answer-mode-toggle"
          role="group"
          aria-label={t(lang, "answerModeLabel")}
        >
          {ANSWER_MODES.filter(
            (m) => m !== "ruleta" || childInterests.length > 0,
          ).map((m) => (
            <Button
              key={m}
              type="button"
              aria-pressed={answerMode === m}
              onClick={() => {
                playClick();
                chooseAnswerMode(m);
              }}
            >
              {t(lang, MODE_LABEL[m])}
            </Button>
          ))}
        </div>
      )}

      {phase === "spin" && (
        <StoryWheel
          key={`wheel-${answeredCount}`}
          interests={childInterests}
          lang={lang}
          onSpin={spinForExercise}
          onLanded={() => {
            // Si la práctica ya siguió (error, salida), la ruleta tardía no reemplaza nada.
            if (phaseRef.current !== "spin") return;
            const ex = pendingFromWheel.current;
            pendingFromWheel.current = null;
            if (ex) showExercise(ex, true);
          }}
        />
      )}

      {(phase === "question" || phase === "feedback") && (
        <div
          className={`focus-frame practice-frame${spunRef.current || gameView !== "botones" ? " game-scene" : ""}`}
          key={exercise.id}
          style={
            spunRef.current
              ? {
                  ...accentStyle,
                  ...sceneStyle(
                    exercise.theme ?? null,
                    exercise.theme ? childInterests : [],
                  ),
                }
              : gameView !== "botones"
                ? {
                    ...accentStyle,
                    ...sceneStyle(exercise.theme ?? null, childInterests),
                  }
                : accentStyle
          }
        >
          <span className="fc-bl" aria-hidden="true" />
          <span className="fc-br" aria-hidden="true" />

          {/* En pantallas anchas, la pregunta va a la izquierda y las respuestas a la derecha. */}
          <div className="practice-question">
            <ExerciseIllustration
              image={isSchemaImage(exercise.image) ? null : exercise.image}
              visual={exercise.visual}
              interest={interest}
              options={"options" in exercise ? exercise.options : undefined}
            />

            {exercise.mode === "spot_error" && (
              <p className="spot-error-lead">{t(lang, "spotErrorLead")}</p>
            )}
            {exercise.mode === "find_step" && (
              <p className="spot-error-lead">{t(lang, "findStepLead")}</p>
            )}

            <h1>{localize(lang, exercise.prompt, exercise.promptEn)}</h1>

            {exercise.mode === "spot_error" && (
              <>
                <p className="spot-error-answer">
                  💬{" "}
                  {localize(
                    lang,
                    exercise.characterAnswerLabel,
                    exercise.characterAnswerLabelEn,
                  )}
                </p>
                <p className="hint-text">{t(lang, "spotErrorAsk")}</p>
              </>
            )}
            {exercise.mode === "find_step" && (
              <p className="hint-text">{t(lang, "findStepAsk")}</p>
            )}

            {phase === "question" && speechSupported && (
              <Button
                className="btn-listen"
                type="button"
                onClick={() =>
                  speak(
                    localize(lang, exercise.prompt, exercise.promptEn),
                    lang,
                  )
                }
              >
                {t(lang, "listenAgain")}
              </Button>
            )}
          </div>

          <div className="practice-answer">
            <div
              className={`form${
                // Alternativas cortas (números, fracciones, palabras sueltas): 2 columnas también en
                // celular, así caben todas en la primera pantalla (specs/028).
                "options" in exercise && exercise.options.every((o) => localize(lang, o.label, o.labelEn).length <= 12)
                  ? " short-options"
                  : ""
              }`}
            >
              {exercise.mode === "find_step" ? (
                exercise.lines.map((line, i) => {
                  let cls = "option-btn find-step-line";
                  if (phase === "feedback" && result?.correctLine === i)
                    cls += " correct";
                  else if (
                    phase === "feedback" &&
                    String(i) === selectedOptionId
                  )
                    cls += " incorrect";
                  return (
                    <AnswerOption
                      key={i}
                      className={cls}
                      selected={String(i) === selectedOptionId}
                      pending={phase === "question" && String(i) === selectedOptionId}
                      type="button"
                      disabled={phase === "feedback" || selectedOptionId !== null}
                      onClick={() => {
                        playClick();
                        void handleFindStepAnswer(i);
                      }}
                    >
                      <span className="find-step-n">
                        {t(lang, "findStepStep")} {i + 1}
                      </span>{" "}
                      {localize(lang, line.es, line.en)}
                    </AnswerOption>
                  );
                })
              ) : exercise.mode === "spot_error" ? (
                exercise.explanationOptions.map((code) => {
                  let cls = "option-btn";
                  if (phase === "feedback" && code === selectedOptionId) {
                    cls += result?.isCorrect ? " correct" : " incorrect";
                  }
                  return (
                    <AnswerOption
                      key={code}
                      className={cls}
                      selected={code === selectedOptionId}
                      pending={phase === "question" && code === selectedOptionId}
                      type="button"
                      disabled={phase === "feedback" || selectedOptionId !== null}
                      onClick={() => {
                        playClick();
                        void handleSpotErrorAnswer(code);
                      }}
                    >
                      {DIAGNOSIS_CHIPS[lang][code] ?? code}
                    </AnswerOption>
                  );
                })
              ) : gameView === "globos" ? (
                <BalloonAnswer
                  options={exercise.options.filter(
                    (o) => !hiddenOptionIds.includes(o.id),
                  )}
                  lang={lang}
                  phase={phase === "feedback" ? "feedback" : "question"}
                  selectedOptionId={selectedOptionId}
                  isCorrect={result?.isCorrect}
                  scene={scene}
                  onAnswer={(id) => {
                    playClick();
                    void handleAnswer(id);
                  }}
                />
              ) : gameView === "laberinto" ? (
                <MazeAnswer
                  options={exercise.options.filter(
                    (o) => !hiddenOptionIds.includes(o.id),
                  )}
                  lang={lang}
                  phase={phase === "feedback" ? "feedback" : "question"}
                  selectedOptionId={selectedOptionId}
                  isCorrect={result?.isCorrect}
                  scene={scene}
                  walkerEmoji={companion.emoji}
                  onAnswer={(id) => {
                    playClick();
                    void handleAnswer(id);
                  }}
                />
              ) : (
                exercise.options.map((opt) => {
                  let cls = "option-btn";
                  if (gameView === "escalera") cls += " climb-option";
                  if (phase === "feedback" && opt.id === selectedOptionId) {
                    cls += result?.isCorrect ? " correct" : " incorrect";
                  }
                  if (thinkingId === opt.id) cls += " thinking";
                  const hidden = hiddenOptionIds.includes(opt.id);
                  return (
                    <AnswerOption
                      key={opt.id}
                      className={cls + (hidden ? " gone" : "")}
                      selected={opt.id === selectedOptionId}
                      pending={phase === "question" && opt.id === selectedOptionId}
                      type="button"
                      disabled={phase === "feedback" || answered || hidden}
                      aria-hidden={hidden || undefined}
                      onClick={() => {
                        if (tapLockRef.current) return;
                        tapLockRef.current = true;
                        playClick();
                        if (gameView !== "escalera") {
                          void handleAnswer(opt.id);
                          return;
                        }
                        // Escalera: un segundo de suspenso antes de revelar; el tiempo es el del toque.
                        const tappedAt = Date.now();
                        setThinkingId(opt.id);
                        const reduce = window.matchMedia?.(
                          "(prefers-reduced-motion: reduce)",
                        ).matches;
                        window.setTimeout(
                          () => void handleAnswer(opt.id, tappedAt),
                          reduce ? 0 : CLIMB_THINK_MS,
                        );
                      }}
                    >
                      {localize(lang, opt.label, opt.labelEn)}
                      {thinkingId === opt.id && (
                        <span className="climb-think" aria-hidden="true">
                          {companion.emoji}💭
                        </span>
                      )}
                    </AnswerOption>
                  );
                })
              )}
            </div>

            {phase === "question" &&
              gameView === "escalera" &&
              !fiftyUsed &&
              "options" in exercise &&
              exercise.options.length > 2 && (
                <Button
                  className="btn-secondary climb-lifeline"
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    if (!sessionId) return;
                    playHint();
                    void endpoints
                      .fiftyFifty(sessionId, exercise.id)
                      .then((r) => {
                        // Solo se gasta (y cuenta como pista para el motor) si de verdad se quitaron.
                        setFiftyUsed(true);
                        setHintsUsed((h) => h + 1);
                        setHiddenOptionIds(r.hideOptionIds);
                      })
                      .catch(() => {
                        // Si falla, la pregunta sigue con sus alternativas completas y el comodín sin usar.
                      });
                  }}
                >
                  <span aria-hidden="true">✂️ </span>
                  {t(lang, "fiftyFifty")}
                </Button>
              )}
            {phase === "question" && hiddenOptionIds.length > 0 && (
              <p className="hint-text">{t(lang, "fiftyFiftyUsed")}</p>
            )}

            {phase === "feedback" && exercise.mode === "spot_error" && (
              <p className="hint-text">
                {t(lang, "spotErrorRevealPrefix")}:{" "}
                {localize(
                  lang,
                  exercise.correctAnswerLabel,
                  exercise.correctAnswerLabelEn,
                )}
              </p>
            )}

            {phase === "question" &&
              !showHint &&
              !answered &&
              exercise.mode !== "find_step" && (
                <Button
                  className="btn-secondary"
                  type="button"
                  onClick={() => {
                    setShowHint(true);
                    setHintsUsed((h) => h + 1);
                    playHint();
                  }}
                >
                  {t(lang, "needHint")}
                </Button>
              )}
            {phase === "question" &&
              showHint &&
              "procedureNote" in exercise &&
              exercise.procedureNote && (
                <p className="hint-text">
                  {t(lang, "hintLabel")}:{" "}
                  {localize(
                    lang,
                    exercise.procedureNote,
                    exercise.procedureNoteEn,
                  )}
                </p>
              )}

            {/* Esquema que repite el enunciado (specs/036): no va con la pregunta; aparece como ayuda
              al pedir pista o al equivocarse. */}
            {isSchemaImage(exercise.image) &&
              ((phase === "question" && showHint) || (phase === "feedback" && result && !result.isCorrect)) && (
                <div className="schema-help">
                  <ExerciseImage image={exercise.image} options={"options" in exercise ? exercise.options : undefined} />
                </div>
              )}
            {phase === "feedback" && result && (
              <div
                className={`feedback-card ${result.isCorrect ? "correct" : "retry"}`}
                aria-live="polite"
              >
                <span className="icon" aria-hidden="true">
                  {result.isCorrect ? "✓" : "💡"}
                </span>
                <span>{feedbackVariant}</span>
              </div>
            )}
            {/* Al fallar, siempre se muestra el "cómo se hace" — antes solo
              aparecía si el niño pedía pista ANTES de responder, dejando sin
              ninguna guía a quien no la pidió. Ayuda a mejorar en el momento,
              no reemplaza la pista proactiva (que sigue disponible arriba).
              En una ronda "detecta el error" se muestra siempre, haya
              acertado el diagnóstico o no — ver cómo se resuelve el
              problema real siempre suma, incluso si ya identificó el error. */}
            {phase === "feedback" &&
              result &&
              (!result.isCorrect || exercise.mode === "spot_error") &&
              "procedureNote" in exercise &&
              exercise.procedureNote &&
              !result.solution && (
                <p className="hint-text strategy-note">
                  {t(lang, "strategyLabel")}:{" "}
                  {localize(
                    lang,
                    exercise.procedureNote,
                    exercise.procedureNoteEn,
                  )}
                </p>
              )}
            {/* Desarrollo paso a paso (specs/015): tras un error, abierto y con el
              paso donde se desvió marcado; tras un acierto, desplegable. En
              "encuentra el paso equivocado" se marca el paso del amigo. */}
            {phase === "feedback" && result?.solution && (
              <WorkedSolution
                lang={lang}
                steps={result.solution}
                wrongStep={
                  exercise.mode === "find_step" &&
                  result.correctLine !== undefined
                    ? {
                        step: result.correctLine,
                        ...exercise.lines[result.correctLine]!,
                      }
                    : result.wrongStep
                }
                open={!result.isCorrect || exercise.mode === "find_step"}
                whose={exercise.mode === "find_step" ? "friend" : "you"}
              />
            )}
            {phase === "feedback" && levelMove && (
              <p className={`level-move level-move-${levelMove}`} role="status">
                {levelMove === "up"
                  ? t(lang, "levelMoveUp").replace("{n}", String(level))
                  : t(
                      lang,
                      levelMove === "down"
                        ? "levelMoveDown"
                        : "levelMoveReview",
                    )}
              </p>
            )}
            {phase === "feedback" && result?.isCorrect && streak >= 2 && (
              <span className="streak-badge">
                🔥 {streak} {t(lang, "comboStreakLabel")}
              </span>
            )}
            {phase === "feedback" && result?.bonusStarAwarded && (
              <span className="bonus-star-badge">
                🌟 {t(lang, "bonusStarLabel")}
              </span>
            )}
            {/* «Continuar» junto a la respuesta: en pantallas anchas queda a la vista, sin bajar. */}
            {phase === "feedback" && (
              <Button
                className="btn-primary practice-continue"
                type="button"
                onClick={() => {
                  playClick();
                  void handleContinueAfterFeedback();
                }}
              >
                {t(lang, "continueBtn")}
              </Button>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
