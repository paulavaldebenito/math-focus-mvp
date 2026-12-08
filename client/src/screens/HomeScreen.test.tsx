import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HomeScreen } from "./HomeScreen.js";
import { shouldOfferStoryWheel } from "../lib/storyWheelOffer.js";

const mocks = vi.hoisted(() => ({ getHomeSummary: vi.fn(), logout: vi.fn() }));
vi.mock("../api/endpoints.js", () => ({ getHomeSummary: mocks.getHomeSummary }));
vi.mock("../context/useAuth.js", () => ({ useAuth: () => ({ logout: mocks.logout }) }));

describe("HomeScreen", () => {
  it("muestra el compañero, la racha y el progreso del resumen real", async () => {
    mocks.getHomeSummary.mockResolvedValue({ companion: "buho", totalStars: 12, starsToday: 3, streak: 4, rank: 2, starsIntoRank: 2, starsToNextRank: 8 });

    render(<HomeScreen childId="child-1" displayName="Ana" onOpenMap={vi.fn()} onViewProgress={vi.fn()} onChangeInterests={vi.fn()} onChangeMascotName={vi.fn()} />);

    expect(await screen.findByRole("progressbar", { name: "Progreso de la misión diaria" })).toHaveAttribute("aria-valuenow", "3");
    expect(screen.getByText("×3")).toBeInTheDocument();
    expect(screen.getByText(/4 días seguidos/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Búho" })).toBeInTheDocument();
  });

  it("sin racha (0), no muestra la pastilla de racha", async () => {
    mocks.getHomeSummary.mockResolvedValue({ companion: "capi", totalStars: 0, starsToday: 0, streak: 0, rank: 1, starsIntoRank: 0, starsToNextRank: 10 });

    render(<HomeScreen childId="child-2" displayName="Beto" onOpenMap={vi.fn()} onViewProgress={vi.fn()} onChangeInterests={vi.fn()} onChangeMascotName={vi.fn()} />);

    await screen.findByRole("heading", { name: "Capi" });
    expect(screen.queryByText((text) => /^\d+\s+días seguidos$/.test(text))).not.toBeInTheDocument();
  });

  it("el botón «Cambiar mis intereses» avisa al padre", async () => {
    mocks.getHomeSummary.mockResolvedValue({ companion: "capi", totalStars: 0, starsToday: 0, streak: 0, rank: 1, starsIntoRank: 0, starsToNextRank: 10 });
    const onChangeInterests = vi.fn();

    render(
      <HomeScreen childId="child-3" displayName="Cata" onOpenMap={vi.fn()} onViewProgress={vi.fn()} onChangeInterests={onChangeInterests} onChangeMascotName={vi.fn()} />,
    );

    await userEvent.setup().click(await screen.findByRole("button", { name: "Cambiar mis intereses" }));
    expect(onChangeInterests).toHaveBeenCalled();
  });

  it("si el niño le puso un nombre propio a su mascota, se muestra ese en vez del nombre por defecto", async () => {
    mocks.getHomeSummary.mockResolvedValue({
      companion: "buho",
      mascotName: "Pelusa",
      totalStars: 0,
      starsToday: 0,
      streak: 0,
      rank: 1,
      starsIntoRank: 0,
      starsToNextRank: 10,
    });

    render(
      <HomeScreen
        childId="child-5"
        displayName="Emi"
        onOpenMap={vi.fn()}
        onViewProgress={vi.fn()}
        onChangeInterests={vi.fn()}
        onChangeMascotName={vi.fn()}
      />,
    );

    expect(await screen.findByRole("heading", { name: "Pelusa" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Búho" })).not.toBeInTheDocument();
  });

  it("el botón «Cambiar mi mascota o su nombre» avisa al padre con el compañero, su nombre y los nombres de cada mascota", async () => {
    mocks.getHomeSummary.mockResolvedValue({
      companion: "zorro",
      mascotName: "Firu",
      mascotNames: { zorro: "Firu", buho: "Sabio" },
      totalStars: 0,
      starsToday: 0,
      streak: 0,
      rank: 1,
      starsIntoRank: 0,
      starsToNextRank: 10,
    });
    const onChangeMascotName = vi.fn();

    render(
      <HomeScreen
        childId="child-6"
        displayName="Nico"
        onOpenMap={vi.fn()}
        onViewProgress={vi.fn()}
        onChangeInterests={vi.fn()}
        onChangeMascotName={onChangeMascotName}
      />,
    );

    await screen.findByRole("heading", { name: "Firu" });
    await userEvent.setup().click(screen.getByRole("button", { name: "Cambiar mi mascota o su nombre" }));
    expect(onChangeMascotName).toHaveBeenCalledWith("zorro", "Firu", { zorro: "Firu", buho: "Sabio" });
  });

  it("muestra el rango y cuántas estrellas faltan para el siguiente", async () => {
    mocks.getHomeSummary.mockResolvedValue({ companion: "buho", totalStars: 24, starsToday: 1, streak: 0, rank: 3, starsIntoRank: 4, starsToNextRank: 6 });

    render(<HomeScreen childId="child-4" displayName="Leo" onOpenMap={vi.fn()} onViewProgress={vi.fn()} onChangeInterests={vi.fn()} onChangeMascotName={vi.fn()} />);

    expect(await screen.findByText(/Rango 3/)).toBeInTheDocument();
    // «6» de las estrellas que faltan (el ejemplo de «¿Cómo quieres responder?» también tiene un 6, pero es solo de muestra).
    expect(screen.getAllByText(/6/).some((el) => !el.closest(".play-mode-preview"))).toBe(true);
  });

  it("«¿Cómo quieres responder?» y «Juegos» son secciones separadas, con ejemplo y un solo juego abierto", async () => {
    mocks.getHomeSummary.mockResolvedValue({ companion: "buho", totalStars: 0, starsToday: 0, streak: 0 });
    render(<HomeScreen childId="child-5" displayName="Leo" onOpenMap={vi.fn()} onViewProgress={vi.fn()} onChangeInterests={vi.fn()} onChangeMascotName={vi.fn()} />);
    const user = userEvent.setup();
    expect(await screen.findByRole("heading", { name: "¿Cómo quieres responder?" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Juegos" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Globos/ }));
    expect(document.querySelector(".play-mode-preview .balloon-field")).not.toBeNull();
    await user.click(screen.getByRole("button", { name: /Une con flechas/ }));
    await user.click(screen.getByRole("button", { name: /Juego cortito/ }));
    expect(document.querySelector(".play-game-slot")?.children).toHaveLength(1);
  });

  it("la ruleta del inicio aparece solo en algunas visitas", () => {
    expect(shouldOfferStoryWheel(() => 0.49)).toBe(true);
    expect(shouldOfferStoryWheel(() => 0.5)).toBe(false);
    expect(shouldOfferStoryWheel(() => 0.99)).toBe(false);
  });

  it("cuando aparece, la ruleta es una sección del inicio y no una opción de respuesta", async () => {
    const random = vi.spyOn(Math, "random").mockReturnValue(0);
    try {
      mocks.getHomeSummary.mockResolvedValue({ companion: "capi", totalStars: 0, starsToday: 0, streak: 0, rank: 1, starsIntoRank: 0, starsToNextRank: 10, interests: ["futbol"] });
      render(<HomeScreen childId="child-wheel" displayName="Ana" onOpenMap={vi.fn()} onStartStory={vi.fn()} onViewProgress={vi.fn()} onChangeInterests={vi.fn()} onChangeMascotName={vi.fn()} />);
      expect(await screen.findByRole("button", { name: "Girar" })).toBeInTheDocument();
      expect(document.querySelector(".home-story-wheel")).not.toBeNull();
    } finally {
      random.mockRestore();
    }
  });
});
