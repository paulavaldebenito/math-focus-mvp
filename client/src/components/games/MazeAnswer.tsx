// 🧭 Laberinto (specs/027): la mascota del niño parte abajo y cada sendero termina en un cartel con
// una alternativa. Al tocar un cartel se responde de inmediato (el tiempo de respuesta es el del
// toque) y la mascota camina hasta ahí en menos de 1 s. Si acierta encuentra un premio de su
// interés; si no, se sienta y anima. Nunca hay que adivinar el camino: los carteles son botones.
import { useEffect, useRef, useState } from "react";
import { IllustratedObject } from "../IllustratedObject.js";
import type { ExerciseOptionPublic } from "../../api/types.js";
import { gameLabelFor, gamePosition } from "../../lib/answerMode.js";
import { fractionText } from "../../lib/fractionText.js";
import type { GameScene } from "../../lib/gameScenes.js";
import type { Lang } from "../../lib/i18n.js";

const W = 320;
const H = 260;
const START = { x: 160, y: 245 };
const WALK_MS = 900;

/** Centro del cartel i de n, en coordenadas del plano (W × H). Dos columnas y hasta dos filas. */
export function signCenter(i: number, n: number): { x: number; y: number } {
  const p = gamePosition(i, n);
  return { x: (W * p.x) / 100, y: p.row === 0 ? 34 : 150 };
}

/**
 * Sendero desde la partida hasta el cartel i de n. A la fila de arriba se llega por el borde
 * exterior, rodeando los carteles de abajo; a la de abajo, por una curva directa.
 */
export function mazePath(i: number, n: number): string {
  const { x, y } = signCenter(i, n);
  const end = y + 26;
  if (gamePosition(i, n).row === 1) return `M${START.x} ${START.y} C${START.x} 215 ${x} 220 ${x} ${end}`;
  const side = x < START.x ? 14 : W - 14;
  return `M${START.x} ${START.y} C${START.x} 222 ${side} 238 ${side} 170 S${side} ${end + 14} ${x} ${end}`;
}

interface Props {
  options: ExerciseOptionPublic[];
  lang: Lang;
  phase: "question" | "feedback";
  selectedOptionId: string | null;
  isCorrect: boolean | undefined;
  scene: GameScene;
  walkerEmoji: string;
  onAnswer: (optionId: string) => void;
}

export function MazeAnswer({ options, lang, phase, selectedOptionId, isCorrect, scene, walkerEmoji, onAnswer }: Props) {
  const n = options.length;
  const [tapped, setTapped] = useState<number | null>(null);
  const [pos, setPos] = useState(START);
  const tappedRef = useRef(false);
  const paths = useRef<Array<SVGPathElement | null>>([]);
  const chosenIdx = tapped ?? (selectedOptionId ? options.findIndex((o) => o.id === selectedOptionId) : null);

  useEffect(() => {
    if (tapped === null) return;
    const path = paths.current[tapped];
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!path || typeof path.getTotalLength !== "function") return;
    const len = path.getTotalLength() * 0.86;
    if (reduce) {
      const p = path.getPointAtLength(len);
      setPos({ x: p.x, y: p.y });
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / WALK_MS);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      const p = path.getPointAtLength(len * e);
      setPos({ x: p.x, y: p.y });
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [tapped]);

  const done = phase === "feedback" && chosenIdx !== null && chosenIdx >= 0;

  return (
    <div className="maze-field" style={{ "--scene-accent": scene.accent } as React.CSSProperties}>
      <svg className="maze-map" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        {options.map((_, i) => (
          <path key={`bg${i}`} d={mazePath(i, n)} className="maze-trail" />
        ))}
        {options.map((_, i) => (
          <path
            key={`p${i}`}
            ref={(el) => {
              paths.current[i] = el;
            }}
            d={mazePath(i, n)}
            className="maze-dots"
          />
        ))}
        <circle cx={START.x} cy={START.y} r={15} className="maze-start" />
      </svg>
      {options.map((o, i) => {
        let cls = "maze-sign";
        if (done && chosenIdx === i) cls += isCorrect ? " correct" : " incorrect";
        return (
          <button
            key={o.id}
            type="button"
            className={cls}
            style={{ left: `${(signCenter(i, n).x / W) * 100}%`, top: `${(signCenter(i, n).y / H) * 100}%` }}
            disabled={phase !== "question" || chosenIdx !== null}
            onClick={() => {
              if (tappedRef.current || phase !== "question") return;
              tappedRef.current = true;
              setTapped(i);
              onAnswer(o.id);
            }}
          >
            {fractionText(gameLabelFor(o, lang), lang)}
          </button>
        );
      })}
      {done && isCorrect && (
        <span
          className="maze-prize"
          aria-hidden="true"
          style={{ left: `${(signCenter(chosenIdx!, n).x / W) * 100}%`, top: `${((signCenter(chosenIdx!, n).y + 46) / H) * 100}%` }}
        >
          {scene.prizes[0]?.icon ? <IllustratedObject emoji={scene.prizes[0].icon} /> : <IllustratedObject emoji="⭐" />}
        </span>
      )}
      <span
        className={`maze-walker${done && !isCorrect ? " sit" : ""}`}
        aria-hidden="true"
        style={{ left: `${(pos.x / W) * 100}%`, top: `${(pos.y / H) * 100}%` }}
      >
        {walkerEmoji ? <IllustratedObject emoji={walkerEmoji} /> : ""}
      </span>
    </div>
  );
}
