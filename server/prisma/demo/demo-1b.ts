/**
 * Cuenta de DEMOSTRACIÓN de 1° básico, sin nombre propio, para la toma de la pausa de movimiento del video vertical
 * (specs/026, escena en paralelo «La app / En la casa»). Solo para la base de demo aislada.
 *
 *   DATABASE_URL=<base de demo> npx tsx prisma/demo/demo-1b.ts
 *
 * Crea un perfil de 1° sin historial, con mascota e intereses ya elegidos (entra directo al inicio).
 * Cuenta ficticia: demo.1b@example.test · clave demo-1b-1234. Idempotente.
 */
import "dotenv/config";
import { prisma } from "../../src/db/prisma.js";
import { hashPassword } from "../../src/auth/password.js";

if (process.env.NODE_ENV === "production") throw new Error("demo-1b es solo para una base de demo.");
if ((process.env.DATABASE_URL ?? "").includes(":51214/")) {
  throw new Error("demo-1b no corre contra la base de desarrollo: usa la base de demo (specs/026).");
}

const EMAIL = "demo.1b@example.test";

async function wipe() {
  const fam = await prisma.adultUser.findUnique({ where: { email: EMAIL } });
  if (!fam) return;
  const kids = await prisma.childProfile.findMany({ where: { adultUserId: fam.id }, select: { id: true, consentId: true } });
  const inKids = { childProfileId: { in: kids.map((k) => k.id) } };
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
  await prisma.childProfile.deleteMany({ where: { id: { in: kids.map((k) => k.id) } } });
  await prisma.consent.deleteMany({ where: { id: { in: kids.map((k) => k.consentId) } } });
  await prisma.adultUser.delete({ where: { id: fam.id } });
}

async function main() {
  await wipe();
  const fam = await prisma.adultUser.create({
    data: { email: EMAIL, passwordHash: await hashPassword("demo-1b-1234"), familyPinHash: await hashPassword("2468"), plan: "familia" },
  });
  const consent = await prisma.consent.create({ data: { adultUserId: fam.id, scope: "Datos ficticios de demostración" } });
  await prisma.childProfile.create({
    data: {
      adultUserId: fam.id,
      consentId: consent.id,
      displayName: "Demo",
      grade: 1,
      companion: "zorro",
      mascotName: "Rayo",
      interests: ["animales"],
      familySeenAt: new Date(),
    },
  });
  console.log("Perfil demo de 1° creado (demo.1b@example.test / demo-1b-1234).");
}

main().finally(() => prisma.$disconnect());
