// 🏔️ Escalera (specs/027): la práctica completa es una subida. La mascota sube un escalón con CADA
// pregunta respondida, y cada acierto deja una estrella en su escalón. La cima es terminar la
// práctica: con errores también se llega arriba, nunca se baja ni se pierde lo ganado. La meta
// cambia según el interés del niño ("Llega a la final del torneo", "Sube al volcán"…).
import type { GameScene } from "../../lib/gameScenes.js";
import { sceneText } from "../../lib/gameScenes.js";
import type { Lang } from "../../lib/i18n.js";
import { IllustratedObject } from "../IllustratedObject.js";

interface Props {
  steps: number;
  /** Un resultado por pregunta respondida, en orden (true = acierto). */
  results: readonly boolean[];
  scene: GameScene;
  walkerEmoji: string;
  lang: Lang;
}

export function ClimbProgress({ steps, results, scene, walkerEmoji, lang }: Props) {
  const at = Math.min(results.length, steps);
  const stars = results.slice(0, steps).filter(Boolean).length;
  const top = at >= steps;
  return (
    <div className="climb" style={{ "--scene-accent": scene.accent } as React.CSSProperties}>
      <p className="climb-goal">
        {sceneText(scene.climb, lang)} · {at}/{steps}
        {/* Las estrellas son los aciertos: el mismo número que «correctas» al terminar. */}
        <span className="climb-stars"> · ★ {stars}</span>
      </p>
      <div className="climb-steps" role="img" aria-label={`${at}/${steps} · ★ ${stars}`}>
        <span className="climb-base">{at === 0 && <span className="climb-walker start"><IllustratedObject emoji={walkerEmoji} /></span>}</span>
        {Array.from({ length: steps }, (_, i) => (
          <span key={i} className={`climb-step${i < at ? " done" : ""}`} style={{ height: `${28 + i * 10}px` }}>
            {i < at && results[i] && <span className="climb-star">★</span>}
            {i === at - 1 && !top && <span className="climb-walker"><IllustratedObject emoji={walkerEmoji} /></span>}
          </span>
        ))}
        <span className="climb-top" aria-hidden="true">
          {top && <span className="climb-walker"><IllustratedObject emoji={walkerEmoji} /></span>}
          <IllustratedObject emoji={top ? (scene.prizes[1]?.icon ?? "🏆") : "🏁"} />
        </span>
      </div>
    </div>
  );
}
