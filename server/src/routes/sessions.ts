import { Router } from "express";
import { isTopicStepFor } from "../topicPaths/topicPaths.js";
import { z } from "zod";
import { ANSWER_MODES } from "../domain/answerModes.js";
import type { Prisma } from "../generated/prisma/client.js";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../auth/session.js";
import { getOwnedChild, getOwnedSession } from "./childAccess.js";
import { isCheckInDue } from "./checkIns.js";
import { getCurrentLevelForChild } from "../adaptive/levelLookup.js";
import { evaluateAdaptiveRules, applyLevelChange, type AttemptRecord } from "../adaptive/adaptiveEngine.js";
import { shuffle } from "../lib/shuffle.js";
import { allowedThemeWhere, notAttemptedWhere, pickExercise, preferUnseen, problemKey } from "../exercises/select.js";
import { buildFindStepRound, buildSpotErrorRound, isFindStepEligible, isSpotErrorEligible, wantsSpotErrorRound } from "../exercises/spotError.js";
import { extraQuestionFor } from "../domain/feelings.js";
import { flagPrerequisitesFromPractice } from "../assessment/placementData.js";
import { observationsFor } from "../domain/sessionObservations.js";

// Cada cuántos aciertos seguidos (sin cortar racha) se otorga una estrella
// extra — decisión de diseño del juego, no un umbral pedagógico validado.
const STREAK_BONUS_EVERY = 3;

export const childSessionsRouter = Router({ mergeParams: true });
export const sessionAttemptsRouter = Router({ mergeParams: true });
export const spotErrorAttemptsRouter = Router({ mergeParams: true });
export const findStepAttemptsRouter = Router({ mergeParams: true });

const startSessionSchema = z.object({
  // Nodo del mapa de habilidades que se está practicando. Opcional por
  // compatibilidad hacia atrás — sin él, la sesión es "de todo el curso"
  // como antes del mapa de habilidades.
  mathSkillId: z.string().min(1).optional(),
});

childSessionsRouter.post("/", requireAuth, async (req, res) => {
  const child = await getOwnedChild(String(req.params.childId), req.session.adultUserId!);
  if (!child) {
    res.status(404).json({ error: "child_not_found" });
    return;
  }

  const parsed = startSessionSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_payload", details: parsed.error.flatten() });
    return;
  }

  if (parsed.data.mathSkillId) {
    const skill = await prisma.mathSkill.findUnique({ where: { id: parsed.data.mathSkillId } });
    // De su curso, o de un curso anterior si está en su Repaso (specs/020-ubicacion-adaptativa).
    const inReview =
      skill && skill.grade < child.grade
        ? Boolean(await prisma.skillPlacement.findFirst({ where: { childProfileId: child.id, mathSkillId: skill.id, status: "reforzar" } }))
        : false;
    // O un peldaño de los caminos de reforzamiento (su curso o anteriores).
    if (!skill || (skill.grade !== child.grade && !inReview && !isTopicStepFor(skill, child.grade))) {
      res.status(400).json({ error: "invalid_math_skill" });
      return;
    }
  }

  // A new practice cannot resume an old one. Record only prior practices with actual answers,
  // never an empty session, a wellbeing pause or a completed practice. No cause is inferred.
  const unfinished = await prisma.session.findMany({
    where: { childProfileId: child.id, kind: "practica", endedAt: null, attempts: { some: { isSpotError: false } } },
    select: { id: true },
  });
  await prisma.sessionObservation.createMany({
    data: unfinished.map((s) => ({ sessionId: s.id, code: "abandono", sourceKey: "replaced-by-new-practice" })),
    skipDuplicates: true,
  });
  const session = await prisma.session.create({
    data: { childProfileId: child.id, mathSkillId: parsed.data.mathSkillId },
  });
  const currentLevel = await getCurrentLevelForChild(child.id);
  // Las preguntas de ánimo van solo en la primera práctica del día.
  const checkInDue = await isCheckInDue(child.id);
  // Pregunta lúdica del cierre (clima, energía o "lo más difícil"): rota
  // según cuántas reflexiones lleva el niño, para que no sea siempre igual.
  const reflectionQuestion = extraQuestionFor(await prisma.sessionReflection.count({ where: { childProfileId: child.id } }));

  res.status(201).json({ sessionId: session.id, currentLevel, checkInDue, reflectionQuestion });
});

