// «Atrapa tablas» (specs/037): las tablas de multiplicar en formato arcade.
// El niño elige una tabla (o mezcladas), ve el hecho grande con su cuadrícula de puntos y toca el
// producto entre cuatro cartas. Sin tiempo y sin castigo: si falla, se le muestra la cuadrícula
// contada. El récord y las estadísticas son solo del propio niño; nunca se comparan con otros.
import "../../drawings.css";
import { useEffect, useMemo, useState } from "react";
import { Button } from "../ui/Button.js";
import { IllustratedObject } from "../IllustratedObject.js";
import {
  makeRound,
  recordAttempt,
  roundLabel,
  weakestTable,
  TABLES_CHOICE_KEY,
  TABLES_RECORD_KEY,
  TABLES_STATS_KEY,
  TABLE_NUMBERS,
  type TablesQuestion,
  type TablesStats,
} from "../../lib/tablesGame.js";
import { t, type Lang } from "../../lib/i18n.js";
import { playClick, playConfirm, playSelect } from "../../lib/sound.js";

/** La planta que crece con la racha: semilla → brote → árbol → flor. */
const PLANT = ["🌱", "🌿", "🌳", "🌻"];

function readStats(): TablesStats {
  try {
    const raw = localStorage.getItem(TABLES_STATS_KEY);
    return raw ? (JSON.parse(raw) as TablesStats) : {};
  } catch {
    return {};
  }
}

function readChoice(): number | null | undefined {
  try {
    const raw = localStorage.getItem(TABLES_CHOICE_KEY);
    if (raw === null) return undefined;
    return raw === "mezcladas" ? null : Number(raw);
  } catch {
    return undefined;
  }
}

/** Cuadrícula de puntos: `a` filas de `b` puntos. Es el mismo hecho que se lee arriba. */
function DotGrid({ a, b }: { a: number; b: number }) {
  const cells = a * b;
  const size = cells > 80 ? 12 : cells > 40 ? 16 : 22;
  return (
    <div
      className="tb-grid"
      style={{ gridTemplateColumns: `repeat(${b}, ${size}px)`, ["--tb-dot" as string]: `${size}px` }}
      aria-hidden="true"
    >
      {Array.from({ length: cells }, (_, i) => (
        <i key={i} className="tb-dot" />
      ))}
    </div>
  );
}

