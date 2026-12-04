import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExerciseIllustration } from "./ExerciseIllustration.js";

describe("BankCardsDrawing: precios y kilos sin bloques ni respuesta", () => {
  it("$72 entre 8 cintas: el total arriba y «$?» en cada cinta", () => {
    const { container } = render(<ExerciseIllustration exerciseId="cmulu2wee03pg4crhzjb9tcuj" image={null} visual={null} />);
    expect(screen.getByText("$72")).toBeInTheDocument();
    expect(screen.getAllByText("$?")).toHaveLength(8);
    expect(screen.queryByText("$9")).toBeNull();
    expect(container.querySelector(".base-ten-art")).toBeNull();
  });

  it("8 × □ = 56: no escribe «8 × 7 = 56»", () => {
    const { container } = render(<ExerciseIllustration exerciseId="cmuli7ipp00na6krhkug3g3v7" image={null} visual={null} />);
    expect(container.textContent).not.toContain("8 × 7");
    expect(container.querySelectorAll(".em-group")).toHaveLength(7);
  });
});
