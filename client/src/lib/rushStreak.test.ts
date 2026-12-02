import { describe, expect, it } from "vitest";
import { needsMovement, nextRushStreak } from "./rushStreak.js";

describe("rushStreak", () => {
  it("3 respuestas seguidas en menos de 3 s piden movimiento", () => {
    let s = 0;
    for (const ms of [800, 1500, 2999]) s = nextRushStreak(s, ms);
    expect(needsMovement(s)).toBe(true);
  });
  it("una respuesta rápida y correcta no cuenta como apuro", () => {
    expect(nextRushStreak(2, 800, true)).toBe(0);
  });
  it("una respuesta de 3 s o más reinicia la cuenta", () => {
    let s = nextRushStreak(nextRushStreak(0, 500), 700);
    s = nextRushStreak(s, 3000);
    expect(s).toBe(0);
    expect(needsMovement(nextRushStreak(nextRushStreak(s, 500), 500))).toBe(false);
  });
});
