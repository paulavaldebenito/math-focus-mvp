import { block, type ErrorIds, type SeedExercise, type SkillBlock } from "./lib.js";

type IntegerOp = "add" | "subtract";
type Level = 1 | 2 | 3;
type Wrong = [number, number, number];
const minus = (value: number) => value < 0 ? `−${Math.abs(value)}` : String(value);
const operand = (value: number) => value < 0 ? `(${minus(value)})` : minus(value);
const expression = (left: number, right: number, op: IntegerOp) => `${minus(left)} ${op === "add" ? "+" : "−"} ${operand(right)}`;

function integerExercise(errorTypeByCode: ErrorIds, level: Level, left: number, right: number, op: IntegerOp, wrong: Wrong): SeedExercise {
  const result = op === "add" ? left + right : left - right;
  const strategy = op === "subtract" && right < 0
    ? ["Restar un número negativo cambia la dirección: muévete a la derecha en la recta.", "Subtracting a negative reverses the direction: move right on the number line."]
    : (op === "add" ? right : -right) < 0
      ? ["Parte en el primer número y muévete a la izquierda en la recta.", "Start at the first number and move left on the number line."]
      : ["Parte en el primer número y muévete a la derecha en la recta.", "Start at the first number and move right on the number line."];
  return {
    prompt: `¿Cuánto es ${expression(left, right, op)}?`,
    promptEn: `What is ${expression(left, right, op)}?`,
    procedureNote: strategy[0],
    procedureNoteEn: strategy[1],
    difficultyLevel: level,
    visual: { kind: "enteros", left, right, op, min: -10, max: 10, tick: 2 },
    options: [
      { label: minus(result), isCorrect: true },
      ...wrong.map((label, index) => ({ label: minus(label), isCorrect: false, errorTypeId: errorTypeByCode[(["E1_OP", "E2_CAL", "E3_PREG"] as const)[index]!] })),
    ],
  };
}

export function negativeIntegerBlock(errorTypeByCode: ErrorIds): SkillBlock {
  const ex = (level: Level, left: number, right: number, op: IntegerOp, wrong: Wrong) => integerExercise(errorTypeByCode, level, left, right, op, wrong);
  return block(
    {
      grade: 6,
      axis: "Números y operaciones",
      axisEn: "Numbers and Operations",
      name: "Números negativos en la recta",
      nameEn: "Negative numbers on the number line",
      // Contenido nuevo del MVP, sin atribuirle un OA de 1°–6° que no corresponde.
    },
    [
      ex(1, 3, -5, "add", [2, 8, -8]),
      ex(1, -4, 7, "add", [-3, 11, -11]),
      ex(1, -2, 3, "subtract", [1, -1, 5]),
      ex(2, 5, -2, "subtract", [3, -7, -3]),
      ex(2, -6, 2, "add", [4, -8, 8]),
      ex(2, -1, -4, "subtract", [-5, 5, -3]),
      ex(3, -8, 3, "add", [5, -11, 11]),
      ex(3, 4, 9, "subtract", [5, 13, -13]),
      ex(3, -7, -5, "subtract", [-12, 2, 12]),
    ],
  );
}

type InequalitySign = "<" | ">" | "≤" | "≥";
type InequalitySpec = {
  a: number;
  b: number;
  c: number;
  sign: InequalitySign;
  expression: string;
  choices: [number, number, number, number];
};

function inequalityExercise(errorTypeByCode: ErrorIds, level: Level, spec: InequalitySpec): SeedExercise {
  const contains = (value: number) => {
    const left = spec.a * value + spec.b;
    return spec.sign === "<" ? left < spec.c : spec.sign === ">" ? left > spec.c : spec.sign === "≤" ? left <= spec.c : left >= spec.c;
  };
  const correctCount = spec.choices.filter(contains).length;
  if (correctCount !== 1) throw new Error(`La inecuación ${spec.expression} necesita exactamente una alternativa válida`);
  const correct = spec.choices.find(contains)!;
  const wrong = spec.choices.filter((value) => value !== correct);
  const reverses = spec.a < 0;
  return {
    prompt: `¿Cuál de estos valores cumple ${spec.expression}?`,
    promptEn: `Which of these values satisfies ${spec.expression}?`,
    procedureNote: reverses
      ? "Al multiplicar o dividir ambos lados por un número negativo, invierte el signo de la desigualdad."
      : "Suma o resta el mismo número en ambos lados. El signo de la desigualdad se mantiene.",
    procedureNoteEn: reverses
      ? "When you multiply or divide both sides by a negative number, reverse the inequality sign."
      : "Add or subtract the same number on both sides. Keep the inequality sign.",
    difficultyLevel: level,
    visual: null,
    options: [
      { label: minus(correct), isCorrect: true },
      ...wrong.map((label, index) => ({ label: minus(label), isCorrect: false, errorTypeId: errorTypeByCode[(["E1_OP", "E2_RES", "E2_CAL"] as const)[index]!] })),
    ],
  };
}

export function negativeInequalityBlock(errorTypeByCode: ErrorIds): SkillBlock {
  const ex = (level: Level, spec: InequalitySpec) => inequalityExercise(errorTypeByCode, level, spec);
  return block(
    {
      grade: 6,
      axis: "Patrones y álgebra",
      axisEn: "Patterns and Algebra",
      name: "Inecuaciones con números negativos",
      nameEn: "Inequalities with negative numbers",
      // Ampliación del MVP; no se reutiliza un OA de naturales.
    },
    [
      ex(1, { a: 1, b: 3, c: 2, sign: "<", expression: "x + 3 < 2", choices: [-2, -1, 0, 1] }),
      ex(1, { a: 1, b: -2, c: -5, sign: ">", expression: "x − 2 > −5", choices: [-2, -4, -3, -5] }),
      ex(1, { a: 1, b: 4, c: 1, sign: "≤", expression: "x + 4 ≤ 1", choices: [-3, -2, 0, 1] }),
      ex(2, { a: -2, b: 0, c: 6, sign: "<", expression: "−2x < 6", choices: [-2, -4, -3, -5] }),
      ex(2, { a: -3, b: 0, c: 9, sign: "≥", expression: "−3x ≥ 9", choices: [-4, -2, 0, 1] }),
      ex(2, { a: -1, b: 0, c: 2, sign: ">", expression: "−x > 2", choices: [-3, -1, 0, -2] }),
      ex(3, { a: -0.5, b: 0, c: 3, sign: "≤", expression: "x ÷ (−2) ≤ 3", choices: [-6, -7, -8, -9] }),
      ex(3, { a: -1 / 3, b: 0, c: 2, sign: ">", expression: "x ÷ (−3) > 2", choices: [-7, -6, -5, 0] }),
      ex(3, { a: -2, b: 4, c: 10, sign: "≤", expression: "−2x + 4 ≤ 10", choices: [-3, -4, -5, -6] }),
    ],
  );
}
