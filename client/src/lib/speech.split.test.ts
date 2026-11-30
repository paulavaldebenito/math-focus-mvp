import { describe, expect, it } from "vitest";
import { splitSentences } from "./speech";

describe("splitSentences", () => {
  it("lee el enunciado frase por frase", () => {
    expect(splitSentences("Ana tiene 3 manzanas. Le dan 2 más. ¿Cuántas tiene?")).toEqual([
      "Ana tiene 3 manzanas.",
      "Le dan 2 más.",
      "¿Cuántas tiene?",
    ]);
  });
});
