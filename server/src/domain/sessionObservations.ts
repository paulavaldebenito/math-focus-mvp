/** Observable practice patterns, never clinical diagnoses or mathematical errors. */
export interface ObservationAttempt {
  id: string;
  isCorrect: boolean;
  responseTimeMs: number | null;
  hintsUsed: number;
}

export function observationsFor(history: ObservationAttempt[]) {
  const latest = history.at(-1);
  if (!latest) return [];
  const observations: Array<{ code: string; sourceKey: string }> = [];
  let fastWrong = 0;
  let hinted = 0;
  for (const attempt of [...history].reverse()) {
    if (attempt.isCorrect || attempt.responseTimeMs === null || attempt.responseTimeMs >= 3000) break;
    fastWrong++;
  }
  for (const attempt of [...history].reverse()) {
    if (attempt.hintsUsed < 1) break;
    hinted++;
  }
  // Non-overlapping groups: one observation per three fast wrong answers / two hinted questions.
  if (fastWrong > 0 && fastWrong % 3 === 0) observations.push({ code: "respuesta_rapida", sourceKey: latest.id });
  if (hinted > 0 && hinted % 2 === 0) observations.push({ code: "solicitud_ayuda_repetida", sourceKey: latest.id });
  return observations;
}