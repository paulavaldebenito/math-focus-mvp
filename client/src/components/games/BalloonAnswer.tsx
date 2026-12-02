// 🎈 Globos (specs/027): las mismas alternativas del ejercicio, cada una en un globo (u otro objeto
// según el interés: pelotas, huevos…). Suben despacio, se quedan flotando y nunca se escapan: no hay
// apuro ni forma de perder por lento. Un toque = una respuesta. El servidor decide si es correcta.
import { useRef, useState } from "react";
import { IllustratedObject } from "../IllustratedObject.js";
import type { ExerciseOptionPublic } from "../../api/types.js";
import { gameLabelFor, gamePosition } from "../../lib/answerMode.js";
import { fractionText } from "../../lib/fractionText.js";
import type { GameScene } from "../../lib/gameScenes.js";
import type { Lang } from "../../lib/i18n.js";

// Texto NAVY sobre tonos claros de la marca: contraste ≥ 4,5:1 en todos los globos.
const COLORS: Array<[string, string]> = [
  ["#BFE7E5", "#134A63"],
  ["#F9C9BD", "#134A63"],
  ["#F6D48A", "#134A63"],
  ["#CDE8F3", "#134A63"],
];

interface Props {
  options: ExerciseOptionPublic[];
  lang: Lang;
  phase: "question" | "feedback";
  selectedOptionId: string | null;
  isCorrect: boolean | undefined;
  scene: GameScene;
  /** Objeto del enunciado: si existe, acompaña a las alternativas sin reemplazarlo por el tema decorativo. */
  exerciseEmoji?: string | null;
  onAnswer: (optionId: string) => void;
}

export function BalloonAnswer({ options, lang, phase, selectedOptionId, isCorrect, scene, exerciseEmoji, onAnswer }: Props) {
  const [tapped, setTapped] = useState<string | null>(null);
  const tappedRef = useRef(false);
  const chosen = selectedOptionId ?? tapped;
  const n = options.length;

  return (
    <div className={`balloon-field${n > 2 ? " two-rows" : ""}`} style={{ "--scene-accent": scene.accent } as React.CSSProperties}>
      {options.map((o, i) => {
        const isChosen = chosen === o.id;
        const [bg, fg] = COLORS[i % COLORS.length]!;
        let cls = "balloon";
        if (isChosen) cls += " popped";
        else if (chosen) cls += " still";
        return (
          <button
            key={o.id}
            type="button"
            className={cls}
            disabled={phase !== "question" || chosen !== null}
            style={
              {
                "--x": `${gamePosition(i, n).x}%`,
                "--y": gamePosition(i, n).row === 0 ? (n <= 2 ? "22%" : "52%") : "4%",
                "--c": bg,
                "--t": fg,
                "--d": `${i * 0.04}s`,
              } as React.CSSProperties
            }
            onClick={() => {
              if (tappedRef.current || phase !== "question") return;
              tappedRef.current = true;
              setTapped(o.id);
              onAnswer(o.id);
            }}
          >
            <span className="balloon-skin">
              <span className="balloon-icon" aria-hidden="true">
                {exerciseEmoji ? <IllustratedObject emoji={exerciseEmoji} /> : ""}
              </span>
              <span className="balloon-text">{fractionText(gameLabelFor(o, lang), lang)}</span>
            </span>
            <span className="balloon-string" aria-hidden="true" />
          </button>
        );
      })}
      {chosen && phase === "feedback" && (
        <p className={`balloon-chosen ${isCorrect ? "correct" : "incorrect"}`}>
          {isCorrect ? "✓" : "✗"} {gameLabelFor(options.find((o) => o.id === chosen)!, lang)}
        </p>
      )}
    </div>
  );
}
