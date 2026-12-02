// Juegos cortitos en medio de la práctica: balanza, pirámide numérica y sudoku 4×4.
// Sin tiempo y sin castigo: si se equivoca, puede probar otra vez. Al terminar: «Jugar otra vez» o seguir.
import { useMemo, useState } from "react";
import { Button } from "../ui/Button.js";
import type { Lang } from "../../lib/i18n.js";
import { playClick, playConfirm, playSelect } from "../../lib/sound.js";
import { MINI_GAMES, isValidSudoku, makeBalance, makePyramid, makeSudoku, makeSpin, type MiniGameKind } from "../../lib/miniGames.js";

const COPY = {
  es: {
    title: "¡Juego cortito!",
    balanza: "Balanza", balanzaHint: "¿Qué número deja la balanza pareja?",
    piramide: "Pirámide", piramideHint: "Cada bloque es la suma de los dos de abajo.",
    sudoku: "Sudoku", sudokuHint: "Toca una casilla vacía. En cada fila, columna y cuadro van 1, 2, 3 y 4.",
    giros: "Giros", girosHintEstaciones: "Gira {t} en el sentido del reloj. ¿A qué estación llega la flecha?",
    girosHintDias: "Gira {t} en el sentido del reloj. ¿A qué día llega la flecha?",
    turnsEstaciones: ["", "1/4 de vuelta (90°)", "1/2 vuelta (180°)", "3/4 de vuelta (270°)", "1 vuelta completa (360°)"],
    turnDia: "1 espacio", turnDias: "{n} espacios",
    estaciones: ["Verano", "Otoño", "Invierno", "Primavera"],
    dias: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"],
    yes: "¡Lo lograste!", again: "Jugar otra vez", other: "Otro juego", back: "Seguir practicando", try: "Casi, prueba otro número",
  },
  en: {
    title: "Quick game!",
    balanza: "Balance", balanzaHint: "Which number makes the scale even?",
    piramide: "Pyramid", piramideHint: "Each block is the sum of the two below it.",
    sudoku: "Sudoku", sudokuHint: "Tap an empty square. Each row, column and box has 1, 2, 3 and 4.",
    giros: "Turns", girosHintEstaciones: "Turn {t} clockwise. Which season does the arrow land on?",
    girosHintDias: "Turn {t} clockwise. Which day does the arrow land on?",
    turnsEstaciones: ["", "1/4 turn (90°)", "1/2 turn (180°)", "3/4 turn (270°)", "1 full turn (360°)"],
    turnDia: "1 space", turnDias: "{n} spaces",
    estaciones: ["Summer", "Autumn", "Winter", "Spring"],
    dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    yes: "You did it!", again: "Play again", other: "Another game", back: "Keep practicing", try: "Almost, try another number",
  },
};
type Copy = (typeof COPY)["es"];

function Choices({ options, answer, onSolved, c }: { options: number[]; answer: number; onSolved: () => void; c: Copy }) {
  const [wrong, setWrong] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  return <>
    <div className="mini-options">
      {options.map((o) => (
        <button key={o} type="button" className={`tables-card${done && o === answer ? " right" : wrong.includes(o) ? " wrong" : ""}`}
          disabled={done || wrong.includes(o)}
          onClick={() => { if (o === answer) { playConfirm(); setDone(true); onSolved(); } else { playSelect(); setWrong((w) => [...w, o]); } }}>
          {o}
        </button>
      ))}
    </div>
    {wrong.length > 0 && !done && <p className="mini-try">{c.try}</p>}
  </>;
}

function BalanceGame({ c, onSolved }: { c: Copy; onSolved: () => void }) {
  const g = useMemo(() => makeBalance(), []);
  const [solved, setSolved] = useState(false);
  return <>
    <p className="tables-hint">{c.balanzaHint}</p>
    <div className={`mini-balance${solved ? " even" : ""}`} aria-label={`${g.left[0]} + ${g.left[1]} = ${g.right} + ?`}>
      <div className="mini-beam">
        <span className="mini-pan">{g.left[0]} + {g.left[1]}</span>
        <span className="mini-pan">{g.right} + {solved ? g.answer : <span className="equation-blank" />}</span>
      </div>
      <div className="mini-stand" aria-hidden="true" />
    </div>
    <Choices options={g.options} answer={g.answer} c={c} onSolved={() => { setSolved(true); onSolved(); }} />
  </>;
}

