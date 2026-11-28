import type { ReactNode } from "react";
import type { EmojiModelVisual } from "../api/types.js";
import type { Lang } from "../lib/i18n.js";

/**
 * Dibujos con emojis para pensar la operación (specs/040): partes, grupos, bloques 💯 🔟, dos grupos,
 * porcentajes y fracciones. Nunca muestran la respuesta: lo que se pregunta va como «❓».
 */
const NEUTRAL = "🔵";
const UNKNOWN = "❓";

/// Más de 20 objetos sueltos no se pueden contar de un vistazo: se agrupan de a 10 en «🔟». Al repartir o
/// agrupar (`loose`) van sueltos en filas de 10, para que el montón y los grupos usen el mismo objeto.
function Quantity({ n, emoji, loose = false }: { n: number; emoji: string; loose?: boolean }) {
  const items: ReactNode[] = [];
  const tens = n > 20 && !loose ? Math.floor(n / 10) : 0;
  for (let i = 0; i < tens; i++) items.push(<span key={`t${i}`} className="em-ten">🔟</span>);
  for (let i = 0; i < n - tens * 10; i++) items.push(<span key={`u${i}`}>{emoji}</span>);
  return <span className={`em-qty${loose ? " loose" : ""}`}>{items}</span>;
}

/// Un número como bloques: 💯 centenas, 🔟 decenas y unidades sueltas, con el número escrito debajo.
function Blocks({ n, unit, lang }: { n: number; unit: string; lang: Lang }) {
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const u = n % 10;
  return (
    <span className="em-blocks">
      <span className="em-blocks-row">
        {Array.from({ length: h }, (_, i) => (
          <span key={`h${i}`}>💯</span>
        ))}
        {Array.from({ length: t }, (_, i) => (
          <span key={`t${i}`}>🔟</span>
        ))}
        {Array.from({ length: u }, (_, i) => (
          <span key={`u${i}`}>{unit}</span>
        ))}
      </span>
      <span className="em-caption">{n.toLocaleString(lang === "en" ? "en-US" : "es-CL")}</span>
    </span>
  );
}

const Ask = () => <span className="em-ask">{UNKNOWN}</span>;

