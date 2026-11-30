import { describe, expect, it } from "vitest";
import { overallPauseEffect, summarizePauseEffects } from "../pauseEffect.js";

const at = (m: number) => new Date(2026, 10, 30, 10, m);
const att = (m: number, ok: boolean, s = "s1") => ({ sessionId: s, isCorrect: ok, createdAt: at(m) });

describe("éxito de la pausa = acierta más después que antes", () => {
  it("compara las 3 respuestas previas con las 3 siguientes de la misma sesión", () => {
    const attempts = [att(1, true), att(2, false), att(3, false), att(4, false), att(6, true), att(7, true), att(8, false), att(9, true)];
    const [r] = summarizePauseEffects(
      [{ sessionId: "s1", kind: "respiracion", exerciseKey: "globo", accepted: true, offeredAt: at(5) }],
      attempts,
    );
    expect(r!.before).toBeCloseTo(0);
    expect(r!.after).toBeCloseTo(2 / 3);
    expect(r!.lift).toBeCloseTo(2 / 3);
    expect(r!.improved).toBe(1);
  });
  it("no mide pausas sin respuestas antes o después, ni rechazadas, ni de otra sesión", () => {
    const res = summarizePauseEffects(
      [
        { sessionId: "s1", kind: "respiracion", exerciseKey: "globo", accepted: true, offeredAt: at(0) },
        { sessionId: "s1", kind: "movimiento", exerciseKey: "saltos", accepted: false, offeredAt: at(5) },
      ],
      [att(1, true), att(2, true, "s2")],
    );
    expect(res).toHaveLength(1);
    expect(res[0]!.measured).toBe(0);
    expect(res[0]!.lift).toBeNull();
    expect(overallPauseEffect(res).lift).toBeNull();
  });
  it("si empeora, el cambio es negativo y no cuenta como mejora", () => {
    const [r] = summarizePauseEffects(
      [{ sessionId: "s1", kind: "movimiento", exerciseKey: "saltos", accepted: true, offeredAt: at(5) }],
      [att(4, true), att(6, false)],
    );
    expect(r!.lift).toBe(-1);
    expect(r!.improved).toBe(0);
  });
});
