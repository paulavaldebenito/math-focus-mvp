/**
 * Puntaje de una práctica terminada y tabla de campeones del propio niño (specs/035).
 *
 * Funciones puras. El puntaje lo calcula el servidor con los intentos guardados, así que no se puede
 * inventar desde el navegador. Nunca resta: equivocarse da 0 en esa pregunta, no quita lo ganado.
 */

export interface ScoredAttempt {
  isCorrect: boolean;
  hintsUsed: number;
  attemptNumber: number;
  isSpotError: boolean;
}

export const POINTS_CORRECT = 100;
/// Extra por resolverla sin pistas.
export const POINTS_NO_HINT = 50;
/// Combo: cada acierto seguido suma 25 más que el anterior (25, 50, 75…), hasta 100.
export const COMBO_STEP = 25;
export const COMBO_MAX = 100;
/// Acertar en el segundo intento también vale, pero menos y corta el combo.
export const POINTS_RETRY = 40;
export const TABLE_SIZE = 5;
export const NAME_MAX = 12;

export function sessionPoints(attempts: readonly ScoredAttempt[]): number {
  let points = 0;
  let streak = 0;
  for (const a of attempts) {
    if (!a.isCorrect) {
      streak = 0;
      continue;
    }
    if (a.attemptNumber > 1) {
      points += POINTS_RETRY;
      streak = 0;
      continue;
    }
    points += POINTS_CORRECT;
    if (a.hintsUsed === 0) points += POINTS_NO_HINT;
    points += Math.min(COMBO_STEP * streak, COMBO_MAX);
    streak += 1;
  }
  return points;
}

export interface TableRow {
  id: string;
  points: number;
  name: string | null;
  createdAt: Date;
}

/// Orden de la tabla: más puntos primero; en empate, el más antiguo (quien llegó primero conserva el lugar).
export function rankRows<T extends TableRow>(rows: readonly T[]): T[] {
  return [...rows].sort((a, b) => b.points - a.points || a.createdAt.getTime() - b.createdAt.getTime() || a.id.localeCompare(b.id));
}

/**
 * Normaliza el nombre de campeón: mayúsculas estilo arcade, solo letras (con tildes y ñ), números y
 * espacios simples, hasta 12. Devuelve null si no queda nada válido.
 */
export function cleanChampionName(raw: string): string | null {
  const cleaned = raw
    .normalize("NFC")
    .replace(/[^\p{L}\p{N} ]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLocaleUpperCase("es-CL")
    .slice(0, NAME_MAX)
    .trim();
  return cleaned.length > 0 ? cleaned : null;
}
