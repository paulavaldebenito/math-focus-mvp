import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { EngineDecisionsPanel, explainDecision } from "./EngineDecisions.js";
import type { EngineDecision } from "../api/types.js";

const base: EngineDecision = {
  createdAt: "2026-11-10T14:05:00.000Z",
  ruleCode: "TWO_CONCEPTUAL_ERRORS",
  reason: "2 errores conceptuales consecutivos.",
  previousLevel: 2,
  newLevel: 1,
  skill: { name: "Fracciones", nameEn: "Fractions" },
};

describe("EngineDecisionsPanel", () => {
  it("explica cada ajuste en lenguaje simple y muestra la regla y el cambio de nivel registrados", () => {
    render(
      <EngineDecisionsPanel
        lang="es"
        decisions={[{ ...base, ruleCode: "THREE_CORRECT_NO_HELP", reason: "3 respuestas correctas consecutivas sin usar pistas.", previousLevel: 1, newLevel: 2 }, base]}
      />,
    );
    expect(screen.getByRole("heading", { name: "Cómo se ajustó su práctica y por qué" })).toBeInTheDocument();
    expect(screen.getByText("Subió al nivel 2")).toBeInTheDocument();
    expect(screen.getByText("Bajó al nivel 1, con ejercicios más simples")).toBeInTheDocument();
    expect(screen.getByText("THREE_CORRECT_NO_HELP")).toBeInTheDocument();
    expect(screen.getByText("TWO_CONCEPTUAL_ERRORS")).toBeInTheDocument();
    expect(screen.getAllByText("Fracciones")).toHaveLength(2);
  });

  it("sin decisiones avisa que aparecen después de unas respuestas", () => {
    render(<EngineDecisionsPanel lang="es" decisions={[]} />);
    expect(screen.getByText(/Todavía no hay ajustes/)).toBeInTheDocument();
  });
});

describe("explainDecision", () => {
  it("no dice que bajó si ya estaba en el nivel más simple, ni que subió si ya estaba arriba", () => {
    expect(explainDecision("es", { ...base, previousLevel: 1, newLevel: 1 }).what).toMatch(/Ya estaba en el nivel más simple/);
    expect(explainDecision("es", { ...base, ruleCode: "THREE_CORRECT_NO_HELP", previousLevel: 3, newLevel: 3 }).what).toBe("Sigue en el nivel más alto");
  });

  it("una regla desconocida muestra el motivo registrado tal cual", () => {
    expect(explainDecision("es", { ...base, ruleCode: "NUEVA_REGLA", reason: "Motivo X." })).toEqual({ what: "NUEVA_REGLA", why: "Motivo X." });
  });
});
