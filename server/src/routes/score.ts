import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db/prisma.js";
import { requireAuth } from "../auth/session.js";
import { getOwnedSession } from "./childAccess.js";
import { NAME_MAX, TABLE_SIZE, cleanChampionName, rankRows, sessionPoints } from "../domain/sessionScore.js";

/**
 * Premio de puntaje al terminar una práctica (specs/035). La tabla de campeones es solo del niño:
 * sus 5 mejores puntajes, nunca otros niños.
 *
 * POST /api/sessions/:sessionId/score       → calcula y guarda el puntaje (idempotente) y devuelve la tabla.
 * POST /api/sessions/:sessionId/score/name  → el niño escribe su nombre de campeón (una vez, si entró a la tabla).
 */
export const sessionScoreRouter = Router({ mergeParams: true });

async function tableFor(childProfileId: string, recordId: string) {
  const rows = rankRows(
    await prisma.scoreRecord.findMany({
      where: { childProfileId },
      select: { id: true, points: true, name: true, createdAt: true },
    }),
  );
  const place = rows.findIndex((r) => r.id === recordId) + 1;
  const me = rows[place - 1]!;
  const others = rows.filter((r) => r.id !== recordId);
  const previousBest = others.length > 0 ? Math.max(...others.map((r) => r.points)) : null;
  const top = rows.slice(0, TABLE_SIZE);
  const fifth = top.length === TABLE_SIZE ? top[TABLE_SIZE - 1]!.points : null;
  return {
    points: me.points,
    place,
    inTable: place <= TABLE_SIZE,
    newRecord: place === 1 && me.points > 0,
    firstGame: previousBest === null,
    canSign: place <= TABLE_SIZE && me.name === null && me.points > 0,
    name: me.name,
    // Cuánto le faltó para entrar a la tabla (si no entró): una meta para la próxima.
    pointsToTable: place > TABLE_SIZE && fifth !== null ? fifth - me.points + 1 : null,
    table: top.map((r, i) => ({ place: i + 1, points: r.points, name: r.name, mine: r.id === recordId })),
  };
}

sessionScoreRouter.post("/", requireAuth, async (req, res) => {
  const session = await getOwnedSession(String(req.params.sessionId), req.session.adultUserId!);
  if (!session) {
    res.status(404).json({ error: "session_not_found" });
    return;
  }
  // Solo prácticas terminadas: el puntaje es el premio del final.
  if (!session.endedAt) {
    res.status(409).json({ error: "session_not_finished" });
    return;
  }
  let record = await prisma.scoreRecord.findUnique({ where: { sessionId: session.id } });
  if (!record) {
    const attempts = await prisma.attempt.findMany({
      where: { sessionId: session.id },
      orderBy: { createdAt: "asc" },
      select: { isCorrect: true, hintsUsed: true, attemptNumber: true, isSpotError: true },
    });
    try {
      record = await prisma.scoreRecord.create({
        data: { childProfileId: session.childProfileId, sessionId: session.id, points: sessionPoints(attempts) },
      });
    } catch {
      // Doble envío simultáneo: el otro ya lo creó (sessionId es único).
      record = await prisma.scoreRecord.findUnique({ where: { sessionId: session.id } });
      if (!record) throw new Error("score_record_missing");
    }
  }
  res.status(200).json(await tableFor(session.childProfileId, record.id));
});

const nameSchema = z.object({ name: z.string().min(1).max(40) }).strict();

sessionScoreRouter.post("/name", requireAuth, async (req, res) => {
  const session = await getOwnedSession(String(req.params.sessionId), req.session.adultUserId!);
  if (!session) {
    res.status(404).json({ error: "session_not_found" });
    return;
  }
  const parsed = nameSchema.safeParse(req.body);
  const name = parsed.success ? cleanChampionName(parsed.data.name) : null;
  if (!name || name.length > NAME_MAX) {
    res.status(400).json({ error: "invalid_name" });
    return;
  }
  const record = await prisma.scoreRecord.findUnique({ where: { sessionId: session.id } });
  if (!record) {
    res.status(404).json({ error: "score_not_found" });
    return;
  }
  const before = await tableFor(session.childProfileId, record.id);
  if (!before.canSign) {
    res.status(409).json({ error: before.name ? "already_signed" : "not_in_table" });
    return;
  }
  // Se firma una sola vez: la condición `name: null` evita que dos envíos se pisen.
  const { count } = await prisma.scoreRecord.updateMany({ where: { id: record.id, name: null }, data: { name } });
  if (count === 0) {
    res.status(409).json({ error: "already_signed" });
    return;
  }
  res.status(200).json(await tableFor(session.childProfileId, record.id));
});
