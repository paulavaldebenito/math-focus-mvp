import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PracticeScreen } from "./PracticeScreen.js";
import { DIAGNOSIS_CHIPS } from "../lib/i18n.js";

const mocks = vi.hoisted(() => ({
  startSession: vi.fn(),
  getNextExercise: vi.fn(),
  getHomeSummary: vi.fn(),
  submitAttempt: vi.fn(),
  submitSpotErrorAttempt: vi.fn(),
  submitFindStepAttempt: vi.fn(),
  submitPauseEvent: vi.fn(),
  completeSession: vi.fn(),
}));
vi.mock("../api/endpoints.js", () => mocks);

const variants = [
  {
    mode: "solve",
    exercise: {
      id: "solve-1",
      prompt: "6 + 7",
      options: [
        { id: "answer-1", label: "13" },
        { id: "answer-2", label: "12" },
      ],
    },
    label: "13",
    endpoint: "submitAttempt",
    expected: {
      exerciseId: "solve-1",
      selectedOptionId: "answer-1",
      hintsUsed: 0,
    },
  },
  {
    mode: "spot_error",
    exercise: {
      id: "spot-1",
      mode: "spot_error",
      prompt: "6 + 7",
      wrongOptionId: "wrong-1",
      characterAnswerLabel: "12",
      explanationOptions: ["E1_OP", "E2_RES"],
    },
    label: DIAGNOSIS_CHIPS.es["E1_OP"] ?? "E1_OP",
    endpoint: "submitSpotErrorAttempt",
    expected: {
      exerciseId: "spot-1",
      wrongOptionId: "wrong-1",
      chosenCode: "E1_OP",
    },
  },
  {
    mode: "find_step",
    exercise: {
      id: "step-1",
      mode: "find_step",
      prompt: "6 + 7",
      wrongOptionId: "wrong-1",
      lines: [
        { es: "6 + 7 = 12", en: "6 + 7 = 12" },
        { es: "La respuesta es 12", en: "The answer is 12" },
      ],
    },
    label: /6 \+ 7 = 12/,
    endpoint: "submitFindStepAttempt",
    expected: { exerciseId: "step-1", wrongOptionId: "wrong-1", chosenLine: 0 },
  },
] as const;

describe("single answer submission across exercise modes", () => {
  it.each(variants)(
    "$mode: keeps the same answer and submits only once while waiting",
    async ({ exercise, label, endpoint, expected }) => {
      vi.clearAllMocks();
      mocks.startSession.mockResolvedValue({
        sessionId: "session-1",
        currentLevel: 2,
      });
      mocks.getNextExercise.mockResolvedValue(exercise);
      mocks.getHomeSummary.mockResolvedValue({
        companion: "capi",
        interests: [],
        streak: 0,
      });
      mocks.submitPauseEvent.mockResolvedValue({
        id: "pause-1",
        accepted: false,
      });
      mocks[endpoint].mockImplementation(() => new Promise(() => {}));
      render(
        <PracticeScreen
          childId="child-1"
          startingLevel={2}
          onSessionComplete={vi.fn()}
        />,
      );
      const user = userEvent.setup();
      await user.click(
        await screen.findByRole("button", { name: "Empezar ahora" }),
      );
      const answer = await screen.findByRole("button", { name: label });
      fireEvent.click(answer);
      fireEvent.click(answer);
      expect(mocks[endpoint]).toHaveBeenCalledTimes(1);
      expect(mocks[endpoint]).toHaveBeenCalledWith(
        "session-1",
        expect.objectContaining(expected),
      );
      expect(answer).toBeDisabled();
    },
  );
});
