import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { ClimbProgress } from "./ClimbProgress.js";
import { sceneFor } from "../../lib/gameScenes.js";

describe("ClimbProgress: escalones y estrellas", () => {
  it("muestra cuántas preguntas lleva y, aparte, sus estrellas (los aciertos)", () => {
    const { container } = render(<ClimbProgress steps={6} results={[true, false, true, true]} scene={sceneFor(null, [])} walkerEmoji="🦫" lang="es" />);
    expect(container.querySelector(".climb-goal")?.textContent).toContain("4/6");
    expect(container.querySelector(".climb-stars")?.textContent).toContain("★ 3");
    expect(container.querySelectorAll(".climb-star")).toHaveLength(3);
  });
});
