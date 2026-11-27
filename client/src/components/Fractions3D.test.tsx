import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Fractions3D } from "./Fractions3D.js";

// jsdom no tiene WebGL: se prueba la versión plana, que comparte estado y botones con la 3D.
describe("Fractions3D", () => {
  it("pone y saca piezas del entero con botones, en el orden en que se pusieron", async () => {
    const user = userEvent.setup();
    render(<Fractions3D whole="cilindro" pieces={[{ num: 1, den: 2 }, { num: 1, den: 4 }]} lang="es" />);
    expect(screen.getByText("nada todavía")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Poner 1/4 sobre el entero" }));
    await user.click(screen.getByRole("button", { name: "Poner 1/2 sobre el entero" }));
    expect(screen.getByText("1/4 · 1/2")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Sacar 1/4" }));
    expect(screen.getByText("1/2")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Poner 1/4 sobre el entero" })).toHaveAttribute("aria-pressed", "false");
  });

  it("cambia entre cilindro y cubo sin perder lo que ya está puesto", async () => {
    const user = userEvent.setup();
    render(<Fractions3D whole="cilindro" pieces={[{ num: 1, den: 2 }]} lang="es" />);
    await user.click(screen.getByRole("button", { name: "Poner 1/2 sobre el entero" }));
    await user.click(screen.getByRole("button", { name: "Ver como cubo" }));
    expect(screen.getByRole("button", { name: "Ver como cilindro" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sacar 1/2" })).toBeInTheDocument();
  });
});
