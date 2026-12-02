import type { Lang } from '../lib/i18n.js';

/**
 * Fracción en formato vertical: número arriba, raya en el medio y número abajo (como en la pizarra).
 * La barra inclinada («3/8») se reserva para el texto que se lee en voz alta.
 */
export function FractionNumber({ num, den, lang = 'es', size = 'md' }: { num: number; den: number; lang?: Lang; size?: 'sm' | 'md' }) {
  const read = lang === 'es' ? `${num} sobre ${den}` : `${num} over ${den}`;
  return (
    <span className={`fraction-number fraction-number-${size}`} role="img" aria-label={read}>
      <span className="fraction-number-top">{num}</span>
      <span className="fraction-number-bar" aria-hidden="true" />
      <span className="fraction-number-bottom">{den}</span>
    </span>
  );
}
