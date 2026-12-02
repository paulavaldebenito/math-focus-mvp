/**
 * Caminos de reforzamiento por tema (MVP comercial): el niño nunca ve el curso.
 * Los peldaños de su curso o anteriores quedan abiertos; los siguientes se ven
 * como «pronto». Función pura, sin acceso a BD.
 */
import { SKILL_COMPLETE_THRESHOLD, type SkillPathInput } from "../skillPath/skillPath.js";

export type TopicKey = "suma_resta" | "valor_posicional" | "multiplicacion" | "division" | "fracciones" | "geometria" | "algebra" | "enteros";
export type NamedTopicStep = { grade: number; name: string };
export type TopicPathDefinition = { key: TopicKey; oaCodes: readonly string[]; namedSteps?: readonly NamedTopicStep[] };

/// Peldaños literales por OA oficial; contenidos nuevos sin OA se nombran por curso + nombre exacto.
export const TOPIC_PATHS: readonly TopicPathDefinition[] = [
  { key: "suma_resta", oaCodes: ["MA01 OA09", "MA02 OA09", "MA03 OA06"] },
  { key: "valor_posicional", oaCodes: ["MA01 OA06", "MA02 OA07", "MA03 OA05", "MA04 OA01", "MA05 OA01"] },
  { key: "multiplicacion", oaCodes: ["MA02 OA11", "MA03 OA08", "MA04 OA05"] },
  { key: "division", oaCodes: ["MA03 OA09", "MA04 OA06", "MA05 OA04"] },
  { key: "fracciones", oaCodes: ["MA03 OA11", "MA04 OA08", "MA05 OA07", "MA06 OA05", "MA06 OA06"] },
  {
    key: "geometria",
    oaCodes: ["MA01 OA14", "MA02 OA15", "MA03 OA15", "MA03 OA21", "MA04 OA23", "MA05 OA21", "MA06 OA17", "MA06 OA19"],
  },
  {
    key: "algebra",
    oaCodes: ["MA04 OA14", "MA05 OA15", "MA06 OA11"],
    namedSteps: [{ grade: 6, name: "Inecuaciones con números negativos" }],
  },
  {
    key: "enteros",
    oaCodes: [],
    namedSteps: [{ grade: 6, name: "Números negativos en la recta" }],
  },
];

export interface TopicStep {
  id: string;
  name: string;
  nameEn: string | null;
  /** `upcoming` = peldaño de un curso siguiente: se muestra en el mapa, todavía no se abre. */
  status: "available" | "completed" | "upcoming";
  correctCount: number;
}

export interface TopicPath {
  key: TopicKey;
  steps: TopicStep[];
}

type TopicSkill = Pick<SkillPathInput, "id" | "grade" | "name" | "nameEn" | "oaCode">;
const nameKey = (grade: number, name: string) => `${grade}|${name}`;

/** Camino completo por tema: abiertos los peldaños del curso del niño o anteriores, «pronto» los siguientes. */
export function buildTopicPaths(
  skills: readonly TopicSkill[],
  correctCountsBySkillId: Readonly<Record<string, number>>,
  childGrade: number,
): TopicPath[] {
  const byOa = new Map(skills.filter((s) => s.oaCode).map((s) => [s.oaCode!, s]));
  const byName = new Map(skills.map((s) => [nameKey(s.grade, s.name), s]));
  const paths: TopicPath[] = [];
  for (const topic of TOPIC_PATHS) {
    const referenced = [
      ...topic.oaCodes.map((oa) => byOa.get(oa)),
      ...(topic.namedSteps ?? []).map((step) => byName.get(nameKey(step.grade, step.name))),
    ];
    const steps: TopicStep[] = [];
    for (const skill of referenced) {
      if (!skill) continue;
      const correctCount = correctCountsBySkillId[skill.id] ?? 0;
      const upcoming = skill.grade > childGrade;
      steps.push({
        id: skill.id,
        name: skill.name,
        nameEn: skill.nameEn,
        status: upcoming ? "upcoming" : correctCount >= SKILL_COMPLETE_THRESHOLD ? "completed" : "available",
        correctCount,
      });
    }
    if (steps.length > 0) paths.push({ key: topic.key, steps });
  }
  return paths;
}

/** ¿Puede practicar esta habilidad desde los caminos? Solo peldaños de su curso o anteriores. */
export function isTopicStepFor(skill: { grade: number; oaCode: string | null; name?: string }, childGrade: number): boolean {
  if (skill.grade > childGrade) return false;
  const byOa = skill.oaCode && TOPIC_PATHS.some((topic) => topic.oaCodes.includes(skill.oaCode!));
  const byName = skill.name && TOPIC_PATHS.some((topic) => topic.namedSteps?.some((step) => step.grade === skill.grade && step.name === skill.name));
  return Boolean(byOa || byName);
}
