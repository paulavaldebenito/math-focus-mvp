/**
 * Métricas de uso para el «Panel Eureka» de la dueña del producto (specs/037). Funciones puras: reciben filas
 * ya agrupadas por niño y día (hora de Chile) y devuelven solo números agregados. Nunca nombres de niños: en
 * la descarga cada niño es «Niño 1», «Niño 2»… según el orden en que se registró.
 */

export interface ChildRow {
  id: string;
  grade: number;
  createdAt: Date;
  /// Código promocional con que entró su familia (en minúsculas), o null.
  code: string | null;
  familyId: string;
}

/// Sesiones de un niño en un día: kind = "practica" | "ubicacion".
export interface SessionDayRow {
  childId: string;
  day: string; // AAAA-MM-DD, hora de Chile
  kind: string;
  started: number;
  ended: number;
}

/// Respuestas de práctica de un niño en un día, por forma de responder.
export interface AttemptDayRow {
  childId: string;
  day: string;
  mode: string;
  answers: number;
  correct: number;
}

export interface MetricsInput {
  families: number;
  children: ChildRow[];
  sessions: SessionDayRow[];
  attempts: AttemptDayRow[];
}

/// Días que se considera «inactivo» (el mismo umbral del aviso a la familia, specs/031).
export const INACTIVE_DAYS = 5;

