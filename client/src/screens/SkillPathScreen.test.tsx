import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SkillPathScreen } from "./SkillPathScreen.js";
import { LangReactContext } from "../lib/i18n.js";

const mocks = vi.hoisted(() => ({ getSkillPath: vi.fn() }));
vi.mock("../api/endpoints.js", () => mocks);

const skills = [
  {
    id: "s1",
    grade: 4,
    axis: "Números y operaciones",
    name: "Sumas",
    axisEn: "Numbers and operations",
    nameEn: "Addition",
    oaCode: null,
    order: 0,
    status: "completed",
    correctCount: 8,
  },
  {
    id: "s2",
    grade: 4,
    axis: "Números y operaciones",
    name: "Restas",
    axisEn: "Numbers and operations",
    nameEn: "Subtraction",
    oaCode: null,
    order: 1,
    status: "available",
    correctCount: 2,
  },
  {
    id: "s3",
    grade: 4,
    axis: "Geometría",
    name: "Figuras",
    axisEn: "Geometry",
    nameEn: "Shapes",
    oaCode: null,
    order: 2,
    status: "locked",
    correctCount: 0,
  },
];

describe("SkillPathScreen", () => {
  it("muestra las habilidades en orden, con encabezado por eje", async () => {
    mocks.getSkillPath.mockResolvedValue({ grade: 4, skills });
    render(<SkillPathScreen childId="child-1" onSelect={vi.fn()} onBack={vi.fn()} />);

    await screen.findByText("Sumas");
    expect(screen.getByText("Restas")).toBeInTheDocument();
    expect(screen.getByText("Figuras")).toBeInTheDocument();
    expect(screen.getByText(/Números y operaciones/)).toBeInTheDocument();
    expect(screen.getByText(/Geometría/)).toBeInTheDocument();
  });

  it("un nodo bloqueado no se puede clickear; uno disponible sí, y avisa cuál sigue", async () => {
    mocks.getSkillPath.mockResolvedValue({ grade: 4, skills });
    const onSelect = vi.fn();
    render(<SkillPathScreen childId="child-1" onSelect={onSelect} onBack={vi.fn()} />);

    await screen.findByText("Sumas");
    const lockedNode = screen.getByRole("button", { name: /Figuras/ });
    expect(lockedNode).toBeDisabled();

    // Solo el primero disponible (no completado) lleva la insignia "¡Empezar!".
    expect(screen.getByText("¡Empezar!")).toBeInTheDocument();

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /Restas/ }));
    expect(onSelect).toHaveBeenCalledWith({ id: "s2", name: "Restas", nameEn: "Subtraction" });
  });

  it("el botón grande «Seguir jugando» abre el peldaño que sigue", async () => {
    mocks.getSkillPath.mockResolvedValue({ grade: 4, skills });
    const onSelect = vi.fn();
    render(<SkillPathScreen childId="child-1" onSelect={onSelect} onBack={vi.fn()} />);
    await screen.findByText("Sumas");
    await userEvent.setup().click(screen.getByRole("button", { name: /Seguir jugando/ }));
    expect(onSelect).toHaveBeenCalledWith({ id: "s2", name: "Restas", nameEn: "Subtraction" });
  });

  it("un nodo completado se puede volver a jugar", async () => {
    mocks.getSkillPath.mockResolvedValue({ grade: 4, skills });
    const onSelect = vi.fn();
    render(<SkillPathScreen childId="child-1" onSelect={onSelect} onBack={vi.fn()} />);

    await screen.findByText("Sumas");
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /Sumas/ }));
    expect(onSelect).toHaveBeenCalledWith({ id: "s1", name: "Sumas", nameEn: "Addition" });
  });

  it("el botón de volver llama a onBack", async () => {
    mocks.getSkillPath.mockResolvedValue({ grade: 4, skills });
    const onBack = vi.fn();
    render(<SkillPathScreen childId="child-1" onSelect={vi.fn()} onBack={onBack} />);

    await screen.findByText("Sumas");
    await userEvent.setup().click(screen.getByRole("button", { name: /Inicio/ }));
    expect(onBack).toHaveBeenCalled();
  });

  it("si falla la carga, muestra error con reintento", async () => {
    mocks.getSkillPath.mockRejectedValueOnce(new Error("network")).mockResolvedValueOnce({ grade: 4, skills });
    render(<SkillPathScreen childId="child-1" onSelect={vi.fn()} onBack={vi.fn()} />);

    await screen.findByRole("alert");
    await userEvent.setup().click(screen.getByRole("button", { name: "Intentar de nuevo" }));
    await screen.findByText("Sumas");
  });

  it("en inglés, muestra el nombre y el eje traducidos, y al elegir un nodo avisa con ambos nombres", async () => {
    mocks.getSkillPath.mockResolvedValue({ grade: 4, skills });
    const onSelect = vi.fn();

    render(
      <LangReactContext.Provider value={{ lang: "en", setLang: vi.fn() }}>
        <SkillPathScreen childId="child-1" onSelect={onSelect} onBack={vi.fn()} />
      </LangReactContext.Provider>,
    );

    await screen.findByText("Addition");
    expect(screen.getByText("Subtraction")).toBeInTheDocument();
    expect(screen.getByText(/Numbers and operations/)).toBeInTheDocument();
    expect(screen.queryByText("Sumas")).not.toBeInTheDocument();

    await userEvent.setup().click(screen.getByRole("button", { name: /Subtraction/ }));
    expect(onSelect).toHaveBeenCalledWith({ id: "s2", name: "Restas", nameEn: "Subtraction" });
  });
});

