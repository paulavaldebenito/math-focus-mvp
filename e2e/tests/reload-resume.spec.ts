import { test, expect } from "@playwright/test";
import { setupFamilyAccess } from "./helpers/family.js";
import { finishPlacementAssessment } from "./helpers/practice.js";

// Paula (dic 2026): recargar la página no debe sacar al niño de donde iba.
test("recargar vuelve a la misma pantalla, también en medio del inicio y de la práctica", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "¿No tienes cuenta? Regístrate" }).click();
  await page.getByLabel("Correo electrónico").fill(`e2e.reload.${Date.now()}@example.test`);
  await page.getByLabel("Contraseña").fill("clave-de-prueba-e2e-1234");
  await page.getByRole("button", { name: "Crear cuenta" }).click();
  await page.getByRole("checkbox", { name: /doy mi consentimiento/ }).check();
  await page.getByRole("button", { name: "Continuar" }).click();
  await setupFamilyAccess(page);
  await page.getByLabel("Nombre").fill("Niño ficticio");
  await page.getByRole("button", { name: "1° básico", exact: true }).click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("button", { name: /Zorro/ }).click();
  await page.getByRole("button", { name: "¡Listo, empezar!" }).click();
  await page.getByRole("button", { name: /Animales/ }).click();
  await page.getByRole("button", { name: "¡Listo!" }).click();
  await expect(page.getByRole("button", { name: "Empezar ahora" })).toBeVisible();

  // Un perfil nuevo que recarga antes del diagnóstico sigue teniendo su diagnóstico.
  await page.reload();
  await page.getByRole("button", { name: "Empezar ahora" }).click();
  await page.getByRole("button", { name: "Empezar", exact: true }).click();
  // A mitad del diagnóstico, recargar vuelve a la misma pregunta sin responder (no a la primera).
  const answer = page.locator(".option-btn:not([disabled]), .balloon:not([disabled]), .maze-sign:not([disabled])").first();
  await answer.click({ force: true });
  await expect(page.locator(".expedition-step.done")).toHaveCount(1);
  const pending = await page.locator(".question-quest-title").innerText();
  await page.reload();
  await expect(page.locator(".question-quest-title")).toHaveText(pending);
  await expect(page.locator(".expedition-step.done")).toHaveCount(1);
  await finishPlacementAssessment(page);
  await page.getByRole("button", { name: "Vamos a practicar" }).click();
  await expect(page.getByRole("heading", { name: "Mapa de aprendizaje" })).toBeVisible();

  await page.reload();
  await expect(page.getByRole("heading", { name: "Mapa de aprendizaje" })).toBeVisible();

  await page.getByRole("button", { name: /Seguir jugando/ }).click();
  await page.getByRole("button", { name: "Saltar" }).click();
  await page.getByRole("button", { name: "Empezar ahora" }).click();
  const option = page.locator(".option-btn:not([disabled]), .balloon:not([disabled]), .maze-sign:not([disabled])").first();
  await expect(option).toBeVisible();
  await page.reload();
  // Sigue en la práctica del mismo tema (una sesión nueva puede abrir con su saludo o su pausa).
  await expect(option.or(page.getByRole("button", { name: "Empezar ahora" })).or(page.getByRole("button", { name: "Saltar" }))).toBeVisible();
  await expect(page.getByRole("heading", { name: "Mapa de aprendizaje" })).toHaveCount(0);
});
