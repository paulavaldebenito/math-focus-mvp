import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Fractions3D } from "./Fractions3D.js";

// jsdom no tiene WebGL: se prueba la versión plana, que comparte estado y botones con la 3D.

/** Botón cuyo texto empieza con `verb` y que muestra la fracción `num/den` en formato vertical. */
const buttonFor = (verb: string, num: number, den: number) => {
  const found = screen.getAllByRole("button").find((b) =>
    (b.textContent ?? "").startsWith(verb) &&
    b.querySelector(`.fraction-number[aria-label="${num} sobre ${den}"]`) !== null,
  );
  if (!found) throw new Error(`no existe un botón «${verb}» con la fracción ${num}/${den}`);
  return found;
};

/** Pares «numerador/denominador» de las fracciones verticales que muestra el estado. */
const estadoFracciones = () =>
  Array.from(document.querySelectorAll(".f3d-status .fraction-number")).map((f) =>
    `${f.querySelector(".fraction-number-top")?.textContent}/${f.querySelector(".fraction-number-bottom")?.textContent}`,
  );

describe("Fractions3D", () => {
  it("pone y saca piezas del entero con botones, en el orden en que se pusieron", async () => {
    const user = userEvent.setup();
    render(<Fractions3D whole="cilindro" pieces={[{ num: 1, den: 2 }, { num: 1, den: 4 }]} lang="es" />);
    expect(screen.getByText("nada todavía")).toBeInTheDocument();
    await user.click(buttonFor("Poner", 1, 4));
    await user.click(buttonFor("Poner", 1, 2));
    expect(estadoFracciones()).toEqual(["1/4", "1/2"]);
    await user.click(buttonFor("Sacar", 1, 4));
    expect(estadoFracciones()).toEqual(["1/2"]);
    expect(buttonFor("Poner", 1, 4)).toHaveAttribute("aria-pressed", "false");
  });

  it("cambia entre cilindro y cubo sin perder lo que ya está puesto", async () => {
    const user = userEvent.setup();
    render(<Fractions3D whole="cilindro" pieces={[{ num: 1, den: 2 }]} lang="es" />);
    await user.click(buttonFor("Poner", 1, 2));
    await user.click(screen.getByRole("button", { name: "Ver como cubo" }));
    expect(screen.getByRole("button", { name: "Ver como cilindro" })).toBeInTheDocument();
    expect(buttonFor("Sacar", 1, 2)).toBeInTheDocument();
  });
});
