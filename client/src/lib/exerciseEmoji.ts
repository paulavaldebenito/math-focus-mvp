import type {
  EmojiModelVisual,
  ExerciseVisualDescriptor,
  Fractions3DVisual,
  IntegerVisual,
  JumpsVisual,
} from "../api/types.js";

type Visual = ExerciseVisualDescriptor | EmojiModelVisual | Fractions3DVisual | IntegerVisual | JumpsVisual;

/** Objeto definido por el contenido; los premios y adornos del juego nunca lo reemplazan. */
export function exerciseEmoji(visual: Visual | null | undefined): string | null {
  if (!visual || !("emoji" in visual) || typeof visual.emoji !== "string") return null;
  return visual.emoji.trim() || null;
}
