/**
 * Métrica de éxito de las pausas (decisión de producto): una pausa funcionó
 * si el niño acierta más en las preguntas que siguen a la pausa que en las
 * que la precedieron, dentro de la misma sesión. Función pura: recibe filas
 * ya leídas de la base y no adivina nada que no esté medido.
 */
export interface PauseRow {
  sessionId: string;
  kind: string;
  exerciseKey: string | null;
  accepted: boolean;
  offeredAt: Date;
}
export interface AttemptRow {
  sessionId: string;
  isCorrect: boolean;
  createdAt: Date;
}
export interface PauseEffectSummary {
  key: string;
  kind: string;
  taken: number;
  /** Pausas con al menos una respuesta antes y una después en su sesión. */
  measured: number;
  /** Precisión media (0-1) antes y después; null si no hay medidas. */
  before: number | null;
  after: number | null;
  /** after - before, en puntos (−1 a 1); null si no hay medidas. */
  lift: number | null;
  /** Pausas medidas donde la precisión subió. */
  improved: number;
}

/** Cuántas respuestas antes y después de la pausa se comparan. */
export const PAUSE_WINDOW = 3;

const rate = (xs: AttemptRow[]) => xs.filter((a) => a.isCorrect).length / xs.length;

export function summarizePauseEffects(pauses: PauseRow[], attempts: AttemptRow[], window = PAUSE_WINDOW) {
  const bySession = new Map<string, AttemptRow[]>();
  for (const a of attempts) {
    const list = bySession.get(a.sessionId) ?? [];
    list.push(a);
    bySession.set(a.sessionId, list);
  }
  for (const list of bySession.values()) list.sort((x, y) => x.createdAt.getTime() - y.createdAt.getTime());

  const acc = new Map<string, { kind: string; taken: number; deltas: { b: number; a: number }[] }>();
  for (const p of pauses) {
    if (!p.accepted || !p.exerciseKey) continue;
    const entry = acc.get(p.exerciseKey) ?? { kind: p.kind, taken: 0, deltas: [] };
    entry.taken += 1;
    const list = bySession.get(p.sessionId) ?? [];
    const t = p.offeredAt.getTime();
    const before = list.filter((a) => a.createdAt.getTime() < t).slice(-window);
    const after = list.filter((a) => a.createdAt.getTime() >= t).slice(0, window);
    if (before.length > 0 && after.length > 0) entry.deltas.push({ b: rate(before), a: rate(after) });
    acc.set(p.exerciseKey, entry);
  }

  const out: PauseEffectSummary[] = [];
  for (const [key, e] of acc) {
    const n = e.deltas.length;
    const before = n ? e.deltas.reduce((s, d) => s + d.b, 0) / n : null;
    const after = n ? e.deltas.reduce((s, d) => s + d.a, 0) / n : null;
    out.push({
      key,
      kind: e.kind,
      taken: e.taken,
      measured: n,
      before,
      after,
      lift: before !== null && after !== null ? after - before : null,
      improved: e.deltas.filter((d) => d.a > d.b).length,
    });
  }
  return out.sort((x, y) => (y.lift ?? -2) - (x.lift ?? -2) || y.taken - x.taken);
}

/** Resumen global para la familia: todas las pausas medidas juntas. */
export function overallPauseEffect(items: PauseEffectSummary[]) {
  const measured = items.reduce((s, i) => s + i.measured, 0);
  if (!measured) return { measured: 0, before: null, after: null, lift: null, improved: 0 };
  const w = (f: (i: PauseEffectSummary) => number | null) =>
    items.reduce((s, i) => s + (f(i) ?? 0) * i.measured, 0) / measured;
  const before = w((i) => i.before);
  const after = w((i) => i.after);
  return { measured, before, after, lift: after - before, improved: items.reduce((s, i) => s + i.improved, 0) };
}
