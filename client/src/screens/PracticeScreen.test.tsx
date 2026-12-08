import { beforeEach, describe, expect, it, vi } from "vitest";

// Reloj que avanza 5 s por lectura: el niño simulado "lee" cada pregunta, así
// estas pruebas no disparan la pausa por respuestas rápidas (rushStreak).
beforeEach(() => {
  let clock = 1_700_000_000_000;
  vi.spyOn(Date, "now").mockImplementation(() => (clock += 5000));
  mocks.gameCheckpoint.mockReturnValue(3);
});
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PracticeScreen } from "./PracticeScreen.js";
import { FEEDBACK_CORRECT_VARIANTS, LangReactContext, t } from "../lib/i18n.js";

// El texto de acierto ahora varía al azar entre varias frases (para que 6
// preguntas por sesión no repitan siempre la misma) — se verifica que sea
// UNA de las variantes conocidas, no un texto fijo.
function findCorrectFeedback() {
  return screen.findByText((text) => FEEDBACK_CORRECT_VARIANTS.es.includes(text));
}

const mocks = vi.hoisted(() => ({
  gameCheckpoint: vi.fn(() => 3),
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
}));

vi.mock("../api/endpoints.js", () => mocks);
vi.mock('../lib/practiceGameSchedule.js', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../lib/practiceGameSchedule.js')>();
  return { ...actual, chooseGameCheckpoint: mocks.gameCheckpoint };
});

mocks.getHomeSummary.mockResolvedValue({ companion: "capi", totalStars: 0, starsToday: 0, streak: 0 });
mocks.completeSession.mockResolvedValue({ id: "s1", starAwarded: true });
const SCORE = { points: 1250, place: 1, inTable: true, newRecord: true, firstGame: false, canSign: true, name: null, pointsToTable: null };
mocks.getSessionScore.mockResolvedValue({
  ...SCORE,
  table: [
    { place: 1, points: 1250, name: null, mine: true },
    { place: 2, points: 900, name: "SOFI", mine: false },
  ],
});
mocks.signSessionScore.mockResolvedValue({
  ...SCORE,
  canSign: false,
  name: "CAMPEONA",
  table: [
    { place: 1, points: 1250, name: "CAMPEONA", mine: true },
    { place: 2, points: 900, name: "SOFI", mine: false },
  ],
});

/** El check-in de caritas es lo primero de la sesión — se salta. */
async function skipCheckIn(user: ReturnType<typeof userEvent.setup>, skipLabel = "Saltar") {
  await user.click(await screen.findByRole("button", { name: skipLabel }));
}

async function skipPrePause(user: ReturnType<typeof userEvent.setup>) {
  await screen.findByRole("button", { name: "Empezar ahora" });
  await user.click(screen.getByRole("button", { name: "Empezar ahora" }));
}

const ex1 = {
  id: "ex1",
  prompt: "¿Cuánto es 6 + 7?",
  options: [{ id: "a1", label: "13" }, { id: "a2", label: "12" }],
  procedureNote: "Cuenta hacia adelante desde 6.",
};
const ex2 = {
  id: "ex2",
  prompt: "¿Cuánto es 8 + 5?",
  options: [{ id: "b1", label: "13" }, { id: "b2", label: "12" }],
  procedureNote: "Cuenta hacia adelante desde 8.",
};

// La sesión son 6 preguntas; se numeran para no declarar 6 prompts
// distintos en las pruebas de recreo de mitad de sesión y racha.
function makeExercise(i: number) {
  return {
    id: `ex${i}`,
    prompt: `Pregunta ${i}`,
    options: [{ id: `a${i}`, label: "correcta" }, { id: `b${i}`, label: "incorrecta" }],
  };
}

async function answerAndContinue(user: ReturnType<typeof userEvent.setup>, label: string) {
  await user.click(await screen.findByRole("button", { name: label }));
  await user.click(await screen.findByRole("button", { name: "Continuar" }));
}