const attemptSchema = z.object({
  exerciseId: z.string().min(1),
  selectedOptionId: z.string().min(1),
  responseTimeMs: z.number().int().positive().optional(),
  hintsUsed: z.number().int().min(0).default(0),
  // Cómo respondió (specs/027). Solo se guarda para medir si los juegos ayudan: el motor no lo usa.
  answerMode: z.enum(ANSWER_MODES).default("botones"),
});

sessionAttemptsRouter.post("/", requireAuth, async (req, res) => {
  const practiceSession = await getOwnedSession(String(req.params.sessionId), req.session.adultUserId!);

  if (!practiceSession) {
    res.status(404).json({ error: "session_not_found" });
    return;
  }

  const parsed = attemptSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_payload", details: parsed.error.flatten() });
    return;
  }

  const { exerciseId, selectedOptionId, responseTimeMs, hintsUsed, answerMode } = parsed.data;

  const option = await prisma.exerciseOption.findUnique({
    where: { id: selectedOptionId },
    include: { errorType: true },
  });
  const isCorrect = Boolean(option && option.exerciseId === exerciseId && option.isCorrect);
  // Código del tipo de error (p.ej. "E1_OP") para que el cliente muestre un
  // mensaje concreto de cómo mejorar — solo una parte del banco lo tiene
  // clasificado todavía (ver ErrorType en el schema); sin clasificar, el
  // cliente cae de vuelta a su mensaje genérico de siempre.
  const errorCode = !isCorrect ? (option?.errorType?.code ?? null) : null;
  // Mensaje propio de la alternativa elegida — recién ahora, después de
  // responder (enviarlo con la pregunta delataría cuáles son incorrectas).
  const ownOption = option && option.exerciseId === exerciseId ? option : null;
  const feedback = ownOption?.feedback ?? null;
  const feedbackEn = ownOption?.feedbackEn ?? null;
  // Desarrollo paso a paso (specs/015): recién ahora, después de responder.
  // Si se equivocó, también el paso donde su alternativa se desvía.
  const solution = (await prisma.exercise.findUnique({ where: { id: exerciseId }, select: { solution: true } }))?.solution ?? null;
  const wrongStep = !isCorrect ? (ownOption?.wrongStep ?? null) : null;

  await prisma.attempt.create({
    data: {
      sessionId: practiceSession.id,
      exerciseId,
      selectedOptionId,
      isCorrect,
      errorTypeId: !isCorrect ? (option?.errorTypeId ?? null) : null,
      responseTimeMs,
      hintsUsed,
      answerMode,
    },
  });

  // Estrella por acierto — nunca se resta por error, nunca aleatoria (regla
  // de gamificación del proyecto: siempre trazable a un motivo concreto).
  if (isCorrect) {
    await prisma.starEvent.create({
      data: {
        childProfileId: practiceSession.childProfileId,
        sessionId: practiceSession.id,
        reason: "correct_answer",
      },
    });
  }

  // isSpotError: false — el historial que alimenta el motor adaptativo y la
  // racha de estrella bonus es solo de resolver ejercicios; una ronda de
  // "detecta el error" mide una habilidad distinta (diagnóstico) y no debe
  // subir/bajar el nivel de dificultad ni contar para la racha.
  const priorAttempts = await prisma.attempt.findMany({
    where: { sessionId: practiceSession.id, isSpotError: false },
    include: { errorType: true },
    orderBy: { createdAt: "asc" },
  });

  await prisma.sessionObservation.createMany({
    data: observationsFor(priorAttempts).map((observation) => ({ sessionId: practiceSession.id, ...observation })),
    skipDuplicates: true,
  });

  // Estrella extra cada STREAK_BONUS_EVERY aciertos seguidos EN ESTA SESIÓN
  // — puramente aditiva (nunca se quita nada al cortar la racha), y siempre
  // trazable (reason: "streak_bonus"). Constante de diseño del juego, no un
  // umbral pedagógico (mismo criterio que SKILL_COMPLETE_THRESHOLD o
  // FAST_RESPONSE_THRESHOLD_MS). El intento recién creado ya viene incluido
  // en priorAttempts (se guardó arriba, y esta consulta es posterior).
  let trailingCorrectStreak = 0;
  for (let i = priorAttempts.length - 1; i >= 0; i--) {
    if (!priorAttempts[i]!.isCorrect) break;
    trailingCorrectStreak += 1;
  }
  const bonusStarAwarded = isCorrect && trailingCorrectStreak > 0 && trailingCorrectStreak % STREAK_BONUS_EVERY === 0;
  if (bonusStarAwarded) {
    await prisma.starEvent.create({
      data: {
        childProfileId: practiceSession.childProfileId,
        sessionId: practiceSession.id,
        reason: "streak_bonus",
      },
    });
  }

  const history: AttemptRecord[] = priorAttempts.map((a) => ({
    isCorrect: a.isCorrect,
    errorLevel: (a.errorType?.level as 1 | 2 | 3 | null) ?? null,
    responseTimeMs: a.responseTimeMs,
    hintsUsed: a.hintsUsed,
  }));

  const action = evaluateAdaptiveRules(history);
  const currentLevel = await getCurrentLevelForChild(practiceSession.childProfileId);
  const newLevel = applyLevelChange(currentLevel, action);

  // Ya en la dificultad más baja y con errores conceptuales: le falta una base. Se agregan sus
  // prerrequisitos al Repaso (specs/020-ubicacion-adaptativa); el niño lo ve en su mapa.
  const reviewAdded =
    action.type === "LOWER_LEVEL" && currentLevel === 1 && practiceSession.mathSkillId
      ? await flagPrerequisitesFromPractice(practiceSession.childProfileId, practiceSession.childProfile.grade, practiceSession.mathSkillId)
      : 0;

  if (action.type !== "NO_CHANGE") {
    await prisma.adaptiveDecision.create({
      data: {
        sessionId: practiceSession.id,
        ruleCode: action.ruleCode,
        reason: action.reason,
        previousLevel: currentLevel,
        newLevel,
      },
    });
  }

  res.status(201).json({ isCorrect, action, level: newLevel, errorCode, feedback, feedbackEn, bonusStarAwarded, solution, wrongStep, reviewAdded });
});

