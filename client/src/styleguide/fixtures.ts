import type { ExerciseOptionPublic } from "../api/types.js";
import { exerciseSceneFor, sceneFor, type GameScene } from "../lib/gameScenes.js";

/** Datos ficticios para los ejemplos del catálogo. No son contenido curricular. */

/** Cuatro alternativas de "7 + 5", con su versión en inglés y una etiqueta corta de juego. */
export const SAMPLE_OPTIONS: ExerciseOptionPublic[] = [
  { id: "op-12", label: "12", labelEn: null },
  { id: "op-11", label: "11", labelEn: null },
  { id: "op-13", label: "13", labelEn: null },
  { id: "op-75", label: "Setenta y cinco", labelEn: "Seventy-five", gameLabel: "75", gameLabelEn: "75" },
];

/** Alternativa correcta de SAMPLE_OPTIONS. */
export const SAMPLE_CORRECT_ID = "op-12";
/** Alternativa incorrecta de SAMPLE_OPTIONS (error de valor posicional: escribe 7 y 5 seguidos). */
export const SAMPLE_WRONG_ID = "op-75";

/** Escena sin interés: la que ve un niño sin temas elegidos. */
export const NEUTRAL_SCENE: GameScene = exerciseSceneFor(null);
/** Escena de un niño que eligió fútbol. */
export const SOCCER_SCENE: GameScene = sceneFor(null, ["futbol"]);

/** Las respuestas de los ejemplos no hacen nada: la guía solo muestra el componente. */
export const noop = (): void => {};
