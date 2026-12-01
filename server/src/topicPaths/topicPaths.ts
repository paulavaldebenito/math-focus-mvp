/**
 * Caminos de reforzamiento por tema (MVP comercial): en vez de mostrar las habilidades de un curso,
 * se ordenan en cinco caminos con peldaños de 1° a 6° básico según las Bases Curriculares. El niño
 * nunca ve el curso de un peldaño; solo ve el tema y el nombre de la habilidad.
 *
 * El camino se muestra completo para que el mapa se vea robusto: los peldaños del curso del niño o
 * anteriores quedan abiertos (nunca bloqueados), y los de cursos siguientes se marcan como «pronto»
 * — se ven, no se abren. Un niño de 6° con vacíos puede volver a las tablas sin pasar por una barrera.
 * Función pura, sin acceso a BD.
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
  /** `upcoming` = peldaño de un curso siguiente: se muestra en el mapa, todavía no se abre. */
  status: "available" | "completed" | "upcoming";
  correctCount: number;
}

export interface TopicPath {
  key: TopicKey;
  steps: TopicStep[];
}

/** Camino completo por tema: abiertos los peldaños del curso del niño o anteriores, «pronto» los siguientes. */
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
      if (!skill) continue;
      const correctCount = correctCountsBySkillId[skill.id] ?? 0;
      const upcoming = skill.grade > childGrade;
      steps.push({
        id: skill.id,
        name: skill.name,
        nameEn: skill.nameEn,
        status: upcoming
          ? "upcoming"
          : correctCount >= SKILL_COMPLETE_THRESHOLD
            ? "completed"
            : "available",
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
