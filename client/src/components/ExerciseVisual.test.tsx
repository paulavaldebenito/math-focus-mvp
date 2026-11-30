import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExerciseVisual } from "./ExerciseVisual.js";
import fish from "../assets/illustrated-fish.png";

describe("ExerciseVisual", () => {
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

  it("un contenido neutro conserva el círculo neutro, sin tomar un objeto de otro tema", () => {
    render(<ExerciseVisual visual={{ kind: "combine", a: 2, b: 1, emoji: "🔵" }} />);
    expect(screen.getAllByText("🔵")).toHaveLength(3);
  });

  it("sin emoji definido, usa el círculo neutro", () => {
    render(<ExerciseVisual visual={{ kind: "combine", a: 1, b: 1 }} />);
    expect(screen.getAllByText("🔵")).toHaveLength(2);
  });

  it("en 'takeaway', lo quitado se marca sin cambiar el total de íconos mostrados", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "takeaway", total: 5, removed: 2, emoji: "⭐" }} />);
    expect(container.querySelectorAll(".pictorial-icon")).toHaveLength(5);
    expect(container.querySelectorAll(".pictorial-icon.removed")).toHaveLength(2);
  });

  it("sobre el umbral de bloques (>20), se muestra en decenas + unidades sueltas", () => {
    const { container } = render(<ExerciseVisual visual={{ kind: "combine", a: 23, b: 0, emoji: "⭐" }} />);
    expect(container.querySelectorAll(".pictorial-ten")).toHaveLength(2);
    expect(container.querySelectorAll(".pictorial-icon")).toHaveLength(3);
  });
});