function PyramidGame({ c, onSolved }: { c: Copy; onSolved: () => void }) {
  const g = useMemo(() => makePyramid(), []);
  const [solved, setSolved] = useState(false);
  return <>
    <p className="tables-hint">{c.piramideHint}</p>
    <div className="mini-pyramid">
      {g.rows.map((row, r) => <div className="mini-row" key={r}>
        {row.map((v, i) => {
          const hide = !solved && g.hidden[0] === r && g.hidden[1] === i;
          return <span key={i} className={`mini-brick${hide ? " blank" : ""}`}>{hide ? "?" : v}</span>;
        })}
      </div>)}
    </div>
    <Choices options={g.options} answer={g.answer} c={c} onSolved={() => { setSolved(true); onSolved(); }} />
  </>;
}

function SpinGame({ c, onSolved }: { c: Copy; onSolved: () => void }) {
  const g = useMemo(() => makeSpin(), []);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<number[]>([]);
  const names = c[g.wheel];
  const n = names.length;
  const t = g.wheel === "estaciones" ? c.turnsEstaciones[g.turn]! : g.turn === 1 ? c.turnDia : c.turnDias.replace("{n}", String(g.turn));
  const hint = (g.wheel === "estaciones" ? c.girosHintEstaciones : c.girosHintDias).replace("{t}", t);
  const at = solved ? g.start + g.turn : g.start;
  const R = 110;
  return <>
    <p className="tables-hint">{hint}</p>
    <svg className="mini-wheel" viewBox="-130 -130 260 260" role="img" aria-label={`${names[g.start]} → ${t}`}>
      <circle r={R} className="mini-wheel-rim" />
      {names.map((name, i) => {
        const a0 = ((i - 0.5) / n) * 2 * Math.PI, mid = (i / n) * 2 * Math.PI;
        return <g key={name}>
          <line x1={0} y1={0} x2={R * Math.sin(a0)} y2={-R * Math.cos(a0)} className="mini-wheel-line" />
          <text x={R * 0.6 * Math.sin(mid)} y={-R * 0.6 * Math.cos(mid)} textAnchor="middle" dominantBaseline="middle"
            className={`mini-wheel-label${i === g.start ? " start" : ""}`} fontSize={n > 4 ? 12 : 15}>{name}</text>
        </g>;
      })}
      <g className="mini-wheel-arrow" style={{ transform: `rotate(${(at / n) * 360}deg)` }}>
        <line x1={0} y1={0} x2={0} y2={-R * 0.42} />
        <path d={`M -9 ${-R * 0.38} L 0 ${-R * 0.52} L 9 ${-R * 0.38} Z`} />
      </g>
      <circle r={7} className="mini-wheel-hub" />
    </svg>
    <div className="mini-options">
      {g.options.map((o) => (
        <button key={o} type="button" className={`tables-card mini-word${solved && o === g.answer ? " right" : wrong.includes(o) ? " wrong" : ""}`}
          disabled={solved || wrong.includes(o)}
          onClick={() => { if (o === g.answer) { playConfirm(); setSolved(true); onSolved(); } else { playSelect(); setWrong((w) => [...w, o]); } }}>
          {names[o]}
        </button>
      ))}
    </div>
    {wrong.length > 0 && !solved && <p className="mini-try">{c.try}</p>}
  </>;
}

