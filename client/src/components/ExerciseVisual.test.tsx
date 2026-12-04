import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExerciseVisual } from "./ExerciseVisual.js";
import fish from "../assets/illustrated-fish.png";

describe("ExerciseVisual", () => {
  it("88 lápices conservan todos los objetos y exactamente 45 tachados en marcos de diez", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "takeaway", total: 88, removed: 45, emoji: "✏️", tenFrames: true }} />);
    expect(container.querySelectorAll(".illustrated-object")).toHaveLength(88);
    expect(container.querySelectorAll(".removed .illustrated-object")).toHaveLength(45);
    expect(container.querySelectorAll(".counting-ten-frame")).toHaveLength(8);
    for (const frame of container.querySelectorAll(".counting-ten-frame")) {
      expect(frame.querySelectorAll(".illustrated-object")).toHaveLength(10);
    }
  });
  it("referencia de resta: conserva 5 manzanas y tacha exactamente 3", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "takeaway", total: 5, removed: 3, emoji: "🍎" }} />);
    expect(container.querySelectorAll(".illustrated-object")).toHaveLength(5);
    expect(container.querySelectorAll(".removed .illustrated-object")).toHaveLength(3);
  });
  it("referencia de suma: conserva grupos de 3 y 6 objetos, sin añadir un grupo resultado", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "combine", a: 3, b: 6, emoji: "🍎" }} />);
    const groups = container.querySelectorAll(".pictorial-group");
    expect(groups[0]?.querySelectorAll(".illustrated-object")).toHaveLength(3);
    expect(groups[1]?.querySelectorAll(".illustrated-object")).toHaveLength(6);
    expect(container.querySelectorAll(".illustrated-object")).toHaveLength(9);
  });
  it("conserva 14 manzanas ilustradas y marca las 6 retiradas", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "takeaway", total: 14, removed: 6, emoji: "🍎" }} />);
    expect(container.querySelectorAll(".illustrated-object")).toHaveLength(14);
    expect(container.querySelectorAll(".pictorial-icon.removed .illustrated-object")).toHaveLength(6);
  });
  it("conserva los dos peces y el pez adicional del enunciado", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "combine", a: 2, b: 1, emoji: "🐟" }} />);
    const images = Array.from(container.querySelectorAll("img"));
    expect(images.map(image => image.getAttribute("src"))).toEqual([fish, fish, fish]);
    const groups = container.querySelectorAll(".pictorial-group");
    expect(groups[0]?.querySelectorAll("img")).toHaveLength(2);
    expect(groups[1]?.querySelectorAll("img")).toHaveLength(1);
    expect(screen.queryByText("🚀")).not.toBeInTheDocument();
  });

  it("un contenido neutro usa tres fichas manuales azules, sin tomar un objeto de otro tema", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "combine", a: 2, b: 1, emoji: "🔵" }} />);
    expect(container.querySelectorAll('img.art-blue')).toHaveLength(3);
    expect(container.textContent).not.toContain('🔵');
  });

  it("sin emoji definido, usa dos fichas manuales azules", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "combine", a: 1, b: 1 }} />);
    expect(container.querySelectorAll('img.art-blue')).toHaveLength(2);
    expect(container.textContent).not.toContain('🔵');
  });

  it("en 'takeaway', lo quitado se marca sin cambiar el total de íconos mostrados", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "takeaway", total: 5, removed: 2, emoji: "⭐" }} />);
    expect(container.querySelectorAll(".pictorial-icon")).toHaveLength(5);
    expect(container.querySelectorAll(".pictorial-icon.removed")).toHaveLength(2);
  });

  it("sobre 20 y hasta 100, las decenas se dibujan con el objeto en marcos de 10 (no fichas «10»)", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "combine", a: 23, b: 0, emoji: "⭐" }} />);
    expect(container.querySelectorAll(".pictorial-ten")).toHaveLength(0);
    expect(container.querySelectorAll(".counting-ten-frame")).toHaveLength(2);
    expect(container.querySelectorAll(".pictorial-icon")).toHaveLength(23);
  });

  it("sobre 100 se mantienen las fichas «10»", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "combine", a: 123, b: 0, emoji: "⭐" }} />);
    expect(container.querySelectorAll(".pictorial-ten")).toHaveLength(12);
  });
});
