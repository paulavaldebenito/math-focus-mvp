import { Router, type RequestHandler } from "express";
import { loadChildReview } from "../assessment/placementData.js";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../auth/session.js";
import { requireFamilyUnlock } from "./family.js";
import { getOwnedChild } from "./childAccess.js";
import { getCurrentLevelForChild } from "../adaptive/levelLookup.js";
import { buildWellbeingCross, localDay, skillsToReview } from "../domain/wellbeing.js";
import { homeGameFor } from "../domain/homeGames.js";
import { EMOTION_GUIDANCE, HARDEST_GUIDANCE, summarizeFeelings, topicProgress } from "../domain/feelings.js";
import { SOCIAL_GUIDANCE, summarizeSocial } from "../domain/social.js";
import { planFor } from "../billing/service.js";
import { weeklySummary } from "../domain/weekly.js";

export const progressRouter = Router({ mergeParams: true });

/// Cuántas decisiones del motor ve la familia (las más recientes).
const MAX_DECISIONS = 6;

// Ver el panel familiar pide el PIN (decisión de producto 2026-11-30, reemplaza la del 2026-11-20):
// progreso y emociones son datos sensibles y el niño usa la misma sesión.
// Primero se comprueba que el hijo sea de este adulto (404), y recién después el PIN (403): así otra
// familia nunca sabe si el hijo existe, tenga o no su panel desbloqueado.
const requireOwnedChild: RequestHandler = async (req, res, next) => {
  const owned = await getOwnedChild(String(req.params.childId), req.session.adultUserId!);
  if (!owned) {
    res.status(404).json({ error: "child_not_found" });
    return;
  }
  next();
};

