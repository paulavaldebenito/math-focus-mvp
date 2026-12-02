import { describe, expect, it } from "vitest";
import {
  distractorsFor,
  makeQuestion,
  makeRound,
  recordAttempt,
  roundLabel,
  tableFacts,
  weakestTable,
  type TablesStats,
} from "./tablesGame.js";

describe("Atrapa tablas", () => {
  it("una tabla tiene los doce hechos, del 1 al 12", () => {
    const facts = tableFacts(7);
    expect(facts).toHaveLength(12);
    expect(facts[0]).toEqual({ a: 7, b: 1 });
    expect(facts[11]).toEqual({ a: 7, b: 12 });
  });

  it("la ronda de una tabla mantiene el factor, no repite fila y el producto es correcto", () => {
    for (let seed = 0; seed < 60; seed++) {
      const round = makeRound(7, 10);
      expect(round).toHaveLength(10);
      const rows = new Set<number>();
      for (const q of round) {
        expect(q.a).toBe(7);
        expect(q.b).toBeGreaterThanOrEqual(1);
        expect(q.b).toBeLessThanOrEqual(12);
        expect(q.answer).toBe(7 * q.b);
        expect(q.options).toHaveLength(4);
        expect(q.options.filter((o) => o === q.answer)).toHaveLength(1);
        expect(new Set(q.options).size).toBe(4);
        rows.add(q.b);
      }
      expect(rows.size).toBe(10);
    }
  });

  it("la ronda mezclada no repite hecho y usa factores de 2 a 12", () => {
    for (let seed = 0; seed < 60; seed++) {
      const round = makeRound(null, 10);
      expect(round).toHaveLength(10);
      const keys = new Set<string>();
      for (const q of round) {
        expect(q.table).toBeNull();
        expect(q.a).toBeGreaterThanOrEqual(2);
        expect(q.a).toBeLessThanOrEqual(12);
        expect(q.b).toBeGreaterThanOrEqual(1);
        expect(q.b).toBeLessThanOrEqual(12);
        expect(q.answer).toBe(q.a * q.b);
        keys.add(`${q.a}x${q.b}`);
      }
      expect(keys.size).toBe(10);
    }
  });

  it("los distractores son tres, distintos, positivos y nunca la respuesta", () => {
    for (let seed = 0; seed < 200; seed++) {
      const q = makeQuestion(6);
      const d = distractorsFor(q.a, q.b, q.answer);
      expect(d).toHaveLength(3);
      expect(new Set(d).size).toBe(3);
      for (const v of d) {
        expect(v).toBeGreaterThan(0);
        expect(v).not.toBe(q.answer);
      }
    }
  });

  it("anota el intento en la tabla correspondiente y en mezcladas", () => {
    const empty: TablesStats = {};
    const one = recordAttempt(empty, 7, true);
    expect(one["7"]).toEqual({ right: 1, attempts: 1 });
    const two = recordAttempt(one, 7, false);
    expect(two["7"]).toEqual({ right: 1, attempts: 2 });
    const mixed = recordAttempt(two, null, true);
    expect(mixed["mezcladas"]).toEqual({ right: 1, attempts: 1 });
    // No muta el objeto anterior.
    expect(one["7"]).toEqual({ right: 1, attempts: 1 });
  });

  it("sugiere la tabla más flaca solo con cuatro intentos o más", () => {
    const stats: TablesStats = {
      "7": { right: 1, attempts: 4 },
      "8": { right: 3, attempts: 4 },
      "9": { right: 0, attempts: 3 },
    };
    expect(weakestTable(stats)).toBe(7);
    // Sin suficientes intentos de 7, la sugerida es 9 (0 de 3) recién cuando llega a 4.
    expect(weakestTable({ "8": { right: 3, attempts: 4 }, "9": { right: 0, attempts: 3 } })).toBe(8);
    expect(weakestTable({ "9": { right: 0, attempts: 3 } })).toBeNull();
  });

  it("nombra la ronda en los dos idiomas", () => {
    expect(roundLabel(7, "es")).toBe("Tabla del 7");
    expect(roundLabel(7, "en")).toBe("Times 7");
    expect(roundLabel(null, "es")).toBe("Mezcladas");
    expect(roundLabel(null, "en")).toBe("Mixed");
  });
});
