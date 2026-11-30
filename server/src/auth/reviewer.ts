import type { RequestHandler } from "express";
import { prisma } from "../db/prisma.js";

/**
 * Cuentas adultas con acceso al modo revisión (todos los cursos, respuestas
 * y feedback de cada alternativa): solo las de REVIEWER_EMAILS, separadas por
 * coma. Sin la variable, nadie es revisora — una familia cualquiera nunca ve
 * el banco completo. Se lee en cada llamada para que los tests puedan fijarla.
 */
export function isReviewerEmail(email: string): boolean {
  const list = (process.env.REVIEWER_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(email.trim().toLowerCase());
}

/**
 * Cuentas con el «Panel Eureka» de métricas de uso (specs/037): solo las de ADMIN_EMAILS, separadas por coma.
 * Sin la variable, nadie. Las cuentas de ADMIN_EMAILS también quedan fuera de las métricas.
 */
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string): boolean {
  return adminEmails().includes(email.trim().toLowerCase());
}

/** Exige sesión iniciada y que la cuenta esté en ADMIN_EMAILS (403 si no). */
export const requireAdmin: RequestHandler = async (req, res, next) => {
  if (!req.session.adultUserId) {
    res.status(401).json({ error: "not_authenticated" });
    return;
  }
  const adult = await prisma.adultUser.findUnique({ where: { id: req.session.adultUserId } });
  if (!adult) {
    res.status(401).json({ error: "not_authenticated" });
    return;
  }
  if (!isAdminEmail(adult.email)) {
    res.status(403).json({ error: "not_admin" });
    return;
  }
  next();
};

/** Datos públicos del adulto: nunca passwordHash. */
export async function adultPublic(adult: { id: string; email: string }) {
  // Si tiene un rol en algún colegio (specs/014), el cliente muestra la
  // entrada al panel escolar.
  const isStaff = (await prisma.schoolStaff.count({ where: { adultUserId: adult.id } })) > 0;
  return { id: adult.id, email: adult.email, isReviewer: isReviewerEmail(adult.email), isAdmin: isAdminEmail(adult.email), isStaff };
}

/** Exige sesión iniciada y que la cuenta esté en REVIEWER_EMAILS (403 si no). */
export const requireReviewer: RequestHandler = async (req, res, next) => {
  if (!req.session.adultUserId) {
    res.status(401).json({ error: "not_authenticated" });
    return;
  }
  const adult = await prisma.adultUser.findUnique({ where: { id: req.session.adultUserId } });
  if (!adult) {
    res.status(401).json({ error: "not_authenticated" });
    return;
  }
  if (!isReviewerEmail(adult.email)) {
    res.status(403).json({ error: "not_reviewer" });
    return;
  }
  next();
};
