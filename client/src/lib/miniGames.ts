/**
 * Juegos cortitos para la mitad de la práctica: balanza, pirámide numérica y sudoku 4×4.
 * Cada ronda dura menos de un minuto y siempre tiene una sola respuesta correcta.
 */
export type MiniGameKind = "balanza" | "piramide" | "sudoku" | "giros";
export const MINI_GAMES: readonly MiniGameKind[] = ["balanza", "piramide", "sudoku", "giros"];

type Rng = () => number;
const int = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));

function options(answer: number, rng: Rng, min = 0): number[] {
  const set = new Set<number>([answer]);
  for (const d of [1, -1, 2, -2, 3, 10, -3]) {
    if (set.size >= 4) break;
    if (answer + d >= min) set.add(answer + d);
  }
  return [...set].sort(() => rng() - 0.5);
}

/** Balanza: a + b a un lado, c + ? al otro. ? = a + b − c. */
export interface Balance { left: [number, number]; right: number; answer: number; options: number[] }
export function makeBalance(rng: Rng = Math.random): Balance {
  const a = int(rng, 1, 9), b = int(rng, 1, 9);
  const right = int(rng, 1, a + b - 1);
  const answer = a + b - right;
  return { left: [a, b], right, answer, options: options(answer, rng, 1) };
}

/** Pirámide: cada bloque es la suma de los dos de abajo. Falta uno. */
export interface Pyramid { rows: number[][]; hidden: [number, number]; answer: number; options: number[] }
export function makePyramid(rng: Rng = Math.random): Pyramid {
  const base = [int(rng, 1, 6), int(rng, 1, 6), int(rng, 1, 6)];
  const mid = [base[0]! + base[1]!, base[1]! + base[2]!];
  const rows = [[mid[0]! + mid[1]!], mid, base];
  const spots: [number, number][] = [[0, 0], [1, 0], [1, 1]];
  const hidden = spots[int(rng, 0, spots.length - 1)]!;
  const answer = rows[hidden[0]]![hidden[1]]!;
  return { rows, hidden, answer, options: options(answer, rng, 1) };
}

/** Sudoku 4×4: cada fila, columna y cuadro de 2×2 tiene 1, 2, 3 y 4. Faltan 4 casillas. */
export interface Sudoku { solution: number[][]; blanks: [number, number][] }
export function makeSudoku(rng: Rng = Math.random): Sudoku {
  const base = [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]];
  const perm = [1, 2, 3, 4].sort(() => rng() - 0.5);
  const solution = base.map((r) => r.map((v) => perm[v - 1]!));
  const cells: [number, number][] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) cells.push([r, c]);
  cells.sort(() => rng() - 0.5);
  return { solution, blanks: cells.slice(0, 4) };
}

export function isValidSudoku(grid: number[][]): boolean {
  const ok = (xs: number[]) => [...xs].sort().join() === "1,2,3,4";
  for (let i = 0; i < 4; i++) {
    if (!ok(grid[i]!) || !ok(grid.map((r) => r[i]!))) return false;
  }
  for (const r of [0, 2]) for (const c of [0, 2]) {
    if (!ok([grid[r]![c]!, grid[r]![c + 1]!, grid[r + 1]![c]!, grid[r + 1]![c + 1]!])) return false;
  }
  return true;
}

/**
 * Giros (documento de Paula, dic 2026): una ruleta de estaciones (4 partes de 90°)
 * o de días (7 partes). La flecha parte en una casilla y gira `turn` partes en
 * sentido horario; la respuesta es la casilla donde queda.
 */
export type SpinWheel = "estaciones" | "dias";
export const SPIN_SECTORS: Record<SpinWheel, number> = { estaciones: 4, dias: 7 };
export interface Spin { wheel: SpinWheel; start: number; turn: number; answer: number; options: number[] }
export function makeSpin(rng: Rng = Math.random): Spin {
  const wheel: SpinWheel = rng() < 0.5 ? "estaciones" : "dias";
  const n = SPIN_SECTORS[wheel];
  const start = int(rng, 0, n - 1);
  const turn = wheel === "estaciones" ? int(rng, 1, 4) : int(rng, 1, 7);
  const answer = (start + turn) % n;
  const set = new Set<number>([answer]);
  for (let d = 1; set.size < 4; d++) set.add((answer + d) % n);
  return { wheel, start, turn, answer, options: [...set].sort(() => rng() - 0.5) };
}
