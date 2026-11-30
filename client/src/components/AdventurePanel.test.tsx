import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AdventurePanel } from "./AdventurePanel.js";
import { companionByKey } from "../lib/companions.js";

const base = {
  companion: "capi",
  mascotName: null,
  interests: [],
  rank: 1,
  starsIntoRank: 2,
  starsToNextRank: 8,
};

describe("AdventurePanel", () => {
  it("presenta el avance real de 3 de 5 estrellas y de 0 de 5 regalos", () => {
    render(
      <AdventurePanel
        summary={{ ...base, totalStars: 2, starsToday: 3, streak: 2 }}
        companion={companionByKey("capi")}
        onPractice={vi.fn()}
      />,
    );
    expect(screen.getByRole("progressbar", { name: "Progreso de la misión diaria" })).toHaveAttribute("aria-valuenow", "3");
    expect(screen.getAllByText("0 de 5", { exact: true })).toHaveLength(2);
    expect(screen.getByText("2 de 3", { exact: true })).toBeInTheDocument();
  });

  it("marca la misión y las tres insignias como logradas con 5 estrellas hoy, 20 totales y 3 días", () => {
    render(
      <AdventurePanel
        summary={{ ...base, totalStars: 20, starsToday: 5, streak: 3 }}
        companion={companionByKey("capi")}
        onPractice={vi.fn()}
      />,
    );
    expect(screen.getByRole("progressbar", { name: "Progreso de la misión diaria" })).toHaveAttribute("aria-valuenow", "5");
    expect(screen.getAllByText("¡Lograda!")).toHaveLength(3);
    expect(screen.getByText("5 de 5", { exact: true })).toBeInTheDocument();
  });

  it("mantiene una sola acción principal para empezar a practicar", async () => {
    const onPractice = vi.fn();
    render(
      <AdventurePanel
        summary={{ ...base, totalStars: 0, starsToday: 0, streak: 0 }}
        companion={companionByKey("capi")}
        onPractice={onPractice}
      />,
    );
    await userEvent.setup().click(screen.getByRole("button", { name: "¡A practicar!" }));
    expect(onPractice).toHaveBeenCalledTimes(1);
  });
});
