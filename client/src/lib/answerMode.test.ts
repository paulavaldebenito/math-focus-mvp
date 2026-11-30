import { describe, expect, it } from "vitest";
import type { ExercisePublic } from "../api/types.js";
import { fitsGame, gameLabelFor, gamePosition, isGameEligible } from "./answerMode.js";

const base = (options: ExercisePublic["options"], extra: Partial<ExercisePublic> = {}): ExercisePublic => ({
  id: "e1",
  prompt: "¿Quién tiene menos lápices?",
  options,
  ...extra,
});

describe("gameLabelFor", () => {
  const opt = { id: "o", label: "No se puede saber", labelEn: "You can't tell", gameLabel: "No se sabe", gameLabelEn: null };

  it("usa la versión corta si existe", () => {
    expect(gameLabelFor(opt, "es")).toBe("No se sabe");
  });

  it("en inglés usa la versión corta en inglés y si no, la traducción normal", () => {
    expect(gameLabelFor(opt, "en")).toBe("You can't tell");
    expect(gameLabelFor({ ...opt, gameLabelEn: "Can't tell" }, "en")).toBe("Can't tell");
  });

  it("sin traducción, cae al español", () => {
    expect(gameLabelFor({ id: "o", label: "Sofía" }, "en")).toBe("Sofía");
  });
});

describe("isGameEligible", () => {
  const short = [
    { id: "a", label: "Sofía" },
    { id: "b", label: "Tomás" },
    { id: "c", label: "Tienen lo mismo", labelEn: "They have the same", gameLabel: "Lo mismo", gameLabelEn: "The same" },
    { id: "d", label: "9" },
  ];

  it("acepta un ejercicio normal con alternativas cortas (o acortadas)", () => {
    expect(isGameEligible(base(short), "es")).toBe(true);
    expect(isGameEligible(base(short), "en")).toBe(true);
  });

  it("rechaza si una alternativa no cabe en el idioma del niño", () => {
    const long = [...short.slice(0, 3), { id: "d", label: "Luna el más largo, Rocky el más corto" }];
    expect(isGameEligible(base(long), "es")).toBe(false);
    const longEn = [{ id: "a", label: "Hay igual", labelEn: "There are the same" }, { id: "b", label: "Rojas" }];
    expect(isGameEligible(base(longEn), "es")).toBe(true);
    expect(isGameEligible(base(longEn), "en")).toBe(false);
  });

  it("rechaza las fracciones 3D, que tienen su propia interacción", () => {
    const visual = { kind: "fracciones3d" as const, whole: "cubo" as const, pieces: [{ num: 1, den: 2 }] };
    expect(isGameEligible(base(short, { visual }), "es")).toBe(false);
  });
});

describe("fitsGame", () => {
  it("rechaza palabras que se cortarían dentro de un globo o cartel", () => {
    const long = [{ id: "a", label: "Cilindro" }, { id: "b", label: "Cono" }, { id: "c", label: "Cubo" }, { id: "d", label: "Prisma rectangular", gameLabel: "Paralelepípedo" }];
    expect(isGameEligible(base(long), "es")).toBe(true);
    expect(fitsGame(base(long), "es", "globos")).toBe(false);
    expect(fitsGame(base(long), "es", "laberinto")).toBe(false);
  });

  it("acepta frases cortas de palabras cortas", () => {
    const ok = [{ id: "a", label: "Lo mismo" }, { id: "b", label: "No se sabe" }, { id: "c", label: "Rosa" }, { id: "d", label: "Pedro" }];
    expect(fitsGame(base(ok), "es", "globos")).toBe(true);
    expect(fitsGame(base(ok), "es", "laberinto")).toBe(true);
  });

  it("con 3 alternativas, el laberinto acepta palabras algo más largas", () => {
    const three = [{ id: "a", label: "Amarillas" }, { id: "b", label: "Rojas" }, { id: "c", label: "Cuadrados" }];
    expect(fitsGame(base(three), "es", "laberinto")).toBe(true);
    const word11 = [{ id: "a", label: "Rectángulos" }, { id: "b", label: "Rojas" }, { id: "c", label: "Azul" }];
    expect(fitsGame(base(word11), "es", "globos")).toBe(false);
    expect(fitsGame(base(word11), "es", "laberinto")).toBe(true);
  });
});

describe("gamePosition", () => {
  it("reparte en 2 columnas y 2 filas, sin repetir lugar", () => {
    for (const n of [2, 3, 4]) {
      const spots = Array.from({ length: n }, (_, i) => gamePosition(i, n));
      expect(new Set(spots.map((p) => `${p.x}-${p.row}`)).size).toBe(n);
      for (const p of spots) expect([25, 50, 75]).toContain(p.x);
    }
  });
});
