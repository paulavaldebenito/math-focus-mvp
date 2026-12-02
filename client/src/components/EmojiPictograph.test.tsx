import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { EmojiPictograph } from "./EmojiPictograph.js";
import { ExerciseIllustration } from "./ExerciseIllustration.js";
import { LangReactContext, type Lang } from "../lib/i18n.js";
import type { EmojiPictographPublic } from "../api/types.js";
import apple from "../assets/illustrated-apple.png";
import cookie from "../assets/illustrated-cookie.png";
import cupcake from "../assets/illustrated-cupcake.png";
import banana from "../assets/illustrated-banana.png";
import pie from "../assets/illustrated-pie.png";
import monkey from "../assets/illustrated-monkey.png";

const countArtwork = (src: string) => Array.from(document.querySelectorAll("img")).filter(image => image.getAttribute("src") === src);

const PICTO: EmojiPictographPublic = {
  kind: "pictograph",
  source: "emoji_pictograph",
  rows: [
    { emoji: "🍎", count: 4, label: { es: "Manzanas", en: "Apples" } },
    { emoji: "🍌", count: 2, label: { es: "Plátanos", en: "Bananas" } },
  ],
  alt: { es: "Pictograma de frutas", en: "Fruit pictograph" },
};

const inLang = (lang: Lang, ui: React.ReactNode) =>
  render(<LangReactContext.Provider value={{ lang, setLang: () => {} }}>{ui}</LangReactContext.Provider>);

describe("EmojiPictograph", () => {
  it("una fila por categoría con su nombre y tantos emojis como vale, sin letras A/B", () => {
    const { container } = inLang("es", <EmojiPictograph image={PICTO} />);
    expect(screen.getByRole("img", { name: "Pictograma de frutas" })).toBeInTheDocument();
    expect(screen.getByText("Manzanas")).toBeInTheDocument();
    expect(countArtwork(apple)).toHaveLength(4);
    expect(countArtwork(banana)).toHaveLength(2);
    expect(screen.getByText("Cada dibujo vale 1")).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/\bA\b|\bB\b/);
  });

  it("los nombres y la clave cambian con el idioma", () => {
    inLang("en", <EmojiPictograph image={PICTO} />);
    expect(screen.getByText("Apples")).toBeInTheDocument();
    expect(screen.getByText("Each picture stands for 1")).toBeInTheDocument();
  });
});

describe("ExerciseIllustration — un solo apoyo visual, nunca dos", () => {
  it("pictograma de emojis antes que el dibujo del descriptor", () => {
    const { container } = inLang("es", <ExerciseIllustration image={PICTO} visual={{ kind: "combine", a: 1, b: 1 }} />);
    expect(container.querySelector(".emoji-pictograph")).toBeInTheDocument();
    expect(container.querySelector(".pictorial-row")).toBeNull();
  });

  it("sin imagen, el dibujo de emojis del descriptor", () => {
    const { container } = inLang("es", <ExerciseIllustration visual={{ kind: "takeaway", total: 5, removed: 2, emoji: "🐒" }} />);
    expect(container.querySelector(".pictorial-row")).toBeInTheDocument();
    expect(countArtwork(monkey)).toHaveLength(5);
  });
});

// Regression examples supplied by Paula: counts and category symbols must not change.
describe("Pictogramas de las capturas de Paula", () => {
  it("conserva 4 votos rojos, 7 azules y 2 verdes, sin usar la mascota", () => {
    const { container } = inLang("es", <EmojiPictograph image={{
      kind: "pictograph", source: "emoji_pictograph",
      rows: [
        { emoji: "🔴", count: 4, label: { es: "Rojo", en: "Red" } },
        { emoji: "🔵", count: 7, label: { es: "Azul", en: "Blue" } },
        { emoji: "🟢", count: 2, label: { es: "Verde", en: "Green" } },
      ], alt: { es: "Votos por color", en: "Votes by colour" },
    }} />);
    expect(container.querySelectorAll('img.art-red')).toHaveLength(4);
    expect(container.querySelectorAll('img.art-blue')).toHaveLength(7);
    expect(container.querySelectorAll('img.art-green')).toHaveLength(2);
    expect(container.textContent).not.toMatch(/🔴|🔵|🟢|🦊/u);
  });
  it("conserva 5 galletas, 7 cupcakes y 3 tartas del descriptor", () => {
    inLang("es", <EmojiPictograph image={{
      kind: "pictograph", source: "emoji_pictograph",
      rows: [
        { emoji: "🍪", count: 5, label: { es: "Galletas", en: "Cookies" } },
        { emoji: "🧁", count: 7, label: { es: "Cupcakes", en: "Cupcakes" } },
        { emoji: "🥧", count: 3, label: { es: "Tartas", en: "Pies" } },
      ], alt: { es: "Preferencias del curso", en: "Class preferences" },
    }} />);
    expect(countArtwork(cookie)).toHaveLength(5);
    expect(countArtwork(cupcake)).toHaveLength(7);
    expect(countArtwork(pie)).toHaveLength(3);
  });
});

describe("Objetos concretos frente a imágenes genéricas", () => {
  it("usa 5 manzanas del ejercicio en vez de una imagen de pelotas", () => {
    inLang("es", <ExerciseIllustration
      image={{ kind: "conteo", src: { es: "/pelotas.png", en: "/balls.png" },
        size: { es: { width: 640, height: 480 }, en: { width: 640, height: 480 } },
        alt: { es: "Pelotas", en: "Balls" } }}
      visual={{ kind: "takeaway", total: 5, removed: 2, emoji: "🍎" }}
    />);
    expect(countArtwork(apple)).toHaveLength(5);
    expect(screen.queryByRole("img", { name: "Pelotas" })).toBeNull();
  });
  it("conserva la imagen si no hay cantidades ni objeto verificables", () => {
    inLang("es", <ExerciseIllustration image={{ kind: "geometria",
      src: { es: "/figuras.svg", en: "/shapes.svg" },
      size: { es: { width: 640, height: 480 }, en: { width: 640, height: 480 } },
      alt: { es: "Figuras", en: "Shapes" } }} />);
    expect(screen.getByRole("img", { name: "Figuras" })).toBeInTheDocument();
  });
});
