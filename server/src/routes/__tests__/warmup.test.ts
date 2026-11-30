import { describe, expect, it } from "vitest";
import { warmupLevel } from "../sessions.js";
import { placementDifficulty } from "../initialAssessment.js";

describe("inicio más fácil (decisión 2026-11-30)", () => {
  it("la primera pregunta de la práctica baja un nivel, nunca bajo 1", () => {
    expect(warmupLevel(3, 0)).toBe(2);
    expect(warmupLevel(1, 0)).toBe(1);
  });
  it("desde la segunda pregunta vuelve al nivel del niño", () => {
    expect(warmupLevel(3, 1)).toBe(3);
  });
  it("el diagnóstico parte con 2 preguntas fáciles y luego dificultad media", () => {
    expect(placementDifficulty(0)).toBe(1);
    expect(placementDifficulty(1)).toBe(1);
    expect(placementDifficulty(2)).toBe(2);
  });
});
