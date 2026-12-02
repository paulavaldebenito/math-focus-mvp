// «Atrapa tablas» (specs/037): práctica de tablas de multiplicar en formato arcade.
// Toda la lógica es pura y determinista con `rand` inyectado, para poder probarla.
// El récord y las estadísticas son SIEMPRE del propio niño: nunca se comparan con otros.

export type TableChoice = number | "mezcladas";

export interface TablesQuestion {
  /** Factor que se mantiene fijo durante la ronda (null si son mezcladas). */
  table: number | null;
  a: number;
  b: number;
  answer: number;
  /** Cuatro productos posibles, en orden de aparición. Incluye `answer`. */
  options: number[];
}

export const TABLE_NUMBERS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
/** Las tablas se practican del ×1 al ×12, como en el cuaderno. */
export const TABLE_MIN = 1;
export const TABLE_MAX = 12;
export const ROUND_LENGTH = 10;

export const TABLES_RECORD_KEY = "mathfocus.tablesRecord";
export const TABLES_STATS_KEY = "mathfocus.tablesStats";
export const TABLES_CHOICE_KEY = "mathfocus.tablesChoice";

/** Estadísticas por tabla: aciertos y intentos, del propio niño. */
export type TablesStats = Record<string, { right: number; attempts: number }>;

function int(rand: () => number, min: number, max: number) {
  return min + Math.floor(rand() * (max - min + 1));
}

export function shuffled<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Los doce hechos de una tabla, con el factor fijo primero (2×1 … 2×12). */
export function tableFacts(table: number): { a: number; b: number }[] {
  return Array.from({ length: TABLE_MAX }, (_, i) => ({ a: table, b: i + 1 }));
}

/**
 * Cuatro productos plausibles para `a × b`. Los distractores salen de errores reales de tabla:
 * sumarle/restarle un grupo, confundirse de factor o saltarse un paso. Nunca se repite la respuesta.
 */
export function distractorsFor(a: number, b: number, answer: number, rand: () => number = Math.random): number[] {
  const near = new Set<number>();
  for (const delta of [a, -a, b, -b, 1, -1, a + b, -(a + b)]) {
    const v = answer + delta;
    if (v > 0 && v !== answer) near.add(v);
  }
  // Producto de otra combinación de los mismos factores (confundirse de fila).
  for (const other of [b - 1, b + 1, a - 1, a + 1]) {
    if (other >= 1) {
      const v = other === b - 1 || other === b + 1 ? a * other : other * b;
      if (v > 0 && v !== answer) near.add(v);
    }
  }
  const pool = [...near].sort(() => (rand() < 0.5 ? -1 : 1));
  const picked: number[] = [];
  for (const v of pool) {
    if (picked.length === 3) break;
    if (!picked.includes(v)) picked.push(v);
  }
  while (picked.length < 3) {
    const v = int(rand, Math.max(2, answer - 12), answer + 12);
    if (v !== answer && !picked.includes(v)) picked.push(v);
  }
  return picked;
}

/** Una pregunta suelta: factor fijo (o mezcladas) con cuatro productos posibles. */
export function makeQuestion(table: number | null, rand: () => number = Math.random): TablesQuestion {
  const a = table ?? TABLE_NUMBERS[int(rand, 0, TABLE_NUMBERS.length - 1)]!;
  const b = int(rand, TABLE_MIN, TABLE_MAX);
  const answer = a * b;
  return { table, a, b, answer, options: shuffled([answer, ...distractorsFor(a, b, answer, rand)], rand) };
}

/**
 * Ronda de `length` hechos distintos de una tabla (o de tablas mezcladas), con la fila 1×
 * incluida solo si la ronda es larga. Se devuelve en el orden en que se mostrará.
 */
export function makeRound(table: number | null, length = ROUND_LENGTH, rand: () => number = Math.random): TablesQuestion[] {
  let facts: { a: number; b: number }[];
  if (table) {
    facts = shuffled(tableFacts(table), rand).slice(0, Math.min(length, TABLE_MAX));
  } else {
    facts = [];
    const seen = new Set<string>();
    while (facts.length < length) {
      const a = TABLE_NUMBERS[int(rand, 0, TABLE_NUMBERS.length - 1)]!;
      const b = int(rand, TABLE_MIN, TABLE_MAX);
      const key = `${a}x${b}`;
      if (seen.has(key)) continue;
      seen.add(key);
      facts.push({ a, b });
    }
  }
  return facts.map((f) => {
    const answer = f.a * f.b;
    return {
      table,
      a: f.a,
      b: f.b,
      answer,
      options: shuffled([answer, ...distractorsFor(f.a, f.b, answer, rand)], rand),
    };
  });
}

/** Suma un intento en la estadística de la tabla correspondiente. Devuelve el nuevo objeto. */
export function recordAttempt(stats: TablesStats, table: number | null, correct: boolean): TablesStats {
  const key = table === null ? "mezcladas" : String(table);
  const prev = stats[key] ?? { right: 0, attempts: 0 };
  return {
    ...stats,
    [key]: { right: prev.right + (correct ? 1 : 0), attempts: prev.attempts + 1 },
  };
}

/**
 * La tabla que más le cuesta: la de menor proporción de aciertos con al menos un intento.
 * Con `need = 4` intentos mínimos evita recomendar algo por una sola equivocación al azar.
 */
export function weakestTable(stats: TablesStats, need = 4): number | null {
  let worst: number | null = null;
  let worstRate = 1.01;
  for (const n of TABLE_NUMBERS) {
    const s = stats[String(n)];
    if (!s || s.attempts < need) continue;
    const rate = s.right / s.attempts;
    if (rate < worstRate) {
      worstRate = rate;
      worst = n;
    }
  }
  return worst;
}

/** Etiqueta corta de la ronda, para el marcador: «Tabla del 7» o «Mezcladas». */
export function roundLabel(table: number | null, lang: "es" | "en"): string {
  if (table === null) return lang === "es" ? "Mezcladas" : "Mixed";
  return lang === "es" ? `Tabla del ${table}` : `Times ${table}`;
}