const spotErrorAttemptSchema = z.object({
  exerciseId: z.string().min(1),
  // La alternativa (ya errada y clasificada) que le tocó diagnosticar —
  // nunca la eligió el niño, se la ofreció el servidor en /next-exercise.
  wrongOptionId: z.string().min(1),
  // Código de ErrorType que el niño cree que explica el error (una de las
  // `explanationOptions` que se le mostraron).
  chosenCode: z.string().min(1),
});

// Ronda "detecta el error": el niño diagnostica una respuesta ajena ya
// errada, no resuelve el ejercicio — no crea AdaptiveDecision ni afecta el
// nivel (ver el filtro isSpotError:false en sessionAttemptsRouter). Guarda
// el razonamiento elegido y da una estrella por participar, sin calificarlo.
spotErrorAttemptsRouter.post("/", requireAuth, async (req, res) => {
  const practiceSession = await getOwnedSession(String(req.params.sessionId), req.session.adultUserId!);
  if (!practiceSession) {
    res.status(404).json({ error: "session_not_found" });
    return;
  }

  const parsed = spotErrorAttemptSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_payload", details: parsed.error.flatten() });
    return;
  }
  const { exerciseId, wrongOptionId, chosenCode } = parsed.data;

  const wrongOption = await prisma.exerciseOption.findUnique({
    where: { id: wrongOptionId },
    include: { errorType: true },
  });
  const isValidRound = Boolean(
    wrongOption && wrongOption.exerciseId === exerciseId && !wrongOption.isCorrect && wrongOption.errorType,
  );
  if (!isValidRound) {
    res.status(400).json({ error: "invalid_spot_error_round" });
    return;
  }

  const correctCode = wrongOption!.errorType!.code;
  const isCorrect = chosenCode === correctCode;

  // Se guarda lo que pensó el niño (el tipo de error que eligió) junto a la
  // respuesta ajena que analizó. Al niño nunca se le muestra si acertó: es
  // un registro de su razonamiento para la familia y el equipo, no una nota.
  const chosenErrorType = await prisma.errorType.findUnique({ where: { code: chosenCode } });
  await prisma.attempt.create({
    data: {
      sessionId: practiceSession.id,
      exerciseId,
      isCorrect,
      isSpotError: true,
      selectedOptionId: wrongOptionId,
      errorTypeId: chosenErrorType?.id ?? null,
    },
  });

  // Estrella por explicar lo que piensa, acierte o no: premiar solo el
  // acierto volvería a marcarlo como correcto o incorrecto.
  await prisma.starEvent.create({
    data: {
      childProfileId: practiceSession.childProfileId,
      sessionId: practiceSession.id,
      reason: "spot_error_reflection",
    },
  });

  const level = await getCurrentLevelForChild(practiceSession.childProfileId);

  res.status(201).json({
    isCorrect,
    correctCode,
    level,
    // Nunca ajusta el nivel ni ofrece pausa desde esta ronda — se devuelve
    // solo para que el cliente reutilice el mismo flujo de "Continuar".
    action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "Ronda de detectar el error." },
    errorCode: null,
    bonusStarAwarded: false,
  });
});

