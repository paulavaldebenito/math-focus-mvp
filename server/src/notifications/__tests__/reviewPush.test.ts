import { describe, expect, it } from "vitest";
import { reviewPush } from "../push.js";
import { REVIEW_HOUR, SEND_HOUR } from "../metrics.js";

describe("recordatorio diario de repaso", () => {
  it("llega antes del avance del día", () => {
    expect(REVIEW_HOUR).toBeLessThan(SEND_HOUR);
  });
  it("usa su propio tipo para no reemplazar otros avisos y no trae desempeño", () => {
    const p = reviewPush("Sofía", "es");
    expect(p.tag).toBe("repaso_diario");
    expect(p.title).toContain("Sofía");
    expect(p.body).not.toMatch(/\d+ de \d+|acert/i);
  });
});
