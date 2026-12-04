import { afterEach, describe, expect, it } from "vitest";
import { clearPlacement, clearPractice, readPlacement, readPractice, savePlacement, savePractice } from "./progressMemory.js";

const exercise = { id: "e1", prompt: "¿Cuánto es 2 + 3?", options: [{ id: "o1", label: "5" }] } as never;

describe("progressMemory: retomar la pregunta al recargar", () => {
  afterEach(() => sessionStorage.clear());

  it("el diagnóstico guarda la sesión y la pregunta pendiente, y se borra al terminar", () => {
    savePlacement("c1", { sessionId: "s1", exercise, answered: 3, max: 12 });
    expect(readPlacement("c1")).toMatchObject({ sessionId: "s1", answered: 3, max: 12 });
    expect(readPlacement("otro")).toBeNull();
    clearPlacement("c1");
    expect(readPlacement("c1")).toBeNull();
  });

  it("la práctica solo se retoma en el mismo tema", () => {
    savePractice("c1", { skillId: "k1", sessionId: "s1", exercise, answered: false, answeredCount: 2, level: 2, starsThisSession: 1, correctThisSession: 1, streak: 1, climbResults: [], usedPauseKeys: [] });
    expect(readPractice("c1", "k1")).toMatchObject({ sessionId: "s1", answeredCount: 2 });
    expect(readPractice("c1", "k2")).toBeNull();
    clearPractice("c1");
    expect(readPractice("c1", "k1")).toBeNull();
  });

  it("nunca guarda la respuesta correcta", () => {
    savePlacement("c1", { sessionId: "s1", exercise, answered: 0, max: 12 });
    expect(sessionStorage.getItem("eureka.placement.c1")).not.toContain("isCorrect");
  });
});