const findStepAttemptSchema = z.object({
  exerciseId: z.string().min(1),
  // La alternativa (errada) cuyo desarrollo se mostró — la eligió el servidor.
  wrongOptionId: z.string().min(1),
  // Índice de la línea que el niño tocó como "aquí se equivocó".
  chosenLine: z.number().int().min(0),
});

// Ronda "encuentra el paso equivocado" (specs/015): como "detecta el error",
// no ajusta el nivel ni la racha; da una estrella si encuentra el paso, y
// siempre devuelve el paso correcto y el desarrollo completo para aprender.
findStepAttemptsRouter.post("/", requireAuth, async (req, res) => {
  const practiceSession = await getOwnedSession(String(req.params.sessionId), req.session.adultUserId!);
  if (!practiceSession) {
    res.status(404).json({ error: "session_not_found" });
    return;
  }
  const parsed = findStepAttemptSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_payload", details: parsed.error.flatten() });
    return;
  }
  const { exerciseId, wrongOptionId, chosenLine } = parsed.data;
  const option = await prisma.exerciseOption.findUnique({ where: { id: wrongOptionId }, include: { exercise: { select: { solution: true } } } });
  const wrong = option?.wrongStep as { step: number; es: string; en: string } | null | undefined;
  const steps = option?.exercise.solution as Array<{ es: string; en: string }> | null | undefined;
  if (!option || option.exerciseId !== exerciseId || option.isCorrect || !wrong || !Array.isArray(steps)) {
    res.status(400).json({ error: "invalid_find_step_round" });
    return;
  }
  const isCorrect = chosenLine === wrong.step;
  await prisma.attempt.create({ data: { sessionId: practiceSession.id, exerciseId, isCorrect, isSpotError: true } });
  if (isCorrect) {
    await prisma.starEvent.create({ data: { childProfileId: practiceSession.childProfileId, sessionId: practiceSession.id, reason: "spot_error_correct" } });
  }
  const level = await getCurrentLevelForChild(practiceSession.childProfileId);
  res.status(201).json({
    isCorrect,
    correctLine: wrong.step,
    correctStep: steps[wrong.step] ?? null,
    solution: steps,
    feedback: option.feedback,
    feedbackEn: option.feedbackEn,
    level,
    action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "Ronda de encontrar el paso equivocado." },
    errorCode: null,
    bonusStarAwarded: false,
  });
});

export const nextExerciseRouter = Router({ mergeParams: true });

