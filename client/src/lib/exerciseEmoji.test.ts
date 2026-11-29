import { describe, expect, it } from "vitest";
import { exerciseEmoji } from "./exerciseEmoji.js";

describe("exerciseEmoji", () => {
  it("devuelve el objeto definido por el enunciado", () => {
    expect(exerciseEmoji({ kind: "grupos", unknown: "total", groups: 3, each: 4, emoji: "✏️", container: "📦" })).toBe("✏️");
  });

  it("no inventa un objeto cuando el ejercicio no tiene uno único", () => {
    expect(exerciseEmoji({ kind: "porcentaje", percent: 25, cells: 4, total: 100, money: false })).toBeNull();
    expect(exerciseEmoji(null)).toBeNull();
  });
});
