/** Regalo propio de cada especie; se comparte entre el hábitat y las metas. */
import { IllustratedObject } from "./IllustratedObject.js";

export function CompanionGift({ speciesKey }: { speciesKey: string }) {
  if (speciesKey === "buho") return <Twig />;
  if (speciesKey === "zorro") return <Leaf />;
  if (speciesKey === "conejo") return <Carrot />;
  return <span className="gift-emoji"><IllustratedObject emoji="🌹" /></span>;
}

function Twig() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%">
      <path d="M 7 19 L 16 9" stroke="#8B6B3D" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 11 15 L 6 12" stroke="#8B6B3D" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M 13 12 L 18 8" stroke="#8B6B3D" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function Leaf() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%">
      <g transform="rotate(-20 12 12)">
        <ellipse cx="12" cy="12" rx="7.5" ry="5" fill="#9C6B3E" stroke="rgba(42,33,24,0.2)" strokeWidth="0.6" />
        <path d="M 6 12 L 18 12" stroke="rgba(42,33,24,0.35)" strokeWidth="0.6" />
      </g>
    </svg>
  );
}

function Carrot() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%">
      <path d="M 8 8 L 16 8 L 12 21 Z" fill="#E8862E" stroke="rgba(42,33,24,0.2)" strokeWidth="0.6" />
      <path
        d="M 9.5 8 L 8 2 M 12 8 L 12 1 M 14.5 8 L 16 2"
        stroke="var(--success-dark)"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
