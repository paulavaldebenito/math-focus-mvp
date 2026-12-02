import { DistinctGroupsDrawing } from './DistinctGroupsDrawing.js';
import { reviewedIllustration } from "../lib/reviewedIllustrations.js";
import "../drawings.css";
import type { EmojiPictographPublic, ExerciseImagePublic, ExerciseOptionPublic, ExerciseVisualDescriptor, EmojiModelVisual, Fractions3DVisual, JumpsVisual } from "../api/types.js";
import { isEmojiModel, isEmojiPictograph, isFractions3D, isJumpsVisual } from "../api/types.js";
import { EmojiModel } from "./EmojiModel.js";
import { JumpsTrack } from "./JumpsTrack.js";
import { useLang } from "../lib/i18n.js";
import { Fractions3D } from "./Fractions3D.js";
import { EmojiPictograph } from "./EmojiPictograph.js";
import { ExerciseImage } from "./ExerciseImage.js";
import { ExerciseVisual } from "./ExerciseVisual.js";
import { reviewedBarChart } from "../lib/reviewedBarCharts.js";
import { ReviewedBarChart } from "./ReviewedBarChart.js";
import { reviewedGroupedBarChart } from "../lib/reviewedGroupedBarCharts.js";
import { ReviewedGroupedBarChart } from "./ReviewedGroupedBarChart.js";
import { reviewedFractionParts } from "../lib/reviewedFractionParts.js";
import { ReviewedFractionParts } from "./ReviewedFractionParts.js";
import { reviewedPieChart } from "../lib/reviewedPieCharts.js";
import { ReviewedPieChart } from "./ReviewedPieChart.js";
import { reviewedClock } from "../lib/reviewedClocks.js";
import { ReviewedClock } from "./ReviewedClock.js";
import { reviewedLearningFor } from '../lib/reviewedLearningBank.js';
import { LearningDrawing } from './LearningDrawing.js';
import { matchesLearningSource } from '../lib/reviewedLearningSources.js';
import { reviewedMvpPresentationFor } from '../lib/reviewedMvpPresentation.js';
import { MvpLearningAid } from './MvpLearningAid.js';
import { reviewedSumPairAnswer } from '../lib/reviewedSumPairs.js';
import { SumPairDrawing } from './SumPairDrawing.js';
import { reviewedCountingTrack } from '../lib/reviewedCountingTracks.js';
import { reviewedNumberStacks } from '../lib/reviewedNumberStacks.js';
import { NumberStacksDrawing } from './NumberStacksDrawing.js';
import { reviewedNumberLine } from '../lib/reviewedNumberLines.js';
import { reviewedValueBars } from '../lib/reviewedValueBars.js';
import { NumberLinePoints, ValueBarDrawing } from './NumberLinePoints.js';

interface Props {
  exerciseId?: string;
  image?: ExerciseImagePublic | EmojiPictographPublic | null;
  visual?: ExerciseVisualDescriptor | Fractions3DVisual | JumpsVisual | EmojiModelVisual | null;
  options?: ExerciseOptionPublic[];
}

/**
 * Qué apoyo visual acompaña al enunciado — uno solo, nunca dos que
 * dupliquen cantidades: pictograma de emojis (1.°–2.°), imagen del banco
 * visual o, como respaldo, el dibujo de emojis del descriptor `visual`.
 * Ver specs/010-banco-visual-completo/estructura_visual_por_curso.md.
 */
export function ExerciseIllustration({ exerciseId, image, visual: originalVisual, options }: Props) {
  const { lang } = useLang();
  const revision = reviewedMvpPresentationFor(exerciseId, image, originalVisual);
  const visual = revision?.visual ?? originalVisual;
  if (revision?.groups) return <DistinctGroupsDrawing groups={revision.groups} lang={lang} />;
  if (revision?.counting) return <ExerciseVisual visual={revision.counting} />;
  if (revision?.aid) return <MvpLearningAid aid={revision.aid} lang={lang} />;
  const learning = revision?.learning ?? (matchesLearningSource(exerciseId, image) ? reviewedLearningFor(exerciseId) : undefined);
  if (learning) return <LearningDrawing descriptor={learning} lang={lang} />;
  // «¿Qué pareja suma 13?»: los dos grupos dibujados, con la pareja revisada que resuelve el ejercicio.
  const sumPair = reviewedSumPairAnswer(exerciseId);
  if (sumPair) return <SumPairDrawing pair={sumPair} />;
  // Conteos («de 2 en 2…»): recta con los saltos del paso; comparar números: una fila de objetos por opción.
  const track = reviewedCountingTrack(exerciseId);
  if (track) return <JumpsTrack visual={track} lang={lang} />;
  const stacks = reviewedNumberStacks(exerciseId);
  if (stacks && options?.length) return <NumberStacksDrawing stacks={stacks} options={options} />;
  // «Ordena de menor a mayor»: los números marcados en la recta. «¿Cuál valor es mayor?»:: barras sobre 100.
  const line = reviewedNumberLine(exerciseId);
  if (line) return <NumberLinePoints numbers={line} />;
  const valueBars = reviewedValueBars(exerciseId);
  if (valueBars && options?.length) return <ValueBarDrawing bars={valueBars} options={options} />;
  // Authored jumps describe the actual route; do not hide them behind a static bank image.
  if (isJumpsVisual(visual)) return <JumpsTrack visual={visual} lang={lang} />;
  const clock = image && !isEmojiPictograph(image) ? reviewedClock(image.src) : null;
  if (clock) return <ReviewedClock clock={clock} lang={lang} />;
  const pie = image && !isEmojiPictograph(image) ? reviewedPieChart(image.src) : null;
  if (pie) return <ReviewedPieChart chart={pie} lang={lang} />;
  const fraction = image && !isEmojiPictograph(image) ? reviewedFractionParts(image.src) : null;
  if (fraction) return <ReviewedFractionParts fraction={fraction} lang={lang} />;
  const groupedChart = image && !isEmojiPictograph(image) ? reviewedGroupedBarChart(image.src) : null;
  if (groupedChart) return <ReviewedGroupedBarChart chart={groupedChart} lang={lang} />;
  const chart = image && !isEmojiPictograph(image) ? reviewedBarChart(image.src) : null;
  if (chart) return <ReviewedBarChart chart={chart} lang={lang} />;
  // Structured quantities use the shared hand-drawn object artwork.
  if (isEmojiModel(visual)) return <EmojiModel visual={visual} lang={lang} />;
  if (image && isEmojiPictograph(image)) return <EmojiPictograph image={image} />;
  const reviewed = image ? reviewedIllustration(image.src) : null;
  // An exact reviewed mixed-object drawing must not become one generic API object.
  if (reviewed && reviewed.kind !== "pictograph" && (reviewed.tenFrames || (reviewed.kind === "combine" && reviewed.groupEmojis))) {
    return <ExerciseVisual visual={reviewed} />;
  }
  // A concrete descriptor already provides the exercise's object and quantities.
  // Prefer it to a static counting picture; never infer counts or symbols from prose.
  if (visual && !isJumpsVisual(visual) && !isFractions3D(visual) && visual.emoji?.trim()) {
    return <ExerciseVisual visual={visual} />;
  }
  if (image) {
    if (reviewed?.kind === "pictograph") return <EmojiPictograph image={reviewed} />;
    if (reviewed) return <ExerciseVisual visual={reviewed} />;
    return <ExerciseImage image={image} options={options} />;
  }
  if (isFractions3D(visual)) return <Fractions3D whole={visual.whole} pieces={visual.pieces} lang={lang} />;
  if (visual) return <ExerciseVisual visual={visual} />;
  return null;
}
