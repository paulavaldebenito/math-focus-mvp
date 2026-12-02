// Juegos de respuesta (specs/027): qué texto muestra cada alternativa dentro
// de un juego y qué ejercicios se pueden responder jugando. El juego cambia
// solo CÓMO se elige la alternativa: la pregunta, las alternativas y su
// diagnóstico son los mismos de siempre.
import { isFractions3D, type ExerciseOptionPublic, type ExercisePublic } from "../api/types.js";
import type { Lang } from "./i18n.js";
import { reviewedSumPair } from './reviewedSumPairs.js';

/** Largo máximo de una alternativa dentro de un globo o un cartel del laberinto. */
export const GAME_LABEL_MAX = 14;

/** Texto de la alternativa en el juego: la versión corta si existe; si no, la normal. */
export function gameLabelFor(option: ExerciseOptionPublic, lang: Lang): string {
  if (lang === "en") return option.gameLabelEn || option.labelEn || option.gameLabel || option.label;
  return option.gameLabel || option.label;
}

/**
 * true si el ejercicio se puede responder con un juego: modo normal de
 * resolver, sin interacción propia (fracciones 3D) y con todas las
 * alternativas cortas en el idioma del niño. Si no, se responde con botones
 * (sin aviso al niño). Las rondas "detecta el error" y "¿en qué paso?" tienen
 * otro tipo y nunca llegan acá.
 */
export function isGameEligible(exercise: ExercisePublic, lang: Lang): boolean {
  // Countable option drawings need the shared answer surface, not a game label.
  if (exercise.options.some(o => reviewedSumPair(exercise.id, o.id))) return false;
  if (exercise.mode !== undefined && exercise.mode !== "solve") return false;
  if (isFractions3D(exercise.visual)) return false;
  if (exercise.options.length < 2) return false;
  return exercise.options.every((o) => gameLabelFor(o, lang).length <= GAME_LABEL_MAX);
}

/**
 * Largo máximo de una palabra dentro de un globo o un cartel: una palabra no se corta por la mitad
 * (difícil de leer en 1° y 2°). Con 3 alternativas los carteles del laberinto son más anchos.
 */
export function maxWordFor(game: "globos" | "laberinto", optionCount: number): number {
  return game === "laberinto" && optionCount <= 3 ? 12 : 9;
}

/** true si el ejercicio se puede responder con ese juego sin cortar ni tapar textos. */
export function fitsGame(exercise: ExercisePublic, lang: Lang, game: "globos" | "laberinto"): boolean {
  if (!isGameEligible(exercise, lang)) return false;
  const max = maxWordFor(game, exercise.options.length);
  return exercise.options.every((o) => gameLabelFor(o, lang).split(/\s+/).every((w) => w.length <= max));
}

/** Formas de responder que el niño puede elegir (specs/027). "botones" = Normal. */
export const ANSWER_MODES = ["botones", "globos", "escalera", "laberinto"] as const;
export type AnswerMode = (typeof ANSWER_MODES)[number];

/**
 * Posición de la alternativa i de n en los juegos (globos y laberinto): siempre en 2 columnas, para que
 * cada una tenga la mitad del ancho y quepan palabras normales en un celular de 360 px. Fila 0 = arriba
 * (lejos), fila 1 = abajo (cerca). Con 3, la tercera va al centro abajo.
 */
export function gamePosition(i: number, n: number): { x: number; row: 0 | 1 } {
  if (n <= 2) return { x: i === 0 ? 25 : 75, row: 0 };
  if (n === 3 && i === 2) return { x: 50, row: 1 };
  return { x: i % 2 === 0 ? 25 : 75, row: i < 2 ? 0 : 1 };
}
