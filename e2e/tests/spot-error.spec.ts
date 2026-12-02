import { setupFamilyAccess } from "./helpers/family.js";
import { finishPracticeSession } from "./helpers/practice.js";
import { test, expect, type Page } from "@playwright/test";

/**
 * Mecánica "detecta el error": cada 3 preguntas, si el banco tiene un
 * ejercicio con una alternativa ya clasificada, en vez de resolver desde
 * cero se le muestra al niño una respuesta ajena ya errada y elige qué le
 * pasó. 1° básico (Adición y sustracción dentro de 20, el primer nodo del
 * mapa) tiene la clasificación más completa del banco — se usa ese curso
 * para que la ronda aparezca de forma confiable dentro de una sesión.
 *
 * Localmente, si Chromium de Playwright no está disponible: PW_CHANNEL=chrome.
 */
if (process.env.PW_CHANNEL) test.use({ channel: process.env.PW_CHANNEL });

function enabledOption(page: Page) {
  return page.locator(".option-btn:not([disabled]), .balloon:not([disabled]), .maze-sign:not([disabled])").first();
}

async function answerAssessmentUntil(page: Page, doneHeading: string, maxSteps: number) {
  const done = page.getByRole("heading", { name: doneHeading });
  for (let i = 0; i < maxSteps; i++) {
    if (await done.isVisible()) return;
    const option = enabledOption(page);
    // Campamento de mitad de camino (specs/029): se sigue caminando.
    const camp = page.getByRole("button", { name: "Seguir caminando" });
    await Promise.race([done.waitFor({ state: "visible" }), option.waitFor({ state: "visible" }), camp.waitFor({ state: "visible" })]);
    if (await camp.isVisible()) {
      await camp.click();
      continue;
    }
    if (await done.isVisible()) return;
    await option.click();
  }
  throw new Error(`No se llegó a "${doneHeading}" tras ${maxSteps} pasos.`);
}

test("detecta el error: aparece dentro de la sesión, muestra la respuesta ajena y diagnosticarla no rompe el flujo", async ({
  page,
}) => {
  const email = `e2e.spoterror.${Date.now()}@example.test`;
  const password = "clave-de-prueba-e2e-1234";

  await page.goto("/");
  await page.getByRole("button", { name: "¿No tienes cuenta? Regístrate" }).click();
  await page.getByLabel("Correo electrónico").fill(email);
  await page.getByLabel("Contraseña").fill(password);
  await page.getByRole("button", { name: "Crear cuenta" }).click();

  await page.getByRole("checkbox", { name: /doy mi consentimiento/ }).check();
  await page.getByRole("button", { name: "Continuar" }).click();

  await setupFamilyAccess(page);

  await page.getByLabel("Nombre").fill("Niño Detecta Error E2E");
  await page.getByRole("button", { name: "1° básico" }).click();
  await page.getByRole("button", { name: "Continuar" }).click();

  await page.getByRole("button", { name: /Zorro/ }).click();
  await page.getByRole("button", { name: "¡Listo, empezar!" }).click();
  await page.getByRole("button", { name: /Animales/ }).click();
  await page.getByRole("button", { name: "¡Listo!" }).click();

  await page.getByRole("heading", { name: "Antes de empezar" }).waitFor();
  await page.getByRole("button", { name: "Empezar ahora" }).click();

  await page.getByRole("heading", { name: "¡Partimos con una prueba inicial!" }).waitFor();
  await page.getByRole("button", { name: "Empezar" }).click();
  await answerAssessmentUntil(page, "¡Mapa descubierto!", 20);
  await page.getByRole("button", { name: "Vamos a practicar" }).click();

  // Primer nodo del mapa: "Adición y sustracción dentro de 20", el que
  // concentra la mayor parte de las alternativas ya clasificadas.
  await page.getByRole("heading", { name: "Mapa de aprendizaje" }).waitFor();
  await page.locator(".skill-node:not([disabled])").first().click();

  // Check-in de caritas al empezar la práctica: opcional, se salta.
  await page.getByRole("heading", { name: "¡Hola! Antes de empezar…" }).waitFor();
  await page.getByRole("button", { name: "Saltar" }).click();
  await page.getByRole("heading", { name: "Antes de empezar" }).waitFor();
  await page.getByRole("button", { name: "Empezar ahora" }).click();

  let sawSpotError = false;
  await finishPracticeSession(page, 30, {
    onSpotError: async (p) => {
      sawSpotError = true;
      // Respuesta del personaje visible, y las 3 alternativas de diagnóstico.
      await expect(p.locator(".spot-error-answer")).toBeVisible();
      await expect(p.getByText("¿Qué crees que le pasó?")).toBeVisible();
      const chips = p.locator(".form .option-btn");
      await expect(chips).toHaveCount(3);
    },
    onSpotFeedback: async (p) => {
      // Feedback: nunca dice si acertó (decisión de la dueña del producto, 2026-11-30);
      // agradece la idea del niño y muestra la respuesta correcta del ejercicio.
      await expect(p.getByText(/¡Gracias por contar lo que piensas! Guardamos tu idea:/)).toBeVisible();
      await expect(p.getByText("La respuesta correcta era:")).toBeVisible();
    },
  });

  expect(sawSpotError).toBe(true);
  await expect(page.getByText(/\d\/6/)).toBeVisible();
});