describe("PracticeScreen", () => {
  it("el esquema ayuda desde el planteamiento y no se duplica al pedir pista", async () => {
    const img = { es: "/exercise-images/x__part_whole.png", en: "/exercise-images/x__part_whole.png" };
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce({
      id: "exs",
      prompt: "Hay 15 camisetas: 8 son rojas. ¿Cuántas son azules?",
      procedureNote: "Resta las rojas del total.",
      image: { kind: "part_whole", source: "banco_visual", src: img, alt: { es: "Esquema parte-todo", en: "Part-whole" }, size: { es: { width: 10, height: 6 }, en: { width: 10, height: 6 } } },
      options: [{ id: "a", label: "7" }, { id: "b", label: "8" }],
    });
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);
    await screen.findByText(/15 camisetas/);
    expect(screen.getByAltText("Esquema parte-todo")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Necesito una pista" }));
    expect(screen.getAllByAltText("Esquema parte-todo")).toHaveLength(1);
  });

  it("responde una pregunta, muestra feedback respetuoso y pasa a la siguiente", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(ex1).mockResolvedValueOnce(ex2);
    mocks.submitAttempt.mockResolvedValue({
      isCorrect: true,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
      level: 2,
    });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await skipPrePause(user);
    await screen.findByText("¿Cuánto es 6 + 7?");
    await user.click(screen.getByRole("button", { name: "13" }));

    expect(await findCorrectFeedback()).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Continuar" }));

    await screen.findByText("¿Cuánto es 8 + 5?");
    expect(mocks.submitAttempt).toHaveBeenCalledWith(
      "s1",
      expect.objectContaining({ exerciseId: "ex1", selectedOptionId: "a1", hintsUsed: 0 }),
    );
  });

  it("pedir una pista suma 1 a hintsUsed en el siguiente intento", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    mocks.submitAttempt.mockResolvedValue({
      isCorrect: true,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
      level: 2,
    });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await skipPrePause(user);
    await screen.findByText("¿Cuánto es 6 + 7?");
    await user.click(screen.getByRole("button", { name: "Necesito una pista" }));
    expect(screen.getByText("Pista: Cuenta hacia adelante desde 6.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "13" }));
    expect(mocks.submitAttempt).toHaveBeenCalledWith("s1", expect.objectContaining({ hintsUsed: 1 }));
  });

  it("cuando la acción es OFFER_PAUSE, ofrece la pausa y nunca bloquea si se rechaza", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(ex1).mockResolvedValueOnce(ex2);
    mocks.submitAttempt.mockResolvedValue({
      isCorrect: false,
      action: { type: "OFFER_PAUSE", ruleCode: "FATIGUE_SIGNAL", reason: "x" },
      level: 2,
    });
    mocks.submitPauseEvent.mockResolvedValue({ id: "p1", accepted: false });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await skipPrePause(user);
    await screen.findByText("¿Cuánto es 6 + 7?");
    await user.click(screen.getByRole("button", { name: "12" }));
    await user.click(screen.getByRole("button", { name: "Continuar" }));

    await screen.findByRole("heading", { name: "Pausa para respirar" });
    await user.click(screen.getByRole("button", { name: "Prefiero seguir" }));

    expect(mocks.submitPauseEvent).toHaveBeenCalledWith("s1", { kind: "respiracion", accepted: false });
    await screen.findByText("¿Cuánto es 8 + 5?");
  });

  it("si falla el envío de una respuesta, el botón de reintento vuelve a enviar la misma respuesta", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    mocks.submitAttempt
      .mockRejectedValueOnce(new Error("network down"))
      .mockResolvedValueOnce({
        isCorrect: true,
        action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
        level: 2,
      });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await skipPrePause(user);
    await screen.findByText("¿Cuánto es 6 + 7?");
    await user.click(screen.getByRole("button", { name: "13" }));

    await user.click(await screen.findByRole("button", { name: "Intentar de nuevo" }));

    expect(await findCorrectFeedback()).toBeInTheDocument();
    expect(mocks.submitAttempt).toHaveBeenLastCalledWith(
      "s1",
      expect.objectContaining({ exerciseId: "ex1", selectedOptionId: "a1" }),
    );
  });

  it("abre un solo juego entre preguntas y permite seguir sin jugar", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise
      .mockResolvedValueOnce(makeExercise(1))
      .mockResolvedValueOnce(makeExercise(2))
      .mockResolvedValueOnce(makeExercise(3))
      .mockResolvedValueOnce(makeExercise(4));
    mocks.submitAttempt.mockResolvedValue({
      isCorrect: true,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
      level: 2,
    });
    mocks.submitPauseEvent.mockResolvedValue({ id: "p1", accepted: false });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await skipPrePause(user);
    await screen.findByText("Pregunta 1");
    await answerAndContinue(user, "correcta");
    await screen.findByText("Pregunta 2");
    await answerAndContinue(user, "correcta");
    await screen.findByText("Pregunta 3");
    await answerAndContinue(user, "correcta");

    await screen.findByRole("heading", { name: /¡Juego cortito!/ });
    expect(screen.queryByText('Pregunta 3')).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Seguir practicando" }));
    await screen.findByText("Pregunta 4");
  });

  it.each([2, 4])('abre solo un juego después de la pregunta aleatoria %s', async (checkpoint) => {
    mocks.gameCheckpoint.mockReturnValue(checkpoint);
    mocks.startSession.mockResolvedValue({ sessionId: 's1', currentLevel: 2 });
    let next = 0;
    mocks.getNextExercise.mockReset().mockImplementation(() => Promise.resolve(makeExercise(++next)));
    mocks.submitAttempt.mockReset().mockResolvedValue({ isCorrect: true, level: 2, action: { type: 'NO_CHANGE' } });
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);
    let games = 0;
    for (let answered = 1; answered < 6; answered++) {
      await screen.findByText(`Pregunta ${answered}`);
      await answerAndContinue(user, 'correcta');
      if (answered === checkpoint) {
        await screen.findByRole('heading', { name: /¡Juego cortito!/ });
        expect(screen.queryByText(`Pregunta ${answered}`)).not.toBeInTheDocument();
        games++;
        await user.click(screen.getByRole('button', { name: 'Seguir practicando' }));
      }
      await screen.findByText(`Pregunta ${answered + 1}`);
      expect(screen.queryByRole('heading', { name: /¡Juego cortito!/ })).not.toBeInTheDocument();
    }
    expect(games).toBe(1);
    expect(mocks.getNextExercise).toHaveBeenCalledTimes(6);
  });

  it("si el motor pide una pausa por cansancio justo en la pregunta de mitad de sesión, gana la de cansancio (nunca dos pausas seguidas)", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise
      .mockResolvedValueOnce(makeExercise(1))
      .mockResolvedValueOnce(makeExercise(2))
      .mockResolvedValueOnce(makeExercise(3))
      .mockResolvedValueOnce(makeExercise(4));
    mocks.submitAttempt
      .mockResolvedValueOnce({
        isCorrect: true,
        action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
        level: 2,
      })
      .mockResolvedValueOnce({
        isCorrect: true,
        action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
        level: 2,
      })
      .mockResolvedValueOnce({
        // Justo la pregunta 3 de 6 — la que también dispararía el recreo de
        // mitad de sesión — trae la señal real de cansancio del motor.
        isCorrect: false,
        action: { type: "OFFER_PAUSE", ruleCode: "FATIGUE_SIGNAL", reason: "x" },
        level: 2,
      });
    mocks.submitPauseEvent.mockResolvedValue({ id: "p1", accepted: false });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await skipPrePause(user);
    await screen.findByText("Pregunta 1");
    await answerAndContinue(user, "correcta");
    await screen.findByText("Pregunta 2");
    await answerAndContinue(user, "correcta");
    await screen.findByText("Pregunta 3");
    await user.click(screen.getByRole("button", { name: "incorrecta" }));
    await user.click(await screen.findByRole("button", { name: "Continuar" }));

    // La pausa que aparece es la de cansancio (motivo real), no el recreo de
    // mitad de sesión — no se ofrecen dos pausas seguidas.
    await screen.findByRole("heading", { name: "Pausa para respirar" });
    expect(screen.queryByRole("heading", { name: "¡Llegaste a la mitad! 🎉" })).not.toBeInTheDocument();
    // La pausa por cansancio nunca festeja con la mascota — ese destaque es
    // solo del recreo de mitad de sesión.
    expect(screen.queryByText("¡Llegaste a la mitad con mucho esfuerzo!")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Prefiero seguir" }));
    await screen.findByText("Pregunta 4");
  });

  it("muestra una racha a partir de 2 aciertos seguidos, y la oculta en silencio tras un error (sin anunciarlo)", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise
      .mockResolvedValueOnce(makeExercise(1))
      .mockResolvedValueOnce(makeExercise(2))
      .mockResolvedValueOnce(makeExercise(3));
    mocks.submitAttempt
      .mockResolvedValueOnce({
        isCorrect: true,
        action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
        level: 2,
      })
      .mockResolvedValueOnce({
        isCorrect: true,
        action: { type: "RAISE_LEVEL", ruleCode: "THREE_CORRECT_NO_HELP", reason: "x" },
        level: 3,
      })
      .mockResolvedValueOnce({
        isCorrect: false,
        action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
        level: 3,
      });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await skipPrePause(user);
    await screen.findByText("Pregunta 1");
    await user.click(screen.getByRole("button", { name: "correcta" }));
    // Un solo acierto no muestra racha todavía.
    expect(screen.queryByText(/aciertos seguidos/)).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Continuar" }));

    await screen.findByText("Pregunta 2");
    await user.click(screen.getByRole("button", { name: "correcta" }));
    expect(await screen.findByText(/2.*aciertos seguidos/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Continuar" }));

    await screen.findByText("Pregunta 3");
    await user.click(screen.getByRole("button", { name: "incorrecta" }));
    // Tras un error no se muestra "racha rota" ni ningún aviso — simplemente
    // desaparece el contador, en silencio.
    expect(screen.queryByText(/aciertos seguidos/)).not.toBeInTheDocument();
    expect(screen.queryByText(/racha/i)).not.toBeInTheDocument();
  });

  it("con un interés elegido, el camino de misión usa su emoji; sin interés, usa un ícono neutro", async () => {
    mocks.getHomeSummary.mockResolvedValueOnce({
      companion: "capi",
      totalStars: 0,
      starsToday: 0,
      streak: 0,
      interests: ["espacio"],
    });
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    mocks.submitAttempt.mockResolvedValue({
      isCorrect: true,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
      level: 2,
    });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    await skipPrePause(userEvent.setup());
    await screen.findByText("¿Cuánto es 6 + 7?");

    expect(document.querySelectorAll(".quest-step")).toHaveLength(6);
    expect(screen.getAllByText("🚀").length).toBeGreaterThan(0);
  });

  it("con un nodo del mapa elegido, pasa el mathSkillId a startSession y muestra el nombre de la habilidad", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    mocks.submitAttempt.mockResolvedValue({
      isCorrect: true,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
      level: 2,
    });

    render(
      <PracticeScreen
        childId="child-1"
        startingLevel={2}
        mathSkillId="skill-1"
        skillName="Sumas hasta 100"
        onSessionComplete={vi.fn()}
      />,
    );
    await skipPrePause(userEvent.setup());
    await screen.findByText("¿Cuánto es 6 + 7?");

    expect(mocks.startSession).toHaveBeenCalledWith("child-1", "skill-1");
    expect(screen.getByText("Sumas hasta 100")).toBeInTheDocument();
  });

  it("sin nodo elegido (sesión de todo el curso), no llama con mathSkillId ni muestra subtítulo", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    await skipPrePause(userEvent.setup());
    await screen.findByText("¿Cuánto es 6 + 7?");

    expect(mocks.startSession).toHaveBeenCalledWith("child-1", undefined);
  });

  it("la pantalla de fin de sesión muestra el conteo de correctas y la racha de días", async () => {
    mocks.getHomeSummary.mockResolvedValueOnce({
      companion: "capi",
      totalStars: 0,
      starsToday: 0,
      streak: 3,
    });
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise
      .mockResolvedValueOnce(makeExercise(1))
      .mockResolvedValueOnce(makeExercise(2))
      .mockResolvedValueOnce(makeExercise(3))
      .mockResolvedValueOnce(makeExercise(4))
      .mockResolvedValueOnce(makeExercise(5))
      .mockResolvedValueOnce(makeExercise(6));
    mocks.submitAttempt.mockResolvedValue({
      isCorrect: true,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
      level: 2,
    });
    mocks.submitPauseEvent.mockResolvedValue({ id: "p1", accepted: false });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);

    for (let i = 0; i < 6; i++) {
      await user.click(await screen.findByRole("button", { name: "correcta" }));
      const continueFeedback = screen.getByRole("button", { name: "Continuar" });
      await user.click(continueFeedback);
      const pauseDecline = screen.queryByRole("button", { name: "Prefiero seguir" });
      if (pauseDecline) await user.click(pauseDecline);
      const gameContinue = screen.queryByRole('button', { name: 'Seguir practicando' });
      if (gameContinue) await user.click(gameContinue);
    }

    await screen.findByRole("heading", { name: "¡Práctica terminada!" });
    expect(screen.getByText("6/6")).toBeInTheDocument();
    expect(screen.getByText(/3 días seguidos/)).toBeInTheDocument();

    // Premio de puntaje (specs/035): récord, tabla propia y firma del nombre de campeón.
    expect(await screen.findByText("🏆 ¡Nuevo récord!")).toBeInTheDocument();
    expect(mocks.getSessionScore).toHaveBeenCalledWith("s1");
    expect(screen.getByText("SOFI")).toBeInTheDocument();
    const input = screen.getByLabelText("Escribe tu nombre de campeón");
    await user.type(input, "campeona");
    expect(input).toHaveValue("CAMPEONA");
    await user.click(screen.getByRole("button", { name: "Guardar en la tabla" }));
    expect(mocks.signSessionScore).toHaveBeenCalledWith("s1", "CAMPEONA");
    expect(await screen.findByText(/Quedó escrito, CAMPEONA/)).toBeInTheDocument();
    expect(screen.queryByLabelText("Escribe tu nombre de campeón")).not.toBeInTheDocument();
  });

  it("si el error está clasificado, muestra un mensaje concreto de cómo mejorar en vez del genérico", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    mocks.submitAttempt.mockResolvedValue({
      isCorrect: false,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
      level: 2,
      errorCode: "E1_OP",
      bonusStarAwarded: false,
    });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);
    await screen.findByText("¿Cuánto es 6 + 7?");
    await user.click(screen.getByRole("button", { name: "12" }));

    expect(
      await screen.findByText(
        "Lee otra vez el problema: ¿qué hay que hacer con estos números? Abajo ves cómo se resuelve.",
      ),
    ).toBeInTheDocument();
  });

  it("al fallar, siempre muestra cómo se resuelve aunque no haya pedido pista antes de responder", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    mocks.submitAttempt.mockResolvedValue({
      isCorrect: false,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
      level: 2,
      errorCode: null,
      bonusStarAwarded: false,
    });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);
    await screen.findByText("¿Cuánto es 6 + 7?");
    // No se pide pista antes de responder — la nota debe aparecer igual.
    await user.click(screen.getByRole("button", { name: "12" }));

    expect(await screen.findByText("Así se resuelve: Cuenta hacia adelante desde 6.")).toBeInTheDocument();
  });

  it("una racha de 3 aciertos seguidos otorga una estrella bonus visible", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise
      .mockResolvedValueOnce(makeExercise(1))
      .mockResolvedValueOnce(makeExercise(2))
      .mockResolvedValueOnce(makeExercise(3))
      .mockResolvedValueOnce(makeExercise(4));
    mocks.submitAttempt
      .mockResolvedValueOnce({
        isCorrect: true,
        action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
        level: 2,
        errorCode: null,
        bonusStarAwarded: false,
      })
      .mockResolvedValueOnce({
        isCorrect: true,
        action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
        level: 2,
        errorCode: null,
        bonusStarAwarded: false,
      })
      .mockResolvedValueOnce({
        isCorrect: true,
        action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
        level: 2,
        errorCode: null,
        bonusStarAwarded: true,
      });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);

    await screen.findByText("Pregunta 1");
    await user.click(screen.getByRole("button", { name: "correcta" }));
    // Un acierto suelto (sin bonus) nunca dispara el momento destacado de la
    // mascota — solo debe sentirse en la racha de 3, no en cada acierto.
    expect(screen.queryByText("¡Tres seguidas! Se nota que lees con atención.")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Continuar" }));

    await screen.findByText("Pregunta 2");
    await answerAndContinue(user, "correcta");
    await screen.findByText("Pregunta 3");
    await user.click(screen.getByRole("button", { name: "correcta" }));

    expect(await screen.findByText(/Racha de 3! Estrella extra/)).toBeInTheDocument();
    // Al llegar a la racha de 3, la mascota aparece grande y festejante —
    // "de vez en cuando", no en cada acierto (ver arriba, preguntas 1 y 2).
    expect(await screen.findByText("¡Tres seguidas! Se nota que lees con atención.")).toBeInTheDocument();

    // The game replaces the question and celebration, never overlays them.
    await user.click(screen.getByRole("button", { name: "Continuar" }));
    await screen.findByRole("heading", { name: /¡Juego cortito!/ });
    await user.click(screen.getByRole("button", { name: "Seguir practicando" }));
    await screen.findByText("Pregunta 4");
  });

  const spotErrorExercise = {
    id: "ex-spot",
    mode: "spot_error" as const,
    prompt: "Hay 24 frutillas para repartir por igual entre 6 amigos. ¿Cuántas recibe cada uno?",
    characterAnswerLabel: "6",
    correctAnswerLabel: "4",
    wrongOptionId: "opt-wrong-1",
    explanationOptions: ["E1_OP", "E2_CAL", "E3_DATO"],
    procedureNote: "Cuenta de 6 en 6 hasta llegar a 24 y ve cuántos grupos formaste.",
  };

  it("en una ronda 'detecta el error', muestra la respuesta del personaje y las alternativas de diagnóstico", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(spotErrorExercise);

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    await skipPrePause(userEvent.setup());

    await screen.findByText(spotErrorExercise.prompt);
    expect(screen.getByText("Tu amigo resolvió este problema:")).toBeInTheDocument();
    // La respuesta del amigo va con su rótulo, y aquí no se ofrecen los juegos (no aplican).
    expect(screen.getByText("Tu amigo respondió:")).toBeInTheDocument();
    expect(document.querySelector(".spot-error-answer-value")?.textContent).toBe("6");
    expect(screen.queryByRole("group", { name: "Cómo quieres responder" })).not.toBeInTheDocument();
    expect(screen.getByText("¿Qué crees que le pasó?")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Se confundió de operación" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tuvo un error de cálculo" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Usó mal un dato del problema" })).toBeInTheDocument();
  });

  it("el comodín «Quitar 2 alternativas» está también con botones, no solo en la escalera", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce({
      ...ex1,
      options: [{ id: "a1", label: "13" }, { id: "a2", label: "12" }, { id: "a3", label: "14" }, { id: "a4", label: "11" }],
    });
    mocks.fiftyFifty.mockResolvedValue({ hideOptionIds: ["a3", "a4"] });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);
    await screen.findByText("¿Cuánto es 6 + 7?");
    await user.click(screen.getByRole("button", { name: /Quitar 2 alternativas/ }));

    expect(mocks.fiftyFifty).toHaveBeenCalledWith("s1", "ex1");
    expect(await screen.findByText("Quedan dos alternativas.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /14/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Quitar 2 alternativas/ })).not.toBeInTheDocument();
  });

  it("en la escalera, la pregunta del amigo también sube un escalón (no tiene respuesta correcta que esperar)", async () => {
    localStorage.setItem("eureka.answerMode.child-1", "escalera");
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(spotErrorExercise);
    mocks.submitSpotErrorAttempt.mockResolvedValue({
      isCorrect: false,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
      level: 2,
      errorCode: null,
      bonusStarAwarded: false,
      correctCode: "E1_OP",
    });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);
    await screen.findByText(spotErrorExercise.prompt);
    await user.click(screen.getByRole("button", { name: "Tuvo un error de cálculo" }));

    expect(await screen.findAllByText(/1\/6/)).not.toHaveLength(0);
    expect(document.querySelectorAll(".climb-step.done")).toHaveLength(1);
    localStorage.removeItem("eureka.answerMode.child-1");
  });

  it("detecta el error: guarda lo que piensa sin decir si acertó, y muestra la estrategia", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(spotErrorExercise);
    mocks.submitSpotErrorAttempt.mockResolvedValue({
      isCorrect: true,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
      level: 2,
      errorCode: null,
      bonusStarAwarded: false,
      correctCode: "E1_OP",
    });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);
    await screen.findByText(spotErrorExercise.prompt);

    await user.click(screen.getByRole("button", { name: "Se confundió de operación" }));

    expect(mocks.submitSpotErrorAttempt).toHaveBeenCalledWith("s1", {
      exerciseId: "ex-spot",
      wrongOptionId: "opt-wrong-1",
      chosenCode: "E1_OP",
    });
    expect(await screen.findByText("¡Gracias por contar lo que piensas! Guardamos tu idea: «Se confundió de operación».")).toBeInTheDocument();
    expect(screen.queryByText(/Exacto|Buen intento/)).not.toBeInTheDocument();
    expect(screen.getByText("La respuesta correcta era: 4")).toBeInTheDocument();
    expect(screen.getByText(/Cuenta de 6 en 6/)).toBeInTheDocument();
  });

  it("detecta el error: si eligió otra idea, tampoco se marca como incorrecta", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(spotErrorExercise);
    mocks.submitSpotErrorAttempt.mockResolvedValue({
      isCorrect: false,
      action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" },
      level: 2,
      errorCode: null,
      bonusStarAwarded: false,
      correctCode: "E1_OP",
    });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);
    await screen.findByText(spotErrorExercise.prompt);

    await user.click(screen.getByRole("button", { name: "Tuvo un error de cálculo" }));

    expect(await screen.findByText("¡Gracias por contar lo que piensas! Guardamos tu idea: «Tuvo un error de cálculo».")).toBeInTheDocument();
    expect(screen.queryByText(/Buen intento|Exacto/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tuvo un error de cálculo" })).not.toHaveClass("incorrect");
    expect(screen.getByText("La respuesta correcta era: 4")).toBeInTheDocument();
  });

  it("completar una pausa de movimiento antes de empezar muestra la celebración de la mascota", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    mocks.submitPauseEvent.mockResolvedValue({ id: "p1", accepted: true });

    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await screen.findByRole("button", { name: "Movimiento" });
    await user.click(screen.getByRole("button", { name: "Movimiento" }));
    await user.click(await screen.findByRole("button", { name: "Listo" }));

    expect(mocks.submitPauseEvent).toHaveBeenCalledWith("s1", {
      kind: "movimiento",
      accepted: true,
      exerciseKey: expect.any(String),
      durationMs: expect.any(Number),
    });
    expect(await screen.findByText("¡Ganaste una estrella por cuidarte! ⭐")).toBeInTheDocument();
    // La pregunta ya está debajo, sin bloquear el flujo por la celebración.
    await screen.findByText("¿Cuánto es 6 + 7?");
  });
});

