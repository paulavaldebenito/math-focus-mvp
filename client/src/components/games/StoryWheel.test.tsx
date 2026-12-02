import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { StoryWheel, landingSlot, wheelSlots } from "./StoryWheel.js";

describe("wheelSlots", () => {
  it("usa los intereses del niño más «Sorpresa», y llena 6 casilleros", () => {
    const slots = wheelSlots(["futbol", "dinosaurios"], "es");
    expect(slots).toHaveLength(6);
    expect(new Set(slots.map((s) => s.key))).toEqual(new Set(["futbol", "dinosaurios", "neutro"]));
  });

  it("ignora intereses desconocidos", () => {
    expect(wheelSlots(["inventado", "musica"], "es").every((s) => ["musica", "neutro"].includes(s.key))).toBe(true);
  });
});

describe("landingSlot", () => {
  const slots = wheelSlots(["futbol"], "es");

  it("cae en un casillero de la historia que llegó", () => {
    expect(slots[landingSlot(slots, "futbol", () => 0.99)]!.key).toBe("futbol");
  });

  it("una historia neutra (o ajena a la ruleta) cae en «Sorpresa»", () => {
    expect(slots[landingSlot(slots, null)]!.key).toBe("neutro");
    expect(slots[landingSlot(slots, "espacio")]!.key).toBe("neutro");
  });
});

describe("StoryWheel", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("pide la pregunta una sola vez, anuncia la historia que llegó y recién entonces la muestra", async () => {
    const onSpin = vi.fn(async () => "dinosaurios");
    const onLanded = vi.fn();
    const { container } = render(<StoryWheel interests={["futbol", "dinosaurios"]} lang="es" onSpin={onSpin} onLanded={onLanded} />);

    const go = screen.getByRole("button", { name: "Girar" });
    await act(async () => {
      fireEvent.click(go);
      fireEvent.click(go);
    });
    expect(onSpin).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Girando…" })).toBeDisabled();
    expect(onLanded).not.toHaveBeenCalled();

    await act(async () => {
      vi.advanceTimersByTime(2400);
    });
    expect(container.textContent).toContain("Te tocó:");
    expect(container.textContent).toContain("Dinosaurios");
    expect(container.querySelector('img[src*="illustrated-dinosaur"]')).toBeInTheDocument();
    await act(async () => {
      vi.advanceTimersByTime(700);
    });
    expect(onLanded).toHaveBeenCalledTimes(1);
    expect(onLanded).toHaveBeenCalledWith("dinosaurios");
  });

  it("si falla el pedido, no anuncia nada ni muestra la pregunta", async () => {
    const onLanded = vi.fn();
    render(<StoryWheel interests={["futbol"]} lang="es" onSpin={() => Promise.reject(new Error("red"))} onLanded={onLanded} />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Girar" }));
    });
    await act(async () => {
      vi.advanceTimersByTime(4000);
    });
    expect(onLanded).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Girar" })).toBeEnabled();
  });
});
