import { setupFamilyAccess, TEST_FAMILY_PIN } from "./helpers/family.js";
import { test, type Page } from "@playwright/test";
import { finishPlacementAssessment, finishPracticeSession } from "./helpers/practice.js";

// Script de una sola vez para tomar capturas del flujo real con el nuevo
// reskin — no forma parte de la suite de regresión, se puede borrar después.

// Use the configured bundled Chromium; an optional local Chrome channel may be requested.
if (process.env['PW_CHANNEL']) test.use({ channel: process.env['PW_CHANNEL'] });

function enabledOption(page: Page) {
  return page.locator(".option-btn:not([disabled]), .balloon:not([disabled]), .maze-sign:not([disabled])").first();
}

test("captura de pantallas con el reskin Lego", async ({ page }) => {
  const email = `screenshot.${Date.now()}@example.test`;
  const password = "clave-de-prueba-e2e-1234";

  await page.goto("/");
  await page.screenshot({ path: "screenshots/01-auth.png" });

  await page.getByRole("button", { name: "¿No tienes cuenta? Regístrate" }).click();
  await page.getByLabel("Correo electrónico").fill(email);
  await page.getByLabel("Contraseña").fill(password);
  await page.getByRole("button", { name: "Crear cuenta" }).click();

  await page.getByRole("checkbox", { name: /doy mi consentimiento/ }).check();
  await page.getByRole("button", { name: "Continuar" }).click();

  await setupFamilyAccess(page);

  await page.getByLabel("Nombre").fill("Niño Demo");
  await page.getByRole("button", { name: "1° básico" }).click();
  await page.getByRole("button", { name: "Continuar" }).click();

  await page.screenshot({ path: "screenshots/02-choose-companion.png" });

  await page.getByRole("button", { name: /Zorro/ }).click();
  await page.getByRole("button", { name: "¡Listo, empezar!" }).click();

  await page.screenshot({ path: "screenshots/03-choose-interest.png" });
  await page.getByRole("button", { name: /Animales/ }).click();
  await page.getByRole("button", { name: "¡Listo!" }).click();

  // Evaluación inicial.
  // Antes de la evaluación: ofrece un momento de respiración (siempre se puede saltar).
  await page.getByRole("heading", { name: "Antes de empezar" }).waitFor();
  await page.getByRole("button", { name: "Empezar ahora" }).click();

  await page.getByRole("heading", { name: "¡Partimos con una prueba inicial!" }).waitFor();
  await page.screenshot({ path: "screenshots/04-assessment-intro.png" });
  await page.getByRole("button", { name: "Empezar" }).click();

  await finishPlacementAssessment(page);
  await page.screenshot({ path: "screenshots/05-assessment-outro.png" });
  await page.getByRole("button", { name: "Vamos a practicar" }).click();

  // El mapa de habilidades reemplazó al botón directo de practicar: se elige
  // el primer nodo disponible (los demás arrancan bloqueados).
  await page.getByRole("heading", { name: "Mapa de aprendizaje" }).waitFor();
  await page.locator(".skill-node:not([disabled])").first().click();


  // Práctica.
  // Check-in de caritas al empezar la práctica: opcional, se salta.
  await page.getByRole("heading", { name: "¡Hola! Antes de empezar…" }).waitFor();
  await page.getByRole("button", { name: "Saltar" }).click();
  await page.getByRole("heading", { name: "Antes de empezar" }).waitFor();
  await page.screenshot({ path: "screenshots/06-pre-pause.png" });
  await page.getByRole("button", { name: "Empezar ahora" }).click();

  await page.locator(".option-btn").first().waitFor();
  await page.screenshot({ path: "screenshots/07-practice-question.png" });

  await enabledOption(page).click();
  await page.getByRole("button", { name: "Continuar" }).waitFor();
  await page.screenshot({ path: "screenshots/08-practice-feedback.png" });
  await page.getByRole("button", { name: "Continuar" }).click();

  // Home.
  await finishPracticeSession(page);
  await page.screenshot({ path: "screenshots/09-session-done.png" });
  await page.getByRole("button", { name: "Volver al inicio" }).click();

  await page.getByRole("heading").first().waitFor();
  await page.locator(".brick-companion-img").first().evaluate((img: HTMLImageElement) =>
    img.complete ? Promise.resolve() : new Promise((resolve) => img.addEventListener("load", resolve)),
  );
  await page.screenshot({ path: "screenshots/10-home.png" });

  await page.getByRole("button", { name: /Para la familia/ }).click();
  // Ver el panel familiar pide el PIN (decisión de la dueña del producto, 2026-11-30).
  await page.getByLabel("PIN (4 dígitos)").fill(TEST_FAMILY_PIN);
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await page.getByRole("button", { name: "🔒 Salir del espacio familia" }).waitFor();
  await page.screenshot({ path: "screenshots/11-family-dashboard.png" });
});
