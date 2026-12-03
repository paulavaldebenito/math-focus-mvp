import { DIAGNOSIS_CHIPS, type Lang } from "./i18n.js";

/**
 * Textos de «¿Qué crees que le pasó?» según el tema que se practica: en geometría no se
 * «confunde la operación», se confunde una figura con otra. El código de error no cambia;
 * solo su redacción, para que la pregunta y sus alternativas hablen del mismo tema.
 */
export type DiagnosisTopic = "geometry" | "fractions" | "numbers";

const GEOMETRY = /geometr|figura|cuerpo|cubo|esfera|cilindro|cono|pir[aá]mide|prisma|tri[aá]ngulo|cuadrad|rect[aá]ngul|c[ií]rculo|[oó]valo|caras?\b|v[eé]rtice|arista|per[ií]metro|[aá]rea\b|volumen|simetr|[aá]ngulo|\bred(es)?\b|shape|cube|sphere|cylinder|perimeter|angle/i;
const FRACTIONS = /fracci|numerador|denominador|\d+\s*\/\s*\d+|fraction/i;

export function diagnosisTopic(input: { skillName?: string | null | undefined; prompt?: string | null | undefined }): DiagnosisTopic {
  for (const text of [input.skillName, input.prompt]) {
    if (!text) continue;
    if (FRACTIONS.test(text)) return "fractions";
    if (GEOMETRY.test(text)) return "geometry";
  }
  return "numbers";
}

const BY_TOPIC: Record<Exclude<DiagnosisTopic, "numbers">, Record<Lang, Record<string, string>>> = {
  geometry: {
    es: {
      E1_OP: "Confundió una figura con otra",
      E2_RES: "Se saltó un paso al contar lados, caras o esquinas",
      E2_CAL: "Contó o sumó mal",
      E3_PREG: "No respondió lo que se preguntaba",
      E3_DATO: "Usó mal una medida o un dato",
    },
    en: {
      E1_OP: "Mixed up one shape with another",
      E2_RES: "Skipped a step counting sides, faces or corners",
      E2_CAL: "Counted or added wrong",
      E3_PREG: "Didn't answer what was asked",
      E3_DATO: "Used the wrong measurement or fact",
    },
  },
  fractions: {
    es: {
      E1_OP: "Confundió qué hacer con las partes",
      E2_RES: "Se equivocó en un paso, como igualar las partes",
      E2_CAL: "Contó mal las partes",
      E3_PREG: "No respondió lo que se preguntaba",
      E3_DATO: "Usó mal un dato del problema",
    },
    en: {
      E1_OP: "Mixed up what to do with the parts",
      E2_RES: "Made a mistake in a step, like making equal parts",
      E2_CAL: "Counted the parts wrong",
      E3_PREG: "Didn't answer what was asked",
      E3_DATO: "Used the wrong number from the problem",
    },
  },
};

export function diagnosisChip(lang: Lang, code: string, topic: DiagnosisTopic): string {
  const table = topic === "numbers" ? DIAGNOSIS_CHIPS : BY_TOPIC[topic];
  return table[lang][code] ?? DIAGNOSIS_CHIPS[lang][code] ?? code;
}
