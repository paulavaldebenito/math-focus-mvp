import type { EmojiPictographPublic, ExerciseImagePublic } from "../api/types.js";

/**
 * Esquemas del banco visual que solo repiten los números del enunciado en cajas, con un «?»
 * (specs/036). No se muestran junto a la pregunta: aparecen como ayuda (al pedir pista o al
 * equivocarse), donde sí sirven como modelo de barras.
 * - `part_whole`: todo arriba y partes abajo;
 * - `sharing`: «435 → 5 × ?» o puntos y cajas vacías;
 * - `repeated_quantity`: «950 950 950»;
 * - `components`: «7 × 1, 4 × 100…».
 */
export const SCHEMA_IMAGE_KINDS: ReadonlySet<string> = new Set(["part_whole", "sharing", "repeated_quantity", "components"]);

export function isSchemaImage(image: ExerciseImagePublic | EmojiPictographPublic | null | undefined): image is ExerciseImagePublic {
  return !!image && "kind" in image && SCHEMA_IMAGE_KINDS.has(image.kind);
}