export function addDays(day: string, n: number): string {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const pct = (ok: number, total: number) => (total > 0 ? Math.round((ok / total) * 100) : null);

/** Por niño: días con práctica, prácticas terminadas, respuestas, aciertos y fechas. */
export function perChild(input: MetricsInput) {
  const map = new Map<string, { days: Set<string>; practices: number; answers: number; correct: number; first: string | null; last: string | null; diagnosticDone: boolean }>();
  for (const c of input.children) map.set(c.id, { days: new Set(), practices: 0, answers: 0, correct: 0, first: null, last: null, diagnosticDone: false });
  for (const s of input.sessions) {
    const m = map.get(s.childId);
    if (!m) continue;
    if (s.kind === "ubicacion") {
      if (s.ended > 0) m.diagnosticDone = true;
      continue;
    }
    m.days.add(s.day);
    m.practices += s.ended;
    if (!m.first || s.day < m.first) m.first = s.day;
    if (!m.last || s.day > m.last) m.last = s.day;
  }
  for (const a of input.attempts) {
    const m = map.get(a.childId);
    if (!m) continue;
    m.answers += a.answers;
    m.correct += a.correct;
  }
  return map;
}

export function buildMetrics(input: MetricsInput, today: string, windowDays = 30) {
  const kids = perChild(input);
  const activeSince = (days: number) => [...kids.values()].filter((k) => k.last !== null && k.last > addDays(today, -days)).length;
  const practiced = [...kids.values()].filter((k) => k.last !== null);

  // Día a día en la ventana (incluye días sin uso, para que el gráfico no se salte días).
  const from = addDays(today, -(windowDays - 1));
  const daily = new Map<string, { activeChildren: Set<string>; practices: number; answers: number; correct: number }>();
  for (let d = from; d <= today; d = addDays(d, 1)) daily.set(d, { activeChildren: new Set(), practices: 0, answers: 0, correct: 0 });
  for (const s of input.sessions) {
    const row = daily.get(s.day);
    if (!row || s.kind !== "practica" || !kids.has(s.childId)) continue;
    row.activeChildren.add(s.childId);
    row.practices += s.ended;
  }
  for (const a of input.attempts) {
    const row = daily.get(a.day);
    if (!row || !kids.has(a.childId)) continue;
    row.answers += a.answers;
    row.correct += a.correct;
  }

  // Por código: con qué código entró cada familia y qué tanto practican sus niños.
  const codes = new Map<string, { families: Set<string>; children: number; practicing: number; active7: number; practices: number; last: string | null }>();
  for (const c of input.children) {
    const key = c.code ?? "";
    const k = kids.get(c.id)!;
    const row = codes.get(key) ?? { families: new Set(), children: 0, practicing: 0, active7: 0, practices: 0, last: null };
    row.families.add(c.familyId);
    row.children += 1;
    if (k.last) row.practicing += 1;
    if (k.last && k.last > addDays(today, -7)) row.active7 += 1;
    row.practices += k.practices;
    if (k.last && (!row.last || k.last > row.last)) row.last = k.last;
    codes.set(key, row);
  }

  const modes = new Map<string, { answers: number; correct: number }>();
  for (const a of input.attempts) {
    if (!kids.has(a.childId)) continue;
    const m = modes.get(a.mode) ?? { answers: 0, correct: 0 };
    m.answers += a.answers;
    m.correct += a.correct;
    modes.set(a.mode, m);
  }

  const totalAnswers = [...kids.values()].reduce((n, k) => n + k.answers, 0);
  const totalCorrect = [...kids.values()].reduce((n, k) => n + k.correct, 0);
  return {
    today,
    summary: {
      families: input.families,
      children: input.children.length,
      diagnosticsDone: [...kids.values()].filter((k) => k.diagnosticDone).length,
      childrenPracticed: practiced.length,
      active7: activeSince(7),
      active30: activeSince(30),
      // Volvieron: practicaron en 2 días distintos o más.
      returned: practiced.filter((k) => k.days.size >= 2).length,
      // Practicaron alguna vez, pero llevan INACTIVE_DAYS días o más sin practicar.
      inactive: practiced.filter((k) => k.last! <= addDays(today, -INACTIVE_DAYS)).length,
      practices: [...kids.values()].reduce((n, k) => n + k.practices, 0),
      answers: totalAnswers,
      accuracy: pct(totalCorrect, totalAnswers),
      avgPracticeDays: practiced.length > 0 ? Math.round((practiced.reduce((n, k) => n + k.days.size, 0) / practiced.length) * 10) / 10 : null,
    },
    daily: [...daily.entries()].map(([day, r]) => ({ day, activeChildren: r.activeChildren.size, practices: r.practices, answers: r.answers, accuracy: pct(r.correct, r.answers) })),
    codes: [...codes.entries()]
      .map(([code, r]) => ({ code: code ? code.toUpperCase() : null, families: r.families.size, children: r.children, practicing: r.practicing, active7: r.active7, practices: r.practices, lastPractice: r.last }))
      .sort((a, b) => b.children - a.children || String(a.code).localeCompare(String(b.code))),
    answerModes: [...modes.entries()].map(([mode, m]) => ({ mode, answers: m.answers, accuracy: pct(m.correct, m.answers) })).sort((a, b) => b.answers - a.answers),
  };
}

/** CSV para Excel en español: separador «;», BOM para las tildes y comillas cuando hace falta. */
export function toCsv(rows: Array<Array<string | number | null>>): string {
  const cell = (v: string | number | null) => {
    if (v === null) return "";
    const s = String(v);
    // Evita que Excel interprete un texto como fórmula (=, +, -, @).
    const safe = /^[=+\-@]/.test(s) && typeof v === "string" ? `'${s}` : s;
    return /[";\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  };
  return "﻿" + rows.map((r) => r.map(cell).join(";")).join("\r\n") + "\r\n";
}

/** Uso diario de TODO el historial (desde el primer día con datos hasta hoy). */
export function dailyCsv(input: MetricsInput, today: string): string {
  const days = input.sessions.map((s) => s.day).sort();
  const first = days[0] ?? today;
  const span = Math.round((Date.parse(today) - Date.parse(first)) / 86_400_000) + 1;
  const m = buildMetrics(input, today, Math.max(1, span));
  return toCsv([["fecha", "ninos_activos", "practicas_terminadas", "respuestas", "porcentaje_aciertos"], ...m.daily.map((d) => [d.day, d.activeChildren, d.practices, d.answers, d.accuracy])]);
}

/** Una fila por niño, sin nombre: «Niño N» según orden de registro. */
export function childrenCsv(input: MetricsInput): string {
  const kids = perChild(input);
  const ordered = [...input.children].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime() || a.id.localeCompare(b.id));
  return toCsv([
    ["nino", "curso", "codigo", "fecha_registro", "diagnostico_terminado", "dias_con_practica", "practicas_terminadas", "respuestas", "porcentaje_aciertos", "primera_practica", "ultima_practica"],
    ...ordered.map((c, i) => {
      const k = kids.get(c.id)!;
      return [`Niño ${i + 1}`, `${c.grade}°`, c.code ? c.code.toUpperCase() : "", c.createdAt.toISOString().slice(0, 10), k.diagnosticDone ? "sí" : "no", k.days.size, k.practices, k.answers, pct(k.correct, k.answers), k.first, k.last];
    }),
  ]);
}

export function codesCsv(input: MetricsInput, today: string): string {
  const m = buildMetrics(input, today, 1);
  return toCsv([
    ["codigo", "familias", "ninos", "ninos_que_practicaron", "activos_ultimos_7_dias", "practicas_terminadas", "ultima_practica"],
    ...m.codes.map((c) => [c.code ?? "(sin código)", c.families, c.children, c.practicing, c.active7, c.practices, c.lastPractice]),
  ]);
}
