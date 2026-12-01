import { Children, type ButtonHTMLAttributes } from "react";
import { Button } from "./ui/Button.js";
import { reviewedSumPair } from '../lib/reviewedSumPairs.js';
import { fractionText } from '../lib/fractionText.js';
import { useLang } from '../lib/i18n.js';
import { SumPairDrawing } from './SumPairDrawing.js';

type AnswerOptionProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
  pending?: boolean;
  exerciseId?: string;
  optionId?: string;
};

/** Same vertical, press-down answer control in every exercise mode. */
export function AnswerOption({
  children,
  className = "",
  selected = false,
  pending = false,
  exerciseId,
  optionId,
  ...props
}: AnswerOptionProps) {
  const { lang } = useLang();
  const pair = exerciseId && optionId ? reviewedSumPair(exerciseId, optionId) : undefined;
  const correct = className.split(" ").includes("correct");
  const retry = className.split(" ").includes("incorrect");
  return (
    <Button
      {...props}
      className={`option-btn answer-option ${className}`.trim()}
      aria-pressed={selected}
      aria-busy={pending}
      data-pending={pending || undefined}
    >
      <span className="answer-indicator" aria-hidden="true">
        {selected ? (correct ? "✓" : retry ? "↻" : "•") : ""}
      </span>
      <span className="answer-label">{Children.map(children, (child) => typeof child === 'string' ? fractionText(child, lang) : child)}{pair && <SumPairDrawing pair={pair} />}</span>
    </Button>
  );
}
