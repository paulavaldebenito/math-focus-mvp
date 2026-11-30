import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MovementPause } from "./MovementPause.js";
import { BreathingPause } from "./BreathingPause.js";
import { companionByKey } from "../lib/companions.js";

describe("pausas interactivas", () => {
  it("el contador de movimiento sube al tocar y no pasa de 5", () => {
    render(<MovementPause lang="es" companion={companionByKey("zorro")} onDone={() => {}} />);
    const btn = screen.getByRole("button", { name: /Toca después de cada movimiento/ });
    for (let i = 0; i < 8; i++) fireEvent.click(btn);
    expect(btn).toHaveAccessibleName("Toca después de cada movimiento: 5");
  });
  it("el contador de respiración sube al tocar y no pasa de 5", () => {
    render(<BreathingPause lang="es" companion={companionByKey("zorro")} onDone={() => {}} />);
    const btn = screen.getByRole("button", { name: /Toca cada vez que sueltas el aire/ });
    for (let i = 0; i < 7; i++) fireEvent.click(btn);
    expect(btn).toHaveAccessibleName("Toca cada vez que sueltas el aire: 5");
  });
});
