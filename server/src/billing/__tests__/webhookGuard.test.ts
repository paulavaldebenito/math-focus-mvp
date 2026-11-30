import { describe, expect, it } from "vitest";
import { webhookSecretMissing } from "../webhookGuard.js";

describe("aviso de Mercado Pago sin clave de firma", () => {
  it("se rechaza en producción", () => {
    expect(webhookSecretMissing(undefined, "production")).toBe(true);
    expect(webhookSecretMissing("", "production")).toBe(true);
  });
  it("con clave configurada no se rechaza por este motivo", () => {
    expect(webhookSecretMissing("clave", "production")).toBe(false);
  });
  it("fuera de producción se acepta para pruebas", () => {
    expect(webhookSecretMissing(undefined, "development")).toBe(false);
  });
});
