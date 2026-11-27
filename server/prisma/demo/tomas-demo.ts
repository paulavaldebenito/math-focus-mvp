/**
 * Caso de DEMOSTRACIÓN «Tomás» para el video del MVP (specs/026). Solo para una base de demo
 * aislada: se niega a correr contra la base de desarrollo (puerto 51214) o en producción.
 *
 *   DATABASE_URL=<base de demo> npm run demo:tomas
 *
 * Crea a Tomás (4° básico, le gustan el fútbol y los dinosaurios) y 3 semanas de práctica de
 * Fracciones que mejora de a poco, con su ánimo y su confianza con las matemáticas antes de cada
 * práctica. Cada decisión del motor que queda guardada la calcula `evaluateAdaptiveRules`, el mismo
 * motor de producción, sobre los intentos de cada sesión en orden: aquí no se escribe ninguna
 * decisión a mano.
 *
 * Cuenta ficticia: demo.tomas@example.test · clave demo-tomas-1234 · PIN del espacio familia 2468.
 * Idempotente: si Tomás ya existe, lo borra y lo vuelve a crear.
 */
import "dotenv/config";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { prisma } from "../../src/db/prisma.js";
import { hashPassword } from "../../src/auth/password.js";
import { applyLevelChange, evaluateAdaptiveRules, type AttemptRecord } from "../../src/adaptive/adaptiveEngine.js";

if (process.env.NODE_ENV === "production") throw new Error("demo:tomas es solo para una base de demo.");
if ((process.env.DATABASE_URL ?? "").includes(":51214/")) {
  throw new Error("demo:tomas no corre contra la base de desarrollo: usa la base de demo (specs/026).");
}

const EMAIL = "demo.tomas@example.test";
/// `--guion-vertical` (specs/026, video vertical): Tomás parte en nivel 1 con solo «dinosaurios» (en
/// cámara elige fútbol) y el banco de la base de demo queda preparado para que su primera pregunta
/// sea la de la posesión del balón y la segunda, la del material 3D (ver video-vertical.spec.ts).
const VERTICAL = process.argv.includes("--guion-vertical");
const PASSWORD = "demo-tomas-1234";
const DAY = 86400000;
const MIN = 60000;
const NOW = Date.now();

// Generador determinista: los mismos datos en cada corrida.
let seed = 20261112;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);

async function wipe() {
  const fam = await prisma.adultUser.findUnique({ where: { email: EMAIL } });
  if (!fam) return;
  const kids = await prisma.childProfile.findMany({ where: { adultUserId: fam.id }, select: { id: true, consentId: true } });
  const ids = kids.map((k) => k.id);
  const inKids = { childProfileId: { in: ids } };
  await prisma.homeGamePlay.deleteMany({ where: inKids });
  await prisma.skillPlacement.deleteMany({ where: inKids });
  await prisma.sessionReflection.deleteMany({ where: inKids });
  await prisma.wellbeingCheckIn.deleteMany({ where: inKids });
  await prisma.socialCheckIn.deleteMany({ where: inKids });
  await prisma.hint.deleteMany({ where: { attempt: { session: inKids } } });
  await prisma.attempt.deleteMany({ where: { session: inKids } });
  await prisma.starEvent.deleteMany({ where: inKids });
  await prisma.adaptiveDecision.deleteMany({ where: { session: inKids } });
  await prisma.pauseEvent.deleteMany({ where: { session: inKids } });
  await prisma.session.deleteMany({ where: inKids });
  await prisma.childProfile.deleteMany({ where: { id: { in: ids } } });
  await prisma.consent.deleteMany({ where: { id: { in: kids.map((k) => k.consentId) } } });
  await prisma.adultUser.delete({ where: { id: fam.id } });
}

type Ex = Awaited<ReturnType<typeof loadSkill>>["exercises"][number];

async function loadSkill(oaCode: string) {
  return prisma.mathSkill.findFirstOrThrow({
    where: { oaCode },
    include: { exercises: { where: { retired: false, theme: null }, include: { options: { include: { errorType: true } } } } },
  });
}

