import { describe, expect, it } from "vitest";
import { cleanChampionName, rankRows, sessionPoints, type ScoredAttempt } from "../sessionScore.js";

const a = (isCorrect: boolean, hintsUsed = 0): ScoredAttempt => ({ isCorrect, hintsUsed, attemptNumber: 1, isSpotError: false });

describe("puntaje de la práctica (specs/035)", () => {
  it("100 por acierto, +50 sin pistas y combo creciente que tope en 100", () => {
    expect(sessionPoints([a(true)])).toBe(150);
    expect(sessionPoints([a(true), a(true)])).toBe(150 + 175);
    // 6 aciertos seguidos sin pistas: 6×150 + (0+25+50+75+100+100)
    expect(sessionPoints(Array.from({ length: 6 }, () => a(true)))).toBe(900 + 350);
  });
  it("equivocarse nunca resta y corta el combo", () => {
    expect(sessionPoints([a(false)])).toBe(0);
    expect(sessionPoints([a(true), a(false), a(true)])).toBe(300);
  });
  it("con pista vale 100 y mantiene el combo", () => {
    expect(sessionPoints([a(true, 1), a(true, 2)])).toBe(100 + 125);
  });
  it("es determinista y no depende de nada fuera de los intentos", () => {
    const list = [a(true), a(false), a(true, 1)];
    expect(sessionPoints(list)).toBe(sessionPoints([...list]));
  });
});

describe("tabla de campeones", () => {
  it("ordena por puntos y en empate gana quien llegó primero", () => {
    const d = (s: string) => new Date(`2026-11-${s}T10:00:00Z`);
    const rows = [
      { id: "b", points: 500, name: null, createdAt: d("02") },
      { id: "a", points: 500, name: null, createdAt: d("01") },
      { id: "c", points: 900, name: null, createdAt: d("03") },
    ];
    expect(rankRows(rows).map((r) => r.id)).toEqual(["c", "a", "b"]);
  });
  it("el nombre queda en mayúsculas, sin símbolos y hasta 12 letras", () => {
    expect(cleanChampionName("  sofía ")).toBe("SOFÍA");
    expect(cleanChampionName("Ñandú   rey")).toBe("ÑANDÚ REY");
    expect(cleanChampionName("<script>x</script>")).toBe("SCRIPTXSCRIP");
    expect(cleanChampionName("https://a.b")).toBe("HTTPSAB");
    expect(cleanChampionName("!!!")).toBeNull();
    expect(cleanChampionName("supercampeonazo")).toHaveLength(12);
  });
});
