// Inicio del niño (specs/036, revisión 2026-12-08): dos secciones separadas.
// 1) «¿Cómo quieres responder?»: la forma de las alternativas (botones, globos, escalera, laberinto).
//    Escribe la misma clave que lee PracticeScreen (`eureka.answerMode.<childId>`) y muestra debajo un
//    ejemplo de cómo se ve la forma elegida; al cambiar de forma, cambia el ejemplo.
// 2) «Juegos»: atrapa tablas, une con flechas y juego cortito. El elegido se abre debajo de la sección;
//    elegir otro lo reemplaza (nunca se apilan), y volver a tocarlo lo cierra.
import { useState } from "react";
import { Button } from "./ui/Button.js";
import { AnswerOption } from "./AnswerOption.js";
import { IllustratedObject } from "./IllustratedObject.js";
import { BalloonAnswer } from "./games/BalloonAnswer.js";
import { MazeAnswer } from "./games/MazeAnswer.js";
import { ClimbProgress } from "./games/ClimbProgress.js";
import { TablesArcade } from "./games/TablesArcade.js";
import { MatchArrows } from "./games/MatchArrows.js";
import { MiniGames } from "./games/MiniGames.js";
import { t, type Lang } from "../lib/i18n.js";
import { playClick } from "../lib/sound.js";
import { sceneFor } from "../lib/gameScenes.js";
import type { AnswerMode } from "../lib/answerMode.js";

const ANSWER_MODES: readonly AnswerMode[] = ["botones", "globos", "escalera", "laberinto"];

const MODE_CHIPS: { mode: AnswerMode; icon: string; key: "playModeNormal" | "playModeBalloons" | "playModeClimb" | "playModeMaze" }[] = [
  { mode: "botones", icon: "✏️", key: "playModeNormal" },
  { mode: "globos", icon: "🎈", key: "playModeBalloons" },
  { mode: "escalera", icon: "🏔️", key: "playModeClimb" },
  { mode: "laberinto", icon: "🧭", key: "playModeMaze" },
];

type Game = "tables" | "match" | "mini";
const GAME_CHIPS: { game: Game; icon: string; key: "playGameTables" | "playGameMatch" | "pauseGameOption" }[] = [
  { game: "tables", icon: "🔢", key: "playGameTables" },
  { game: "match", icon: "🎯", key: "playGameMatch" },
  { game: "mini", icon: "📐", key: "pauseGameOption" },
];

// Ejemplo fijo para mostrar cada forma: una suma simple, igual en todas.
const SAMPLE_OPTIONS = [
  { id: "s1", label: "5" },
  { id: "s2", label: "4" },
  { id: "s3", label: "6" },
  { id: "s4", label: "7" },
];
const noop = () => {};

interface Props {
  childId: string;
  lang: Lang;
  interests?: string[];
  walkerEmoji?: string;
}

/** Cómo se ve la forma elegida, con una pregunta de ejemplo. Solo se mira: no se puede responder. */
function ModePreview({ mode, lang, interests, walkerEmoji }: { mode: AnswerMode; lang: Lang; interests: string[]; walkerEmoji: string }) {
  const scene = sceneFor(null, interests);
  return (
    <div className="play-mode-preview" inert aria-hidden="true">
      <p className="play-mode-preview-label">{t(lang, "playModePreview")}</p>
      <p className="play-mode-preview-question">2 + 3 = ?</p>
      {mode === "globos" ? (
        <BalloonAnswer options={SAMPLE_OPTIONS} lang={lang} phase="question" selectedOptionId={null} isCorrect={undefined} scene={scene} onAnswer={noop} />
      ) : mode === "laberinto" ? (
        <MazeAnswer options={SAMPLE_OPTIONS} lang={lang} phase="question" selectedOptionId={null} isCorrect={undefined} scene={scene} walkerEmoji={walkerEmoji} onAnswer={noop} />
      ) : (
        <>
          <div className="form short-options">
            {SAMPLE_OPTIONS.map((o) => (
              <AnswerOption key={o.id} className={`option-btn${mode === "escalera" ? " climb-option" : ""}`} type="button" tabIndex={-1}>
                {o.label}
              </AnswerOption>
            ))}
          </div>
          {mode === "escalera" && <ClimbProgress steps={6} results={[true, true]} scene={scene} walkerEmoji={walkerEmoji} lang={lang} />}
        </>
      )}
    </div>
  );
}

export function PlayWithPicker({ childId, lang, interests = [], walkerEmoji = "🦫" }: Props) {
  const key = `eureka.answerMode.${childId}`;
  const [mode, setMode] = useState<AnswerMode>(() => {
    try {
      const saved = localStorage.getItem(key);
      return ANSWER_MODES.includes((saved ?? "") as AnswerMode) ? (saved as AnswerMode) : "botones";
    } catch {
      return "botones";
    }
  });
  const [game, setGame] = useState<Game | null>(null);

  function choose(next: AnswerMode) {
    playClick();
    setMode(next);
    try {
      localStorage.setItem(key, next);
    } catch {
      // Sin almacenamiento (ventana privada): la elección vale solo hasta recargar.
    }
  }

  function toggleGame(next: Game) {
    playClick();
    setGame((current) => (current === next ? null : next));
  }

  return (
    <>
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
        </div>
        <ModePreview key={mode} mode={mode} lang={lang} interests={interests} walkerEmoji={walkerEmoji} />
      </section>

      <section className="play-with play-games" aria-labelledby="play-games-title">
        <h2 id="play-games-title">{t(lang, "playGamesTitle")}</h2>
        <p className="play-with-hint">{t(lang, "playGamesHint")}</p>
        <div className="play-with-chips">
          {GAME_CHIPS.map((chip) => (
            <Button
              key={chip.game}
              type="button"
              className={`play-with-chip game${game === chip.game ? " active" : ""}`}
              aria-pressed={game === chip.game}
              onClick={() => toggleGame(chip.game)}
            >
              <span className="play-with-icon" aria-hidden="true">
                <IllustratedObject emoji={chip.icon} />
              </span>
              {t(lang, chip.key)}
            </Button>
          ))}
        </div>
        {/* Un solo juego abierto, siempre aquí debajo: elegir otro lo reemplaza. */}
        <div className="play-game-slot">
          {game === "tables" && <TablesArcade key="tables" lang={lang} onClose={() => setGame(null)} />}
          {game === "match" && <MatchArrows key="match" lang={lang} onClose={() => setGame(null)} />}
          {game === "mini" && <MiniGames key="mini" lang={lang} onClose={() => setGame(null)} />}
        </div>
      </section>
    </>
  );
}
