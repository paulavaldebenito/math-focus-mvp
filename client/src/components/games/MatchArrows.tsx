// «Une con flechas» (estilo Wordwall): tocar una operación y luego su dibujo. Sin tiempo ni castigo:
// si no corresponde, se puede volver a intentar. El récord es solo contra uno mismo.
import "../../drawings.css";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { IllustratedObject } from "../IllustratedObject.js";
import { generateRound, MATCH_RECORD_KEY, shuffled, type MatchPair } from "../../lib/matchGame.js";
import { t, type Lang } from "../../lib/i18n.js";
import { playClick, playConfirm } from "../../lib/sound.js";

function Drawing({ p }: { p: MatchPair }) {
  const obj = (k: string, crossed = false) => (
    <span key={k} className={`match-obj${crossed ? " crossed" : ""}`}><IllustratedObject emoji={p.object} /></span>
  );
  if (p.op === "+") return <>
    <span className="match-grp">{Array.from({ length: p.a }, (_, i) => obj(`a${i}`))}</span>
    <span className="match-plus" aria-hidden="true">+</span>
    <span className="match-grp">{Array.from({ length: p.b }, (_, i) => obj(`b${i}`))}</span>
  </>;
  if (p.op === "−") return <>{Array.from({ length: p.a }, (_, i) => obj(`a${i}`, i >= p.a - p.b))}</>;
  return <>{Array.from({ length: p.a }, (_, g) => <span key={g} className="match-grp">{Array.from({ length: p.b }, (_, i) => obj(`${g}-${i}`))}</span>)}</>;
}

function explain(p: MatchPair, lang: Lang) {
  if (p.op === "+") return t(lang, "matchExplainAdd").replace("{a}", `${p.a}`).replace("{b}", `${p.b}`).replace("{r}", `${p.result}`);
  if (p.op === "−") return t(lang, "matchExplainSub").replace("{a}", `${p.a}`).replace("{b}", `${p.b}`).replace("{r}", `${p.result}`);
  return t(lang, "matchExplainMul").replace("{a}", `${p.a}`).replace("{b}", `${p.b}`).replace("{r}", `${p.result}`);
}

export function MatchArrows({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const [round, setRound] = useState(0);
  const pairs = useMemo(() => generateRound(), [round]);
  const right = useMemo(() => shuffled(pairs), [pairs]);
  const [selected, setSelected] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [last, setLast] = useState<MatchPair | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [lines, setLines] = useState<string[]>([]);
  const board = useRef<HTMLDivElement>(null);
  const record = Number(localStorage.getItem(MATCH_RECORD_KEY) ?? 0);
  const done = matched.length === pairs.length;

  useLayoutEffect(() => {
    const b = board.current;
    if (!b) return;
    const br = b.getBoundingClientRect();
    setLines(matched.map((id) => {
      const l = b.querySelector(`[data-left="${id}"]`)?.getBoundingClientRect();
      const r = b.querySelector(`[data-right="${id}"]`)?.getBoundingClientRect();
      if (!l || !r) return "";
      const x1 = l.right - br.left, y1 = l.top + l.height / 2 - br.top, x2 = r.left - br.left, y2 = r.top + r.height / 2 - br.top;
      return `M${x1} ${y1} C ${x1 + 50} ${y1}, ${x2 - 50} ${y2}, ${x2} ${y2}`;
    }));
  }, [matched]);

  function pickRight(id: string) {
    if (!selected || matched.includes(id)) return;
    if (id === selected) {
      playConfirm();
      const next = [...matched, id];
      setMatched(next);
      setLast(pairs.find((p) => p.id === id) ?? null);
      setSelected(null);
      if (next.length === pairs.length) {
        const score = pairs.length - Math.min(mistakes, pairs.length);
        if (score > record) localStorage.setItem(MATCH_RECORD_KEY, `${score}`);
      }
    } else {
      setWrong(id);
      setMistakes((m) => m + 1);
      setTimeout(() => setWrong(null), 600);
    }
  }

  return (
    <section className="match-game" aria-label={t(lang, "matchTitle")}>
      <div className="match-top">
        <div>
          <h2>{t(lang, "matchTitle")}</h2>
          <p className="hint-text">{t(lang, "matchHint")}</p>
        </div>
        <span className="match-stars">⭐ {matched.length} / {pairs.length} · {t(lang, "matchRecord")} {record}</span>
      </div>
      <div className="match-board" ref={board}>
        <svg className="match-lines" aria-hidden="true">{lines.map((d, i) => <path key={i} d={d} />)}</svg>
        <div className="match-col">
          {pairs.map((p) => (
            <button key={p.id} type="button" data-left={p.id}
              className={`match-card match-op${matched.includes(p.id) ? " ok" : selected === p.id ? " sel" : ""}`}
              disabled={matched.includes(p.id)}
              onClick={() => { playClick(); setSelected(p.id); }}>
              {p.a} {p.op} {p.b}
            </button>
          ))}
        </div>
        <div className="match-col">
          {right.map((p) => (
            <button key={p.id} type="button" data-right={p.id}
              aria-label={`${t(lang, "matchDrawing")} ${p.a} ${p.op} ${p.b}`}
              className={`match-card match-draw${matched.includes(p.id) ? " ok" : ""}${wrong === p.id ? " wrong" : ""}`}
              disabled={matched.includes(p.id) || !selected}
              onClick={() => pickRight(p.id)}>
              <Drawing p={p} />
            </button>
          ))}
        </div>
      </div>
      {last && <p className="match-msg" role="status">✓ {explain(last, lang)}</p>}
      {wrong && <p className="match-msg retry" role="status">{t(lang, "matchRetry")}</p>}
      <div className="match-actions">
        {done && <button type="button" className="btn btn-primary" onClick={() => { setRound((r) => r + 1); setMatched([]); setLast(null); setMistakes(0); }}>{t(lang, "matchAgain")}</button>}
        <button type="button" className="btn btn-secondary" onClick={onClose}>{t(lang, "matchClose")}</button>
      </div>
    </section>
  );
}