describe("PracticeScreen — ánimo con caritas y pausas sin repetir", () => {
  it("en la primera práctica del día pregunta cómo se siente (dos escalas de 5 caritas) y guarda lo que respondió", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2, checkInDue: true });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    mocks.submitCheckIn.mockResolvedValue({ id: "c1" });
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await screen.findByText("¡Hola! Antes de empezar…");
    const groups = screen.getAllByRole("radiogroup");
    expect(groups).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Listo" })).toBeDisabled();

    await user.click(screen.getByRole("radio", { name: "Un poco triste" }));
    await user.click(screen.getByRole("radio", { name: "Con calma" }));
    expect(screen.getByRole("radio", { name: "Un poco triste" })).toHaveAttribute("aria-checked", "true");
    await user.click(screen.getByRole("button", { name: "Listo" }));

    expect(mocks.submitCheckIn).toHaveBeenCalledWith("s1", { mood: 2, mathFeeling: 4 });
    await screen.findByRole("button", { name: "Empezar ahora" });
  });

  it("saltar el check-in lo registra vacío (para no volver a preguntar hoy) y la práctica sigue igual", async () => {
    mocks.submitCheckIn.mockClear();
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2, checkInDue: true });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await skipCheckIn(user);
    await screen.findByRole("button", { name: "Empezar ahora" });
    expect(mocks.submitCheckIn).toHaveBeenCalledWith("s1", {});
  });

  it("si ya respondió hoy (checkInDue false), no vuelve a preguntar", async () => {
    mocks.submitCheckIn.mockClear();
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2, checkInDue: false });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);

    await screen.findByRole("button", { name: "Empezar ahora" });
    expect(screen.queryByText("¡Hola! Antes de empezar…")).not.toBeInTheDocument();
    expect(mocks.submitCheckIn).not.toHaveBeenCalled();
  });

  it("si el registro del check-in falla, igual continúa (nunca bloquea)", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2, checkInDue: true });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    mocks.submitCheckIn.mockRejectedValueOnce(new Error("red"));
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await user.click(await screen.findByRole("radio", { name: "¡Muy bien!" }));
    await user.click(screen.getByRole("button", { name: "Listo" }));
    await screen.findByRole("button", { name: "Empezar ahora" });
  });

  it("una segunda pausa de movimiento en la misma sesión es un ejercicio distinto al primero", async () => {
    mocks.submitPauseEvent.mockReset();
    mocks.submitPauseEvent.mockResolvedValue({ id: "p1", accepted: true });
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2, checkInDue: true });
    mocks.getNextExercise.mockResolvedValueOnce(ex1).mockResolvedValueOnce(ex2);
    mocks.submitAttempt.mockResolvedValueOnce({
      isCorrect: false,
      action: { type: "OFFER_PAUSE", ruleCode: "FATIGUE_SIGNAL", reason: "x" },
      level: 2,
    });
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();

    await skipCheckIn(user);
    await user.click(await screen.findByRole("button", { name: "Movimiento" }));
    await user.click(await screen.findByRole("button", { name: "Listo" }));
    await screen.findByText("¿Cuánto es 6 + 7?");
    await user.click(screen.getByRole("button", { name: "12" }));
    await user.click(await screen.findByRole("button", { name: "Continuar" }));

    await user.click(await screen.findByRole("button", { name: "Movimiento" }));
    await user.click(await screen.findByRole("button", { name: "Listo" }));
    await screen.findByText("¿Cuánto es 8 + 5?");

    const keys = mocks.submitPauseEvent.mock.calls
      .map(([, input]) => input as { kind: string; accepted: boolean; exerciseKey?: string })
      .filter((i) => i.accepted && i.kind === "movimiento")
      .map((i) => i.exerciseKey);
    expect(keys).toHaveLength(2);
    expect(keys[0]).not.toBe(keys[1]);
  });
});