nextExerciseRouter.get("/", requireAuth, async (req, res) => {
  const child = await getOwnedChild(String(req.params.childId), req.session.adultUserId!);
  if (!child) {
    res.status(404).json({ error: "child_not_found" });
    return;
  }

  const sessionId = typeof req.query.sessionId === "string" ? req.query.sessionId : undefined;
  const currentLevel = await getCurrentLevelForChild(child.id);

  // Si la sesión es de un nodo del mapa de habilidades, los ejercicios se
  // acotan a esa habilidad; sin ella (o sesión vieja de antes del mapa),
  // sigue siendo de todo el curso, como antes.
  const practiceSession = sessionId
    ? await prisma.session.findFirst({ where: { id: sessionId, childProfileId: child.id, kind: "practica" }, select: { mathSkillId: true } })
    : null;

  const attempted = sessionId
    ? await prisma.attempt.findMany({
        where: { sessionId },
        select: { exerciseId: true, exercise: { select: { baseKey: true } } },
      })
    : [];
  const alreadyAttempted = attempted.map((a) => a.exerciseId);
  // Un problema y sus variantes temáticas comparten baseKey: si el niño ya
  // respondió una, no se le sirve otra versión de la misma historia.
  const attemptedBaseKeys = attempted.flatMap((a) => (a.exercise.baseKey ? [a.exercise.baseKey] : []));

  // Se prioriza el nivel actual del niño; si ya no quedan ejercicios sin
  // repetir en ese nivel, se amplía a cualquier nivel del mismo curso antes
  // de repetir uno ya visto en esta sesión. Solo entran ejercicios neutros o
  // de los intereses del niño (nunca de un tema ajeno); `pickExercise` decide
  // entre temático y neutro con la proporción objetivo.
  // Ruleta de historias (specs/027): el niño puede pedir la historia de la siguiente pregunta entre
  // SUS intereses ("neutro" = sin historia temática). Nunca cambia la habilidad ni el nivel: si no queda
  // ejercicio de esa historia, se sirve como siempre. Un tema ajeno a sus intereses se ignora.
  const requestedTheme = typeof req.query.theme === "string" ? req.query.theme : undefined;
  const themeWhere: Prisma.ExerciseWhereInput | null =
    requestedTheme === "neutro"
      ? { theme: null }
      : requestedTheme && child.interests.includes(requestedTheme)
        ? { theme: requestedTheme }
        : null;
  const findPool = (extra: Prisma.ExerciseWhereInput, themed = true) =>
    prisma.exercise.findMany({
      where: {
        AND: [
          {
            retired: false,
            // La habilidad de la sesión ya se validó al empezarla (de su curso o de su Repaso).
            mathSkill: practiceSession?.mathSkillId ? { id: practiceSession.mathSkillId } : { grade: child.grade },
          },
          themed && themeWhere ? themeWhere : allowedThemeWhere(child.interests),
          notAttemptedWhere(alreadyAttempted, attemptedBaseKeys),
          extra,
        ],
      },
      // isCorrect/errorType solo se piden para decidir acá si el ejercicio
      // sirve para una ronda "detecta el error" — nunca se envían tal cual
      // al cliente (se arman a mano en la respuesta, ver abajo) para no
      // delatar la alternativa correcta de una pregunta normal.
      include: {
        options: {
          select: {
            id: true,
            label: true,
            labelEn: true,
            gameLabel: true,
            gameLabelEn: true,
            isCorrect: true,
            errorTypeId: true,
            errorType: { select: { code: true } },
            wrongStep: true,
          },
        },
      },
    });

  // Primero el nivel del niño y después la historia pedida: el nivel nunca se sacrifica por la historia.
  // Tras la respiración por 3 errores seguidos, el cliente pide `easier=1`: un nivel más simple que el
  // actual (nunca bajo 1). No cambia el nivel guardado del niño, solo qué pregunta llega ahora.
  const easier = req.query.easier === "1";
  const levelWhere = { difficultyLevel: easier ? Math.max(1, currentLevel - 1) : currentLevel };
  let pool = await findPool(levelWhere);
  if (pool.length === 0 && themeWhere) pool = await findPool(levelWhere, false);
  if (pool.length === 0) pool = await findPool({});
  if (pool.length === 0 && themeWhere) pool = await findPool({}, false);

  // Sin repetir entre días (specs/031): dentro del pool (misma habilidad y nivel), primero los
  // problemas que el niño nunca respondió; si ya vio todos, los que vio hace más tiempo. Cuenta su
  // historia completa (práctica y diagnóstico). El nivel nunca se sacrifica por la novedad.
  const history = await prisma.attempt.findMany({
    // Por id o por problema base: haber visto otra historia del mismo problema también cuenta.
    where: {
      session: { childProfileId: child.id },
      OR: [
        { exerciseId: { in: pool.map((e) => e.id) } },
        { exercise: { baseKey: { in: pool.flatMap((e) => (e.baseKey ? [e.baseKey] : [])) } } },
      ],
    },
    select: { createdAt: true, exercise: { select: { id: true, baseKey: true } } },
  });
  const lastSeen = new Map<string, Date>();
  for (const a of history) {
    const key = problemKey(a.exercise);
    const prev = lastSeen.get(key);
    if (!prev || a.createdAt > prev) lastSeen.set(key, a.createdAt);
  }
  pool = preferUnseen(pool, lastSeen);

  // Ronda "detecta el error": en vez de resolver desde cero, se le muestra
  // una respuesta ajena ya errada y clasificada, y elige qué le pasó —
  // reutiliza el mismo ErrorType de las alternativas normales. Solo entra
  // si, además de tocarle el turno, hay al menos un ejercicio del pool que
  // sirva para esto — si no, sigue como pregunta normal (ver spotError.ts).
  const spotTurn = wantsSpotErrorRound(alreadyAttempted.length);
  // "Encuentra el paso equivocado" (specs/015) tiene prioridad cuando el
  // ejercicio trae su desarrollo: es la versión más rica de la misma ronda.
  const findStepPool = spotTurn ? pool.filter(isFindStepEligible) : [];
  if (findStepPool.length > 0) {
    const ex = pickExercise(findStepPool)!;
    const round = buildFindStepRound(ex)!;
    res.status(200).json({
      id: ex.id,
      mode: "find_step",
      prompt: ex.prompt,
      promptEn: ex.promptEn,
      difficultyLevel: ex.difficultyLevel,
      visual: ex.visual,
      image: ex.image,
      theme: ex.theme,
      lines: round.lines,
      characterAnswerLabel: round.characterAnswerLabel,
      characterAnswerLabelEn: round.characterAnswerLabelEn,
      wrongOptionId: round.wrongOptionId,
    });
    return;
  }
  const spotErrorPool = spotTurn ? pool.filter(isSpotErrorEligible) : [];

  const chosen = spotErrorPool.length > 0 ? pickExercise(spotErrorPool) : pickExercise(pool);
  if (!chosen) {
    res.status(404).json({ error: "no_exercises_available" });
    return;
  }

  const spotErrorRound = spotErrorPool.length > 0 ? buildSpotErrorRound(chosen) : null;
  if (spotErrorRound) {
    res.status(200).json({
      id: chosen.id,
      mode: "spot_error",
      prompt: chosen.prompt,
      promptEn: chosen.promptEn,
      difficultyLevel: chosen.difficultyLevel,
      visual: chosen.visual,
      image: chosen.image,
      theme: chosen.theme,
      characterAnswerLabel: spotErrorRound.characterAnswerLabel,
      characterAnswerLabelEn: spotErrorRound.characterAnswerLabelEn,
      correctAnswerLabel: spotErrorRound.correctAnswerLabel,
      correctAnswerLabelEn: spotErrorRound.correctAnswerLabelEn,
      wrongOptionId: spotErrorRound.wrongOptionId,
      explanationOptions: spotErrorRound.explanationOptions,
      procedureNote: chosen.procedureNote,
      procedureNoteEn: chosen.procedureNoteEn,
    });
    return;
  }

  res.status(200).json({
    id: chosen.id,
    mode: "solve",
    prompt: chosen.prompt,
    promptEn: chosen.promptEn,
    difficultyLevel: chosen.difficultyLevel,
    // La opción correcta se siembra siempre primera en el banco de
    // ejercicios — sin mezclar acá, la respuesta se delata por posición.
    // Se mapea a {id,label} explícitamente: isCorrect/errorType NUNCA se
    // envían en modo "solve" (se pidieron arriba solo para decidir el modo).
    // gameLabel/gameLabelEn: versión corta solo para los juegos de respuesta
    // (specs/027). NULL = el juego usa label; si igual no cabe, el cliente
    // muestra botones.
    options: shuffle(
      chosen.options.map((o) => ({ id: o.id, label: o.label, labelEn: o.labelEn, gameLabel: o.gameLabel, gameLabelEn: o.gameLabelEn })),
    ),
    visual: chosen.visual,
    // Ilustración SVG por idioma (banco de imágenes por curso) — si está,
    // el cliente la muestra en lugar de `visual`. NULL = representación actual.
    image: chosen.image,
    // Interés de la historia (INTEREST_KEYS) o null si es neutra: el cliente lo usa para vestir el
    // juego de respuesta con ese interés (specs/027). No cambia nada de la pregunta.
    theme: chosen.theme,
    // Se envía para poder mostrarlo como pista SI el niño la pide — nunca
    // se muestra por defecto (eso lo decide el cliente).
    procedureNote: chosen.procedureNote,
    procedureNoteEn: chosen.procedureNoteEn,
  });
});

