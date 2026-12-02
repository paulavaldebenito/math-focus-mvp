import { describe, expect, it } from "vitest";
import { BREATHING_EXERCISES, MATH_MOVEMENT_EXERCISES, MOVEMENT_EXERCISES, randomBreathing, randomMovement } from "./pauses.js";

describe("pausas sin repetir en la sesión", () => {
  it("nunca elige un ejercicio ya hecho mientras queden otros", () => {
    const used = MOVEMENT_EXERCISES.slice(0, -1).map((e) => e.key);
    for (let i = 0; i < 50; i++) expect(randomMovement(used).key).toBe(MOVEMENT_EXERCISES.at(-1)!.key);
    const usedB = [BREATHING_EXERCISES[0]!.key, BREATHING_EXERCISES[1]!.key];
    for (let i = 0; i < 50; i++) expect(usedB).not.toContain(randomBreathing(usedB).key);
  });

  it("si ya se hicieron todos, igual ofrece uno (nunca deja al niño sin pausa)", () => {
    const all = BREATHING_EXERCISES.map((e) => e.key);
    expect(all).toContain(randomBreathing(all).key);
  });
});

describe("movimientos matemáticos por curso", () => {
  it("cada curso de 1° a 6° tiene al menos 4 movimientos matemáticos, con versión sentado/a en ambos idiomas", () => {
    for (let g = 1; g <= 6; g++) {
      const forGrade = MATH_MOVEMENT_EXERCISES.filter((e) => e.grades?.includes(g));
      expect(forGrade.length, `${g}°`).toBeGreaterThanOrEqual(4);
    }
    const keys = [...MATH_MOVEMENT_EXERCISES, ...MOVEMENT_EXERCISES].map((e) => e.key);
    expect(new Set(keys).size).toBe(keys.length);
    for (const e of MATH_MOVEMENT_EXERCISES) {
      for (const text of [e.es, e.en, e.seatedEs, e.seatedEn]) expect(text.length, e.key).toBeGreaterThan(20);
    }
  });

  it("con curso, ofrece también los movimientos con números de ese curso", () => {
    for (let grade = 1; grade <= 6; grade++) {
      const allowed = [...MOVEMENT_EXERCISES, ...MATH_MOVEMENT_EXERCISES.filter((e) => e.grades?.includes(grade))].map((e) => e.key);
      const seen = new Set<string>();
      for (let i = 0; i < 300; i++) {
        const m = randomMovement([], Math.random, grade);
        expect(allowed).toContain(m.key);
        seen.add(m.key);
      }
      expect([...seen].some((k) => MATH_MOVEMENT_EXERCISES.some((e) => e.key === k))).toBe(true);
    }
  });

  it("los movimientos con números usan frases cortas", () => {
    for (const e of MATH_MOVEMENT_EXERCISES) expect(e.es.length, e.key).toBeLessThanOrEqual(95);
  });

  it("sin curso, sigue usando solo los movimientos genéricos (como antes)", () => {
    for (let i = 0; i < 20; i++) expect(randomMovement().grades).toBeUndefined();
  });
});

describe("pausas guiadas paso a paso (specs/039)", () => {
  it("cada fase tiene su ícono y su indicación en español e inglés; duran hasta 3 minutos", async () => {
    const { BREATHING_EXERCISES } = await import("./pauses.js");
    const guided = BREATHING_EXERCISES.filter((e) => e.stepIcons);
    expect(guided.map((e) => e.key).sort()).toEqual(["abeja", "arbol-viento", "arcoiris", "cinco-sentidos", "fruta-consciente", "gato-despierta", "mariposa", "semaforo"]);
    for (const e of guided) {
      expect(e.stepIcons, e.key).toHaveLength(e.phases.length);
      expect(e.es.labels, e.key).toHaveLength(e.phases.length);
      expect(e.en.labels, e.key).toHaveLength(e.phases.length);
      const total = e.phases.reduce((a, b) => a + b, 0);
      expect(total, e.key).toBeGreaterThanOrEqual(30);
      expect(total, e.key).toBeLessThanOrEqual(180);
    }
  });
});

import { helpfulPauseKeys as _helpful, randomBreathing as _rb } from "./pauses.js";
describe("pausas personalizadas", () => {
  it("solo prefiere pausas medidas 2+ veces que subieron los aciertos", () => {
    expect(
      _helpful([
        { key: "globo", measured: 3, lift: 0.3 },
        { key: "abeja", measured: 1, lift: 0.9 },
        { key: "estrella", measured: 4, lift: -0.1 },
      ]),
    ).toEqual(["globo"]);
  });
  it("con preferencia, la mayoría de las veces elige la pausa que le ayudó", () => {
    expect(_rb([], () => 0.1, ["globo"]).key).toBe("globo");
    expect(_rb([], () => 0.9, ["globo"]).key).not.toBe(undefined);
  });
});
