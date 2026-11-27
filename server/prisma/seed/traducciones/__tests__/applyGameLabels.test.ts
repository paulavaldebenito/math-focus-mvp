import { describe, expect, it } from "vitest";
import { loadGameLabels } from "../applyGameLabels.js";

describe("alternativas_juego.json", () => {
  const data = loadGameLabels();

  it("cada versión corta respeta el máximo de caracteres y cambia algo", () => {
    expect(data.maxCaracteres).toBe(14);
    expect(data.acortadas.length).toBeGreaterThan(0);
    for (const g of data.acortadas) {
      expect(g.gameLabel !== null || g.gameLabelEn !== null, g.optionId).toBe(true);
      for (const v of [g.gameLabel, g.gameLabelEn]) {
        if (v === null) continue;
        expect(v.trim(), g.optionId).toBe(v);
        expect(v.length, `${g.optionId}: ${v}`).toBeGreaterThan(0);
        expect(v.length, `${g.optionId}: ${v}`).toBeLessThanOrEqual(data.maxCaracteres);
      }
    }
  });

  it("una entrada por alternativa y sin versiones cortas repetidas dentro de un ejercicio", () => {
    expect(new Set(data.acortadas.map((g) => g.optionId)).size).toBe(data.acortadas.length);
    const byExercise = new Map<string, string[]>();
    for (const g of data.acortadas) {
      if (g.gameLabel === null) continue;
      byExercise.set(g.exerciseId, [...(byExercise.get(g.exerciseId) ?? []), g.gameLabel]);
    }
    for (const [id, labels] of byExercise) expect(new Set(labels).size, id).toBe(labels.length);
  });

  it("un ejercicio sin juego no tiene versiones cortas, y cada uno explica por qué", () => {
    const shortened = new Set(data.acortadas.map((g) => g.exerciseId));
    for (const s of data.sinJuego) {
      expect(shortened.has(s.exerciseId), s.exerciseId).toBe(false);
      expect(s.motivo.trim(), s.exerciseId).not.toBe("");
    }
  });
});
