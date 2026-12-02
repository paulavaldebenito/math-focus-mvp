import { describe, expect, it } from "vitest";
import { observationsFor } from "../sessionObservations.js";

const attempt = (id: string, overrides = {}) => ({ id, isCorrect: false, responseTimeMs: 2999, hintsUsed: 0, ...overrides });
describe("Observed practice signals", () => {
  it("records three consecutive incorrect answers under 3 seconds", () => {
    expect(observationsFor([attempt("1"), attempt("2"), attempt("3")])).toEqual([{ code: "respuesta_rapida", sourceKey: "3" }]);
    expect(observationsFor([attempt("1"), attempt("2")])).toEqual([]);
  });
  it("does not count correct answers, missing times or exactly 3 seconds", () => {
    for (const overrides of [{ isCorrect: true }, { responseTimeMs: null }, { responseTimeMs: 3000 }]) {
      expect(observationsFor([attempt("1"), attempt("2", overrides), attempt("3")])).toEqual([]);
    }
  });
  it("records hints in two consecutive questions even when answers are correct", () => {
    expect(observationsFor([attempt("1", { hintsUsed: 1, isCorrect: true }), attempt("2", { hintsUsed: 1, isCorrect: true })]))
      .toEqual([{ code: "solicitud_ayuda_repetida", sourceKey: "2" }]);
  });
  it("does not double count overlapping groups or hints on just one question", () => {
    expect(observationsFor([attempt("1"), attempt("2"), attempt("3"), attempt("4")])).toEqual([]);
    expect(observationsFor([attempt("1", { hintsUsed: 4 }), attempt("2", { responseTimeMs: 5000 })])).toEqual([]);
  });
});