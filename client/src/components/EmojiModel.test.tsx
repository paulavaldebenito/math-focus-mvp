import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { EmojiModel } from "./EmojiModel.js";

describe("EmojiModel: dibujos con emojis para operar (specs/040)", () => {
  it("repartir: el montón y los grupos usan exactamente el objeto del enunciado", () => {
    const { container } = render(<EmojiModel lang="es" visual={{ kind: "grupos", unknown: "each", total: 20, groups: 4, emoji: "✏️", container: "📦" }} />);
    expect(container.querySelectorAll(".em-qty .illustrated-object")).toHaveLength(20);
    expect(container.querySelectorAll('.em-group .em-qty .illustrated-object')).toHaveLength(20);
    // Lo que recibe cada grupo es la respuesta: se dibuja para contarlo, no se escribe.
    expect(container.textContent).toContain('20 ÷ 4 =');
    expect(container.querySelector('.em-caption')).toBeNull();
  });

  it("un modelo neutro usa seis fichas manuales azules, sin emoji", () => {
    const { container } = render(<EmojiModel lang="es" visual={{ kind: "grupos", unknown: "total", groups: 2, each: 3, emoji: "🔵", container: "📦" }} />);
    expect(container.querySelectorAll('img.art-blue')).toHaveLength(6);
    expect(container.textContent).not.toContain('🔵');
  });

  it("bloques: conserva los operandos de suma y no escribe el resultado tras el =" , () => {
    const { container } = render(<EmojiModel lang="es" visual={{ kind: "bloques", terms: [385, 279], op: "+" }} />);
    expect(container.textContent).toContain("300 + 80 + 5 = 385");
    expect(container.textContent).toContain("200 + 70 + 9 = 279");
    expect(container.textContent).not.toContain("664");
    expect(screen.getByRole("img")).toHaveAccessibleName("385 + 279 = ?");
  });

  it("conserva 452 − 187 sin escribir 265 tras el =", () => {
    const { container } = render(<EmojiModel lang="es" visual={{ kind: "bloques", terms: [452, 187], op: "−" }} />);
    expect(container.textContent).toContain("400 + 50 + 2 = 452");
    expect(container.textContent).toContain("100 + 80 + 7 = 187");
    expect(container.textContent).not.toContain("265");
    expect(screen.getByRole("img")).toHaveAccessibleName("452 − 187 = ?");
  });

  it("dibuja exactamente un millar, dos centenas, cinco decenas y ocho unidades para 1258", () => {
    const { container } = render(<EmojiModel lang="es" visual={{ kind: "bloques", terms: [1258, 0], op: "+" }} />);
    expect(container.querySelectorAll(".base-ten-piece-1000")).toHaveLength(1);
    expect(container.querySelectorAll(".base-ten-piece-100")).toHaveLength(2);
    expect(container.querySelectorAll(".base-ten-piece-10")).toHaveLength(5);
    expect(container.querySelectorAll(".base-ten-piece-1")).toHaveLength(8);
    expect(screen.getByRole("img")).toHaveAccessibleName("1.258 + 0 = ?");
  });

  it("porcentaje: pinta una de cuatro casillas sin emojis y muestra el total, nunca la respuesta", () => {
    const { container } = render(<EmojiModel lang="es" visual={{ kind: "porcentaje", percent: 25, cells: 4, total: 8000, money: true }} />);
    expect(container.querySelectorAll('.em-pct-bar .em-pct-cell')).toHaveLength(4);
    expect(container.querySelectorAll('.em-pct-bar .em-pct-cell.filled')).toHaveLength(1);
    expect(container.textContent).not.toMatch(/🟩|⬜/u);
    expect(container.textContent).toContain("100% = $8.000");
    expect(container.textContent).not.toContain("6.000");
  });

  it("dos grupos con nombre en el idioma activo conservan sus colores", () => {
    const { container } = render(
      <EmojiModel
        lang="en"
        visual={{ kind: "dosgrupos", mode: "razon", a: { n: 3, emoji: "🔴", label: { es: "balones rojos", en: "red balls" } }, b: { n: 5, emoji: "🔵", label: { es: "balones azules", en: "blue balls" } } }}
      />,
    );
    expect(screen.getByText("red balls")).toBeInTheDocument();
    expect(screen.getByText("blue balls")).toBeInTheDocument();
    expect(container.querySelectorAll('img.art-red')).toHaveLength(3);
    expect(container.querySelectorAll('img.art-blue')).toHaveLength(5);
    expect(container.textContent).not.toMatch(/🔴|🔵/u);
  });
});
