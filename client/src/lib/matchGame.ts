// «Une con flechas»: cada operación se une con el dibujo que la representa. Los dibujos se generan
// desde los mismos operandos (nunca desde texto), así operación y dibujo siempre coinciden.
export type MatchOp = "+" | "−" | "×";
export interface MatchPair { id: string; op: MatchOp; a: number; b: number; result: number; object: string }

const OBJECTS = ["🍎", "🍪", "🥕", "🥚"];

export function computeResult(op: MatchOp, a: number, b: number): number {
  return op === "+" ? a + b : op === "−" ? a - b : a * b;
}

function int(rand: () => number, min: number, max: number) {
  return min + Math.floor(rand() * (max - min + 1));
}

/** Cuatro parejas distintas (suma, resta, multiplicación, y otra suma o resta), todas ≤ 12 objetos. */
export function generateRound(rand: () => number = Math.random): MatchPair[] {
  const ops: MatchOp[] = ["+", "−", "×", rand() < 0.5 ? "+" : "−"];
  const seen = new Set<string>();
  const pairs: MatchPair[] = [];
  ops.forEach((op, i) => {
    for (;;) {
      let a: number, b: number;
      if (op === "+") { a = int(rand, 1, 6); b = int(rand, 1, 6); }
      else if (op === "−") { a = int(rand, 3, 10); b = int(rand, 1, a - 1); }
      else { a = int(rand, 2, 4); b = int(rand, 2, 3); }
      const key = `${a}${op}${b}`;
      if (seen.has(key)) continue;
      seen.add(key);
      pairs.push({ id: `p${i}`, op, a, b, result: computeResult(op, a, b), object: OBJECTS[i % OBJECTS.length]! });
      break;
    }
  });
  return pairs;
}

export function shuffled<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j]!, out[i]!]; }
  return out;
}

export const MATCH_RECORD_KEY = "mathfocus.matchRecord";
