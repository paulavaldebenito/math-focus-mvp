import { Suspense, lazy, useState } from "react";
import { fractionLabel, layersFor, sectorAngle, slabWidth, togglePlaced, WHOLE_SIZE, type FractionPiece, type WholeShape } from "../lib/fractions3d.js";
import { fractionText } from "../lib/fractionText.js";
import type { Lang } from "../lib/i18n.js";
import { playClick } from "../lib/sound.js";

const Fractions3DScene = lazy(() => import("./Fractions3DScene.js"));

/**
 * Material concreto 3D de fracciones (specs/026): un entero y piezas que son fracciones de ese
 * mismo entero. El niño gira la escena y arrastra las piezas sobre el entero para comparar cuánto
 * espacio ocupa cada una; después responde con las alternativas, como en cualquier ejercicio (el
 * intento y la decisión del motor se registran igual). Los botones hacen lo mismo que el arrastre,
 * para quien no puede o no quiere arrastrar. Sin WebGL se muestra la misma escena en plano.
 */
const COPY = {
  es: {
    help: "Gira con el dedo y arrastra las piezas sobre el entero.",
    put: (l: string) => `Poner ${l} sobre el entero`,
    take: (l: string) => `Sacar ${l}`,
    spin: "Girar",
    asShape: { cilindro: "Ver como cilindro", cubo: "Ver como cubo" },
    onWhole: "Sobre el entero",
    nothing: "nada todavía",
    loading: "Preparando las piezas…",
  },
  en: {
    help: "Turn it with your finger and drag the pieces onto the whole.",
    put: (l: string) => `Put ${l} on the whole`,
    take: (l: string) => `Take off ${l}`,
    spin: "Turn",
    asShape: { cilindro: "Show as a cylinder", cubo: "Show as a cube" },
    onWhole: "On the whole",
    nothing: "nothing yet",
    loading: "Getting the pieces ready…",
  },
};

const COLORS = ["#2BA6A4", "#F08068", "#134A63", "#F2B33D"];

export function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** La misma escena vista desde arriba, en SVG: para equipos sin WebGL y como respaldo accesible. */
function FlatView({ shape, pieces, placedOrder }: { shape: WholeShape; pieces: FractionPiece[]; placedOrder: number[] }) {
  const layers = layersFor(placedOrder, pieces.length);
  const r = 70;
  const sector = (p: FractionPiece) => {
    const a = sectorAngle(p);
    if (a >= 2 * Math.PI - 1e-6) return `M ${-r} 0 A ${r} ${r} 0 1 0 ${r} 0 A ${r} ${r} 0 1 0 ${-r} 0`;
    return `M 0 0 L ${r} 0 A ${r} ${r} 0 ${a > Math.PI ? 1 : 0} 0 ${r * Math.cos(-a)} ${r * Math.sin(-a)} Z`;
  };
  const placed = pieces.map((p, i) => ({ p, i, layer: layers[i] })).filter((x) => x.layer !== null).sort((a, b) => a.layer! - b.layer!);
  return (
    <svg className="f3d-flat" viewBox="-90 -90 180 180" aria-hidden="true">
      {shape === "cubo" ? (
        <rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#DCEBFB" stroke="#134A63" strokeWidth="2" />
      ) : (
        <circle r={r} fill="#DCEBFB" stroke="#134A63" strokeWidth="2" />
      )}
      {placed.map(({ p, i }) =>
        shape === "cubo" ? (
          <rect key={i} x={-r} y={-r} width={(slabWidth(p) / (2 * WHOLE_SIZE)) * 2 * r} height={2 * r} fill={COLORS[i % COLORS.length]} opacity="0.75" />
        ) : (
          <path key={i} d={sector(p)} fill={COLORS[i % COLORS.length]} opacity="0.75" />
        ),
      )}
    </svg>
  );
}

export function Fractions3D({ whole, pieces, lang }: { whole: WholeShape; pieces: FractionPiece[]; lang: Lang }) {
  const c = COPY[lang];
  const [shape, setShape] = useState<WholeShape>(whole);
  const [placedOrder, setPlacedOrder] = useState<number[]>([]);
  const [spin, setSpin] = useState(0);
  const [webgl] = useState(hasWebGL);
  const place = (piece: number, onWhole: boolean) => setPlacedOrder((o) => togglePlaced(o, piece, onWhole));
  const other: WholeShape = shape === "cilindro" ? "cubo" : "cilindro";
  const onWholeText = placedOrder.length > 0 ? fractionText(placedOrder.map((i) => fractionLabel(pieces[i]!)).join(" · "), lang) : c.nothing;

  return (
    <figure className="f3d">
      {webgl ? (
        <Suspense fallback={<p className="hint-text f3d-loading">{c.loading}</p>}>
          <Fractions3DScene shape={shape} pieces={pieces} placedOrder={placedOrder} spin={spin} onPlace={place} lang={lang} />
        </Suspense>
      ) : (
        <FlatView shape={shape} pieces={pieces} placedOrder={placedOrder} />
      )}
      <figcaption className="hint-text">{c.help}</figcaption>
      <p className="f3d-status" aria-live="polite">
        {c.onWhole}: <b>{onWholeText}</b>
      </p>
      <div className="f3d-controls">
        {pieces.map((p, i) => {
          const on = placedOrder.includes(i);
          return (
            <button
              key={i}
              type="button"
              className="btn-secondary f3d-btn"
              aria-pressed={on}
              style={{ borderColor: COLORS[i % COLORS.length] }}
              onClick={() => {
                playClick();
                place(i, !on);
              }}
            >
              {fractionText(on ? c.take(fractionLabel(p)) : c.put(fractionLabel(p)), lang)}
            </button>
          );
        })}
        <button type="button" className="btn-secondary f3d-btn" onClick={() => setSpin((s) => s + 1)} disabled={!webgl}>
          ↻ {c.spin}
        </button>
        <button
          type="button"
          className="btn-secondary f3d-btn"
          onClick={() => {
            playClick();
            setShape(other);
          }}
        >
          {c.asShape[other]}
        </button>
      </div>
    </figure>
  );
}
