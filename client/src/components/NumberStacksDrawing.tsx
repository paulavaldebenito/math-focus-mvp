import type { ExerciseOptionPublic } from '../api/types.js';
import { IllustratedObject } from './IllustratedObject.js';

/**
 * Una fila por alternativa: su número y esa cantidad de objetos, para comparar de un vistazo
 * («¿Cuál es el número mayor: 3, 9, 6 u 8?»). Las cantidades salen del registro revisado.
 */
export function NumberStacksDrawing({
  stacks,
  options,
}: {
  stacks: Record<string, number>;
  options: ExerciseOptionPublic[];
}) {
  return (
    <span className="number-stacks" aria-hidden="true">
      {options.map((option) => {
        const quantity = stacks[option.id];
        if (quantity === undefined) return null;
        return (
          <span className="number-stack" key={option.id}>
            <span className="number-stack-count">{quantity}</span>
            <span className="number-stack-objects">
              {Array.from({ length: quantity }, (_, i) => (
                <IllustratedObject key={i} emoji="🐞" />
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
