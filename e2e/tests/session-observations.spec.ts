import { test, expect } from "@playwright/test";
import { setupFamilyAccess, TEST_FAMILY_PIN } from "./helpers/family.js";
import { finishPlacementAssessment } from "./helpers/practice.js";

test("family reads persistent practice observations behind its PIN", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "¿No tienes cuenta? Regístrate" }).click();
  await page.getByLabel("Correo electrónico").fill(`e2e.observations.${Date.now()}@example.test`);
  await page.getByLabel("Contraseña").fill("clave-de-prueba-e2e-1234");
  await page.getByRole("button", { name: "Crear cuenta" }).click();
  await page.getByRole("checkbox", { name: /doy mi consentimiento/ }).check();
  await page.getByRole("button", { name: "Continuar" }).click();
  await setupFamilyAccess(page);
  await page.getByLabel("Nombre").fill("Niño ficticio");
  await page.getByRole("button", { name: "1° básico", exact: true }).click();
  const childResponse = page.waitForResponse((res) => res.url().endsWith("/api/children") && res.request().method() === "POST");
  await page.getByRole("button", { name: "Continuar" }).click();
  const child = await (await childResponse).json() as { id: string };
  await page.getByRole("button", { name: /Zorro/ }).click();
  await page.getByRole("button", { name: "¡Listo, empezar!" }).click();
  await page.getByRole("button", { name: /Animales/ }).click();
  await page.getByRole("button", { name: "¡Listo!" }).click();
  await page.getByRole("button", { name: "Empezar ahora" }).click();
  await page.getByRole("button", { name: "Empezar", exact: true }).click();
  await finishPlacementAssessment(page);
  await page.getByRole("button", { name: "Vamos a practicar" }).click();
  await page.getByRole("heading", { name: "Mapa de aprendizaje" }).waitFor();

  const api = page.context().request;
  const base = `http://localhost:${process.env["E2E_SERVER_PORT"] ?? 4100}`;
  const started = await api.post(`${base}/api/children/${child.id}/sessions`);
  const session = await started.json() as { sessionId: string };
  // Literal seeded greater-number exercise: choosing 9 rather than 11 is incorrect.
  for (let i = 0; i < 3; i++) {
    const response = await api.post(`${base}/api/sessions/${session.sessionId}/attempts`, {
      data: { exerciseId: "cmtsx18sf008pftrhuqgo5bfx", selectedOptionId: "cmtsx18sg008rftrh4g4do18k", responseTimeMs: 2999, hintsUsed: i < 2 ? 1 : 0 },
    });
    expect(response.status()).toBe(201);
    await response.body();
  }
  const next = await api.post(`${base}/api/children/${child.id}/sessions`);
  await next.body();
  await page.getByRole("button", { name: "← Inicio" }).click();
  await page.getByRole("button", { name: /Para la familia/ }).click();
  await page.getByLabel("PIN (4 dígitos)", { exact: true }).fill(TEST_FAMILY_PIN);
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  const panel = page.getByRole("region", { name: "Señales durante la práctica" });
  await expect(panel).toBeVisible();
  const saved = await api.get(`${base}/api/children/${child.id}/progress`);
  const progress = await saved.json();
  expect(progress.observations.counts).toEqual({ respuesta_rapida: 1, solicitud_ayuda_repetida: 1, abandono: 1 });
  expect(progress.totalAttempts).toBe(3);
  expect(progress.accuracy).toBe(0);
  for (const width of [360, 822]) {
    await page.setViewportSize({ width, height: 900 });
    await panel.screenshot({ path: `/tmp/browser/observations-${width}.png` });
  }
});