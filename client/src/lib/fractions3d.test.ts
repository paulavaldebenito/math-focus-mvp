import { describe, expect, it } from "vitest";
import { fractionLabel, layersFor, restingPosition, sectorAngle, slabWidth, snapsOntoWhole, togglePlaced } from "./fractions3d.js";

describe("material concreto 3D de fracciones", () => {
  it("1/2 ocupa el doble que 1/4 del mismo entero, en cilindro y en cubo", () => {
    expect(sectorAngle({ num: 1, den: 2 })).toBeCloseTo(Math.PI);
    expect(sectorAngle({ num: 1, den: 4 })).toBeCloseTo(Math.PI / 2);
    expect(slabWidth({ num: 1, den: 2 })).toBeCloseTo(2 * slabWidth({ num: 1, den: 4 }));
    expect(fractionLabel({ num: 3, den: 4 })).toBe("3/4");
  });

  it("una pieza cae sobre el entero solo si se suelta cerca de su centro", () => {
    expect(snapsOntoWhole(0.3, -0.4)).toBe(true);
    expect(snapsOntoWhole(2.4, 0)).toBe(false);
  });

  it("las piezas esperan a los lados, sin chocar entre ellas", () => {
    const a = restingPosition(0, 2);
    const b = restingPosition(1, 2);
    expect(a.x).toBeLessThan(0);
    expect(b.x).toBeGreaterThan(0);
    expect(snapsOntoWhole(a.x, a.z)).toBe(false);
  });

  it("la primera pieza puesta queda abajo; sacar una pieza deja a las demás en orden", () => {
    let order = togglePlaced([], 1, true);
    order = togglePlaced(order, 0, true);
    expect(layersFor(order, 2)).toEqual([1, 0]);
    order = togglePlaced(order, 1, false);
    expect(layersFor(order, 2)).toEqual([0, null]);
    expect(togglePlaced(order, 0, true)).toEqual([0]);
  });
});
