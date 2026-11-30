import { describe, expect, it } from "vitest";
import { endOfChileDay, loadPromoCodes } from "../applyPromoCodes.js";
import { normalizeCode } from "../../../../src/billing/plans.js";

describe("codigos_promocionales.json (specs/033)", () => {
  const codes = loadPromoCodes();

  it("cada código es único (sin distinguir mayúsculas), legible y con datos válidos", () => {
    const norm = codes.map((c) => normalizeCode(c.codigo));
    expect(new Set(norm).size).toBe(norm.length);
    for (const c of codes) {
      expect(normalizeCode(c.codigo), c.codigo).toMatch(/^[a-z0-9-]{4,40}$/);
      expect(c.diasGratis, c.codigo).toBeGreaterThanOrEqual(1);
      expect(c.diasGratis, c.codigo).toBeLessThanOrEqual(366);
      if (c.maxCanjes !== null) expect(c.maxCanjes, c.codigo).toBeGreaterThan(0);
      if (c.venceEl !== null) expect(c.venceEl, c.codigo).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(c.nota.trim(), c.codigo).not.toBe("");
    }
  });

  it("incluye el código general del piloto: aprendeconEureka, 30 días", () => {
    expect(codes.find((c) => normalizeCode(c.codigo) === "aprendeconeureka")).toMatchObject({ diasGratis: 30, activo: true });
  });

  it("un código vence al final del día en Chile", () => {
    expect(endOfChileDay("2026-12-31").toISOString()).toBe("2027-01-01T03:59:59.000Z");
  });
});
