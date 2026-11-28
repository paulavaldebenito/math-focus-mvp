import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InitialAssessmentScreen } from "./InitialAssessmentScreen.js";

const mocks = vi.hoisted(() => ({
  startPlacement: vi.fn(),
  answerPlacement: vi.fn(),
  getHomeSummary: vi.fn(),
}));

vi.mock("../api/endpoints.js", () => mocks);

mocks.getHomeSummary.mockResolvedValue({ companion: "capi", totalStars: 0, starsToday: 0, streak: 0 });

const exercises = [
  { id: "ex1", prompt: "¿Cuánto es 6 + 7?", options: [{ id: "a1", label: "13" }, { id: "a2", label: "12" }] },
  { id: "ex2", prompt: "¿Cuánto es 20 − 20?", options: [{ id: "b1", label: "0" }, { id: "b2", label: "20" }] },
];
// La ubicación es adaptativa (specs/020): el servidor entrega las preguntas de a una.
const firstStep = { sessionId: "s1", done: false, exercise: exercises[0], answered: 0, maxQuestions: 15 };
const secondStep = { done: false, exercise: exercises[1], answered: 1, maxQuestions: 15 };
const result = { done: true, sessionId: "s1", correctCount: 2, total: 2, initialLevel: 3, reviewCount: 0 };

// Antes del control aparece un momento de respiración, siempre saltable —
// se salta en cada prueba para llegar directo a la pantalla de intro.
async function skipBreathingOffer(user: ReturnType<typeof userEvent.setup>) {
  await user.click(await screen.findByRole("button", { name: "Empezar ahora" }));
}

describe("InitialAssessmentScreen", () => {
  it("muestra una pregunta a la vez y avanza al responder", async () => {
    mocks.startPlacement.mockResolvedValue(firstStep);
    mocks.answerPlacement.mockResolvedValueOnce(secondStep);

    render(<InitialAssessmentScreen childId="child-1" onDone={vi.fn()} />);
    const user = userEvent.setup();

    await skipBreathingOffer(user);
    await user.click(await screen.findByRole("button", { name: "Empezar" }));

    await screen.findByText("¿Cuánto es 6 + 7?");
    expect(screen.queryByText("¿Cuánto es 20 − 20?")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "13" }));

    await screen.findByText("¿Cuánto es 20 − 20?");
    expect(screen.queryByText("¿Cuánto es 6 + 7?")).not.toBeInTheDocument();
  });

  it("envía cada respuesta, y al terminar muestra el cierre y llama onDone al continuar", async () => {
    mocks.answerPlacement.mockReset();
    mocks.startPlacement.mockResolvedValue(firstStep);
    mocks.answerPlacement.mockResolvedValueOnce(secondStep).mockResolvedValueOnce({ ...result, reviewCount: 2 });
    const onDone = vi.fn();

    render(<InitialAssessmentScreen childId="child-1" onDone={onDone} />);
    const user = userEvent.setup();

    await skipBreathingOffer(user);
    await user.click(await screen.findByRole("button", { name: "Empezar" }));

    await screen.findByText("¿Cuánto es 6 + 7?");
    await user.click(screen.getByRole("button", { name: "13" }));
    await screen.findByText("¿Cuánto es 20 − 20?");
    await user.click(screen.getByRole("button", { name: "0" }));

    expect(mocks.answerPlacement).toHaveBeenNthCalledWith(1, "child-1", "s1", expect.objectContaining({ exerciseId: "ex1", selectedOptionId: "a1" }));
    expect(mocks.answerPlacement).toHaveBeenNthCalledWith(2, "child-1", "s1", expect.objectContaining({ exerciseId: "ex2", selectedOptionId: "b1" }));

    // Si quedó repaso, se le cuenta sin mencionar cursos.
    await screen.findByText(/Te preparé un repaso/);
    const continueBtn = await screen.findByRole("button", { name: "Vamos a practicar" });
    expect(onDone).not.toHaveBeenCalled();
    await user.click(continueBtn);

    expect(onDone).toHaveBeenCalledWith(
      expect.objectContaining({ initialLevel: 3, correctCount: 2 }),
    );
  });

  it("aceptar el momento de respiración muestra el ejercicio (sin pedir nada al servidor: aún no hay sesión creada)", async () => {
    mocks.startPlacement.mockResolvedValue(firstStep);
    mocks.answerPlacement.mockResolvedValueOnce(secondStep);

    render(<InitialAssessmentScreen childId="child-1" onDone={vi.fn()} />);
    const user = userEvent.setup();

    await screen.findByRole("heading", { name: "Antes de empezar" });
    await user.click(screen.getByRole("button", { name: "Respiración" }));

    // Deja la pantalla de oferta y muestra el ejercicio de respiración
    // (auto-avanza solo; no se espera a que termine, sería lento y no es lo
    // que prueba este caso). El control real llega con "Antes de empezar".
    expect(screen.queryByRole("heading", { name: "Antes de empezar" })).not.toBeInTheDocument();
    expect(document.querySelector(".pause-body")).toBeTruthy();
  });

  it("saltar el momento de respiración lleva directo a la intro del control", async () => {
    mocks.startPlacement.mockResolvedValue(firstStep);
    mocks.answerPlacement.mockResolvedValueOnce(secondStep);

    render(<InitialAssessmentScreen childId="child-1" onDone={vi.fn()} />);
    const user = userEvent.setup();

    await screen.findByRole("heading", { name: "Antes de empezar" });
    await user.click(screen.getByRole("button", { name: "Empezar ahora" }));

    await screen.findByRole("heading", { name: "¡Partimos con una prueba inicial!" });
  });

  it("«Todavía no lo sé» envía la respuesta sin elegir alternativa", async () => {
    mocks.answerPlacement.mockReset();
    mocks.startPlacement.mockResolvedValue(firstStep);
    mocks.answerPlacement.mockResolvedValueOnce(secondStep);
    render(<InitialAssessmentScreen childId="child-1" onDone={vi.fn()} />);
    const user = userEvent.setup();
    await skipBreathingOffer(user);
    await user.click(await screen.findByRole("button", { name: "Empezar" }));
    await user.click(await screen.findByRole("button", { name: "🤔 Todavía no lo sé" }));
    expect(mocks.answerPlacement).toHaveBeenCalledWith("child-1", "s1", expect.objectContaining({ exerciseId: "ex1", dontKnow: true }));
    await screen.findByText("¿Cuánto es 20 − 20?");
    // «Todavía no lo sé» se celebra: decirlo también ayuda a medir (specs/029).
    expect(screen.getByText("¡Bien dicho! Decir «todavía no» también nos ayuda.")).toBeInTheDocument();
  });
});

