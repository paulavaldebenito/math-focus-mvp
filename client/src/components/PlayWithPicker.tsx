// «¿Con qué jugamos hoy?» (specs/036): el niño elige la plantilla antes de practicar.
// Escribe la misma clave que lee PracticeScreen (`eureka.answerMode.<childId>`), así que la
// elección vale para la práctica que viene. Los dos juegos sueltos no cambian el modo: solo se abren.
import { useState } from "react";
import { Button } from "./ui/Button.js";
import { IllustratedObject } from "./IllustratedObject.js";
import { t, type Lang } from "../lib/i18n.js";
import { playClick } from "../lib/sound.js";
import type { AnswerMode } from "../lib/answerMode.js";

const ANSWER_MODES: readonly AnswerMode[] = ["botones", "globos", "escalera", "laberinto"];

const MODE_CHIPS: { mode: AnswerMode; icon: string; key: "playModeNormal" | "playModeBalloons" | "playModeClimb" | "playModeMaze" }[] = [
  { mode: "botones", icon: "✏️", key: "playModeNormal" },
  { mode: "globos", icon: "🎈", key: "playModeBalloons" },
  { mode: "escalera", icon: "🏔️", key: "playModeClimb" },
  { mode: "laberinto", icon: "🧭", key: "playModeMaze" },
];

interface Props {
  childId: string;
  lang: Lang;
  onOpenMatch: () => void;
  onOpenTables: () => void;
  onOpenMini?: () => void;
}

export function PlayWithPicker({ childId, lang, onOpenMatch, onOpenTables, onOpenMini }: Props) {
  const key = `eureka.answerMode.${childId}`;
  const [mode, setMode] = useState<AnswerMode>(() => {
    try {
      const saved = localStorage.getItem(key);
      return ANSWER_MODES.includes((saved ?? "") as AnswerMode) ? (saved as AnswerMode) : "botones";
    } catch {
      return "botones";
    }
  });

  function choose(next: AnswerMode) {
    playClick();
    setMode(next);
    try {
      localStorage.setItem(key, next);
    } catch {
      // Sin almacenamiento (ventana privada): la elección vale solo hasta recargar.
    }
  }

  return (
    <section className="play-with" aria-labelledby="play-with-title">
      <h2 id="play-with-title">{t(lang, "playWithTitle")}</h2>
      <p className="play-with-hint">{t(lang, "playWithHint")}</p>
      <div className="play-with-chips">
        {MODE_CHIPS.map((chip) => (
          <Button
            key={chip.mode}
            type="button"
            className={`play-with-chip${mode === chip.mode ? " active" : ""}`}
            aria-pressed={mode === chip.mode}
            onClick={() => choose(chip.mode)}
          >
            <span className="play-with-icon" aria-hidden="true">
              <IllustratedObject emoji={chip.icon} />
            </span>
            {t(lang, chip.key)}
          </Button>
        ))}
        <Button
          type="button"
          className="play-with-chip game"
          onClick={() => {
            playClick();
            onOpenTables();
          }}
        >
          <span className="play-with-icon" aria-hidden="true">
            <IllustratedObject emoji="🔢" />
          </span>
          {t(lang, "playGameTables")}
        </Button>
        <Button
          type="button"
          className="play-with-chip game"
          onClick={() => {
            playClick();
            onOpenMatch();
          }}
        >
          <span className="play-with-icon" aria-hidden="true">
            <IllustratedObject emoji="🎯" />
          </span>
          {t(lang, "playGameMatch")}
        </Button>
        {onOpenMini && (
          <Button type="button" className="play-with-chip game" onClick={() => { playClick(); onOpenMini(); }}>
            <span className="play-with-icon" aria-hidden="true">
              <IllustratedObject emoji="📐" />
            </span>
            {t(lang, "pauseGameOption")}
          </Button>
        )}
      </div>
    </section>
  );
}
