import { BaseTenPiece } from "./BaseTenPiece.js";
import type { Lang } from "../lib/i18n.js";

/**
 * Dibujos para entender multiplicar y dividir, en el orden en que se enseña: grupos iguales, filas
 * (arreglo) y área por partes. Nunca muestran el resultado. Devuelve null si los números no caben
 * en un dibujo contable, y entonces se usa el dibujo de bloques de siempre.
 */
const Dot = ({ empty = false }: { empty?: boolean }) => (
  <svg className={`md-dot${empty ? " empty" : ""}`} viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 2.2c4.6-.2 7.9 3.4 7.7 7.9-.2 4.4-3.6 7.8-8 7.7C5.3 17.7 2.1 14.3 2.3 9.9 2.5 5.6 5.6 2.4 10 2.2Z" />
  </svg>
);

export function mulDivFits(op: string, a: number, b: number): boolean {
  if (![a, b].every((n) => Number.isSafeInteger(n) && n > 0)) return false;
  if (op === "×") return b <= 10 && (a <= 10 || (a <= 999 && String(a).length > 1));
  if (op === "÷") return a <= 100 && b >= 2 && b <= 10;
  return false;
}

export function MulDivModel({ op, a, b, lang }: { op: "×" | "÷"; a: number; b: number; lang: Lang }) {
  const es = lang !== "en";
  if (!mulDivFits(op, a, b)) return null;

  if (op === "÷") {
    // a objetos en filas de 10 para contarlos, y un grupo vacío de b para mostrar cómo se agrupa.
    return (
      <div className="md-model" role="img" aria-label={es ? `${a} en grupos de ${b}. ¿Cuántos grupos?` : `${a} in groups of ${b}. How many groups?`}>
        <div className="md-pile">{Array.from({ length: a }, (_, i) => <Dot key={i} />)}</div>
        <div className="md-caption">{es ? `${a} en total` : `${a} in all`}</div>
        <div className="md-group dashed">{Array.from({ length: b }, (_, i) => <Dot key={i} empty />)}</div>
        <div className="md-caption">{es ? `Haz grupos de ${b}. ¿Cuántos grupos salen?` : `Make groups of ${b}. How many groups?`}</div>
      </div>
    );
  }

  if (a === 10) {
    // b decenas lado a lado en un solo cuadro (6 helados de $10).
    return (
      <div className="md-model" role="img" aria-label={es ? `${b} grupos de 10` : `${b} groups of 10`}>
        <div className="md-group md-rods">{Array.from({ length: b }, (_, i) => <span key={i} className="md-rod"><BaseTenPiece value={10} /></span>)}</div>
        <div className="md-caption">{es ? `${b} grupos de 10 = ?` : `${b} groups of 10 = ?`}</div>
      </div>
    );
  }

  if (a <= 10) {
    // Arreglo: b filas iguales de a.
    return (
      <div className="md-model" role="img" aria-label={es ? `${b} grupos de ${a}` : `${b} groups of ${a}`}>
        {Array.from({ length: b }, (_, r) => (
          <div key={r} className="md-group md-row">{Array.from({ length: a }, (_, i) => <Dot key={i} />)}</div>
        ))}
        <div className="md-caption">{es ? `${b} grupos de ${a} = ?` : `${b} groups of ${a} = ?`}</div>
      </div>
    );
  }

  // Área por partes: a se separa por valor posicional, cada parte por b.
  const parts = String(a).split("").map((d, i, all) => Number(d) * 10 ** (all.length - 1 - i)).filter((n) => n > 0);
  return (
    <div className="md-model" role="img" aria-label={es ? `${a} × ${b} separado en ${parts.join(" + ")}` : `${a} × ${b} split into ${parts.join(" + ")}`}>
      <div className="md-area">
        <span className="md-side">{b}</span>
        {parts.map((p) => (
          <div key={p} className="md-cell" style={{ flexGrow: Math.max(1, Math.log10(p) + 1) }}>
            <span className="md-top">{p}</span>
            <span>{p} × {b} = ?</span>
          </div>
        ))}
      </div>
      <div className="md-caption">{es ? `Separa ${a} en ${parts.join(" + ")} y multiplica cada parte por ${b}.` : `Split ${a} into ${parts.join(" + ")} and multiply each part by ${b}.`}</div>
    </div>
  );
}
