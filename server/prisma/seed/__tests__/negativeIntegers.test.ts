import { describe, expect, it } from "vitest";
import { negativeInequalityBlock, negativeIntegerBlock } from "../negativeIntegers.js";

const ids = new Proxy({}, { get: (_target, code) => String(code) }) as Record<string, string>;

describe("Banco nuevo de números negativos", () => {
  it("3 + (−5) = −2 con operandos y límites explícitos para la recta", () => {
    const exercise = negativeIntegerBlock(ids).exercises[0]!;
    expect(exercise.prompt).toBe("¿Cuánto es 3 + (−5)?");
    expect(exercise.visual).toEqual({ kind: "enteros", left: 3, right: -5, op: "add", min: -10, max: 10, tick: 2 });
    expect(exercise.options.find((option) => option.isCorrect)?.label).toBe("−2");
  });

  it("5 − (−2) = 7 y la pista enseña el cambio de dirección", () => {
    const exercise = negativeIntegerBlock(ids).exercises[3]!;
    expect(exercise.options.find((option) => option.isCorrect)?.label).toBe("7");
    expect(exercise.procedureNote).toContain("cambia la dirección");
    expect(exercise.procedureNote).not.toContain("= 7");
  });

  it("las nueve operaciones tienen una correcta, tres distractores y tres ejercicios por nivel", () => {
    const block = negativeIntegerBlock(ids);
    expect(block.skill.oaCode).toBeUndefined();
    expect(block.exercises).toHaveLength(9);
    for (const level of [1, 2, 3]) expect(block.exercises.filter((exercise) => exercise.difficultyLevel === level)).toHaveLength(3);
    for (const exercise of block.exercises) {
      const visual = exercise.visual as { left: number; right: number; op: "add" | "subtract" };
      const result = visual.op === "add" ? visual.left + visual.right : visual.left - visual.right;
      expect(exercise.options.filter((option) => option.isCorrect)).toHaveLength(1);
      expect(exercise.options[0]?.label).toBe(result < 0 ? `−${Math.abs(result)}` : String(result));
      expect(new Set(exercise.options.map((option) => option.label)).size).toBe(4);
    }
  });

  it("−2x < 6 tiene como única opción válida −2 porque x > −3", () => {
    const exercise = negativeInequalityBlock(ids).exercises[3]!;
    expect(exercise.prompt).toContain("−2x < 6");
    expect(exercise.options.find((option) => option.isCorrect)?.label).toBe("−2");
    expect(exercise.options.filter((option) => option.label !== "−2").every((option) => !option.isCorrect)).toBe(true);
    expect(exercise.procedureNote).toContain("invierte el signo");
  });

  it("x ÷ (−2) ≤ 3 admite −6 y no admite −7", () => {
    const exercise = negativeInequalityBlock(ids).exercises[6]!;
    expect(exercise.options.find((option) => option.isCorrect)?.label).toBe("−6");
    expect(exercise.options.find((option) => option.label === "−7")?.isCorrect).toBe(false);
  });

  it("cada inecuación conserva exactamente una alternativa válida y tres por nivel", () => {
    const block = negativeInequalityBlock(ids);
    expect(block.skill.oaCode).toBeUndefined();
    expect(block.exercises).toHaveLength(9);
    for (const level of [1, 2, 3]) expect(block.exercises.filter((exercise) => exercise.difficultyLevel === level)).toHaveLength(3);
    for (const exercise of block.exercises) {
      expect(exercise.options.filter((option) => option.isCorrect)).toHaveLength(1);
      expect(exercise.options).toHaveLength(4);
    }
  });
});