/// Una sesión de práctica: los intentos se guardan en orden y, después de cada uno, el motor real
/// decide con el historial de la sesión (igual que POST /api/sessions/:id/attempts). Devuelve el
/// nivel con que termina.
async function practice(childId: string, skill: Awaited<ReturnType<typeof loadSkill>>, start: Date, level: number, answers: ("ok" | "conceptual" | "otro")[]) {
  const session = await prisma.session.create({
    data: { childProfileId: childId, mathSkillId: skill.id, startedAt: start, endedAt: new Date(start.getTime() + 7 * MIN) },
  });
  const atLevel = (lv: number) => skill.exercises.filter((e) => e.difficultyLevel === lv);
  const history: AttemptRecord[] = [];
  const used = new Set<string>();
  for (const [q, answer] of answers.entries()) {
    const pool = (atLevel(level).length > 0 ? atLevel(level) : skill.exercises).filter((e) => !used.has(e.id));
    const fits = (e: Ex) =>
      answer === "ok" || e.options.some((o) => !o.isCorrect && (answer === "conceptual" ? o.errorType?.level === 1 : o.errorType?.level !== 1));
    const candidates = pool.filter(fits);
    const ex = candidates[Math.floor(rnd() * candidates.length)] ?? pool[0]!;
    used.add(ex.id);
    const opt =
      answer === "ok"
        ? ex.options.find((o) => o.isCorrect)!
        : (ex.options.find((o) => !o.isCorrect && (answer === "conceptual" ? o.errorType?.level === 1 : o.errorType?.level !== 1)) ??
          ex.options.find((o) => !o.isCorrect)!);
    const createdAt = new Date(start.getTime() + (q + 1) * 55_000);
    const responseTimeMs = 9000 + Math.floor(rnd() * 15000);
    await prisma.attempt.create({
      data: { sessionId: session.id, exerciseId: ex.id, selectedOptionId: opt.id, isCorrect: opt.isCorrect, errorTypeId: opt.isCorrect ? null : opt.errorTypeId, responseTimeMs, hintsUsed: 0, createdAt },
    });
    if (opt.isCorrect) await prisma.starEvent.create({ data: { childProfileId: childId, sessionId: session.id, reason: "correct_answer", createdAt } });
    history.push({ isCorrect: opt.isCorrect, errorLevel: (opt.errorType?.level as 1 | 2 | 3 | null) ?? null, responseTimeMs, hintsUsed: 0 });
    const action = evaluateAdaptiveRules(history);
    if (action.type !== "NO_CHANGE") {
      const newLevel = applyLevelChange(level, action);
      await prisma.adaptiveDecision.create({
        data: { sessionId: session.id, ruleCode: action.ruleCode, reason: action.reason, previousLevel: level, newLevel, createdAt: new Date(createdAt.getTime() + 1000) },
      });
      level = newLevel;
    }
  }
  return { session, level };
}

/// Ejercicios que `--guion-vertical` retiró en la base de demo: se vuelven a habilitar al empezar
/// cada corrida, así el banco de demo queda como lo dejó el seed.
const RETIRED_BY_DEMO = new URL("./.retirados-por-demo.json", import.meta.url);

async function restoreBank() {
  if (!existsSync(RETIRED_BY_DEMO)) return;
  const ids = JSON.parse(readFileSync(RETIRED_BY_DEMO, "utf8")) as string[];
  await prisma.exercise.updateMany({ where: { id: { in: ids } }, data: { retired: false } });
  rmSync(RETIRED_BY_DEMO);
}

