import { describe, expect, it } from "vitest";
import { BREATHING_EXERCISES } from "./pauses";
import { graduate, mindfulLevel, totalSeconds } from "./mindfulLevel";

const flor = BREATHING_EXERCISES.find((e) => e.key === "flor-vela")!;
const abeja = BREATHING_EXERCISES.find((e) => e.key === "abeja")!;

describe("atención plena graduada", () => {
  it("las primeras pausas duran unos 30 segundos", () => {
    expect(mindfulLevel(0).target).toBe(30);
    expect(totalSeconds(graduate(flor, mindfulLevel(0).target))).toBe(30);
  });
  it("con más pausas hechas, se alargan", () => {
    expect(mindfulLevel(3).target).toBe(45);
    expect(totalSeconds(graduate(flor, mindfulLevel(6).target))).toBe(60);
    expect(totalSeconds(graduate(flor, mindfulLevel(10).target))).toBe(90);
  });
  it("los guiados repiten sus pasos con sus indicaciones, sin acelerar", () => {
    const g = graduate(abeja, 90);
    expect(g.phases.length).toBe(abeja.phases.length * 2);
    expect(g.es.labels.length).toBe(g.phases.length);
    expect(g.phases.slice(0, abeja.phases.length)).toEqual(abeja.phases);
  });
});
