import type { ExerciseOptionPublic } from '../api/types.js';

/// Recta con los números del ejercicio marcados: de izquierda a derecha se ve el orden.
export function NumberLinePoints({ numbers }: { numbers: number[] }) {
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  const span = max - min || 1;
  return (
    <span className="number-line-points" aria-hidden="true">
      <span className="number-line-axis" />
      {numbers.map((n, i) => (
        <span
          className="number-line-point"
          key={`${n}-${i}`}
          style={{ left: `${8 + ((n - min) / span) * 84}%` }}
        >
          <span className="number-line-dot" />
          <span className="number-line-num">{n}</span>
        </span>
      ))}
    </span>
  );
}

/**
 * Una barra por alternativa, llena hasta su valor sobre 100, con el texto de la alternativa
 * («7/10», «68%», «0,65», «3/5»). Los valores salen del registro revisado.
 */
export function ValueBarDrawing({
  bars,
  options,
}: {
  bars: Record<string, number>;
  options: ExerciseOptionPublic[];
}) {
  return (
    <span className="value-bars" aria-hidden="true">
      {options.map((option) => {
        const filled = bars[option.id];
        if (filled === undefined) return null;
        return (
          <span className="value-bar" key={option.id}>
            <span className="value-bar-label">{option.label}</span>
            <span className="value-bar-track">
              <span className="value-bar-fill" style={{ width: `${filled}%` }} />
            </span>
          </span>
        );
      })}
    </span>
  );
}
