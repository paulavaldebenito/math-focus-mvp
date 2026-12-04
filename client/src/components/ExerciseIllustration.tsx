import { DistinctGroupsDrawing } from './DistinctGroupsDrawing.js';
import { reviewedIllustration } from "../lib/reviewedIllustrations.js";
import "../drawings.css";
import type { EmojiPictographPublic, ExerciseImagePublic, ExerciseOptionPublic, ExerciseVisualDescriptor, EmojiModelVisual, Fractions3DVisual, IntegerVisual, JumpsVisual } from "../api/types.js";
import { isEmojiModel, isEmojiPictograph, isFractions3D, isIntegerVisual, isJumpsVisual } from "../api/types.js";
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
import { SumTargetDrawing } from './SumPairDrawing.js';
import { reviewedCountingTrack } from '../lib/reviewedCountingTracks.js';
import { reviewedNumberStacks } from '../lib/reviewedNumberStacks.js';
import { NumberStacksDrawing } from './NumberStacksDrawing.js';
import { reviewedNumberLine } from '../lib/reviewedNumberLines.js';
import { reviewedValueBars } from '../lib/reviewedValueBars.js';
import { NumberLinePoints, ValueBarDrawing } from './NumberLinePoints.js';
import { olderLearningData } from '../lib/olderLearningData.js';
import { matchesOlderSource } from '../lib/olderLearning.js';
import { BalanceDrawing, FormulaDrawing, ObjectDrawing } from './OlderLearningDrawing.js';
import { reviewedInequalityFor } from '../lib/reviewedInequalities.js';
import { InequalityDrawing } from './InequalityDrawing.js';
import { IntegerLineDrawing } from './IntegerLineDrawing.js';
import { reviewedSolidFor } from '../lib/reviewedSolids.js';
import { Solid3D } from './Solid3D.js';
import { reviewedGeometryImage } from '../lib/reviewedGeometrySteps.js';
import { reviewedPizzaFor } from '../lib/reviewedPizzas.js';
import { PizzaFraction } from './PizzaFraction.js';
import { reviewedBankReview, bankReviewLearning } from '../lib/reviewedBankReview.js';
import { BankCardsDrawing } from './BankCardsDrawing.js';
import { HIDE_ANSWER_NUMBERS, HideAnswerNumbersProvider } from '../lib/hideAnswerNumbers.js';

interface Props {
  exerciseId?: string;
  image?: ExerciseImagePublic | EmojiPictographPublic | null;
  visual?: ExerciseVisualDescriptor | Fractions3DVisual | JumpsVisual | EmojiModelVisual | IntegerVisual | null;
  options?: ExerciseOptionPublic[];
}

/**
 * Qué apoyo visual acompaña al enunciado — uno solo, nunca dos que
 * dupliquen cantidades: pictograma de emojis (1.°–2.°), imagen del banco
 * visual o, como respaldo, el dibujo de emojis del descriptor `visual`.
 * Ver specs/010-banco-visual-completo/estructura_visual_por_curso.md.
 */
export function ExerciseIllustration(props: Props) {
  return <HideAnswerNumbersProvider value={!!props.exerciseId && HIDE_ANSWER_NUMBERS.has(props.exerciseId)}>
    <IllustrationFor {...props} />
  </HideAnswerNumbersProvider>;
}

function IllustrationFor(props: Props) {
  const { lang } = useLang();
  const inequality = reviewedInequalityFor(props.exerciseId, props.image, props.visual);
  if (inequality) return <InequalityDrawing aid={inequality} lang={lang} />;
  // Object-faithful drawings (cake box, jar…) win over the generic touchable shape.
  const solid = props.exerciseId && olderLearningData[props.exerciseId] ? undefined : reviewedSolidFor(props.exerciseId, props.image);
  if (solid) return <Solid3D kind={solid} lang={lang} />;
  const pizza = reviewedPizzaFor(props.exerciseId, props.image, props.visual);
  if (pizza) return <PizzaFraction key={props.exerciseId} aid={pizza} lang={lang} />;
  const aid = props.exerciseId ? olderLearningData[props.exerciseId] : undefined;
  if (aid && matchesOlderSource(aid, props.image, props.visual)) {
    if (aid.kind === 'balance') return <BalanceDrawing aid={aid} lang={lang} />;
    if (aid.kind === 'object') return <ObjectDrawing aid={aid} lang={lang} />;
    return <FormulaDrawing aid={aid} lang={lang}><ExistingIllustration {...props} /></FormulaDrawing>;
  }
  return <ExistingIllustration {...props} />;
}

function ExistingIllustration({ exerciseId, image, visual: originalVisual, options }: Props) {
  const { lang } = useLang();
  if (isIntegerVisual(originalVisual)) return <IntegerLineDrawing aid={originalVisual} lang={lang} />;
  const bankFix = exerciseId ? reviewedBankReview[exerciseId]?.counting : undefined;
  if (bankFix) return <ExerciseVisual visual={bankFix} />;
  const bankCards = exerciseId ? reviewedBankReview[exerciseId]?.cards : undefined;
  if (bankCards) return <BankCardsDrawing cards={bankCards} />;
  const bankDescriptor = exerciseId ? reviewedBankReview[exerciseId]?.descriptor : undefined;
  if (bankDescriptor) return <LearningDrawing descriptor={bankDescriptor} lang={lang} />;
  const revision = reviewedMvpPresentationFor(exerciseId, image, originalVisual);
  const visual = revision?.visual ?? originalVisual;
  if (isIntegerVisual(visual)) return <IntegerLineDrawing aid={visual} lang={lang} />;
  if (revision?.groups) return <DistinctGroupsDrawing groups={revision.groups} lang={lang} />;
  if (revision?.counting) return <ExerciseVisual visual={revision.counting} />;
  if (revision?.aid) return <MvpLearningAid aid={revision.aid} lang={lang} />;
  const learning = revision?.learning ?? (matchesLearningSource(exerciseId, image) ? reviewedLearningFor(exerciseId) : undefined);
  if (learning) return <LearningDrawing descriptor={bankReviewLearning(exerciseId, learning)} lang={lang} />;
  // «¿Qué pareja suma 13?»: se dibuja solo el total buscado; cada alternativa trae sus dos grupos,
  // así la pregunta no muestra cuál pareja es la correcta.
  const sumPair = reviewedSumPairAnswer(exerciseId);
  if (sumPair) return <SumTargetDrawing pair={sumPair} />;
  // Conteos («de 2 en 2…»): recta con los saltos del paso; comparar números: una fila de objetos por opción.
  const track = reviewedCountingTrack(exerciseId);
  if (track) return <JumpsTrack visual={track} lang={lang} hideMidNumbers />;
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
  const borrowed = reviewedGeometryImage(exerciseId, image, visual);
  if (borrowed) return <ExerciseImage image={borrowed} options={options} />;
  if (isFractions3D(visual)) return <Fractions3D whole={visual.whole} pieces={visual.pieces} lang={lang} />;
  if (visual) return <ExerciseVisual visual={visual} />;
  return null;
}
