import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExerciseVisual } from "./ExerciseVisual.js";

describe("ExerciseVisual", () => {
  it("usa exactamente el emoji definido por el enunciado", () => {
    render(<ExerciseVisual visual={{ kind: "combine", a: 2, b: 1, emoji: "🐟" }} />);
    expect(screen.getAllByText("🐟")).toHaveLength(3);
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
