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

describe("cambio de fichas de color a dosgrupos con su objeto", () => {
  const next = {
    kind: "dosgrupos",
    mode: "compara",
    a: { n: 12, emoji: "📘", label: { es: "cuentos", en: "stories" } },
    b: { n: 19, emoji: "📘", label: { es: "cuentos", en: "stories" } },
  };
  it("actualiza las dos fichas de color, aunque la leyenda cambie con el objeto", () => {
    const prev = {
      kind: "dosgrupos",
      mode: "compara",
      a: { n: 12, emoji: "🔵", label: { es: "Camila", en: "Camila" } },
      b: { n: 19, emoji: "🟠", label: { es: "Beto", en: "Beto" } },
    };
    expect(sameButObject(prev, next)).toBe(true);
  });
  it("no pisa un dosgrupos con otras cantidades", () => {
    expect(sameButObject({ ...next, a: { ...next.a, n: 13 } }, next)).toBe(false);
  });
  it("no pisa un dosgrupos que ya muestra objetos", () => {
    const prev = {
      kind: "dosgrupos",
      mode: "compara",
      a: { n: 12, emoji: "🍎", label: { es: "manzanas", en: "apples" } },
      b: { n: 19, emoji: "🍐", label: { es: "peras", en: "pears" } },
    };
    expect(sameButObject(prev, next)).toBe(false);
  });
});

describe("los dibujos ya no usan el 🔵 genérico", () => {
  const all = loadEmojiVisuals();
  it("ningún dibujo queda con 🔵", () => {
    for (const e of all) expect(JSON.stringify(e.visual), e.exerciseId).not.toContain("🔵");
  });
  it("los 12 enunciados reescritos nombran el objeto de su dibujo", () => {
    const rewritten = ["cmtsx18td0099ftrhn4c7jh3t", "cmulu2t7l00og4crhk162y5w4", "cmulu2t9b00po4crh7tfl7aph", "cmulu2t9l00pu4crh708t9v0m", "cmulu2tbz00rk4crhmur2yq3m", "cmulu2tel00t74crhgpkvo23w", "cmuli7jjb01hw6krhxmpsz1cy", "cmulu2zfd06oy4crha8mqxi7b", "cmulu2zgl06qc4crhot1epg3e", "cmulu2zhm06rg4crhq0a6xw60", "cmulu2zih06sf4crh7ptfc2xg", "cmulu2zl106v74crhw2083ciq"];
    const byId = new Map(all.map((e) => [e.exerciseId, e]));
    for (const id of rewritten) {
      const e = byId.get(id);
      expect(e, `${id} no está en los dibujos`).toBeTruthy();
      const v = e!.visual as { a: { label: { es: string } }; b: { label: { es: string } } };
      expect(e!.prompt, `${id}: «${e!.prompt}» no nombra «${v.a.label.es}»`).toContain(v.a.label.es);
      expect(e!.prompt, `${id}: «${e!.prompt}» no nombra «${v.b.label.es}»`).toContain(v.b.label.es);
    }
  });
});
