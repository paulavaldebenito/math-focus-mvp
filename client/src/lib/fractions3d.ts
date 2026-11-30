/**
 * Lógica del material concreto 3D de fracciones (specs/026): un entero (cilindro o cubo) y piezas
 * que son fracciones de ese MISMO entero. El niño las arrastra sobre el entero para comparar cuánto
 * espacio ocupa cada una. Módulo puro, sin three.js: lo usa la escena 3D y su versión plana.
 */
export type WholeShape = "cilindro" | "cubo";

export interface FractionPiece {
  num: number;
  den: number;
}

/** Radio del cilindro y medio lado del cubo, en unidades de la escena. */
export const WHOLE_SIZE = 1;
/** Alto de cada capa: cada pieza puesta sobre el entero ocupa su propia capa, de abajo hacia arriba. */
export const LAYER_HEIGHT = 0.4;
/** Distancia desde el centro del entero (en el plano del piso) a la que una pieza «cae» sobre él. */
export const SNAP_DISTANCE = 1.35;

export function fractionValue(p: FractionPiece): number {
  return p.num / p.den;
}

export function fractionLabel(p: FractionPiece): string {
  return `${p.num}/${p.den}`;
}

/** Ángulo del sector de cilindro (radianes) para una fracción del entero. */
export function sectorAngle(p: FractionPiece): number {
  return 2 * Math.PI * fractionValue(p);
}

/** Ancho de la tajada de cubo para una fracción del entero (el cubo mide 2 × WHOLE_SIZE de lado). */
export function slabWidth(p: FractionPiece): number {
  return 2 * WHOLE_SIZE * fractionValue(p);
}

/** ¿La pieza soltada en (x, z) cae sobre el entero? */
export function snapsOntoWhole(x: number, z: number): boolean {
  return Math.hypot(x, z) <= SNAP_DISTANCE;
}

/** Dónde espera cada pieza antes de ponerla: repartidas a los lados del entero. */
export function restingPosition(index: number, count: number): { x: number; z: number } {
  const side = index % 2 === 0 ? -1 : 1;
  const row = Math.floor(index / 2);
  const rows = Math.ceil(count / 2);
  return { x: side * 2.05, z: 0.5 + (row - (rows - 1) / 2) * 1.6 };
}

/**
 * Orden de las capas: la pieza que se puso primero va abajo. Devuelve, para cada pieza, su capa
 * (0, 1, …) o null si no está sobre el entero.
 */
export function layersFor(placedOrder: readonly number[], count: number): (number | null)[] {
  const layers: (number | null)[] = Array.from({ length: count }, () => null);
  placedOrder.forEach((piece, layer) => {
    if (piece >= 0 && piece < count) layers[piece] = layer;
  });
  return layers;
}

/** Agrega o saca una pieza del entero, manteniendo el orden en que se pusieron. */
export function togglePlaced(placedOrder: readonly number[], piece: number, onWhole: boolean): number[] {
  const rest = placedOrder.filter((p) => p !== piece);
  return onWhole ? [...rest, piece] : rest;
}
