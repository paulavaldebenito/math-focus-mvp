import { describe, expect, it } from "vitest";
import { voiceScore } from "./speech";

describe("voz en español latinoamericano", () => {
  it("prefiere una voz latinoamericana básica a una de España natural", () => {
    const spain = { name: "Google español Natural", lang: "es-ES", localService: false };
    const mexico = { name: "Paulina", lang: "es-MX", localService: true };
    expect(voiceScore(mexico, "es-cl")).toBeGreaterThan(voiceScore(spain, "es-cl"));
  });
});
