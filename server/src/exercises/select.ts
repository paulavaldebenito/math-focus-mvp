import type { Prisma } from "../generated/prisma/client.js";

/// Proporción objetivo de ejercicios temáticos cuando el pool los tiene. El
/// resto es contenido neutro: siempre hay respaldo y el banco temático no se
/// agota antes que el neutro.
export const THEMED_SHARE = 0.7;

/// Ejercicios que un niño puede recibir: neutros (theme NULL) o de alguno de
/// SUS intereses — nunca de un tema ajeno. Sin intereses, solo neutros.
export function allowedThemeWhere(interests: readonly string[]): Prisma.ExerciseWhereInput {
  return interests.length > 0
    ? { OR: [{ theme: null }, { theme: { in: [...interests] } }] }
    : { theme: null };
}

/// Excluye lo ya intentado y las variantes del mismo problema base. `notIn`
/// sobre una columna nullable descartaría también los NULL, por eso el OR.
export function notAttemptedWhere(
  exerciseIds: readonly string[],
  baseKeys: readonly string[],
): Prisma.ExerciseWhereInput {
  return {
    AND: [
      { id: { notIn: [...exerciseIds] } },
      { OR: [{ baseKey: null }, { baseKey: { notIn: [...baseKeys] } }] },
    ],
  };
}

interface Pickable {
  theme: string | null;
}

/// Elige un ejercicio del pool: con probabilidad `themedShare` uno temático
/// (si el pool tiene) y si no uno neutro; si el cubo elegido está vacío usa
/// el otro. Dentro del cubo temático reparte parejo entre los INTERESES
/// presentes (no entre ejercicios), para que un interés con más variantes no
/// tape a los demás. `rng` es inyectable para pruebas determinísticas.
export function pickExercise<T extends Pickable>(
  pool: readonly T[],
  options: { themedShare?: number; rng?: () => number } = {},
): T | undefined {
  const { themedShare = THEMED_SHARE, rng = Math.random } = options;
  const themed = pool.filter((e) => e.theme !== null);
  const neutral = pool.filter((e) => e.theme === null);
  if (themed.length === 0 && neutral.length === 0) return undefined;

  const pickUniform = <U>(items: readonly U[]): U => items[Math.min(items.length - 1, Math.floor(rng() * items.length))]!;

  const useThemed = themed.length > 0 && (neutral.length === 0 || rng() < themedShare);
  if (!useThemed) return pickUniform(neutral);

  const byTheme = new Map<string, T[]>();
  for (const e of themed) {
    const list = byTheme.get(e.theme!) ?? [];
    list.push(e);
    byTheme.set(e.theme!, list);
  }
  const groups = [...byTheme.values()];
  return pickUniform(pickUniform(groups));
}

/** Clave de un problema: el ejercicio base y sus variantes temáticas son el mismo problema. */
export function problemKey(e: { id: string; baseKey: string | null }): string {
  return e.baseKey ?? e.id;
}

/**
 * Sin repetir entre días (specs/031): de un pool ya acotado a la habilidad y al nivel, prefiere los
 * problemas que el niño nunca vio. Si ya vio todos, deja solo los que vio hace más tiempo (nunca uno de
 * ayer si hay uno más antiguo). `lastSeen`: problemKey → última vez que lo respondió.
 */
export function preferUnseen<T extends { id: string; baseKey: string | null }>(
  pool: readonly T[],
  lastSeen: ReadonlyMap<string, Date>,
): T[] {
  const unseen = pool.filter((e) => !lastSeen.has(problemKey(e)));
  if (unseen.length > 0 || pool.length === 0) return unseen.length > 0 ? unseen : [...pool];
  const oldest = Math.min(...pool.map((e) => lastSeen.get(problemKey(e))!.getTime()));
  // Mismo día que el más antiguo: así hay variedad entre los igual de antiguos.
  const DAY = 24 * 60 * 60 * 1000;
  return pool.filter((e) => lastSeen.get(problemKey(e))!.getTime() < oldest + DAY);
}

/// Esquemas que solo repiten el enunciado en cajas (specs/036): no cuentan como dibujo que ayude.
const SCHEMA_IMAGE_KINDS = new Set(["part_whole", "sharing", "repeated_quantity", "components"]);

/// Trae un dibujo que ayuda a pensar: emojis, saltos en la recta, fracciones o una imagen del banco visual.
export function hasHelpfulVisual(ex: { visual: unknown; image: unknown }): boolean {
  if (ex.visual) return true;
  const kind = (ex.image as { kind?: string } | null)?.kind;
  return !!ex.image && !SCHEMA_IMAGE_KINDS.has(kind ?? "");
}

/// Trae un dibujo con emojis (specs/040): sumas y restas, saltos, grupos, bloques, porcentajes, fracciones o
/// el pictograma de emojis. Las fracciones 3D y las imágenes PNG del banco no cuentan como emojis.
export function hasEmojiVisual(ex: { visual: unknown; image: unknown }): boolean {
  const kind = (ex.visual as { kind?: string } | null)?.kind;
  if (kind && kind !== "fracciones3d") return true;
  return (ex.image as { source?: string } | null)?.source === "emoji_pictograph";
}
