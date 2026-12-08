import type { ExercisePublic, NextExercisePublic } from "../api/types.js";

/**
 * Recuerda en qué pregunta iba el niño dentro del diagnóstico o de una práctica, para que al recargar
 * la página —o cuando el celular descarta la pestaña al cambiar de app— se retome la misma sesión en la
 * pregunta sin responder, sin perder el avance (revisión 2026-12-04). Vive solo en esta pestaña
 * (sessionStorage), como la pantalla recordada (screenMemory). Nunca guarda la respuesta correcta:
 * el ejercicio es el mismo que entregó el servidor, sin la clave.
 */
export interface SavedPlacement {
  sessionId: string;
  exercise: ExercisePublic;
  answered: number;
  max: number;
}

export interface SavedPractice {
  skillId: string | null;
  sessionId: string;
  exercise: NextExercisePublic;
  /** Ya respondió esta pregunta (estaba viendo la respuesta): al retomar sigue con la siguiente. */
  answered: boolean;
  answeredCount: number;
  level: number;
  starsThisSession: number;
  correctThisSession: number;
  streak: number;
  climbResults: boolean[];
  usedPauseKeys: string[];
  /** Ya usó «Quitar 2 alternativas» en esta práctica, y cuáles ocultó en la pregunta actual. */
  fiftyUsed?: boolean;
  hiddenOptionIds?: string[];
}

const PLACEMENT = (childId: string) => `eureka.placement.${childId}`;
const PRACTICE = (childId: string) => `eureka.practice.${childId}`;

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

function read<T>(key: string, valid: (v: Partial<T>) => boolean): T | null {
  try {
    const raw = storage()?.getItem(key);
    if (!raw) return null;
    const v = JSON.parse(raw) as Partial<T>;
    return valid(v) ? (v as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    storage()?.setItem(key, JSON.stringify(value));
  } catch {
    // Sin almacenamiento (modo privado): la recarga empieza de nuevo, como antes.
  }
}

function remove(key: string) {
  try {
    storage()?.removeItem(key);
  } catch {
    // nada que limpiar
  }
}

export const readPlacement = (childId: string) =>
  read<SavedPlacement>(PLACEMENT(childId), (v) => typeof v.sessionId === "string" && !!v.exercise && typeof v.answered === "number" && typeof v.max === "number");
export const savePlacement = (childId: string, v: SavedPlacement) => write(PLACEMENT(childId), v);
export const clearPlacement = (childId: string) => remove(PLACEMENT(childId));

/** Solo se retoma la práctica del mismo tema que se eligió. */
export const readPractice = (childId: string, skillId: string | null) => {
  const v = read<SavedPractice>(PRACTICE(childId), (p) => typeof p.sessionId === "string" && !!p.exercise && typeof p.answeredCount === "number");
  return v && v.skillId === skillId ? v : null;
};
export const savePractice = (childId: string, v: SavedPractice) => write(PRACTICE(childId), v);
export const clearPractice = (childId: string) => remove(PRACTICE(childId));
