import { Router } from "express";
import { Prisma } from "../generated/prisma/client.js";
import { prisma } from "../db/prisma.js";
import { adminEmails, requireAdmin } from "../auth/reviewer.js";
import { buildMetrics, childrenCsv, codesCsv, dailyCsv, type MetricsInput } from "../domain/adminMetrics.js";

/**
 * «Panel Eureka» (specs/037): métricas de uso para la dueña del producto, solo cuentas de ADMIN_EMAILS.
 * Solo números agregados; la descarga por niño no trae nombres. Quedan fuera las cuentas de prueba
 * (@example.test) y las propias cuentas de administración.
 *
 * GET /api/admin/metrics?dias=30          → resumen, día a día, por código y por forma de responder.
 * GET /api/admin/export/:tabla.csv        → diario | ninos | codigos (todo el historial), para Excel.
 */
export const adminRouter = Router();

const TZ = "America/Santiago";

/// Hoy en Chile, AAAA-MM-DD.
export function chileToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

async function loadInput(): Promise<MetricsInput> {
  const excluded = adminEmails();
  const families = await prisma.adultUser.findMany({
    where: { NOT: [{ email: { endsWith: "@example.test" } }, { email: { in: excluded.length ? excluded : ["-"] } }] },
    select: { id: true, subscriptions: { where: { provider: "codigo" }, orderBy: { createdAt: "asc" }, select: { promoCode: true } } },
  });
  const codeOf = new Map(families.map((f) => [f.id, f.subscriptions[0]?.promoCode ?? null]));
  const children = (
    await prisma.childProfile.findMany({ where: { adultUserId: { in: [...codeOf.keys()] } }, select: { id: true, grade: true, createdAt: true, adultUserId: true } })
  ).map((c) => ({ id: c.id, grade: c.grade, createdAt: c.createdAt, familyId: c.adultUserId, code: codeOf.get(c.adultUserId) ?? null }));
  const ids = children.map((c) => c.id);
  if (ids.length === 0) return { families: families.length, children, sessions: [], attempts: [] };

  // startedAt se guarda en UTC sin zona: se pasa a la hora de Chile para agrupar por día.
  const day = Prisma.sql`to_char((s."startedAt" AT TIME ZONE 'UTC') AT TIME ZONE ${TZ}, 'YYYY-MM-DD')`;
  const sessions = await prisma.$queryRaw<Array<{ childId: string; day: string; kind: string; started: bigint; ended: bigint }>>`
    SELECT s."childProfileId" AS "childId", ${day} AS day, s.kind, COUNT(*) AS started, COUNT(s."endedAt") AS ended
    FROM "Session" s WHERE s."childProfileId" IN (${Prisma.join(ids)})
    GROUP BY 1, 2, 3`;
  const attempts = await prisma.$queryRaw<Array<{ childId: string; day: string; mode: string; answers: bigint; correct: bigint }>>`
    SELECT s."childProfileId" AS "childId", ${day} AS day, a."answerMode" AS mode, COUNT(*) AS answers,
           SUM(CASE WHEN a."isCorrect" THEN 1 ELSE 0 END) AS correct
    FROM "Attempt" a JOIN "Session" s ON s.id = a."sessionId"
    WHERE s.kind = 'practica' AND a."isSpotError" = false AND s."childProfileId" IN (${Prisma.join(ids)})
    GROUP BY 1, 2, 3`;
  return {
    families: families.length,
    children,
    sessions: sessions.map((r) => ({ ...r, started: Number(r.started), ended: Number(r.ended) })),
    attempts: attempts.map((r) => ({ ...r, answers: Number(r.answers), correct: Number(r.correct) })),
  };
}

adminRouter.get("/metrics", requireAdmin, async (req, res) => {
  const days = Math.min(366, Math.max(7, Number(req.query.dias) || 30));
  res.set("Cache-Control", "no-store");
  res.json(buildMetrics(await loadInput(), chileToday(), days));
});

const EXPORTS = { diario: dailyCsv, ninos: (i: MetricsInput) => childrenCsv(i), codigos: codesCsv } as const;

adminRouter.get("/export/:tabla.csv", requireAdmin, async (req, res) => {
  const tabla = String(req.params.tabla) as keyof typeof EXPORTS;
  if (!(tabla in EXPORTS)) {
    res.status(404).json({ error: "unknown_table" });
    return;
  }
  const today = chileToday();
  res.set("Cache-Control", "no-store");
  res.set("Content-Type", "text/csv; charset=utf-8");
  res.set("Content-Disposition", `attachment; filename="eureka-${tabla}-${today}.csv"`);
  res.send(EXPORTS[tabla](await loadInput(), today));
});
