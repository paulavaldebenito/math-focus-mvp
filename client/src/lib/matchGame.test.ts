import { describe, expect, it } from "vitest";
import { computeResult, generateRound } from "./matchGame.js";

describe("Une con flechas", () => {
  it("calcula cada operación", () => {
    expect(computeResult("+", 2, 3)).toBe(5);
    expect(computeResult("−", 7, 3)).toBe(4);
    expect(computeResult("×", 3, 2)).toBe(6);
  });
  it("genera 4 operaciones distintas, restas sin negativos y todo ≤ 12", () => {
    for (let s = 0; s < 200; s++) {
      const r = generateRound();
      expect(r).toHaveLength(4);
      expect(new Set(r.map((p) => `${p.a}${p.op}${p.b}`)).size).toBe(4);
      for (const p of r) {
        expect(p.result).toBeGreaterThan(0);
        expect(Math.max(p.a + (p.op === "+" ? p.b : 0), p.result)).toBeLessThanOrEqual(12);
      }
    }
  });
});
