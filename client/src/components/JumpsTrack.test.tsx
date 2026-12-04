import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { JumpsTrack } from "./JumpsTrack.js";

describe("JumpsTrack: saltos en la recta (specs/038)", () => {
  it("el sapito: 5 arcos de −2 desde el 20 hasta 10", () => {
    const { container } = render(<JumpsTrack lang="es" visual={{ kind: "saltos", emoji: "🐸", start: 20, legs: [{ step: 2, count: 5, back: true }], end: null }} />);
    expect(container.querySelectorAll(".jumps-arc")).toHaveLength(5);
    expect(screen.getAllByText("−2")).toHaveLength(5);
    // Se pregunta dónde termina: se dibuja «?», no el 10.
    expect(screen.queryByText("10")).toBeNull();
    expect(screen.getByText("?")).toBeInTheDocument();
    // Hacia atrás la fila se lee de menor a mayor: «?» primero y el 20 al final.
    const nums = [...container.querySelectorAll(".jumps-num")].map((n) => n.textContent);
    expect(nums).toEqual(["?", "20"]);
    expect(screen.getByRole("img")).toHaveAccessibleName(/parte en 20/);
  });

  it("de 20 a 6 hacia atrás de a uno son 14 saltos", () => {
    const { container } = render(<JumpsTrack lang="es" visual={{ kind: "saltos", emoji: "🧒", start: 20, legs: [{ step: 1, count: null, back: true }], end: 6 }} />);
    expect(container.querySelectorAll(".jumps-arc")).toHaveLength(14);
    expect(screen.getAllByText("−1")).toHaveLength(14);
    expect(screen.getByText("6")).toBeInTheDocument();
  });

  it("dos tramos: punto intermedio sin número y números con separador de miles", () => {
    const { container } = render(
      <JumpsTrack lang="es" visual={{ kind: "saltos", emoji: "🚀", start: 2000, legs: [{ step: 1000, count: 2, back: false }, { step: 1, count: 8, back: true }], end: null }} />,
    );
    expect(screen.getByText("2.000")).toBeInTheDocument();
    // Cada tramo va en su fila; el punto intermedio cierra un tramo y abre el siguiente.
    expect(container.querySelectorAll(".jumps-track")).toHaveLength(2);
    expect(screen.getAllByText("4.000")).toHaveLength(2);
  });

  it("si se pregunta el tamaño del salto, cada arco muestra «?»", () => {
    const { container } = render(<JumpsTrack lang="es" visual={{ kind: "saltos", emoji: "🦊", start: 63, legs: [{ step: null, count: 9, back: true }], end: 0 }} />);
    expect(container.querySelectorAll(".jumps-arc")).toHaveLength(9);
    expect(screen.queryByText("−7")).toBeNull();
    expect(screen.getAllByText("?")).toHaveLength(9);
  });
});