export function TablesArcade({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const [choice, setChoice] = useState<number | null | undefined>(readChoice);
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem(TABLES_RECORD_KEY) ?? 0));
  const [beatRecord, setBeatRecord] = useState(false);
  const [stats, setStats] = useState<TablesStats>(readStats);

  const questions = useMemo<TablesQuestion[]>(
    () => (choice === undefined ? [] : makeRound(choice)),
    [choice, round],
  );
  const question = questions[index];
  const done = choice !== undefined && index >= questions.length;
  const plant = PLANT[Math.min(PLANT.length - 1, Math.floor(streak / 3))];

  // El récord se guarda al terminar la ronda, nunca durante el render.
  useEffect(() => {
    if (!done) return;
    if (right > best) {
      setBeatRecord(true);
      setBest(right);
      try {
        localStorage.setItem(TABLES_RECORD_KEY, String(right));
      } catch {
        // Sin almacenamiento: el récord no se guarda.
      }
    }
  }, [done, right, best]);

  function pickTable(table: number | null) {
    playSelect();
    setChoice(table);
    setIndex(0);
    setPicked(null);
    setRight(0);
    setStreak(0);
    setBeatRecord(false);
    try {
      localStorage.setItem(TABLES_CHOICE_KEY, table === null ? "mezcladas" : String(table));
    } catch {
      // Sin almacenamiento: la elección vale solo hasta recargar.
    }
  }

  function answer(value: number) {
    if (!question || picked !== null) return;
    setPicked(value);
    const correct = value === question.answer;
    if (correct) {
      playConfirm();
      setRight((r) => r + 1);
      setStreak((s) => s + 1);
    } else {
      playClick();
      setStreak(0);
    }
    setStats((prev) => {
      const next = recordAttempt(prev, question.table, correct);
      try {
        localStorage.setItem(TABLES_STATS_KEY, JSON.stringify(next));
      } catch {
        // Sin almacenamiento: la estadística vale solo hasta recargar.
      }
      return next;
    });
  }

  function next() {
    playClick();
    setPicked(null);
    setIndex((i) => i + 1);
  }

  function again() {
    playSelect();
    setRound((r) => r + 1);
    setIndex(0);
    setPicked(null);
    setRight(0);
    setStreak(0);
    setBeatRecord(false);
  }

  // 1) Elegir tabla. 2) Jugar la ronda. 3) Cierre con récord propio y sugerencia de la más flaca.
  if (choice === undefined) {
    return (
      <section className="tables-arcade" aria-labelledby="tables-title">
        <h2 id="tables-title">
          <IllustratedObject emoji="🔢" /> {t(lang, "tablesTitle")}
        </h2>
        <p className="tables-hint">{t(lang, "tablesHint")}</p>
        <div className="tables-choice" role="group" aria-label={t(lang, "tablesPick")}>
          {TABLE_NUMBERS.map((n) => (
            <Button key={n} type="button" className="tables-chip" onClick={() => pickTable(n)}>
              {n}
            </Button>
          ))}
          <Button type="button" className="tables-chip mixed" onClick={() => pickTable(null)}>
            {t(lang, "tablesMixed")}
          </Button>
        </div>
        <Button className="btn-link" type="button" onClick={onClose}>
          {t(lang, "matchClose")}
        </Button>
      </section>
    );
  }

  if (done) {
    const weak = weakestTable(stats);
    return (
      <section className="tables-arcade" aria-labelledby="tables-done-title">
        <h2 id="tables-done-title">
          <IllustratedObject emoji="🏆" /> {t(lang, "tablesDone")}
        </h2>
        <p className="tables-score">
          {t(lang, "tablesScore")} {right} / {questions.length}
        </p>
        {beatRecord && <p className="tables-new-best">{t(lang, "tablesNewBest")}</p>}
        {!beatRecord && <p className="tables-best">{t(lang, "tablesBest")} {best}</p>}
        {weak !== null && <p className="tables-weak">{t(lang, "tablesWeakest").replace("{n}", String(weak))}</p>}
        <div className="tables-actions">
          <Button className="btn-primary" type="button" onClick={again}>
            {t(lang, "tablesAgain")}
          </Button>
          <Button className="btn-secondary" type="button" onClick={() => pickTable(null)}>
            {t(lang, "tablesMixed")}
          </Button>
          <Button className="btn-link" type="button" onClick={onClose}>
            {t(lang, "matchClose")}
          </Button>
        </div>
      </section>
    );
  }

  if (!question) return null;

  const answered = picked !== null;
  const correct = picked === question.answer;

  return (
    <section className="tables-arcade" aria-labelledby="tables-question">
      <div className="tables-top">
        <span className="tables-round">
          {roundLabel(choice, lang)} · {index + 1}/{questions.length}
        </span>
        <span className="tables-streak" aria-label={t(lang, "tablesStreak")}>
          <IllustratedObject emoji={plant} /> {streak}
        </span>
        <span className="tables-best-inline">
          <IllustratedObject emoji="🏅" /> {Math.max(best, right)}
        </span>
      </div>

      <h2 id="tables-question" className="tables-fact">
        {question.a} × {question.b}
      </h2>
      <DotGrid a={question.a} b={question.b} />

      <div className="tables-options" role="group" aria-label={t(lang, "tablesPickAnswer")}>
        {question.options.map((o) => {
          const state = !answered
            ? ""
            : o === question.answer
              ? " right"
              : o === picked
                ? " wrong"
                : "";
          return (
            <Button
              key={o}
              type="button"
              className={`tables-card${state}`}
              disabled={answered}
              onClick={() => answer(o)}
            >
              {o}
            </Button>
          );
        })}
      </div>

      {answered && (
        <div className="tables-feedback">
          <p className={correct ? "ok" : "nope"}>
            {correct ? t(lang, "tablesRight") : t(lang, "tablesWrong")}
          </p>
          <p className="tables-explain">
            {t(lang, "tablesExplain")
              .replace("{a}", String(question.a))
              .replace("{b}", String(question.b))
              .replace("{r}", String(question.answer))}
          </p>
          <Button className="btn-primary" type="button" onClick={next}>
            {t(lang, "tablesNext")}
          </Button>
        </div>
      )}
    </section>
  );
}
