// Escenarios de los juegos de respuesta según el interés (specs/027). Solo cambian la apariencia:
// la mecánica, las alternativas y el diagnóstico son los mismos en todos. Diseño propio de Eureka:
// sin equipos, personajes ni marcas reales.
import type { Lang } from "./i18n.js";

/** Mismo catálogo cerrado que INTEREST_KEYS en server/src/domain/interests.ts. */
export const SCENE_KEYS = [
  "futbol", "animales", "musica", "videojuegos", "espacio",
  "dinosaurios", "cocina", "naturaleza", "deportes", "vehiculos",
] as const;
export type SceneKey = (typeof SCENE_KEYS)[number] | "neutro";

type Bi = { es: string; en: string };

export interface GameScene {
  key: SceneKey;
  /** Fondo (arriba → abajo) y acento, en colores que contrastan con el texto NAVY de la app. */
  sky: [string, string];
  accent: string;
  /** Lo que reemplaza a los globos: el objeto que se toca para responder. */
  target: { icon: string; name: Bi };
  /** Centro de la ruleta. */
  wheelHub: string;
  /** Hacia dónde sube la mascota en la escalera. */
  climb: Bi;
  /** Premios que se pueden ganar (siempre se gana algo; nunca se pierde). */
  prizes: Array<{ icon: string; name: Bi }>;
  /** Diagnóstico como expedición (specs/029): adónde camina la mascota y cómo se llama el viaje. */
  expedition: { goal: string; name: Bi };
}

