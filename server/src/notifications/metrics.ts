// Avisos a la familia (specs/031): cálculos puros, sin base de datos, para poder probarlos.
import { APP_TIME_ZONE } from "../domain/wellbeing.js";

/** Días sin practicar desde los que se avisa a la familia. */
export const INACTIVITY_DAYS = 5;
/** Hora de Chile desde la que se mandan los avisos del día (después del colegio y de la práctica). */
export const SEND_HOUR = 19;
/** Hora de Chile del recordatorio diario de repaso (después del colegio, antes del avance de las 19:00). */
export const REVIEW_HOUR = 17;

/** Día en Chile (AAAA-MM-DD) de una fecha. */
export function localDayKey(date: Date, timeZone: string = APP_TIME_ZONE): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

/** Hora (0–23) en Chile de una fecha. */
export function localHour(date: Date, timeZone: string = APP_TIME_ZONE): number {
  return Number(new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", hourCycle: "h23" }).format(date));
}

/** Días completos entre dos días locales (AAAA-MM-DD). */
export function daysBetween(fromKey: string, toKey: string): number {
  return Math.round((Date.parse(`${toKey}T00:00:00Z`) - Date.parse(`${fromKey}T00:00:00Z`)) / 86_400_000);
}

/** Racha de días seguidos con práctica, contando hacia atrás desde `todayKey` (que debe estar incluido). */
export function streakEndingOn(practiceDays: readonly string[], todayKey: string): number {
  const set = new Set(practiceDays);
  let streak = 0;
  let cursor = todayKey;
  while (set.has(cursor)) {
    streak += 1;
    cursor = new Date(Date.parse(`${cursor}T00:00:00Z`) - 86_400_000).toISOString().slice(0, 10);
  }
  return streak;
}

export interface DayAttempt {
  isCorrect: boolean;
  skillName: string;
}

export interface DailyProgress {
  questions: number;
  correct: number;
  starsToday: number;
  totalStars: number;
  streak: number;
  topics: string[];
  /** Lo más destacable del día, siempre en positivo (nunca se elige un error). */
  highlight: "racha" | "precision" | "esfuerzo";
}

/** Resumen del día para la familia. Solo cuenta preguntas de práctica (no el diagnóstico ni las rondas de detectar el error). */
export function dailyProgress(input: {
  attempts: readonly DayAttempt[];
  starsToday: number;
  totalStars: number;
  practiceDays: readonly string[];
  todayKey: string;
}): DailyProgress {
  const questions = input.attempts.length;
  const correct = input.attempts.filter((a) => a.isCorrect).length;
  const topics = [...new Set(input.attempts.map((a) => a.skillName))];
  const streak = streakEndingOn(input.practiceDays, input.todayKey);
  const highlight = streak >= 3 ? "racha" : questions > 0 && correct / questions >= 0.7 ? "precision" : "esfuerzo";
  return { questions, correct, starsToday: input.starsToday, totalStars: input.totalStars, streak, topics, highlight };
}

/**
 * ¿Toca el aviso de inactividad hoy? Cuando lleva al menos INACTIVITY_DAYS sin practicar (o sin
 * empezar, desde que se creó el perfil) y todavía no se avisó por esta racha sin práctica.
 */
export function inactivityDue(input: { lastActivityKey: string; todayKey: string; lastNoticeKey: string | null }): number | null {
  const days = daysBetween(input.lastActivityKey, input.todayKey);
  if (days < INACTIVITY_DAYS) return null;
  if (input.lastNoticeKey && input.lastNoticeKey > input.lastActivityKey) return null;
  return days;
}
