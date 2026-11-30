import type { CSSProperties } from "react";
import { IllustratedObject } from "./IllustratedObject.js";
import type { EmojiPictographPublic } from "../api/types.js";
import { t, useLang } from "../lib/i18n.js";
import { pictographParts, type ReviewedPictograph } from "../lib/reviewedPictographs.js";

/** Mismo retraso escalonado que ExerciseVisual: los dibujos aparecen uno tras otro. */
const POP_DELAY_STEP_MS = 35;
const POP_DELAY_MAX_MS = 350;

/**
 * Pictograma con escala explícita y dibujos enteros o medios: una fila por
 * categoría, con su nombre en el idioma activo al lado — sin letras que
 * haya que buscar en una leyenda. Es la representación pictórica concreta
 * que corresponde a la etapa (COPISI): el niño cuenta 🍎 como manzanas.
 * El texto alternativo describe el gráfico; los emojis son decorativos.
 */
export function EmojiPictograph({ image }: { image: EmojiPictographPublic | ReviewedPictograph }) {
  const { lang } = useLang();
  // A shared scale keeps rows comparable; no quantities or category symbols are inferred.
  const columns = Math.max(1, ...image.rows.map((row) => Math.ceil(row.count)));
  const sizing = { "--pictograph-columns": columns } as CSSProperties;
  return (
    <figure className="emoji-pictograph" style={sizing} role="img" aria-label={image.alt[lang]}>
      <div className="emoji-pictograph-rows" aria-hidden="true">
        {image.rows.map((row, r) => (
          <div className="emoji-pictograph-row" key={r}>
            {row.label && <span className="emoji-pictograph-label">{row.label[lang]}</span>}
            <span className="emoji-pictograph-icons">
              {pictographParts(row.count).map((part, i) => (
                <span
                  key={i}
                  className={part === 0.5 ? "pictorial-icon pictorial-icon-half" : "pictorial-icon"}
                  data-picture-value={part}
                  style={{ animationDelay: `${Math.min((r * 3 + i) * POP_DELAY_STEP_MS, POP_DELAY_MAX_MS)}ms` }}
                >
                  <IllustratedObject emoji={row.emoji} />
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
      <figcaption className="emoji-pictograph-key">{"keyLabel" in image ? image.keyLabel[lang] : t(lang, "pictographKey")}</figcaption>
    </figure>
  );
}