const SCENES: Record<SceneKey, GameScene> = {
  neutro: {
    key: "neutro", sky: ["#DDF1F0", "#FBF3E3"], accent: "#2BA6A4",
    target: { icon: "🎈", name: { es: "globos", en: "balloons" } }, wheelHub: "🦊",
    climb: { es: "Sube a la cima de la montaña", en: "Climb to the top of the mountain" },
    prizes: [{ icon: "⭐", name: { es: "Estrella", en: "Star" } }, { icon: "🎨", name: { es: "Color nuevo para tu mascota", en: "New color for your pet" } }],
    expedition: { goal: "🗺️", name: { es: "la montaña del mapa", en: "the map mountain" } },
  },
  futbol: {
    key: "futbol", sky: ["#D8F0D2", "#F3FAEF"], accent: "#2E9E6A",
    target: { icon: "⚽", name: { es: "pelotas", en: "balls" } }, wheelHub: "⚽",
    climb: { es: "Llega a la final del torneo", en: "Reach the tournament final" },
    prizes: [{ icon: "👕", name: { es: "Camiseta", en: "Jersey" } }, { icon: "🏆", name: { es: "Copa", en: "Trophy" } }],
    expedition: { goal: "🏟️", name: { es: "el estadio", en: "the stadium" } },
  },
  animales: {
    key: "animales", sky: ["#E6F3DA", "#FBF6EA"], accent: "#8C6A43",
    target: { icon: "🦋", name: { es: "mariposas", en: "butterflies" } }, wheelHub: "🐾",
    climb: { es: "Sube a la copa del árbol", en: "Climb to the top of the tree" },
    prizes: [{ icon: "🐶", name: { es: "Perrito", en: "Puppy" } }, { icon: "🐱", name: { es: "Gatito", en: "Kitten" } }],
    expedition: { goal: "🌳", name: { es: "el gran árbol", en: "the big tree" } },
  },
  musica: {
    key: "musica", sky: ["#EDE4F6", "#FBF3E3"], accent: "#7A5BB0",
    target: { icon: "🎵", name: { es: "notas", en: "notes" } }, wheelHub: "🎵",
    climb: { es: "Sube al escenario", en: "Get up on stage" },
    prizes: [{ icon: "🎸", name: { es: "Guitarra", en: "Guitar" } }, { icon: "🥁", name: { es: "Tambor", en: "Drum" } }],
    expedition: { goal: "🎸", name: { es: "el escenario", en: "the stage" } },
  },
  videojuegos: {
    key: "videojuegos", sky: ["#DCE6F7", "#F2F6FC"], accent: "#3B6FC9",
    target: { icon: "🪙", name: { es: "monedas", en: "coins" } }, wheelHub: "🎮",
    climb: { es: "Gana la partida", en: "Win the game" },
    prizes: [{ icon: "💎", name: { es: "Gema", en: "Gem" } }, { icon: "🎮", name: { es: "Mando", en: "Controller" } }],
    expedition: { goal: "🏰", name: { es: "el castillo del último nivel", en: "the final-level castle" } },
  },
  espacio: {
    key: "espacio", sky: ["#D9DDF2", "#F1F2FA"], accent: "#3E4FA3",
    target: { icon: "🫧", name: { es: "burbujas espaciales", en: "space bubbles" } }, wheelHub: "🪐",
    climb: { es: "Viaja a la Luna", en: "Travel to the Moon" },
    prizes: [{ icon: "⭐", name: { es: "Estrella fugaz", en: "Shooting star" } }, { icon: "🚀", name: { es: "Cohete", en: "Rocket" } }],
    expedition: { goal: "🪐", name: { es: "el planeta de los anillos", en: "the ringed planet" } },
  },
  dinosaurios: {
    key: "dinosaurios", sky: ["#F6E3CF", "#FBF3E3"], accent: "#C9653F",
    target: { icon: "🥚", name: { es: "huevos", en: "eggs" } }, wheelHub: "🦕",
    climb: { es: "Sube al volcán", en: "Climb the volcano" },
    prizes: [{ icon: "🦴", name: { es: "Fósil", en: "Fossil" } }, { icon: "🦕", name: { es: "Dinosaurio", en: "Dinosaur" } }],
    expedition: { goal: "🌋", name: { es: "el volcán", en: "the volcano" } },
  },
  cocina: {
    key: "cocina", sky: ["#FBE5DC", "#FDF6EE"], accent: "#D9634A",
    target: { icon: "🫧", name: { es: "burbujas de jabón", en: "soap bubbles" } }, wheelHub: "🍕",
    climb: { es: "Arma una torta de pisos", en: "Build a layer cake" },
    prizes: [{ icon: "🧁", name: { es: "Cupcake", en: "Cupcake" } }, { icon: "🍓", name: { es: "Frutilla", en: "Strawberry" } }],
    expedition: { goal: "🍰", name: { es: "la gran torta", en: "the big cake" } },
  },
  naturaleza: {
    key: "naturaleza", sky: ["#DCEFE4", "#F4FAF5"], accent: "#3E8E5E",
    target: { icon: "🍃", name: { es: "hojas", en: "leaves" } }, wheelHub: "🌻",
    climb: { es: "Sube el cerro", en: "Climb the hill" },
    prizes: [{ icon: "🌹", name: { es: "Flor", en: "Flower" } }, { icon: "🐞", name: { es: "Chinita", en: "Ladybug" } }],
    expedition: { goal: "🏝️", name: { es: "la isla", en: "the island" } },
  },
  deportes: {
    key: "deportes", sky: ["#DCEBF6", "#F3F8FC"], accent: "#2A7FB8",
    target: { icon: "🏀", name: { es: "pelotas", en: "balls" } }, wheelHub: "🏅",
    climb: { es: "Llega al podio", en: "Reach the podium" },
    prizes: [{ icon: "🥇", name: { es: "Medalla", en: "Medal" } }, { icon: "👟", name: { es: "Zapatillas", en: "Sneakers" } }],
    expedition: { goal: "🏅", name: { es: "el podio", en: "the podium" } },
  },
  vehiculos: {
    key: "vehiculos", sky: ["#E4E9EE", "#F6F8FA"], accent: "#C94F3F",
    target: { icon: "🎈", name: { es: "globos", en: "balloons" } }, wheelHub: "🚗",
    climb: { es: "Llega a la meta", en: "Reach the finish line" },
    prizes: [{ icon: "🚗", name: { es: "Auto de carrera", en: "Race car" } }, { icon: "🚂", name: { es: "Tren", en: "Train" } }],
    expedition: { goal: "🏁", name: { es: "la meta", en: "the finish line" } },
  },
};

const isSceneKey = (k: string | null | undefined): k is Exclude<SceneKey, "neutro"> =>
  !!k && (SCENE_KEYS as readonly string[]).includes(k);

/**
 * Escenario para la pregunta que toca: el interés de su historia; si es neutra, el primer interés
 * del niño; si no tiene, el neutro. Así la historia y el escenario siempre coinciden.
 */
export function sceneFor(exerciseTheme: string | null | undefined, childInterests: readonly string[] = []): GameScene {
  if (isSceneKey(exerciseTheme)) return SCENES[exerciseTheme];
  const first = childInterests.find(isSceneKey);
  return first ? SCENES[first] : SCENES.neutro;
}

/** Escenario estricto de un ejercicio: una historia neutra nunca toma objetos de otro interés. */
export function exerciseSceneFor(exerciseTheme: string | null | undefined): GameScene {
  return isSceneKey(exerciseTheme) ? SCENES[exerciseTheme] : SCENES.neutro;
}

export const sceneText = (b: Bi, lang: Lang) => b[lang];
