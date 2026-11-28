import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { JumpsTrack } from "./JumpsTrack.js";

describe("JumpsTrack: saltos en la recta (specs/038)", () => {
  it("el sapito: 5 arcos de −2 desde el 20 y el final con «?», sin la respuesta", () => {
    const { container } = render(<JumpsTrack lang="es" visual={{ kind: "saltos", emoji: "🐸", start: 20, legs: [{ step: 2, count: 5, back: true }], end: null }} />);
    expect(container.querySelectorAll(".jumps-arc")).toHaveLength(5);
    expect(screen.getAllByText("−2")).toHaveLength(5);
    expect(screen.getByText("?")).toBeInTheDocument();
    expect(container.textContent).not.toContain("10");
    expect(container.querySelector(".jumps-track.back")).not.toBeNull();
    expect(screen.getByRole("img")).toHaveAccessibleName(/parte en 20/);
  });

  it("muchos saltos o cantidad desconocida: un solo arco «? saltos de −1»", () => {
    const { container } = render(<JumpsTrack lang="es" visual={{ kind: "saltos", emoji: "🧒", start: 20, legs: [{ step: 1, count: null, back: true }], end: 6 }} />);
    expect(container.querySelectorAll(".jumps-arc.wide")).toHaveLength(1);
    expect(container.querySelector(".jumps-arc.wide")!.textContent).toBe("? saltosde −1");
    expect(screen.getByText("6")).toBeInTheDocument();
  });

  it("dos tramos: punto intermedio sin número y números con separador de miles", () => {
    const { container } = render(
      <JumpsTrack lang="es" visual={{ kind: "saltos", emoji: "🚀", start: 2000, legs: [{ step: 1000, count: 2, back: false }, { step: 1, count: 8, back: true }], end: null }} />,
    );
    expect(screen.getByText("2.000")).toBeInTheDocument();
    expect(container.querySelectorAll(".jumps-stop.mid")).toHaveLength(1);
    expect(container.querySelector(".jumps-track.back")).toBeNull();
  });
});