export function EmojiModel({ visual, lang, interestEmoji }: { visual: EmojiModelVisual; lang: Lang; interestEmoji?: string }) {
  const fmt = (n: number) => n.toLocaleString(lang === "en" ? "en-US" : "es-CL");
  const pick = (e: string) => (e === NEUTRAL && interestEmoji ? interestEmoji : e);

  switch (visual.kind) {
    case "faltante":
      return (
        <div className="em-model" role="img" aria-label={`${fmt(visual.known)} + ? = ${fmt(visual.total)}`}>
          <Quantity n={visual.known} emoji={pick(visual.emoji)} />
          <span className="em-op">+</span>
          <Ask />
          <span className="em-op">=</span>
          <span className="em-num">{fmt(visual.total)}</span>
        </div>
      );

    case "grupos": {
      const e = pick(visual.emoji);
      if (visual.unknown === "total") {
        return (
          <div className="em-model" role="img" aria-label={`${visual.groups} × ${visual.each} = ?`}>
            {Array.from({ length: visual.groups! }, (_, i) => (
              <span key={i} className="em-group">
                <Quantity n={visual.each!} emoji={e} />
              </span>
            ))}
            <span className="em-op">=</span>
            <Ask />
          </div>
        );
      }
      if (visual.unknown === "each") {
        // Repartir: el montón y los grupos esperando, cada uno con ❓.
        return (
          <div className="em-model em-col" role="img" aria-label={`${visual.total} ÷ ${visual.groups} = ?`}>
            <span className="em-pile">
              <Quantity n={visual.total!} emoji={e} loose />
            </span>
            <span className="em-arrow" aria-hidden="true">
              ⬇️
            </span>
            <span className="em-row">
              {Array.from({ length: visual.groups! }, (_, i) => (
                <span key={i} className="em-slot">
                  <span>{visual.container}</span>
                  <Ask />
                </span>
              ))}
            </span>
          </div>
        );
      }
      // Agrupar: el montón y un grupo de muestra; ¿cuántos grupos así?
      return (
        <div className="em-model em-col" role="img" aria-label={`${visual.total} ÷ ${visual.each} = ?`}>
          <span className="em-pile">
            <Quantity n={visual.total!} emoji={e} loose />
          </span>
          <span className="em-arrow" aria-hidden="true">
            ⬇️
          </span>
          <span className="em-row">
            <span className="em-group">
              <Quantity n={visual.each!} emoji={e} />
            </span>
            <span className="em-op">×</span>
            <Ask />
          </span>
        </div>
      );
    }

    case "bloques": {
      const [a, b] = visual.terms;
      const unit = interestEmoji ?? NEUTRAL;
      if (visual.op === "×" && visual.repeat) {
        return (
          <div className="em-model em-col" role="img" aria-label={`${b} × ${a} = ?`}>
            {Array.from({ length: b }, (_, i) => (
              <Blocks key={i} n={a} unit={unit} lang={lang} />
            ))}
            <span className="em-row">
              <span className="em-op">=</span>
              <Ask />
            </span>
          </div>
        );
      }
      // Un término por fila: así los bloques largos no se cortan a mitad de la operación.
      return (
        <div className="em-model em-col" role="img" aria-label={`${fmt(a)} ${visual.op} ${fmt(b)} = ?`}>
          <Blocks n={a} unit={unit} lang={lang} />
          <span className="em-row">
            <span className="em-op">{visual.op}</span>
            {visual.op === "÷" && visual.container && b <= 10 ? (
              <span className="em-blocks">
                <span className="em-blocks-row">
                  {Array.from({ length: b }, (_, i) => (
                    <span key={i}>{visual.container}</span>
                  ))}
                </span>
                <span className="em-caption">{fmt(b)}</span>
              </span>
            ) : visual.op === "×" || visual.op === "÷" ? (
              <span className="em-num">{fmt(b)}</span>
            ) : (
              <Blocks n={b} unit={unit} lang={lang} />
            )}
          </span>
          <span className="em-row">
            <span className="em-op">=</span>
            <Ask />
          </span>
        </div>
      );
    }

    case "dosgrupos":
      return (
        <div className="em-model em-col em-left" role="img" aria-label={`${visual.a.label[lang]}: ${visual.a.n}; ${visual.b.label[lang]}: ${visual.b.n}`}>
          {[visual.a, visual.b].map((g, i) => (
            <span key={i} className="em-labeled">
              <span className="em-label">{g.label[lang]}</span>
              {/* Sin cambiar por el emoji del interés: aquí el color dice qué grupo es (🔴 rojos, 🔵 azules). */}
              <Quantity n={g.n} emoji={g.emoji} />
            </span>
          ))}
        </div>
      );

    case "porcentaje": {
      const filled = Math.round((visual.percent * visual.cells) / 100);
      const total = `${visual.money ? "$" : ""}${fmt(visual.total)}`;
      return (
        <div className="em-model em-col" role="img" aria-label={`${visual.percent}% de ${total}`}>
          <span className="em-pct-bar">
            {Array.from({ length: visual.cells }, (_, i) => (
              <span key={i}>{i < filled ? "🟩" : "⬜"}</span>
            ))}
          </span>
          <span className="em-caption">
            🟩 = {visual.percent}% · 100% = {total}
          </span>
        </div>
      );
    }

    case "fraccion":
      return (
        <div className="em-model em-col" role="img" aria-label={visual.bars.map((b) => `${b.parts.join(" + ")} / ${b.den}`).join("; ")}>
          {visual.bars.map((bar, i) => {
            const cells: string[] = [];
            const colors = ["🟧", "🟦", "🟪"];
            bar.parts.forEach((k, j) => {
              for (let c = 0; c < k; c++) cells.push(colors[j % colors.length]!);
            });
            while (cells.length < bar.den) cells.push("⬜");
            return (
              <span key={i} className="em-frac">
                {cells.map((c, j) => (
                  <span key={j}>{c}</span>
                ))}
              </span>
            );
          })}
        </div>
      );
  }
}