function SudokuGame({ c, onSolved }: { c: Copy; onSolved: () => void }) {
  const g = useMemo(() => makeSudoku(), []);
  const isBlank = (r: number, col: number) => g.blanks.some(([br, bc]) => br === r && bc === col);
  const [grid, setGrid] = useState(() => g.solution.map((row, r) => row.map((v, col) => (isBlank(r, col) ? 0 : v))));
  const [sel, setSel] = useState<[number, number] | null>(null);
  const [bad, setBad] = useState(false);
  const solved = grid.every((row) => row.every((v) => v > 0)) && isValidSudoku(grid);
  function conflicts(r: number, col: number, v: number) {
    const br = r - (r % 2), bc = col - (col % 2);
    return grid[r]!.some((x, i) => i !== col && x === v) || grid.some((row, i) => i !== r && row[col] === v)
      || [[br, bc], [br, bc + 1], [br + 1, bc], [br + 1, bc + 1]].some(([a, b]) => (a !== r || b !== col) && grid[a!]![b!] === v);
  }
  function put(v: number) {
    if (!sel) return;
    const [r, col] = sel;
    if (conflicts(r, col, v)) { playSelect(); setBad(true); return; }
    playConfirm(); setBad(false);
    const next = grid.map((row) => [...row]); next[r]![col] = v; setGrid(next); setSel(null);
    if (next.every((row) => row.every((x) => x > 0)) && isValidSudoku(next)) onSolved();
  }
  return <>
    <p className="tables-hint">{c.sudokuHint}</p>
    <div className="mini-sudoku" role="grid">
      {grid.map((row, r) => row.map((v, col) => {
        const editable = isBlank(r, col) && v === 0;
        const active = sel?.[0] === r && sel?.[1] === col;
        return <button key={`${r}-${col}`} type="button" className={`mini-cell${isBlank(r, col) ? " filled-by-child" : ""}${active ? " active" : ""}${col === 1 ? " gap-r" : ""}${r === 1 ? " gap-b" : ""}`}
          disabled={!editable || solved} aria-label={v ? String(v) : "?"} onClick={() => { playClick(); setSel([r, col]); setBad(false); }}>{v || ""}</button>;
      }))}
    </div>
    {sel && !solved && <div className="mini-options">{[1, 2, 3, 4].map((n) => <button key={n} type="button" className="tables-card" onClick={() => put(n)}>{n}</button>)}</div>}
    {bad && <p className="mini-try">{c.try}</p>}
  </>;
}

export function MiniGames({ lang, onClose, start }: { lang: Lang; onClose: () => void; start?: MiniGameKind }) {
  const c = COPY[lang] ?? COPY.es;
  const [kind, setKind] = useState<MiniGameKind>(() => start ?? MINI_GAMES[Math.floor(Math.random() * MINI_GAMES.length)]!);
  const [round, setRound] = useState(0);
  const [won, setWon] = useState(false);
  const again = (k: MiniGameKind = kind) => { playClick(); setKind(k); setWon(false); setRound((n) => n + 1); };
  const nextKind = MINI_GAMES[(MINI_GAMES.indexOf(kind) + 1) % MINI_GAMES.length]!;
  return (
    <section className="tables-arcade mini-games" aria-labelledby="mini-title">
      <h2 id="mini-title">{c.title} · {c[kind]}</h2>
      <div className="mini-tabs">
        {MINI_GAMES.map((k) => <button key={k} type="button" className={`tables-chip${k === kind ? " on" : ""}`} aria-pressed={k === kind} onClick={() => again(k)}>{c[k]}</button>)}
      </div>
      {kind === "balanza" && <BalanceGame key={round} c={c} onSolved={() => setWon(true)} />}
      {kind === "piramide" && <PyramidGame key={round} c={c} onSolved={() => setWon(true)} />}
      {kind === "sudoku" && <SudokuGame key={round} c={c} onSolved={() => setWon(true)} />}
      {kind === "giros" && <SpinGame key={round} c={c} onSolved={() => setWon(true)} />}
      {won && <p className="tables-feedback"><span className="ok">{c.yes}</span></p>}
      <div className="tables-actions">
        {won && <Button className="btn-primary" type="button" onClick={() => again()}>{c.again}</Button>}
        {won && <Button className="btn-secondary" type="button" onClick={() => again(nextKind)}>{c.other}</Button>}
        <Button className="btn-secondary" type="button" onClick={() => { playClick(); onClose(); }}>{c.back}</Button>
      </div>
    </section>
  );
}
