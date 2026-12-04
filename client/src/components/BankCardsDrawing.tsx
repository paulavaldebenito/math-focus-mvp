import { EquationBlank } from './EquationBlank.js';
import { IllustratedObject } from './IllustratedObject.js';

export interface BankCards {
  /** Lo que se reparte o se junta, arriba («$72 en total», «48 kg»); «?» si es lo que se pregunta. */
  total: string;
  /** Una tarjeta por objeto del enunciado, con su valor («$10») o «?» si es lo que se pregunta. */
  count: number;
  object: string;
  each: string;
  equation: string;
}

/**
 * Precios y medidas (revisión banco 2026-12-03): la plata y los kilos no se cuentan como objetos.
 * Se dibujan los objetos del enunciado como tarjetas, con el mismo estilo de «repartir un precio»
 * (md-price-total + md-card); lo preguntado va como «?».
 */
export function BankCardsDrawing({ cards }: { cards: BankCards }) {
  return <div className="md-model" role="img" aria-label={`${cards.total}; ${cards.count} × ${cards.each}`}>
    <div className="md-price-total">{cards.total}</div>
    <div className="md-rods">{Array.from({ length: cards.count }, (_, i) => <span key={i} className="md-card"><span className="md-obj"><IllustratedObject emoji={cards.object} /></span><span>{cards.each}</span></span>)}</div>
    <div className="counting-equation">{cards.equation} = <EquationBlank /></div>
  </div>;
}
