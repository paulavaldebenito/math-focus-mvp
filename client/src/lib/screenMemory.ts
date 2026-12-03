/**
 * Recuerda en qué pantalla iba el niño para que, al recargar la página, la app vuelva ahí
 * (y no salte el diagnóstico de un perfil nuevo). Solo vive en esta pestaña (sessionStorage);
 * el espacio familia nunca se restaura abierto: vuelve a Inicio y pide el PIN otra vez.
 */
export type RememberedStage =
  | "choose-companion"
  | "choose-interest"
  | "assessment"
  | "map"
  | "practice"
  | "home";

export interface RememberedScreen {
  stage: RememberedStage;
  isNewChild: boolean;
  skill: { id: string; name: string; nameEn: string | null } | null;
}

const KEY = (childId: string) => `eureka.screen.${childId}`;
const VALID: ReadonlySet<string> = new Set(["choose-companion", "choose-interest", "assessment", "map", "practice", "home"]);

/** Pantallas que se recuerdan tal cual; las demás (familia, editar) vuelven a Inicio. */
export function toRememberedStage(stage: string): RememberedStage {
  return VALID.has(stage) ? (stage as RememberedStage) : "home";
}

export function readScreen(childId: string, storage: Pick<Storage, "getItem"> | null = safeStorage()): RememberedScreen | null {
  try {
    const raw = storage?.getItem(KEY(childId));
    if (!raw) return null;
    const v = JSON.parse(raw) as Partial<RememberedScreen>;
    if (typeof v.stage !== "string" || !VALID.has(v.stage)) return null;
    const skill = v.skill && typeof v.skill.id === "string" && typeof v.skill.name === "string"
      ? { id: v.skill.id, name: v.skill.name, nameEn: typeof v.skill.nameEn === "string" ? v.skill.nameEn : null }
      : null;
    // Sin el tema elegido no se puede retomar la práctica: vuelve al mapa.
    const stage = v.stage === "practice" && !skill ? "map" : (v.stage as RememberedStage);
    return { stage, isNewChild: v.isNewChild === true, skill };
  } catch {
    return null;
  }
}

export function saveScreen(childId: string, screen: RememberedScreen, storage: Pick<Storage, "setItem"> | null = safeStorage()): void {
  try {
    storage?.setItem(KEY(childId), JSON.stringify(screen));
  } catch {
    // Sin almacenamiento (modo privado): la recarga vuelve al mapa, como antes.
  }
}

function safeStorage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}
