import type { ButtonHTMLAttributes } from "react";
import { Button } from "./ui/Button.js";

type AnswerOptionProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
  pending?: boolean;
};

/** Same vertical, press-down answer control in every exercise mode. */
export function AnswerOption({
  children,
  className = "",
  selected = false,
  pending = false,
  ...props
}: AnswerOptionProps) {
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
      <span className="answer-label">{children}</span>
    </Button>
  );
}
