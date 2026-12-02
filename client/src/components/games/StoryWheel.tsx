// Ruleta de historias (specs/027): antes de cada pregunta, el niño gira y la ruleta "decide" de qué
// interés será la historia. Solo cambia la historia: la habilidad y el nivel los sigue eligiendo el
// motor en el servidor. La ruleta siempre cae en lo que el servidor realmente sirvió, así lo que se
// ve y la pregunta coinciden. Ningún casillero quita nada.
import { useEffect, useRef, useState } from "react";
import { IllustratedObject, illustratedSrc } from "../IllustratedObject.js";
import { interestByKey, interestName } from "../../lib/interests.js";
import { t, type Lang } from "../../lib/i18n.js";

const SURPRISE = "neutro";
const SURPRISE_COLOR = "#F2B33D";
const SPIN_MS = 2400;

export interface WheelSlot {
  key: string; // interés o "neutro"
  emoji: string;
  label: string;
  color: string;
}

/** Casilleros: los intereses del niño más «Sorpresa» (historia neutra), repetidos hasta llenar 6. */
export function wheelSlots(interests: readonly string[], lang: Lang): WheelSlot[] {
  const base: WheelSlot[] = interests.flatMap((k) => {
    const i = interestByKey(k);
    return i ? [{ key: i.key, emoji: i.emoji, label: interestName(i, lang), color: i.color }] : [];
  });
  base.push({ key: SURPRISE, emoji: "⭐", label: t(lang, "wheelSurprise"), color: SURPRISE_COLOR });
  const slots: WheelSlot[] = [];
  while (slots.length < 6) slots.push(...base);
  return slots.slice(0, Math.max(6, base.length));
}

/** Índice del casillero donde debe caer la ruleta para la historia servida (null = neutra). */
export function landingSlot(slots: readonly WheelSlot[], theme: string | null | undefined, rand = Math.random): number {
  const key = theme && slots.some((s) => s.key === theme) ? theme : SURPRISE;
  const matches = slots.flatMap((s, i) => (s.key === key ? [i] : []));
  return matches[Math.floor(rand() * matches.length)] ?? 0;
}

interface Props {
  interests: readonly string[];
  lang: Lang;
  /** Pide la siguiente pregunta con la historia sorteada y devuelve la historia que llegó (o null). */
  onSpin: (requestedTheme: string) => Promise<string | null | undefined>;
  /** La ruleta se detuvo: entrega la historia elegida para comenzar o continuar. */
  onLanded: (theme: string | null) => void;
}

export function StoryWheel({ interests, lang, onSpin, onLanded }: Props) {
  const slots = wheelSlots(interests, lang);
  const [turn, setTurn] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [landed, setLanded] = useState<WheelSlot | null>(null);
  const done = useRef(false);
  // Guardia síncrona contra el doble toque: el estado `spinning` recién cambia en el próximo render.
  const busy = useRef(false);
  // Los temporizadores del giro se cancelan si la ruleta desaparece (por ejemplo, un error de red).
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);
  const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const seg = 360 / slots.length;

  async function spin() {
    if (busy.current || done.current) return;
    busy.current = true;
    setSpinning(true);
    const requested = slots[Math.floor(Math.random() * slots.length)]!.key;
    let theme: string | null | undefined = null;
    try {
      theme = await onSpin(requested);
    } catch {
      // onSpin ya muestra el error de la práctica; la ruleta no hace nada más.
      busy.current = false;
      setSpinning(false);
      return;
    }
    const k = landingSlot(slots, theme);
    const target = 360 - (k * seg + seg / 2);
    const current = ((turn % 360) + 360) % 360;
    setTurn(turn + (reduce ? 0 : 360 * 4) + ((target - current + 360) % 360));
    timers.current.push(
      window.setTimeout(() => {
        done.current = true;
        setLanded(slots[k]!);
        timers.current.push(window.setTimeout(() => onLanded(theme ?? null), reduce ? 0 : 700));
      }, reduce ? 0 : SPIN_MS),
    );
  }

  const pt = (deg: number, r: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return [100 + r * Math.cos(a), 100 + r * Math.sin(a)] as const;
  };

  return (
    <section className="story-wheel" aria-labelledby="story-wheel-title">
      <h2 id="story-wheel-title">{t(lang, "wheelTitle")}</h2>
      <div className="story-wheel-box">
        <span className="story-wheel-pointer" aria-hidden="true" />
        <svg
          className="story-wheel-disc"
          viewBox="0 0 200 200"
          aria-hidden="true"
          style={{ transform: `rotate(${turn}deg)`, transition: reduce ? "none" : `transform ${SPIN_MS}ms cubic-bezier(.15,.85,.2,1)` }}
        >
          {slots.map((s, i) => {
            const [x1, y1] = pt(i * seg, 100);
            const [x2, y2] = pt((i + 1) * seg, 100);
            const [tx, ty] = pt(i * seg + seg / 2, 62);
            return (
              <g key={i}>
                <path d={`M100 100 L${x1} ${y1} A100 100 0 0 1 ${x2} ${y2} Z`} fill={s.color} stroke="#fff" strokeWidth={3} />
                {illustratedSrc(s.emoji)
                  ? <image href={illustratedSrc(s.emoji)!} x={tx - 14} y={ty - 14} width={28} height={28} />
                  : <text x={tx} y={ty} fontSize={26} textAnchor="middle" dominantBaseline="central">{s.emoji}</text>}
              </g>
            );
          })}
        </svg>
        <span className="story-wheel-hub" aria-hidden="true"><IllustratedObject emoji="⭐" /></span>
      </div>
      <p className="story-wheel-result" aria-live="polite">
        {landed ? <>{t(lang, "wheelGotPrefix")} <IllustratedObject emoji={landed.emoji} /> {landed.label}</> : " "}
      </p>
      <button type="button" className="btn-primary story-wheel-go" onClick={() => void spin()} disabled={spinning}>
        {spinning ? t(lang, "wheelSpinning") : t(lang, "wheelSpin")}
      </button>
    </section>
  );
}