describe("SkillPathScreen — repaso de bases (specs/020)", () => {
  it("muestra el repaso primero, sin el curso, con el primer nodo abierto como «¡Empezar!»", async () => {
    mocks.getSkillPath.mockResolvedValue({
      grade: 5,
      skills: skills.map((s) => (s.id === "s2" ? { ...s, afterReview: true } : s)),
      review: [
        { id: "r1", grade: 2, name: "Multiplicación como suma repetida: tablas del 2, 5 y 10", nameEn: null, oaCode: "MA02 OA11", status: "available", correctCount: 1 },
        { id: "r2", grade: 3, name: "Tablas de multiplicar hasta el 10", nameEn: null, oaCode: "MA03 OA08", status: "locked", correctCount: 0 },
      ],
    });
    const onSelect = vi.fn();
    render(<SkillPathScreen childId="c1" onSelect={onSelect} onBack={vi.fn()} />);

    await screen.findByRole("heading", { name: "🔁 Tu repaso" });
    expect(screen.queryByText(/básico|2°|3°/)).not.toBeInTheDocument();
    // «El que sigue» es el repaso, no el nodo de su curso (que avisa «Después de tu repaso»).
    expect(screen.getAllByText("¡Empezar!")).toHaveLength(1);
    expect(screen.getByText("Mejor después de tu repaso")).toBeInTheDocument();

    const first = screen.getAllByRole("button", { name: /— ¡Empezar!$/ })[0]!;
    await userEvent.setup().click(first);
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "r1" }));
  });

  it("sin repaso pendiente no muestra la sección", async () => {
    mocks.getSkillPath.mockResolvedValue({ grade: 4, skills, review: [] });
    render(<SkillPathScreen childId="c1" onSelect={vi.fn()} onBack={vi.fn()} />);
    await screen.findByText("Restas");
    expect(screen.queryByRole("heading", { name: "🔁 Tu repaso" })).not.toBeInTheDocument();
  });
  it("con caminos por tema muestra los temas, sin cursos ni nodos bloqueados", async () => {
    const onSelect = vi.fn();
    mocks.getSkillPath.mockResolvedValue({
      grade: 6,
      skills,
      review: [],
      topics: [
        { key: "multiplicacion", steps: [
          { id: "m1", name: "Tablas del 2, 5 y 10", nameEn: null, status: "completed", correctCount: 5 },
          { id: "m2", name: "Tablas hasta el 10", nameEn: null, status: "available", correctCount: 0 },
        ] },
      ],
    });
    render(<SkillPathScreen childId="child-1" onSelect={onSelect} onBack={vi.fn()} />);

    await screen.findByRole("heading", { name: /Multiplicación/ });
    expect(screen.queryByText("Figuras")).not.toBeInTheDocument();
    expect(screen.queryByText(/básico/)).not.toBeInTheDocument();
    const buttons = screen.getAllByRole("button").filter((b) => b.classList.contains("skill-node"));
    expect(buttons.every((b) => !(b as HTMLButtonElement).disabled)).toBe(true);
    await userEvent.click(buttons[0]!);
    expect(onSelect).toHaveBeenCalledWith({ id: "m1", name: "Tablas del 2, 5 y 10", nameEn: null });
  });
  it("muestra geometría, álgebra y negativos dentro del mapa del MVP", async () => {
    mocks.getSkillPath.mockResolvedValue({
      grade: 6,
      skills,
      review: [],
      topics: [
        { key: "geometria", steps: [{ id: "g1", name: "Área y volumen", nameEn: null, status: "available", correctCount: 0 }] },
        { key: "algebra", steps: [{ id: "a1", name: "Inecuaciones con negativos", nameEn: null, status: "available", correctCount: 0 }] },
        { key: "enteros", steps: [{ id: "n1", name: "Números negativos en la recta", nameEn: null, status: "available", correctCount: 0 }] },
      ],
    });
    render(<SkillPathScreen childId="child-1" onSelect={vi.fn()} onBack={vi.fn()} />);
    expect(await screen.findByRole("heading", { name: /Geometría y medidas/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Ecuaciones e inecuaciones/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Números negativos/ })).toBeInTheDocument();
    expect(screen.queryByText(/básico/)).not.toBeInTheDocument();
  });

  it("un peldaño de curso siguiente se ve como «Pronto» y no se abre", async () => {
    const onSelect = vi.fn();
    mocks.getSkillPath.mockResolvedValue({
      grade: 2,
      skills,
      review: [],
      topics: [
        { key: "suma_resta", steps: [
          { id: "a1", name: "Sumas hasta 20", nameEn: null, status: "completed", correctCount: 6 },
          { id: "a2", name: "Sumas con dos dígitos", nameEn: null, status: "available", correctCount: 0 },
          { id: "a3", name: "Sumas con llevada", nameEn: null, status: "upcoming", correctCount: 0 },
        ] },
      ],
    });
    render(<SkillPathScreen childId="child-1" onSelect={onSelect} onBack={vi.fn()} />);

    await screen.findByRole("heading", { name: /Suma y resta/ });
    // El camino se ve completo y con su avance, pero el peldaño futuro no se abre.
    expect(screen.getByText("1 de 3")).toBeInTheDocument();
    expect(screen.getByText("Pronto")).toBeInTheDocument();
    const upcoming = screen.getByRole("button", { name: /Sumas con llevada — Pronto/ });
    expect(upcoming).toBeDisabled();
    await userEvent.click(upcoming);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("si dos peldaños de un camino se llaman igual, muestra sus nombres completos", async () => {
    mocks.getSkillPath.mockResolvedValue({
      grade: 6, skills, review: [],
      topics: [{ key: "division", steps: [
        { id: "d1", name: "División de dos dígitos por uno, con y sin resto", nameEn: null, status: "available", correctCount: 0 },
        { id: "d2", name: "División con dividendo de tres cifras y divisor de una cifra", nameEn: null, status: "available", correctCount: 0 },
      ] }],
    });
    render(<SkillPathScreen childId="child-1" onSelect={vi.fn()} onBack={vi.fn()} />);
    expect(await screen.findByText("División de dos dígitos por uno, con y sin resto")).toBeInTheDocument();
    expect(screen.getByText("División con dividendo de tres cifras y divisor de una cifra")).toBeInTheDocument();
  });
});
