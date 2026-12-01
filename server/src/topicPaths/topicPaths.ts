/**
 * Caminos de reforzamiento por tema (MVP comercial): en vez de mostrar las habilidades de un curso,
 * se ordenan en cinco caminos con peldaños de 1° a 6° básico según las Bases Curriculares. El niño
 * nunca ve el curso de un peldaño; solo ve el tema y el nombre de la habilidad.
 *
 * Solo se muestran peldaños de su curso o anteriores: es repaso y refuerzo, no adelantar contenido.
 * Todos esos peldaños quedan abiertos (nunca bloqueados): un niño de 6° con vacíos puede volver a
 * las tablas sin pasar por una barrera. Función pura, sin acceso a BD.
 */
import { SKILL_COMPLETE_THRESHOLD, type SkillPathInput } from "../skillPath/skillPath.js";

export type TopicKey = "suma_resta" | "valor_posicional" | "multiplicacion" | "division" | "fracciones";

/// Peldaños literales por código OA, de más fácil a más difícil.
export const TOPIC_PATHS: ReadonlyArray<{ key: TopicKey; oaCodes: readonly string[] }> = [
  { key: "suma_resta", oaCodes: ["MA01 OA09", "MA02 OA09", "MA03 OA06"] },
  { key: "valor_posicional", oaCodes: ["MA01 OA06", "MA02 OA07", "MA03 OA05", "MA04 OA01", "MA05 OA01"] },
  { key: "multiplicacion", oaCodes: ["MA02 OA11", "MA03 OA08", "MA04 OA05"] },
  { key: "division", oaCodes: ["MA03 OA09", "MA04 OA06", "MA05 OA04"] },
  { key: "fracciones", oaCodes: ["MA03 OA11", "MA04 OA08", "MA05 OA07", "MA06 OA05", "MA06 OA06"] },
];

export interface TopicStep {
  id: string;
  name: string;
  nameEn: string | null;
  status: "available" | "completed";
  correctCount: number;
}

export interface TopicPath {
  key: TopicKey;
  steps: TopicStep[];
}

/** Peldaños visibles para un niño: los de su curso o anteriores, en el orden del camino. */
export function buildTopicPaths(
  skills: readonly Pick<SkillPathInput, "id" | "grade" | "name" | "nameEn" | "oaCode">[],
  correctCountsBySkillId: Readonly<Record<string, number>>,
  childGrade: number,
): TopicPath[] {
  const byOa = new Map(skills.filter((s) => s.oaCode).map((s) => [s.oaCode!, s]));
  const paths: TopicPath[] = [];
  for (const topic of TOPIC_PATHS) {
    const steps: TopicStep[] = [];
    for (const oa of topic.oaCodes) {
      const skill = byOa.get(oa);
      if (!skill || skill.grade > childGrade) continue;
      const correctCount = correctCountsBySkillId[skill.id] ?? 0;
      steps.push({
        id: skill.id,
        name: skill.name,
        nameEn: skill.nameEn,
        status: correctCount >= SKILL_COMPLETE_THRESHOLD ? "completed" : "available",
        correctCount,
      });
    }
    if (steps.length > 0) paths.push({ key: topic.key, steps });
  }
  return paths;
}

/** ¿Puede practicar esta habilidad desde los caminos? Solo peldaños de su curso o anteriores. */
export function isTopicStepFor(skill: { grade: number; oaCode: string | null }, childGrade: number): boolean {
  if (!skill.oaCode || skill.grade > childGrade) return false;
  return TOPIC_PATHS.some((t) => t.oaCodes.includes(skill.oaCode!));
}