describe("PracticeScreen — ilustración SVG y alternativas bilingües", () => {
  const pattern = {
    id: "exP",
    prompt: "Patrón de colores: rojo, azul, rojo, ... ¿Qué color sigue?",
    promptEn: "Color pattern: red, blue, red, ... Which color comes next?",
    options: [
      { id: "o1", label: "azul", labelEn: "blue" },
      { id: "o2", label: "12", labelEn: null },
    ],
    visual: { kind: "combine" as const, a: 1, b: 1 },
    image: {
      kind: "conteo",
      size: { es: { width: 640, height: 500 }, en: { width: 640, height: 500 } },
      src: { es: "/banco-imagenes/1_basico/es/exP.svg", en: "/banco-imagenes/1_basico/en/exP.svg" },
      alt: { es: "Patrón de colores", en: "Color pattern" },
    },
  };

  it("en inglés muestra el SVG inglés en vez del visual, y traduce solo las alternativas que tienen labelEn", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(pattern);

    const { container } = render(
      <LangReactContext.Provider value={{ lang: "en", setLang: () => {} }}>
        <PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />
      </LangReactContext.Provider>,
    );
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: t("en", "prePauseSkip") }));

    await screen.findByText("Color pattern: red, blue, red, ... Which color comes next?");
    expect(screen.getByRole("img", { name: "Color pattern" })).toHaveAttribute("src", "/banco-imagenes/1_basico/en/exP.svg");
    expect(container.querySelector(".pictorial-row")).toBeNull();
    expect(screen.getByRole("button", { name: "blue" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "12" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "azul" })).not.toBeInTheDocument();
  });

  // ---- Desarrollo paso a paso (specs/015) ----
  const steps = [
    { es: "Denominador común: 1/2 = 2/4.", en: "Common denominator: 1/2 = 2/4." },
    { es: "2/4 + 1/4 = 3/4. Respuesta: 3/4.", en: "2/4 + 1/4 = 3/4. Answer: 3/4." },
  ];
  const noChange = { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" };

  it("al equivocarse muestra el desarrollo con el paso donde se desvió marcado", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce({ id: "f1", prompt: "¿Cuánto es 1/2 + 1/4?", options: [{ id: "o1", label: "3/4" }, { id: "o2", label: "2/6" }], procedureNote: "Busca un denominador común." });
    mocks.submitAttempt.mockResolvedValue({
      isCorrect: false, action: noChange, level: 2, errorCode: "E2_RES", bonusStarAwarded: false,
      feedback: "Los denominadores no se suman.", feedbackEn: null,
      solution: steps, wrongStep: { step: 0, es: "Se suman arriba y abajo: 1 + 1 = 2 y 2 + 4 = 6. Respuesta: 2/6.", en: "x" },
    });
    const user = userEvent.setup();
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    await skipPrePause(user);
    await user.click(await screen.findByRole("button", { name: /2 sobre 6/ }));

    expect(await screen.findByText("Así se resuelve, paso a paso")).toBeInTheDocument();
    expect(screen.getByText(/Se suman arriba y abajo: 1 \+ 1 = 2 y 2 \+ 4 = 6/)).toBeInTheDocument();
    const worked = screen.getByText("Así se resuelve, paso a paso").closest("section")!;
    expect(worked.querySelectorAll(".fraction-number").length).toBeGreaterThan(0);
  });

  it("«encuentra el paso equivocado»: el niño toca la línea, se marca la correcta y se ve cómo debía ser", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce({
      id: "f2", mode: "find_step", prompt: "¿Cuánto es 1/2 + 1/4?", wrongOptionId: "w1", characterAnswerLabel: "1/4", characterAnswerLabelEn: null,
      lines: [steps[0], { es: "Se resta en vez de sumar: 2/4 − 1/4 = 1/4. Respuesta: 1/4.", en: "x" }],
    });
    mocks.submitFindStepAttempt.mockResolvedValue({ isCorrect: true, correctLine: 1, correctStep: steps[1], solution: steps, action: noChange, level: 2, errorCode: null, bonusStarAwarded: false });
    const user = userEvent.setup();
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    await skipPrePause(user);

    expect(await screen.findByText("Mira cómo lo resolvió tu amigo:")).toBeInTheDocument();
    expect(screen.getByText("¿En qué paso se equivocó? Tócalo.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Necesito una pista" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Paso 2/ }));

    expect(mocks.submitFindStepAttempt).toHaveBeenCalledWith("s1", { exerciseId: "f2", wrongOptionId: "w1", chosenLine: 1 });
    expect(await screen.findByText("¡Lo encontraste! Ese era el paso equivocado.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Paso 2/ })).toHaveClass("correct");
    const correcto = screen.getByText(/Lo correcto era/).parentElement!;
    const pares = Array.from(correcto.querySelectorAll(".fraction-number")).map((f) => `${f.querySelector(".fraction-number-top")?.textContent}/${f.querySelector(".fraction-number-bottom")?.textContent}`);
    expect(pares).toEqual(expect.arrayContaining(["2/4", "1/4", "3/4"]));
    expect(screen.getByText(/Aquí se equivocó tu amigo/)).toBeInTheDocument();
  });
});