const pauseEventSchema = z.object({
  kind: z.enum(["respiracion", "movimiento"]),
  accepted: z.boolean(),
  durationMs: z.number().int().positive().optional(),
  // Clave del ejercicio concreto (catálogo del cliente, lib/pauses.ts) —
  // solo formato: el catálogo vive en el cliente.
  exerciseKey: z.string().regex(/^[a-z0-9-]{1,40}$/).optional(),
});

export const pauseEventsRouter = Router({ mergeParams: true });

pauseEventsRouter.post("/", requireAuth, async (req, res) => {
  const practiceSession = await getOwnedSession(String(req.params.sessionId), req.session.adultUserId!);

  if (!practiceSession) {
    res.status(404).json({ error: "session_not_found" });
    return;
  }

  const parsed = pauseEventSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_payload", details: parsed.error.flatten() });
    return;
  }

  const pause = await prisma.pauseEvent.create({
    data: { sessionId: practiceSession.id, ...parsed.data },
  });

  // Estrella por tomarse la pausa — nunca por rechazarla (regla: la pausa
  // jamás bloquea ni castiga).
  if (pause.accepted) {
    await prisma.starEvent.create({
      data: {
        childProfileId: practiceSession.childProfileId,
        sessionId: practiceSession.id,
        reason: "pause_taken",
      },
    });
  }

  res.status(201).json({ id: pause.id, accepted: pause.accepted });
});

