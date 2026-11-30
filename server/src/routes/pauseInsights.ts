import { Router } from "express";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../auth/session.js";
import { getOwnedChild } from "./childAccess.js";
import { overallPauseEffect, summarizePauseEffects } from "../domain/pauseEffect.js";

/** Efecto de cada pausa en las respuestas siguientes (métrica de éxito) para personalizar
 * qué pausas se ofrecen y mostrárselo a la familia. Solo datos del niño del adulto autenticado. */
export const pauseInsightsRouter = Router({ mergeParams: true });

pauseInsightsRouter.get("/", requireAuth, async (req, res) => {
  const child = await getOwnedChild(String(req.params.childId), req.session.adultUserId!);
  if (!child) {
    res.status(404).json({ error: "child_not_found" });
    return;
  }
  const since = new Date(Date.now() - 90 * 24 * 3600 * 1000);
  const where = { childProfileId: child.id, kind: "practica", startedAt: { gte: since } };
  const [pauses, attempts] = await Promise.all([
    prisma.pauseEvent.findMany({
      where: { session: where },
      select: { sessionId: true, kind: true, exerciseKey: true, accepted: true, offeredAt: true },
    }),
    prisma.attempt.findMany({
      where: { session: where, isSpotError: false },
      select: { sessionId: true, isCorrect: true, createdAt: true },
    }),
  ]);
  const items = summarizePauseEffects(pauses, attempts);
  const offered = pauses.length;
  const accepted = pauses.filter((p: { accepted: boolean }) => p.accepted).length;
  res.json({ offered, accepted, overall: overallPauseEffect(items), items });
});
