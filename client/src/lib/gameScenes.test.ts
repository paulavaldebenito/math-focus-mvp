import { describe, expect, it } from "vitest";
import { exerciseSceneFor, SCENE_KEYS, sceneFor } from "./gameScenes.js";

describe("sceneFor", () => {
  it("usa el interés de la historia de la pregunta", () => {
    expect(sceneFor("dinosaurios", ["futbol"]).key).toBe("dinosaurios");
  });

  it("con una pregunta neutra usa el primer interés conocido del niño", () => {
    expect(sceneFor(null, ["inventado", "futbol", "musica"]).key).toBe("futbol");
  });

  it("sin intereses, o con un tema desconocido, usa el escenario neutro", () => {
    expect(sceneFor(null, []).key).toBe("neutro");
    expect(sceneFor("otro", []).key).toBe("neutro");
  });

  it("un ejercicio neutro nunca hereda objetos del primer interés del niño", () => {
    expect(exerciseSceneFor(null).key).toBe("neutro");
    expect(exerciseSceneFor("dinosaurios").key).toBe("dinosaurios");
  });

  it("los 10 intereses tienen escenario completo, con premios en español e inglés", () => {
    for (const k of SCENE_KEYS) {
      const s = sceneFor(k);
      expect(s.key).toBe(k);
      expect(s.prizes.length).toBeGreaterThan(0);
      for (const p of s.prizes) {
        expect(p.name.es.trim()).not.toBe("");
        expect(p.name.en.trim()).not.toBe("");
      }
      expect(s.climb.es && s.climb.en && s.target.name.es && s.target.name.en).toBeTruthy();
    }
  });
});

