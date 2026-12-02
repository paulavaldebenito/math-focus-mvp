import { describe, expect, it } from "vitest";
import { needsBreathing, nextWrongStreak } from "./wrongStreak";

describe("respiración tras 3 errores seguidos", () => {
  it("al tercer error seguido toca respirar", () => {
    let s = 0;
    s = nextWrongStreak(s, false); s = nextWrongStreak(s, false);
    expect(needsBreathing(s)).toBe(false);
    s = nextWrongStreak(s, false);
    expect(needsBreathing(s)).toBe(true);
  });
  it("un acierto reinicia la cuenta", () => {
    let s = nextWrongStreak(nextWrongStreak(0, false), false);
    s = nextWrongStreak(s, true);
    expect(s).toBe(0);
    expect(needsBreathing(nextWrongStreak(s, false))).toBe(false);
  });
});
