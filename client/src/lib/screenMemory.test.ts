import { describe, expect, it } from "vitest";
import { readScreen, saveScreen, toRememberedStage } from "./screenMemory";

function memory() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
}

describe("screenMemory: recargar vuelve a la misma pantalla", () => {
  it("retoma la práctica del mismo tema", () => {
    const s = memory();
    saveScreen("c1", { stage: "practice", isNewChild: false, skill: { id: "k", name: "Suma", nameEn: null } }, s);
    expect(readScreen("c1", s)).toEqual({ stage: "practice", isNewChild: false, skill: { id: "k", name: "Suma", nameEn: null } });
  });
  it("un perfil nuevo no se salta el diagnóstico", () => {
    const s = memory();
    saveScreen("c1", { stage: "choose-interest", isNewChild: true, skill: null }, s);
    expect(readScreen("c1", s)?.isNewChild).toBe(true);
  });
  it("el espacio familia nunca se restaura abierto", () => {
    expect(toRememberedStage("dashboard")).toBe("home");
    expect(toRememberedStage("edit-interests")).toBe("home");
  });
  it("práctica sin tema vuelve al mapa; datos rotos se ignoran", () => {
    const s = memory();
    s.setItem("eureka.screen.c1", JSON.stringify({ stage: "practice", skill: null }));
    expect(readScreen("c1", s)?.stage).toBe("map");
    s.setItem("eureka.screen.c2", "{roto");
    expect(readScreen("c2", s)).toBeNull();
    expect(readScreen("otro", s)).toBeNull();
  });
});
