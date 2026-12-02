import { describe, expect, it } from "vitest";
import { buildTopicPaths, isTopicStepFor } from "./topicPaths.js";

const skill = (id: string, grade: number, oaCode: string) => ({ id, grade, oaCode, name: id, nameEn: null });
const skills = [
  skill("sr1", 1, "MA01 OA09"),
  skill("sr2", 2, "MA02 OA09"),
  skill("sr3", 3, "MA03 OA06"),
  skill("mul2", 2, "MA02 OA11"),
  skill("mul3", 3, "MA03 OA08"),
  skill("div3", 3, "MA03 OA09"),
  skill("geo", 2, "MA02 OA15"),
  skill("alg", 4, "MA04 OA14"),
  { id: "neg", grade: 6, oaCode: null, name: "Números negativos en la recta", nameEn: "Negative numbers on the number line" },
  { id: "ineq", grade: 6, oaCode: null, name: "Inecuaciones con números negativos", nameEn: "Inequalities with negative numbers" },
];

describe("caminos de reforzamiento por tema", () => {
  it("muestra el camino completo: abiertos los peldaños del curso del niño o anteriores", () => {
    const paths = buildTopicPaths(skills, {}, 2);
    const suma = paths.find((p) => p.key === "suma_resta")!;
    expect(suma.steps.map((s) => s.id)).toEqual(["sr1", "sr2", "sr3"]);
    expect(suma.steps.map((s) => s.status)).toEqual(["available", "available", "upcoming"]);
  });

  it("un tema que el niño aún no toca aparece igual, con su primer peldaño como pronto", () => {
    const division = buildTopicPaths(skills, {}, 2).find((p) => p.key === "division")!;
    expect(division.steps.map((s) => s.id)).toEqual(["div3"]);
    expect(division.steps.map((s) => s.status)).toEqual(["upcoming"]);
    expect(isTopicStepFor({ grade: 3, oaCode: "MA03 OA09" }, 2)).toBe(false);
  });

  it("un niño de 6° ve multiplicación desde el primer peldaño", () => {
    const mul = buildTopicPaths(skills, {}, 6).find((p) => p.key === "multiplicacion")!;
    expect(mul.steps.map((s) => s.id)).toEqual(["mul2", "mul3"]);
  });

  it("geometría y álgebra forman parte del MVP actual", () => {
    const paths = buildTopicPaths(skills, {}, 6);
    expect(paths.find((p) => p.key === "geometria")?.steps.map((s) => s.id)).toContain("geo");
    expect(paths.find((p) => p.key === "algebra")?.steps.map((s) => s.id)).toEqual(["alg", "ineq"]);
    expect(isTopicStepFor({ grade: 2, oaCode: "MA02 OA15" }, 6)).toBe(true);
  });

  it("los contenidos nuevos sin OA se reconocen por curso y nombre exactos", () => {
    const enteros = buildTopicPaths(skills, {}, 6).find((p) => p.key === "enteros")!;
    expect(enteros.steps.map((s) => s.id)).toEqual(["neg"]);
    expect(isTopicStepFor({ grade: 6, oaCode: null, name: "Números negativos en la recta" }, 6)).toBe(true);
    expect(isTopicStepFor({ grade: 6, oaCode: null, name: "Números negativos en la recta" }, 5)).toBe(false);
    expect(isTopicStepFor({ grade: 6, oaCode: null, name: "Otra habilidad" }, 6)).toBe(false);
    expect(buildTopicPaths(skills, {}, 5).find((p) => p.key === "enteros")?.steps[0]?.status).toBe("upcoming");
  });

  it("deja fuera habilidades que no están en ningún camino", () => {
    const other = [skill("other", 2, "MA02 OA99")];
    const ids = buildTopicPaths(other, {}, 6).flatMap((p) => p.steps.map((s) => s.id));
    expect(ids).not.toContain("other");
  });

  it("ningún peldaño abierto queda bloqueado; se completa con 5 aciertos", () => {
    const suma = buildTopicPaths(skills, { sr1: 5, sr2: 4 }, 3).find((p) => p.key === "suma_resta")!;
    expect(suma.steps.map((s) => s.status)).toEqual(["completed", "available", "available"]);
    expect(suma.steps.some((s) => (s as { status: string }).status === "locked")).toBe(false);
  });

  it("solo permite practicar peldaños de su curso o anteriores", () => {
    expect(isTopicStepFor({ grade: 2, oaCode: "MA02 OA11" }, 6)).toBe(true);
    expect(isTopicStepFor({ grade: 3, oaCode: "MA03 OA08" }, 2)).toBe(false);
    expect(isTopicStepFor({ grade: 2, oaCode: "MA02 OA99" }, 6)).toBe(false);
  });
});
