import { describe, expect, it } from "vitest";
import { diagnosisChip, diagnosisTopic } from "./diagnosisChips";

describe("¿Qué crees que le pasó?: alternativas del mismo tema", () => {
  it("en geometría (cubo con cara de círculo) no habla de operaciones", () => {
    const topic = diagnosisTopic({ prompt: "Un dado tiene forma de cubo. ¿Qué figura 2D ves en cada una de sus caras?" });
    expect(topic).toBe("geometry");
    expect(diagnosisChip("es", "E1_OP", topic)).toBe("Confundió una figura con otra");
  });
  it("el tema del mapa manda sobre el enunciado", () => {
    expect(diagnosisTopic({ skillName: "Fracciones", prompt: "Un cubo..." })).toBe("fractions");
  });
  it("sumas y restas mantienen los textos de siempre", () => {
    const topic = diagnosisTopic({ prompt: "Tenías 8 manzanas y comiste 3. ¿Cuántas quedan?" });
    expect(topic).toBe("numbers");
    expect(diagnosisChip("es", "E1_OP", topic)).toBe("Se confundió de operación");
  });
});