describe("PracticeScreen — escalera y ruleta del inicio", () => {
  it("la escalera aparece debajo de las alternativas y la ruleta no es una opción de respuesta", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise.mockResolvedValueOnce(ex1);
    render(<PracticeScreen childId="child-1" startingLevel={2} onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);
    await screen.findByText("¿Cuánto es 6 + 7?");

    expect(screen.queryByRole("button", { name: /Ruleta/ })).not.toBeInTheDocument();
    // Los juegos ya vienen desplegados, justo antes de las alternativas (sin «Cambiar juego»).
    expect(screen.queryByRole("button", { name: /Cambiar juego/ })).not.toBeInTheDocument();
    expect(document.querySelector(".practice-answer > .answer-mode-toggle")?.nextElementSibling).toBe(document.querySelector(".practice-answer .form"));
    await user.click(screen.getByRole("button", { name: /Escalera/ }));
    await screen.findByText(/0\/6/);
    const form = document.querySelector(".practice-answer .form");
    const climb = document.querySelector(".practice-answer > .climb");
    expect(climb).not.toBeNull();
    expect(form?.nextElementSibling).toBe(climb);
    expect(document.querySelector(".practice-header .climb")).toBeNull();
  });

  it("la historia elegida en el inicio se pide al servidor y se mantiene en la siguiente pregunta", async () => {
    mocks.startSession.mockResolvedValue({ sessionId: "s1", currentLevel: 2 });
    mocks.getNextExercise
      .mockResolvedValueOnce({ ...ex1, theme: "dinosaurios" })
      .mockResolvedValueOnce({ ...ex2, theme: "dinosaurios" });
    mocks.submitAttempt.mockResolvedValue({ isCorrect: true, action: { type: "NO_CHANGE", ruleCode: "NO_RULE_TRIGGERED", reason: "x" }, level: 2 });

    render(<PracticeScreen childId="child-1" startingLevel={2} storyTheme="dinosaurios" onSessionComplete={vi.fn()} />);
    const user = userEvent.setup();
    await skipPrePause(user);
    await screen.findByText("¿Cuánto es 6 + 7?");
    expect(mocks.getNextExercise).toHaveBeenCalledWith("child-1", "s1", "dinosaurios");

    await user.click(screen.getByRole("button", { name: "13" }));
    await user.click(await screen.findByRole("button", { name: "Continuar" }));
    await screen.findByText("¿Cuánto es 8 + 5?");
    expect(mocks.getNextExercise).toHaveBeenLastCalledWith("child-1", "s1", "dinosaurios", false);
  });
});
