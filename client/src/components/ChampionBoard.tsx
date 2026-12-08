import { useEffect, useState } from "react";
import * as endpoints from "../api/endpoints.js";
import type { SessionScore } from "../api/endpoints.js";
import { t, type Lang } from "../lib/i18n.js";
import { playCombo, playConfirm } from "../lib/sound.js";
import { IllustratedObject, illustratedSrc } from "./IllustratedObject.js";

const MEDALS = ["🥇", "🥈", "🥉", "4", "5"];

/**
 * Premio de puntaje al final de la práctica (specs/035): cuenta los puntos, y si entró a su tabla de
 * campeones (sus 5 mejores, solo de su cuenta) escribe su nombre o apodo. El puntaje lo calcula el
 * servidor. Si algo falla, no se muestra nada: nunca bloquea la vuelta al inicio.
 */
export function ChampionBoard({ sessionId, lang, defaultName }: { sessionId: string; lang: Lang; defaultName?: string }) {
  const [score, setScore] = useState<SessionScore | null>(null);
  const [shown, setShown] = useState(0);
  const [name, setName] = useState(defaultName ?? "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    endpoints
      .getSessionScore(sessionId)
      .then((s) => {
        if (!alive) return;
        setScore(s);
        if (s.newRecord || s.inTable) playCombo();
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [sessionId]);

  // Los puntos suben como en un marcador (≈1 s); con movimiento reducido, aparecen de una vez.
  useEffect(() => {
    if (!score) return;
    const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || score.points === 0) {
      setShown(score.points);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 1000);
      setShown(Math.round(score.points * (1 - (1 - k) ** 3)));
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  if (!score) return null;

  async function sign(e: React.FormEvent) {
    e.preventDefault();
    if (saving || name.trim() === "") return;
    setSaving(true);
    try {
      setScore(await endpoints.signSessionScore(sessionId, name));
      playConfirm();
    } catch {
      // Nombre inválido (solo símbolos): se deja corregir.
    } finally {
      setSaving(false);
    }
  }

  const headline = score.firstGame ? "scoreFirstGame" : score.newRecord ? "scoreNewRecord" : score.inTable ? "scoreInTable" : null;

  return (
    <section className={`champion-board${score.newRecord ? " record" : ""}`} aria-label={t(lang, "scoreTableTitle")}>
      <p className="champion-label">{t(lang, "scoreTitle")}</p>
      <p className="champion-points" aria-live="polite">
        {shown.toLocaleString("es-CL")}
      </p>
      {headline && <p className="champion-headline">{t(lang, headline)}</p>}
      {!score.inTable && score.pointsToTable !== null && (
        <p className="hint-text">{t(lang, "scoreToTable").replace("{n}", score.pointsToTable.toLocaleString("es-CL"))}</p>
      )}

      {score.canSign && (
        <form className="champion-sign" onSubmit={(e) => void sign(e)}>
          <label htmlFor="champion-name">{t(lang, "scoreSignLabel")}</label>
          <div className="champion-sign-row">
            <input
              id="champion-name"
              value={name}
              maxLength={12}
              autoComplete="off"
              autoCapitalize="characters"
              placeholder={t(lang, "scoreSignPlaceholder")}
              onChange={(e) => setName(e.target.value.toLocaleUpperCase("es-CL"))}
            />
            <button className="btn-primary" type="submit" disabled={saving || name.trim() === ""}>
              {t(lang, "scoreSignButton")}
            </button>
          </div>
        </form>
      )}
      {score.name && score.inTable && <p className="champion-headline">{t(lang, "scoreSigned").replace("{name}", score.name)}</p>}

      <h2 className="champion-title"><IllustratedObject emoji="🏆" /> {t(lang, "scoreTableTitle")}</h2>
      <ol className="champion-table">
        {score.table.map((row) => (
          <li key={row.place} className={row.mine ? "mine" : undefined}>
            {/* Medalla del 1° al 3°; desde el 4° su número, en su propia columna (nunca pegado al nombre). */}
            <span className="champion-medal" aria-hidden="true">
              {illustratedSrc(MEDALS[row.place - 1] ?? "") ? <IllustratedObject emoji={MEDALS[row.place - 1] ?? ""} /> : <span className="champion-place">{row.place}</span>}
            </span>
            <span className="champion-name">{row.name ?? (row.mine ? t(lang, "scoreMine") : "· · ·")}</span>
            <span className="champion-row-points">{row.points.toLocaleString("es-CL")}</span>
          </li>
        ))}
      </ol>
      <p className="champion-howto">{t(lang, "scoreHowTo")}</p>
    </section>
  );
}
