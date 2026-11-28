import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { EmojiModel } from "./EmojiModel.js";

describe("EmojiModel: dibujos con emojis para operar (specs/040)", () => {
  it("repartir: el montón y los grupos con ❓, con el emoji del interés del niño", () => {
    const { container } = render(<EmojiModel lang="es" interestEmoji="🦖" visual={{ kind: "grupos", unknown: "each", total: 20, groups: 4, emoji: "🔵", container: "🧒" }} />);
    expect(container.textContent!.match(/🦖/g)).toHaveLength(20);
    expect(container.textContent!.match(/❓/g)).toHaveLength(4);
    expect(container.textContent).not.toContain("5");
  });

  it("bloques: 💯 🔟 y unidades con el número escrito, y la operación sin el resultado", () => {
    const { container } = render(<EmojiModel lang="es" visual={{ kind: "bloques", terms: [385, 279], op: "+" }} />);
    expect(container.textContent!.match(/💯/g)).toHaveLength(5);
    expect(screen.getByText("385")).toBeInTheDocument();
    expect(container.textContent).not.toContain("664");
    expect(screen.getByRole("img")).toHaveAccessibleName("385 + 279 = ?");
  });

  it("porcentaje: pinta la parte y muestra el total, nunca la respuesta", () => {
    const { container } = render(<EmojiModel lang="es" visual={{ kind: "porcentaje", percent: 25, cells: 4, total: 8000, money: true }} />);
    expect(container.textContent!.match(/🟩/g)).toHaveLength(2); // 1 en la barra + 1 en la leyenda
    expect(container.textContent).toContain("100% = $8.000");
    expect(container.textContent).not.toContain("6.000");
  });

  it("dos grupos con nombre en el idioma activo", () => {
    const { container } = render(
      <EmojiModel
        lang="en"
        interestEmoji="🦖"
        visual={{ kind: "dosgrupos", mode: "razon", a: { n: 3, emoji: "🔴", label: { es: "balones rojos", en: "red balls" } }, b: { n: 5, emoji: "🔵", label: { es: "balones azules", en: "blue balls" } } }}
      />,
    );
    expect(screen.getByText("red balls")).toBeInTheDocument();
    expect(screen.getByText("blue balls")).toBeInTheDocument();
    expect(container.textContent!.match(/🔵/g)).toHaveLength(5); // el azul no se cambia por el interés
    expect(container.textContent).not.toContain("🦖");
  });
});