export const sessionCompleteRouter = Router({ mergeParams: true });

sessionCompleteRouter.post("/", requireAuth, async (req, res) => {
  const practiceSession = await getOwnedSession(String(req.params.sessionId), req.session.adultUserId!);

  if (!practiceSession) {
    res.status(404).json({ error: "session_not_found" });
    return;
  }

  // Idempotente: si ya se cerró antes (doble click, reintento de red), no
  // se otorga una segunda estrella por la misma sesión.
  const alreadyCompleted = practiceSession.endedAt !== null;

  if (!alreadyCompleted) {
    await prisma.session.update({ where: { id: practiceSession.id }, data: { endedAt: new Date() } });
    await prisma.starEvent.create({
      data: {
        childProfileId: practiceSession.childProfileId,
        sessionId: practiceSession.id,
        reason: "session_complete",
      },
    });
  }

  res.status(200).json({ id: practiceSession.id, starAwarded: !alreadyCompleted });
});

// Comodín «Quitar 2» de la escalera (specs/027), uno por práctica: saca alternativas incorrectas y deja 2 (la correcta y
// una incorrecta). La que queda es, si existe, la del error de concepto (E1_OP), para que la respuesta
// siga diciendo algo útil sobre cómo piensa el niño. Es determinista: pedirlo dos veces devuelve lo
// mismo, así que repetir el pedido no revela más. El cliente lo cuenta como una pista (hintsUsed).
const fiftyFiftySchema = z.object({ exerciseId: z.string().min(1) });

export const fiftyFiftyRouter = Router({ mergeParams: true });

fiftyFiftyRouter.post("/", requireAuth, async (req, res) => {
  const practiceSession = await getOwnedSession(String(req.params.sessionId), req.session.adultUserId!);
  if (!practiceSession) {
    res.status(404).json({ error: "session_not_found" });
    return;
  }
  const parsed = fiftyFiftySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "invalid_payload" });
    return;
  }
  const exercise = await prisma.exercise.findFirst({
    where: { id: parsed.data.exerciseId, retired: false },
    include: { options: { include: { errorType: true }, orderBy: { id: "asc" } } },
  });
  if (!exercise) {
    res.status(404).json({ error: "exercise_not_found" });
    return;
  }
  // Uno por práctica: pedirlo de nuevo para el mismo ejercicio repite la respuesta; para otro, no.
  if (practiceSession.lifelineExerciseId && practiceSession.lifelineExerciseId !== exercise.id) {
    res.status(409).json({ error: "lifeline_already_used" });
    return;
  }
  if (!practiceSession.lifelineExerciseId) {
    // Atómico: si llegan dos pedidos a la vez para ejercicios distintos, solo uno gana.
    const claimed = await prisma.session.updateMany({
      where: { id: practiceSession.id, lifelineExerciseId: null },
      data: { lifelineExerciseId: exercise.id },
    });
    if (claimed.count === 0) {
      const now = await prisma.session.findUnique({ where: { id: practiceSession.id }, select: { lifelineExerciseId: true } });
      if (now?.lifelineExerciseId !== exercise.id) {
        res.status(409).json({ error: "lifeline_already_used" });
        return;
      }
    }
  }
  const wrong = exercise.options.filter((o) => !o.isCorrect);
  const keep = wrong.find((o) => o.errorType?.code === "E1_OP") ?? wrong[0];
  res.status(200).json({ hideOptionIds: wrong.filter((o) => o !== keep).map((o) => o.id) });
});