async function main() {
  await restoreBank();
  await wipe();
  const fam = await prisma.adultUser.create({
    data: { email: EMAIL, passwordHash: await hashPassword(PASSWORD), familyPinHash: await hashPassword("2468"), plan: "familia" },
  });
  const consent = await prisma.consent.create({ data: { adultUserId: fam.id, scope: "Datos ficticios de demostración" } });
  const child = await prisma.childProfile.create({
    data: {
      adultUserId: fam.id,
      consentId: consent.id,
      displayName: "Tomás",
      grade: 4,
      companion: "zorro",
      mascotName: "Rayo",
      interests: VERTICAL ? ["dinosaurios"] : ["futbol", "dinosaurios"],
      familySeenAt: new Date(NOW - 7 * DAY),
    },
  });

  // El mapa desbloquea en orden: Tomás ya pasó por las habilidades de 4° anteriores a Fracciones.
  const fractions = await loadSkill("MA04 OA08");
  const before = await prisma.mathSkill.findMany({
    where: { grade: 4, order: { lt: fractions.order } },
    orderBy: { order: "asc" },
    include: { exercises: { where: { retired: false, theme: null }, include: { options: true }, take: 6 } },
  });
  for (const [k, skill] of before.entries()) {
    const start = new Date(NOW - (30 - k * 2) * DAY);
    const session = await prisma.session.create({ data: { childProfileId: child.id, mathSkillId: skill.id, startedAt: start, endedAt: new Date(start.getTime() + 6 * MIN) } });
    await prisma.attempt.createMany({
      data: skill.exercises.map((ex, q) => ({
        sessionId: session.id, exerciseId: ex.id, selectedOptionId: ex.options.find((o) => o.isCorrect)!.id, isCorrect: true, responseTimeMs: 14000, hintsUsed: 0, createdAt: new Date(start.getTime() + (q + 1) * 50_000),
      })),
    });
  }

  // 3 semanas de Fracciones: le cuesta al principio y mejora. Las respuestas siguen un guion fijo;
  // los cambios de nivel salen del motor. La confianza con las matemáticas (1 = muy nervioso …
  // 5 = muy tranquilo) la marca él antes de practicar y sube a medida que le va mejor.
  const plan: { daysAgo: number; answers: ("ok" | "conceptual" | "otro")[]; mathFeeling: number; mood: number; emotion: string }[] = [
    { daysAgo: 20, answers: ["conceptual", "conceptual", "ok", "otro", "ok", "ok"], mathFeeling: 2, mood: 3, emotion: "nervios" },
    { daysAgo: 18, answers: ["ok", "conceptual", "ok", "ok", "ok", "otro"], mathFeeling: 2, mood: 4, emotion: "nervios" },
    { daysAgo: 15, answers: ["otro", "ok", "otro", "ok", "ok", "otro"], mathFeeling: 2, mood: 4, emotion: "calma" },
    { daysAgo: 13, answers: ["ok", "otro", "ok", "ok", "otro", "ok"], mathFeeling: 3, mood: 4, emotion: "calma" },
    { daysAgo: 9, answers: ["conceptual", "ok", "ok", "otro", "ok", "ok"], mathFeeling: 3, mood: 5, emotion: "alegria" },
    { daysAgo: 7, answers: ["ok", "ok", "otro", "ok", "ok", "otro"], mathFeeling: 3, mood: 4, emotion: "orgullo" },
    { daysAgo: 4, answers: ["ok", "ok", "otro", "ok", "ok", "ok"], mathFeeling: 4, mood: 5, emotion: "alegria" },
    { daysAgo: 2, answers: ["ok", "ok", "otro", "ok", "ok", "otro"], mathFeeling: 4, mood: 4, emotion: "orgullo" },
  ];
  if (VERTICAL) {
    // Sin rachas de 3 aciertos después del primer ajuste: termina en nivel 1.
    plan[1]!.answers = ["ok", "conceptual", "ok", "ok", "otro", "ok"];
    plan[6]!.answers = ["ok", "ok", "otro", "ok", "ok", "otro"];
  }
  let level = 2;
  for (const p of plan) {
    const start = new Date(NOW - p.daysAgo * DAY - 3 * 3600_000);
    const out = await practice(child.id, fractions, start, level, p.answers);
    level = out.level;
    await prisma.wellbeingCheckIn.create({ data: { childProfileId: child.id, sessionId: out.session.id, mood: p.mood, mathFeeling: p.mathFeeling, createdAt: start } });
    await prisma.sessionReflection.create({
      data: { childProfileId: child.id, sessionId: out.session.id, mathSkillId: fractions.id, emotion: p.emotion, weather: 3, createdAt: new Date(start.getTime() + 7 * MIN) },
    });
  }

  if (VERTICAL) await prepareVerticalBank(fractions.id);

  const decisions = await prisma.adaptiveDecision.findMany({ where: { session: { childProfileId: child.id } }, orderBy: { createdAt: "asc" } });
  console.log(`Tomás creado (${EMAIL} / ${PASSWORD}, PIN 2468). Nivel actual: ${level}.`);
  for (const d of decisions) console.log(`  ${d.createdAt.toISOString().slice(0, 10)} ${d.ruleCode}: nivel ${d.previousLevel} → ${d.newLevel} (${d.reason})`);
}

/// Solo en la base de demo: en Fracciones de 4°, nivel 1, queda únicamente la variante fútbol de
/// la posesión del balón. El ejercicio 3D queda retirado y la toma lo vuelve a habilitar después de
/// la primera respuesta, así es la segunda pregunta. Los niveles 2 y 3 siguen disponibles.
async function prepareVerticalBank(skillId: string) {
  const possession = await prisma.exercise.findFirstOrThrow({ where: { mathSkillId: skillId, theme: "futbol", prompt: { contains: "tuvo la pelota 1/4" } } });
  const manipulative = await prisma.exercise.findFirstOrThrow({ where: { mathSkillId: skillId, prompt: { contains: "las dos piezas sobre él" } } });
  if (possession.difficultyLevel !== 1 || manipulative.difficultyLevel !== 1) throw new Error("Los dos ejercicios del video deben ser de nivel 1: vuelve a sembrar el banco.");
  const ids = (
    await prisma.exercise.findMany({ where: { mathSkillId: skillId, difficultyLevel: 1, retired: false, id: { not: possession.id } }, select: { id: true } })
  ).map((e) => e.id);
  writeFileSync(RETIRED_BY_DEMO, JSON.stringify(ids));
  await prisma.exercise.updateMany({ where: { id: { in: ids } }, data: { retired: true } });
  console.log(`Banco de demo preparado: posesión ${possession.id}, 3D ${manipulative.id} (retirado hasta la 1ª respuesta).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
