/** Figuras 3D que el niño puede girar y tocar. Datos puros: cuántas caras tiene cada una y su red. */
export type SolidKind = 'cubo' | 'cilindro';

export const SOLID_FACES: Record<SolidKind, number> = { cubo: 6, cilindro: 3 };

/** Marca o desmarca una cara tocada; devuelve el nuevo conjunto (no muta). */
export function toggleFace(touched: readonly number[], face: number): number[] {
  return touched.includes(face) ? touched.filter((f) => f !== face) : [...touched, face];
}
