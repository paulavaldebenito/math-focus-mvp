import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PracticeScreen } from "./PracticeScreen.js";

const mocks = vi.hoisted(() => ({
  startSession: vi.fn(),
  getNextExercise: vi.fn(),
  submitAttempt: vi.fn(),
  submitSpotErrorAttempt: vi.fn(),
  submitFindStepAttempt: vi.fn(),
  submitPauseEvent: vi.fn(),
  submitCheckIn: vi.fn(),
  getHomeSummary: vi.fn(),
  completeSession: vi.fn(),
  getSessionScore: vi.fn(),
  signSessionScore: vi.fn(),
  fiftyFifty: vi.fn(),
  submitReflection: vi.fn(),
}));

vi.mock("../api/endpoints.js", () => mocks);

function exercise(i: number) {
  return {
    id: `ex-${i}`,
    prompt: `Pregunta ${i}`,
    options: [{ id: `a-${i}`, label: "correcta" }, { id: `b-${i}`, label: "incorrecta" }],
  };
}

async function finishSixAnswers() {
  const user = userEvent.setup();
  await user.click(await screen.findByRole("button", { name: "Empezar ahora" }));
  for (let i = 0; i < 6; i++) {
    await user.click(await screen.findByRole("button", { name: "correcta" }));
    await user.click(screen.getByRole("button", { name: "Continuar" }));
    const pause = screen.queryByRole("button", { name: "Prefiero seguir" });
    if (pause) await user.click(pause);
    const game = screen.queryByRole('button', { name: 'Seguir practicando' });
    if (game) await user.click(game);
  }
  return user;
}

describe("PracticeScreen — recompensas de aventura", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockImplementation(() => Promise.resolve(exercise(mocks.getNextExercise.mock.calls.length)));
    mocks.submitAttempt.mockResolvedValue({
      isCorrect: true,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "prueba" },
      level: 2,
      bonusStarAwarded: false,
    });
    mocks.submitPauseEvent.mockResolvedValue({ id: "p1", accepted: false });
    mocks.completeSession.mockResolvedValue({ id: "s1", starAwarded: true });
    mocks.getSessionScore.mockResolvedValue({
      points: 900,
      place: 1,
      inTable: true,
      newRecord: false,
      firstGame: false,
      canSign: false,
      name: "ANA",
      pointsToTable: null,
      table: [],
    });
  });

  it("actualiza el resumen y anuncia la misión y el regalo cruzados por esta práctica", async () => {
    mocks.getHomeSummary
      .mockResolvedValueOnce({ companion: "capi", totalStars: 2, starsToday: 4, streak: 2 })
      .mockResolvedValueOnce({ companion: "capi", totalStars: 3, starsToday: 5, streak: 3 });
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);

    await finishSixAnswers();

    expect(await screen.findByRole("heading", { name: "¡Práctica terminada!" })).toBeInTheDocument();
    expect(await screen.findByRole("status")).toHaveTextContent("1 de 5");
    expect(mocks.getHomeSummary).toHaveBeenCalledTimes(2);
  });

  it("si falla la actualización del resumen, volver al inicio sigue funcionando", async () => {
    mocks.getHomeSummary
      .mockResolvedValueOnce({ companion: "capi", totalStars: 2, starsToday: 4, streak: 0 })
      .mockRejectedValueOnce(new Error("resumen no disponible"));
    const onSessionComplete = vi.fn();
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={onSessionComplete} />);

    const user = await finishSixAnswers();
    const backHome = await screen.findByRole("button", { name: "Volver al inicio" });
    expect(backHome).toBeEnabled();
    await user.click(backHome);
    expect(onSessionComplete).toHaveBeenCalledTimes(1);
  });
});
