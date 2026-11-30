import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BreathingPause } from "./BreathingPause.js";
import { companionByKey } from "../lib/companions.js";

describe("BreathingPause", () => {
  it("muestra la mascota del niño acompañando el ejercicio de respiración", () => {
    const { container } = render(
      <BreathingPause lang="es" companion={companionByKey("conejo")} onDone={() => {}} />,
    );
    expect(container.querySelector("img")).toBeInTheDocument();
  });
});

describe("pausa guiada paso a paso (specs/039)", () => {
  it("el semáforo cambia solo de verde a amarillo y termina al final", async () => {
    const { BREATHING_EXERCISES } = await import("../lib/pauses.js");
    const { act } = await import("@testing-library/react");
    vi.useFakeTimers();
    const onDone = vi.fn();
    const others = BREATHING_EXERCISES.filter((e) => e.key !== "semaforo").map((e) => e.key);
    render(<BreathingPause lang="es" companion={companionByKey("conejo")} onDone={onDone} exclude={others} />);
    expect(screen.getByText("¡Verde! Marcha en tu lugar")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(10_000));
    expect(screen.getByText("¡Amarillo! Marcha en cámara lenta")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(50_000));
    expect(onDone).toHaveBeenCalledWith("semaforo");
    vi.useRealTimers();
  });
});
