import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MiniGames } from "./MiniGames";

describe("juegos cortitos", () => {
  it("balanza: al equilibrarla aparece «Jugar otra vez»", () => {
    const { container } = render(<MiniGames lang="es" start="balanza" onClose={() => {}} />);
    const label = container.querySelector(".mini-balance")!.getAttribute("aria-label")!;
    const [a, b, c] = label.match(/\d+/g)!.map(Number);
    fireEvent.click(screen.getByRole("button", { name: String(a! + b! - c!) }));
    expect(screen.getByText("¡Lo lograste!")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Jugar otra vez" }));
    expect(screen.queryByText("¡Lo lograste!")).not.toBeInTheDocument();
  });
});
