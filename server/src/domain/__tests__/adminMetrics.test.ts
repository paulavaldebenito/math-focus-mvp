import { describe, expect, it } from "vitest";
import { addDays, buildMetrics, childrenCsv, codesCsv, dailyCsv, toCsv, type MetricsInput } from "../adminMetrics.js";

const TODAY = "2026-12-10";
const input: MetricsInput = {
  families: 2,
  children: [
    { id: "c1", grade: 3, createdAt: new Date("2026-12-01T12:00:00Z"), code: "beacereceda", familyId: "f1" },
    { id: "c2", grade: 5, createdAt: new Date("2026-12-02T12:00:00Z"), code: "beacereceda", familyId: "f1" },
    { id: "c3", grade: 1, createdAt: new Date("2026-12-03T12:00:00Z"), code: null, familyId: "f2" },
  ],
  sessions: [
    { childId: "c1", day: "2026-12-01", kind: "ubicacion", started: 1, ended: 1 },
    { childId: "c1", day: "2026-12-01", kind: "practica", started: 2, ended: 2 },
    { childId: "c1", day: "2026-12-09", kind: "practica", started: 1, ended: 1 },
    { childId: "c2", day: "2026-12-02", kind: "practica", started: 1, ended: 0 },
    { childId: "x", day: "2026-12-09", kind: "practica", started: 9, ended: 9 }, // niño excluido (cuenta de prueba)
  ],
  attempts: [
    { childId: "c1", day: "2026-12-01", mode: "botones", answers: 10, correct: 7 },
    { childId: "c1", day: "2026-12-09", mode: "globos", answers: 6, correct: 6 },
    { childId: "c2", day: "2026-12-02", mode: "botones", answers: 2, correct: 0 },
    { childId: "x", day: "2026-12-09", mode: "globos", answers: 50, correct: 0 },
  ],
};

describe("Panel Eureka: métricas agregadas (specs/037)", () => {
  it("resumen: activos, vuelven, inactivos y aciertos; ignora niños fuera de la lista", () => {
    const m = buildMetrics(input, TODAY);
    expect(m.summary).toMatchObject({
      families: 2,
      children: 3,
      diagnosticsDone: 1,
      childrenPracticed: 2,
      active7: 1,
      active30: 2,
      returned: 1,
      inactive: 1,
      practices: 3,
      answers: 18,
      accuracy: 72,
      avgPracticeDays: 1.5,
    });
  });
  it("día a día incluye los días sin uso", () => {
    const m = buildMetrics(input, TODAY, 10);
    expect(m.daily).toHaveLength(10);
    expect(m.daily[0]!.day).toBe("2026-12-01");
    expect(m.daily.find((d) => d.day === "2026-12-05")).toMatchObject({ activeChildren: 0, answers: 0, accuracy: null });
    expect(m.daily.find((d) => d.day === "2026-12-09")).toMatchObject({ activeChildren: 1, practices: 1, answers: 6, accuracy: 100 });
  });
  it("por código y por forma de responder", () => {
    const m = buildMetrics(input, TODAY);
    expect(m.codes[0]).toEqual({ code: "BEACERECEDA", families: 1, children: 2, practicing: 2, active7: 1, practices: 3, lastPractice: "2026-12-09" });
    expect(m.codes[1]).toMatchObject({ code: null, children: 1, practicing: 0 });
    expect(m.answerModes).toEqual([
      { mode: "botones", answers: 12, accuracy: 58 },
      { mode: "globos", answers: 6, accuracy: 100 },
    ]);
  });
  it("las descargas no traen nombres ni ids, y cubren todo el historial", () => {
    const ninos = childrenCsv(input);
    expect(ninos.startsWith("﻿nino;curso")).toBe(true);
    expect(ninos).toContain("Niño 1;3°;BEACERECEDA;2026-12-01;sí;2;3;16;81;2026-12-01;2026-12-09");
    expect(ninos).not.toContain("c1");
    const diario = dailyCsv(input, TODAY).trim().split("\r\n");
    expect(diario).toHaveLength(1 + 10);
    expect(codesCsv(input, TODAY)).toContain("(sin código)");
  });
  it("CSV: separa con ; y neutraliza fórmulas", () => {
    expect(toCsv([["=1+1", "a;b", 3, null]])).toBe("﻿'=1+1;\"a;b\";3;\r\n");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });
});
