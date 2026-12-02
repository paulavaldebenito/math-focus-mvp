import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { BalloonAnswer } from "./BalloonAnswer.js";
import { MazeAnswer, mazePath } from "./MazeAnswer.js";
import { ClimbProgress } from "./ClimbProgress.js";
import { sceneFor } from "../../lib/gameScenes.js";

const options = [
  { id: "a", label: "Sofía" },
  { id: "b", label: "Tomás" },
  { id: "c", label: "Tienen lo mismo", labelEn: "They have the same", gameLabel: "Lo mismo", gameLabelEn: "The same" },
  { id: "d", label: "9" },
];
const scene = sceneFor("futbol");

describe.each([
  ["BalloonAnswer", (onAnswer: (id: string) => void, extra = {}) =>
    render(<BalloonAnswer options={options} lang="es" phase="question" selectedOptionId={null} isCorrect={undefined} scene={scene} onAnswer={onAnswer} {...extra} />)],
  ["MazeAnswer", (onAnswer: (id: string) => void, extra = {}) =>
    render(<MazeAnswer options={options} lang="es" phase="question" selectedOptionId={null} isCorrect={undefined} scene={scene} walkerEmoji="🦊" onAnswer={onAnswer} {...extra} />)],
] as const)("%s", (_name, mount) => {
  it("muestra cada alternativa como botón, con su versión corta de juego", () => {
    mount(() => {});
    for (const name of ["Sofía", "Tomás", "Lo mismo", "9"]) expect(screen.getByRole("button", { name: new RegExp(name) })).toBeInTheDocument();
    expect(screen.queryByText("Tienen lo mismo")).toBeNull();
  });

  it("un toque = una respuesta: llama una sola vez y bloquea el resto", () => {
    const onAnswer = vi.fn();
    mount(onAnswer);
    fireEvent.click(screen.getByRole("button", { name: /Tomás/ }));
    fireEvent.click(screen.getByRole("button", { name: /Tomás/ }));
    fireEvent.click(screen.getByRole("button", { name: /Sofía/ }));
    expect(onAnswer).toHaveBeenCalledTimes(1);
    expect(onAnswer).toHaveBeenCalledWith("b");
    for (const b of screen.getAllByRole("button")) expect(b).toBeDisabled();
  });

  it("en la retroalimentación no se puede volver a responder", () => {
    const onAnswer = vi.fn();
    mount(onAnswer, { phase: "feedback", selectedOptionId: "a", isCorrect: true });
    fireEvent.click(screen.getAllByRole("button")[1]!);
    expect(onAnswer).not.toHaveBeenCalled();
  });
});

describe("BalloonAnswer — coherencia con el enunciado", () => {
  it("muestra el objeto del ejercicio y no el adorno del escenario", () => {
    const { container } = render(<BalloonAnswer options={options} lang="es" phase="question" selectedOptionId={null} isCorrect={undefined} scene={sceneFor("animales")} exerciseEmoji="✏️" onAnswer={() => {}} />);
    expect(container.querySelectorAll('img[src*="illustrated-pencil"]')).toHaveLength(4);
    expect(container.querySelector('img[src*="illustrated-butterfly"]')).not.toBeInTheDocument();
  });
});

describe("mazePath", () => {
  it("cada sendero parte abajo al centro y termina bajo su cartel (2 columnas, 2 filas)", () => {
    expect(mazePath(0, 4)).toMatch(/^M160 245 /);
    expect(mazePath(0, 4)).toMatch(/ 80 60$/); // arriba a la izquierda, rodeando por el borde
    expect(mazePath(3, 4)).toMatch(/ 240 176$/); // abajo a la derecha, directo
    expect(mazePath(2, 3)).toMatch(/ 160 176$/); // con 3, la tercera va al centro abajo
  });
});

describe("ClimbProgress", () => {
  it("muestra la meta del interés y sube un escalón por pregunta respondida", () => {
    render(<ClimbProgress steps={6} results={[false, true]} scene={scene} walkerEmoji="🦊" lang="es" />);
    // Sube con cada respuesta (también con el error) y solo el acierto deja estrella.
    expect(screen.getByText(/Llega a la final del torneo · 2\/6/)).toBeInTheDocument();
    expect(screen.getAllByText("★")).toHaveLength(1);
  });
  it("con errores también llega a la cima y gana el premio del interés", () => {
    const { container } = render(<ClimbProgress steps={6} results={[true, false, false, true, false, false]} scene={scene} walkerEmoji="🦊" lang="es" />);
    expect(container.querySelector('img[src*="illustrated-trophy"]')).toBeInTheDocument();
  });
});
