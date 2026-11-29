import type { Lang } from "./i18n.js";

export interface Interest {
  key: string;
  emoji: string;
  color: string;
  es: string;
  en: string;
}

/** Máximo de intereses por niño (server: MAX_INTERESTS). */
export const MAX_INTERESTS = 3;

/** Debe reflejar exactamente INTEREST_KEYS del servidor (server/src/domain/interests.ts). */
export const INTERESTS: Interest[] = [
  {
    key: "futbol",
    emoji: "⚽",
    color: "var(--interest-sport)",
    es: "Fútbol",
    en: "Soccer",
  },
  {
    key: "animales",
    emoji: "🦊",
    color: "var(--interest-nature)",
    es: "Animales",
    en: "Animals",
  },
  {
    key: "musica",
    emoji: "🎵",
    color: "var(--interest-music)",
    es: "Música",
    en: "Music",
  },
  {
    key: "videojuegos",
    emoji: "🎮",
    color: "var(--interest-play)",
    es: "Videojuegos",
    en: "Video games",
  },
  {
    key: "espacio",
    emoji: "🚀",
    color: "var(--interest-space)",
    es: "Espacio y planetas",
    en: "Space and planets",
  },
  {
    key: "dinosaurios",
    emoji: "🦕",
    color: "var(--interest-nature)",
    es: "Dinosaurios",
    en: "Dinosaurs",
  },
  {
    key: "cocina",
    emoji: "🧁",
    color: "var(--interest-creative)",
    es: "Cocina y repostería",
    en: "Cooking and baking",
  },
  {
    key: "naturaleza",
    emoji: "🌊",
    color: "var(--interest-water)",
    es: "Naturaleza y mar",
    en: "Nature and sea",
  },
  {
    key: "deportes",
    emoji: "🏀",
    color: "var(--interest-sport)",
    es: "Otros deportes",
    en: "Other sports",
  },
  {
    key: "vehiculos",
    emoji: "🚗",
    color: "var(--interest-creative)",
    es: "Vehículos",
    en: "Vehicles",
  },
];

export function interestName(interest: Interest, lang: Lang): string {
  return lang === "en" ? interest.en : interest.es;
}

/** Busca un interés por clave — para temar puntualmente una pantalla (p. ej. la
 * práctica) según el primer interés elegido por el niño. `undefined` si no
 * existe la clave o el niño no tiene intereses (perfil sin elegir aún). */
export function interestByKey(key: string | undefined): Interest | undefined {
  return INTERESTS.find((i) => i.key === key);
}