describe("InitialAssessmentScreen como expedición (specs/029)", () => {
  it("cada respuesta es un paso con ánimo, sin decir nunca si estuvo bien o mal", async () => {
    mocks.answerPlacement.mockReset();
    mocks.startPlacement.mockResolvedValue(firstStep);
    mocks.answerPlacement.mockResolvedValueOnce(secondStep);
    render(<InitialAssessmentScreen childId="child-1" onDone={vi.fn()} />);
    const user = userEvent.setup();
    await skipBreathingOffer(user);
    await user.click(await screen.findByRole("button", { name: "Empezar" }));
    await user.click(await screen.findByRole("button", { name: "12" })); // incorrecta
    await screen.findByText("¿Cuánto es 20 − 20?");
    expect(screen.getByRole("img", { name: "1 / 15" })).toBeInTheDocument();
    expect(screen.getByText("¡Otra huella!")).toBeInTheDocument();
    expect(screen.queryByText(/correct|incorrect|bien hecho|te equivocaste/i)).toBeNull();
  });

  it("a mitad del camino ofrece el campamento, y seguir vuelve a la misma pregunta", async () => {
    mocks.answerPlacement.mockReset();
    mocks.startPlacement.mockResolvedValue({ ...firstStep, answered: 4, maxQuestions: 10 });
    mocks.answerPlacement.mockResolvedValueOnce({ ...secondStep, answered: 5, maxQuestions: 10 });
    render(<InitialAssessmentScreen childId="child-1" onDone={vi.fn()} />);
    const user = userEvent.setup();
    await skipBreathingOffer(user);
    await user.click(await screen.findByRole("button", { name: "Empezar" }));
    await user.click(await screen.findByRole("button", { name: "13" }));
    await screen.findByRole("heading", { name: "¡Llegaste al campamento!" });
    await user.click(screen.getByRole("button", { name: "Seguir caminando" }));
    await screen.findByText("¿Cuánto es 20 − 20?");
  });

  it("al final muestra el mapa descubierto y la insignia, sin puntaje", async () => {
    mocks.answerPlacement.mockReset();
    mocks.startPlacement.mockResolvedValue(firstStep);
    mocks.answerPlacement.mockResolvedValueOnce(result);
    render(<InitialAssessmentScreen childId="child-1" onDone={vi.fn()} />);
    const user = userEvent.setup();
    await skipBreathingOffer(user);
    await user.click(await screen.findByRole("button", { name: "Empezar" }));
    await user.click(await screen.findByRole("button", { name: "13" }));
    await screen.findByRole("heading", { name: "¡Mapa descubierto!" });
    expect(screen.getByText("Ganaste la insignia de explorador")).toBeInTheDocument();
    expect(screen.getByText(/Diste 2 pasos hasta/)).toBeInTheDocument();
    expect(screen.queryByText(/2\/2|correctas/)).toBeNull();
  });

  it("las formas de responder se alternan solas: globos, laberinto y botones (specs/034)", async () => {
    const ex = (n: number) => ({ id: `e${n}`, prompt: `Pregunta ${n}`, options: [{ id: `o${n}a`, label: String(n) }, { id: `o${n}b`, label: String(n + 10) }] });
    mocks.answerPlacement.mockReset();
    mocks.startPlacement.mockResolvedValue({ sessionId: "s1", done: false, exercise: ex(1), answered: 0, maxQuestions: 8 });
    mocks.answerPlacement
      .mockResolvedValueOnce({ done: false, exercise: ex(2), answered: 1, maxQuestions: 8 })
      .mockResolvedValueOnce({ done: false, exercise: ex(3), answered: 2, maxQuestions: 8 });
    const { container } = render(<InitialAssessmentScreen childId="child-1" onDone={vi.fn()} />);
    const user = userEvent.setup();
    await skipBreathingOffer(user);
    await user.click(await screen.findByRole("button", { name: "Empezar" }));
    await screen.findByText("Pregunta 1");
    expect(container.querySelector(".balloon-field")).not.toBeNull();
    await user.click(screen.getByRole("button", { name: /^1$/ }));
    await screen.findByText("Pregunta 2");
    expect(container.querySelector(".maze-field")).not.toBeNull();
    await user.click(screen.getByRole("button", { name: /^2$/ }));
    await screen.findByText("Pregunta 3");
    expect(container.querySelector(".balloon-field, .maze-field")).toBeNull();
    expect(container.querySelectorAll(".option-btn")).toHaveLength(2);
    // «Todavía no lo sé» siempre está, y nunca se muestra si acertó.
    expect(screen.getByRole("button", { name: "🤔 Todavía no lo sé" })).toBeInTheDocument();
    expect(container.querySelector(".correct, .incorrect, .balloon-chosen")).toBeNull();
  });
});
