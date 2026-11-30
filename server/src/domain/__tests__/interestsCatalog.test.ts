import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { INTEREST_KEYS } from "../interests.js";

// Los escenarios de los juegos de respuesta (client/src/lib/gameScenes.ts, specs/027) usan el mismo
// catálogo cerrado de intereses: si se agrega uno aquí, también necesita su escenario allá.
describe("catálogo de intereses del cliente (escenarios de juego)", () => {
  it("SCENE_KEYS coincide con INTEREST_KEYS", () => {
    const src = readFileSync(new URL("../../../../client/src/lib/gameScenes.ts", import.meta.url), "utf8");
    const block = src.slice(src.indexOf("SCENE_KEYS = ["), src.indexOf("] as const"));
    expect([...block.matchAll(/"([a-z]+)"/g)].map((m) => m[1])).toEqual([...INTEREST_KEYS]);
  });
});
