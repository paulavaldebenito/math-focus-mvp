import type { EmojiPictographPublic, ExerciseImagePublic, ExerciseOptionPublic, ExerciseVisualDescriptor, EmojiModelVisual, Fractions3DVisual, JumpsVisual } from "../api/types.js";
import { isEmojiModel, isEmojiPictograph, isFractions3D, isJumpsVisual } from "../api/types.js";
import { EmojiModel } from "./EmojiModel.js";
import { JumpsTrack } from "./JumpsTrack.js";
import { useLang } from "../lib/i18n.js";
import { Fractions3D } from "./Fractions3D.js";
import type { Interest } from "../lib/interests.js";
import { EmojiPictograph } from "./EmojiPictograph.js";
import { ExerciseImage } from "./ExerciseImage.js";
import { ExerciseVisual } from "./ExerciseVisual.js";

interface Props {
  image?: ExerciseImagePublic | EmojiPictographPublic | null;
  visual?: ExerciseVisualDescriptor | Fractions3DVisual | JumpsVisual | EmojiModelVisual | null;
  interest?: Interest;
  options?: ExerciseOptionPublic[];
}

/**
 * Qué apoyo visual acompaña al enunciado — uno solo, nunca dos que
 * dupliquen cantidades: pictograma de emojis (1.°–2.°), imagen del banco
 * visual o, como respaldo, el dibujo de emojis del descriptor `visual`.
 * Ver specs/010-banco-visual-completo/estructura_visual_por_curso.md.
 */
export function ExerciseIllustration({ image, visual, interest, options }: Props) {
  const { lang } = useLang();
  // Los dibujos con emojis para operar (specs/040) van antes que una imagen del banco: se pidió
  // expresamente que las preguntas tuvieran emojis (no imágenes PNG/JPG).
  if (isEmojiModel(visual)) return <EmojiModel visual={visual} lang={lang} interestEmoji={interest?.emoji} />;
  if (image && isEmojiPictograph(image)) return <EmojiPictograph image={image} />;
  if (image) return <ExerciseImage image={image} options={options} />;
  if (isJumpsVisual(visual)) return <JumpsTrack visual={visual} lang={lang} />;
  if (isFractions3D(visual)) return <Fractions3D whole={visual.whole} pieces={visual.pieces} lang={lang} />;
  if (visual) return <ExerciseVisual visual={visual} interest={interest} />;
  return null;
}
