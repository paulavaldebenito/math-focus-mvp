import { setupFamilyAccess } from "./helpers/family.js";
import { test, expect } from "@playwright/test";
import { finishPlacementAssessment } from "./helpers/practice.js";

if (process.env.PW_CHANNEL) test.use({ channel: process.env.PW_CHANNEL });

const answers: Record<string, string> = {
  "¿Cuánto es 3 + (−5)?": "−2",
  "¿Cuánto es −4 + 7?": "3",
  "¿Cuánto es −2 − 3?": "−5",
  "¿Cuánto es 5 − (−2)?": "7",
  "¿Cuánto es −6 + 2?": "−4",
  "¿Cuánto es −1 − (−4)?": "3",
  "¿Cuánto es −8 + 3?": "−5",
  "¿Cuánto es 4 − 9?": "−5",
  "¿Cuánto es −7 − (−5)?": "−2",
};

test("el niño abre negativos, ve la recta, responde y lee tres pasos", async ({ page }) => {
  const email = `e2e.negativos.${Date.now()}@example.test`;
  await page.goto("/");
  await page.getByRole("button", { name: "¿No tienes cuenta? Regístrate" }).click();
  await page.getByLabel("Correo electrónico").fill(email);
  await page.getByLabel("Contraseña").fill("clave-de-prueba-e2e-1234");
  await page.getByRole("button", { name: "Crear cuenta" }).click();
  await page.getByRole("checkbox", { name: /doy mi consentimiento/ }).check();
  await page.getByRole("button", { name: "Continuar" }).click();
  await setupFamilyAccess(page);
  await page.getByLabel("Nombre").fill("Niño Negativos E2E");
  await page.getByRole("button", { name: "6° básico" }).click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("button", { name: /Zorro/ }).click();
  await page.getByRole("button", { name: "¡Listo, empezar!" }).click();
  await page.getByRole("button", { name: /Espacio/ }).click();
  await page.getByRole("button", { name: "¡Listo!" }).click();
  await page.getByRole("heading", { name: "Antes de empezar" }).waitFor();
  await page.getByRole("button", { name: "Empezar ahora" }).click();
  await page.getByRole("heading", { name: "¡Partimos con una prueba inicial!" }).waitFor();
  await page.getByRole("button", { name: "Empezar" }).click();
  await finishPlacementAssessment(page);
  await page.getByRole("button", { name: "Vamos a practicar" }).click();

  const topic = page.locator(".skill-topic").filter({ has: page.getByRole("heading", { name: /Números negativos/ }) });
  await topic.locator(".skill-node:not(.skill-node-upcoming)").click();
  await page.getByRole("heading", { name: "¡Hola! Antes de empezar…" }).waitFor();
  await page.getByRole("button", { name: "Saltar" }).click();
  await page.getByRole("heading", { name: "Antes de empezar" }).waitFor();
  await page.getByRole("button", { name: "Empezar ahora" }).click();

  const prompt = await page.locator(".question-quest-title").innerText();
  const answer = answers[prompt];
  expect(answer, prompt).toBeDefined();
  await expect(page.locator(".integer-learning")).toBeVisible();
  await expect(page.locator(".integer-learning .older-equation")).toHaveText(/=$/);
  const options = page.locator(".option-btn:not([disabled]), .balloon:not([disabled]), .maze-sign:not([disabled])");
  const labels = (await options.allInnerTexts()).map((label) => label.trim());
  const answerIndex = labels.indexOf(answer);
  expect(answerIndex, `Opción ${answer} en ${labels.join(", ")}`).toBeGreaterThanOrEqual(0);
  await options.nth(answerIndex).click();
  await expect(page.locator(".feedback-card.correct")).toBeVisible();
  await expect(page.locator(".worked-steps li")).toHaveCount(3);
  await expect(page.locator(".worked-steps")).toContainText("Llegamos a");
});
