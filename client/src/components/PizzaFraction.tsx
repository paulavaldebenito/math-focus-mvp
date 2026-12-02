import { useState } from 'react';
import type { PizzaAid } from '../lib/reviewedPizzas.js';
import { toggleSlice } from '../lib/reviewedPizzas.js';
import { FractionNumber } from './FractionNumber.js';
import type { Lang } from '../lib/i18n.js';
import { playClick } from '../lib/sound.js';

const COPY = {
  es: { help: 'Toca una porción para comerla. Tócala otra vez para devolverla.', eaten: 'Porciones comidas', of: 'de', reset: 'Pizza nueva', slice: (p: number, s: number, on: boolean) => `${on ? 'Devolver' : 'Comer'} porción ${s + 1}${p ? ` de la pizza ${p + 1}` : ''}` },
  en: { help: 'Tap a slice to eat it. Tap it again to put it back.', eaten: 'Slices eaten', of: 'of', reset: 'New pizza', slice: (p: number, s: number, on: boolean) => `${on ? 'Put back' : 'Eat'} slice ${s + 1}${p ? ` of pizza ${p + 1}` : ''}` },
};
const PEP = [[0.45, 0.2], [0.6, 0.55], [0.3, 0.7], [0.75, 0.3], [0.5, 0.85]];

function slicePath(i: number, n: number, r: number) {
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
  return `M0 0 L${r * Math.cos(a0)} ${r * Math.sin(a0)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)}Z`;
}

/** Pizza dibujada a mano: el niño come porciones y ve la fracción que se comió. */
export function PizzaFraction({ aid, lang }: { aid: PizzaAid; lang: Lang }) {
  const c = COPY[lang];
  const [eaten, setEaten] = useState<string[]>([]);
  const total = aid.pizzas * aid.slices;
  const size = aid.pizzas > 1 ? 130 : 220;
  return (
    <figure className="pizza-fraction">
      <div className="pizza-row">
        {Array.from({ length: aid.pizzas }, (_, p) => (
          <svg key={p} viewBox="-110 -110 220 220" width={size} height={size} role="group" aria-label={lang === 'es' ? `Pizza ${p + 1}` : `Pizza ${p + 1}`}>
            <circle r="104" fill="#fff" stroke="#2F3A40" strokeWidth="3" />
            {Array.from({ length: aid.slices }, (_, s) => {
              const on = eaten.includes(`${p}:${s}`);
              const mid = ((s + 0.5) / aid.slices) * 2 * Math.PI - Math.PI / 2;
              return (
                <g key={s} role="button" tabIndex={0} aria-pressed={on} aria-label={c.slice(aid.pizzas > 1 ? p : 0, s, on)} className="pizza-slice"
                  onClick={() => { playClick(); setEaten((e) => toggleSlice(e, p, s)); }}
                  onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); setEaten((e) => toggleSlice(e, p, s)); } }}>
                  {on ? (
                    <path d={slicePath(s, aid.slices, 98)} fill="#F6EFE2" stroke="#2F3A40" strokeWidth="2.5" strokeDasharray="6 5" />
                  ) : (
                    <>
                      <path d={slicePath(s, aid.slices, 98)} fill="#E9A75B" stroke="#2F3A40" strokeWidth="2.5" strokeLinejoin="round" />
                      <path d={slicePath(s, aid.slices, 84)} fill="#F7D46B" />
                      {PEP.slice(0, aid.slices >= 8 ? 2 : 3).map(([d, t], k) => {
                        const a = mid + (t! - 0.5) * (Math.PI / aid.slices);
                        return <circle key={k} cx={Math.cos(a) * 80 * d!} cy={Math.sin(a) * 80 * d!} r="8" fill="#D9534F" stroke="#2F3A40" strokeWidth="1.5" />;
                      })}
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        ))}
      </div>
      <figcaption className="hint-text">{c.help}</figcaption>
      <p className="pizza-count" aria-live="polite">
        {c.eaten}: <b>{eaten.length}</b> {c.of} {total}
        {eaten.length > 0 && aid.pizzas === 1 ? <> → <FractionNumber num={eaten.length} den={aid.slices} lang={lang} /></> : null}
      </p>
      {eaten.length ? <button type="button" className="btn-secondary" onClick={() => setEaten([])}>{c.reset}</button> : null}
    </figure>
  );
}
