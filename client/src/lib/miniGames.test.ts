import { describe, expect, it } from "vitest";
import { isValidSudoku, makeBalance, makePyramid, makeSudoku, makeSpin, SPIN_SECTORS } from "./miniGames";

describe("juegos cortitos", () => {
  it("balanza: la respuesta equilibra los dos lados y está entre 4 opciones distintas", () => {
    for (let i = 0; i < 50; i++) {
      const g = makeBalance();
      expect(g.left[0] + g.left[1]).toBe(g.right + g.answer);
      expect(g.options).toContain(g.answer);
      expect(new Set(g.options).size).toBe(4);
    }
  });
  it("pirámide: cada bloque es la suma de los dos de abajo", () => {
    for (let i = 0; i < 50; i++) {
      const { rows, hidden, answer, options } = makePyramid();
      expect(rows[1]![0]).toBe(rows[2]![0]! + rows[2]![1]!);
      expect(rows[1]![1]).toBe(rows[2]![1]! + rows[2]![2]!);
      expect(rows[0]![0]).toBe(rows[1]![0]! + rows[1]![1]!);
      expect(rows[hidden[0]]![hidden[1]]).toBe(answer);
      expect(options).toContain(answer);
    }
  });
  it("sudoku 4×4: la solución cumple filas, columnas y cuadros, con 4 casillas vacías", () => {
    for (let i = 0; i < 50; i++) {
      const s = makeSudoku();
      expect(isValidSudoku(s.solution)).toBe(true);
      expect(s.blanks).toHaveLength(4);
    }
  });
  it("sudoku: un número repetido en una fila no es válido", () => {
    expect(isValidSudoku([[1, 1, 3, 4], [3, 4, 1, 2], [2, 3, 4, 1], [4, 2, 2, 3]])).toBe(false);
  });
});

describe("giros", () => {
  it("la respuesta es la casilla tras girar en sentido horario", () => {
    for (let i = 0; i < 200; i++) {
      const g = makeSpin();
      const n = SPIN_SECTORS[g.wheel];
      expect(g.answer).toBe((g.start + g.turn) % n);
      expect(g.options).toContain(g.answer);
      expect(new Set(g.options).size).toBe(4);
    }
  });
  it("desde Verano, media vuelta (2 partes de 90°) llega a Invierno", () => {
    const seq = [0.1, 0, 0.3]; let k = 0;
    const g = makeSpin(() => seq[k++] ?? 0);
    expect(g).toMatchObject({ wheel: "estaciones", start: 0, turn: 2, answer: 2 });
  });
});
