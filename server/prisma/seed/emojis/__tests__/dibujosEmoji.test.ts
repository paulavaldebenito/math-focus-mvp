import { describe, expect, it } from "vitest";
import { loadEmojiVisuals } from "../applyEmojiVisuals.js";

const KINDS = ["combine", "takeaway", "faltante", "grupos", "bloques", "dosgrupos", "porcentaje", "fraccion"];
const nums = (s: string) => [...s.replace(/\d+\s*\/\s*\d+/g, "").matchAll(/\d{1,3}(?:\.\d{3})+|\d+/g)].map((m) => Number(m[0].replace(/\./g, "")));

describe("dibujos con emojis (specs/040)", () => {
  const all = loadEmojiVisuals();

  it("un dibujo por ejercicio, de un tipo conocido", () => {
    expect(new Set(all.map((e) => e.exerciseId)).size).toBe(all.length);
    for (const e of all) expect(KINDS, e.exerciseId).toContain(e.visual.kind);
  });

  it("cada número del dibujo sale del enunciado (nunca la respuesta ni un dato inventado)", () => {
    for (const e of all) {
      const v = e.visual as Record<string, unknown>;
      const inPrompt = new Set(nums(e.prompt.replace(/\b(dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)\b/gi, (w) => String(["dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"].indexOf(w.toLowerCase()) + 2))));
      const shown: number[] = [];
      if (v.kind === "combine") shown.push(v.a as number, v.b as number);
      if (v.kind === "takeaway") shown.push(v.total as number, v.removed as number);
      if (v.kind === "faltante") shown.push(v.known as number, v.total as number);
      if (v.kind === "bloques") shown.push(...(v.terms as number[]));
      if (v.kind === "porcentaje") shown.push(v.percent as number, v.total as number);
      if (v.kind === "dosgrupos") shown.push((v.a as { n: number }).n, (v.b as { n: number }).n);
      if (v.kind === "grupos") {
        // Multiplicar: grupos y cuántos en cada uno vienen del enunciado; repartir y agrupar: el total y el divisor.
        if (v.unknown === "total") shown.push(v.each as number);
        else shown.push(v.total as number, (v.groups ?? v.each) as number);
      }
      for (const n of shown) expect(inPrompt.has(n), `${e.exerciseId}: ${n} no está en «${e.prompt}»`).toBe(true);
    }
  });

  it("los dibujos de grupos y fracciones son coherentes", () => {
    for (const e of all) {
      const v = e.visual as Record<string, unknown>;
      if (v.kind === "fraccion") for (const b of v.bars as Array<{ den: number; parts: number[] }>) expect(b.parts.reduce((a, c) => a + c, 0)).toBeLessThanOrEqual(b.den);
      if (v.kind === "grupos" && v.unknown === "total") expect((v.groups as number) * (v.each as number)).toBeLessThanOrEqual(100);
    }
  });
});

import { sameButObject } from "../applyEmojiVisuals.js";
describe("cambio de 🔵 genérico a dibujo a mano", () => {
  const next = { kind: "grupos", groups: 3, each: 5, unknown: "total", emoji: "🍪", container: "📦" };
  it("actualiza el dibujo anterior que solo tenía 🔵", () => {
    expect(sameButObject({ ...next, emoji: "🔵" }, next)).toBe(true);
  });
  it("no pisa un dibujo con otras cantidades u otro objeto", () => {
    expect(sameButObject({ ...next, emoji: "🔵", each: 4 }, next)).toBe(false);
    expect(sameButObject({ ...next, emoji: "🍎" }, next)).toBe(false);
  });
});