progressRouter.get("/", requireAuth, requireOwnedChild, requireFamilyUnlock, async (req, res) => {
  const child = await getOwnedChild(String(req.params.childId), req.session.adultUserId!);
  if (!child) {
    res.status(404).json({ error: "child_not_found" });
    return;
  }

  // Solo práctica: las respuestas de la evaluación de ubicación (que puede bajar a cursos anteriores,
  // specs/020) no entran en la precisión ni en los errores que ve la familia.
  const sessions = await prisma.session.findMany({
    where: { childProfileId: child.id, kind: "practica" },
    orderBy: { startedAt: "desc" },
  });

  // isSpotError: false — la precisión que ve la familia es de resolver
  // ejercicios; una ronda de "detecta el error" mide diagnóstico, no
  // cálculo, y mezclarla distorsionaría este número.
  const attempts = await prisma.attempt.findMany({
    where: { session: { childProfileId: child.id, kind: "practica" }, isSpotError: false },
    include: {
      errorType: true,
      exercise: { select: { mathSkill: { select: { id: true, grade: true, name: true, nameEn: true } } } },
    },
  });

  const totalAttempts = attempts.length;
  const correctAttempts = attempts.filter((a) => a.isCorrect).length;
  const accuracy = totalAttempts > 0 ? correctAttempts / totalAttempts : null;

  const errorBreakdown: Record<string, number> = {};
  for (const a of attempts) {
    if (!a.isCorrect && a.errorType) {
      errorBreakdown[a.errorType.code] = (errorBreakdown[a.errorType.code] ?? 0) + 1;
    }
  }

  const currentLevel = await getCurrentLevelForChild(child.id);
  const observationRows = await prisma.sessionObservation.findMany({
    where: { session: { childProfileId: child.id, kind: "practica" } },
    orderBy: { createdAt: "desc" },
    select: { code: true, createdAt: true, sessionId: true },
  });
  const observationCounts: Record<string, number> = {};
  for (const row of observationRows) observationCounts[row.code] = (observationCounts[row.code] ?? 0) + 1;

  // Cruce ánimo × rendimiento por día (descriptivo, nunca un diagnóstico) y
  // contenidos con menos aciertos, cada uno con una sugerencia para la casa.
  const checkIns = await prisma.wellbeingCheckIn.findMany({
    where: { childProfileId: child.id },
    select: { createdAt: true, mood: true, mathFeeling: true },
  });
  const wellbeing = buildWellbeingCross(checkIns, attempts);
  const toReview = skillsToReview(attempts.map((a) => ({ isCorrect: a.isCorrect, skill: a.exercise.mathSkill }))).map(
    (s) => ({ ...s, game: homeGameFor(s.grade, s.name) }),
  );

  // Emociones al terminar cada práctica (specs/013): resumen de 14 días con
  // la guía de cómo acompañar, y la evolución de cada tema con su juego.
  const reflectionRows = (
    await prisma.sessionReflection.findMany({
      where: { childProfileId: child.id },
      select: {
        createdAt: true,
        emotion: true,
        weather: true,
        energy: true,
        hardest: true,
        mathSkill: { select: { id: true, name: true, nameEn: true } },
      },
    })
  ).map(({ mathSkill, ...r }) => ({ ...r, skill: mathSkill }));
  const summary = summarizeFeelings(reflectionRows, (d) => localDay(d));
  const feelings = {
    ...summary,
    guidance: summary.focus.map((e) => ({ emotion: e, ...EMOTION_GUIDANCE[e] })),
    hardestGuidance: summary.hardestFocus ? { key: summary.hardestFocus, ...HARDEST_GUIDANCE[summary.hardestFocus] } : null,
  };
  const plays = await prisma.homeGamePlay.groupBy({ by: ["mathSkillId"], where: { childProfileId: child.id }, _count: true });
  const playsBySkill = new Map(plays.map((p) => [p.mathSkillId, p._count]));
  const topics = topicProgress(
    attempts.map((a) => ({ createdAt: a.createdAt, isCorrect: a.isCorrect, skill: a.exercise.mathSkill })),
    reflectionRows,
    (d) => localDay(d),
  ).map((t) => ({ ...t, game: homeGameFor(t.grade, t.name), timesPlayed: playsBySkill.get(t.skillId) ?? 0 }));

  // Con los demás (specs/018): solo con consentimiento; señales para conversar, nunca un diagnóstico.
  const socialRows = child.socialCheckInConsent
    ? await prisma.socialCheckIn.findMany({ where: { childProfileId: child.id }, orderBy: { weekKey: "desc" }, take: 12 })
    : [];
  const socialSummary = summarizeSocial(socialRows);
  const social = {
    enabled: child.socialCheckInConsent,
    ...socialSummary,
    notes: socialSummary.notes.map((n) => ({ key: n, ...SOCIAL_GUIDANCE.notes[n] })),
    guidance: socialSummary.signal
      ? {
          open: SOCIAL_GUIDANCE.open,
          avoid: SOCIAL_GUIDANCE.avoid,
          school: SOCIAL_GUIDANCE.school,
          professional: SOCIAL_GUIDANCE.professional,
          urgent: SOCIAL_GUIDANCE.urgent,
          resources: SOCIAL_GUIDANCE.resources,
          reasons: socialSummary.signal.reasons.map((r) => ({ key: r, ...SOCIAL_GUIDANCE.reasons[r] })),
        }
      : null,
  };
  // La familia abrió el panel: se apaga el punto de aviso del inicio (specs/018).
  await prisma.childProfile.update({ where: { id: child.id }, data: { familySeenAt: new Date() } });
  const week = weeklySummary({
    now: new Date(),
    sessions,
    attempts: attempts.map((a) => ({ createdAt: a.createdAt, isCorrect: a.isCorrect, skill: a.exercise.mathSkill })),
    reflections: reflectionRows,
    checkIns,
    topicsNeedingHelp: topics.filter((t) => t.needsHelp.includes("aciertos")).map((t) => ({ name: t.name, nameEn: t.nameEn })),
    socialEnabled: child.socialCheckInConsent,
    social: socialSummary,
  });
  // Plan efectivo (specs/033): concedido, pagado o por código.
  const adultPlan = await planFor(prisma, req.session.adultUserId!);
  // Ubicación y repaso de bases de cursos anteriores (specs/020): la familia sí ve el curso de origen.
  const review = await loadChildReview(child.id, child.grade);

  // Cómo se ajustó su práctica y por qué (specs/026): las últimas decisiones del motor tal como
  // quedaron registradas (regla, motivo, nivel antes y después). El cliente las explica en lenguaje
  // simple; el código de la regla se muestra igual, para que cada ajuste sea auditable.
  const decisions = (
    await prisma.adaptiveDecision.findMany({
      where: { session: { childProfileId: child.id }, ruleCode: { not: "NO_RULE_TRIGGERED" } },
      orderBy: { createdAt: "desc" },
      take: MAX_DECISIONS,
      select: {
        createdAt: true,
        ruleCode: true,
        reason: true,
        previousLevel: true,
        newLevel: true,
        session: { select: { mathSkill: { select: { name: true, nameEn: true } } } },
      },
    })
  ).map(({ session, ...d }) => ({ ...d, skill: session.mathSkill }));

  res.status(200).json({
    plan: adultPlan,
    week,
    placement: { placedAt: review.placedAt, review: review.nodes },
    social,
    child: { id: child.id, displayName: child.displayName, grade: child.grade },
    currentLevel,
    totalSessions: sessions.length,
    lastSessionAt: sessions[0]?.startedAt ?? null,
    totalAttempts,
    correctAttempts,
    accuracy,
    errorBreakdown,
    observations: { counts: observationCounts, recent: observationRows.slice(0, 10) },
    wellbeing,
    skillsToReview: toReview,
    feelings,
    topics,
    decisions,
  });
});
