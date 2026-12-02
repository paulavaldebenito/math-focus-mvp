import { setupFamilyAccess } from "./helpers/family.js";
import { test, expect } from "@playwright/test";
import { finishPlacementAssessment } from "./helpers/practice.js";

/**
 * Recorrido real del mapa de habilidades (estilo Duolingo, specs pendiente):
 * tras la evaluación inicial se llega al mapa en vez de directo a
 * practicar; solo el primer nodo está disponible (el resto, bloqueado);
 * elegir un nodo muestra su nombre en la práctica; al volver a Inicio se ve
 * el rango con estrellas.
 *
 * Localmente, si Chromium de Playwright no está disponible: PW_CHANNEL=chrome.
 */
if (process.env.PW_CHANNEL) test.use({ channel: process.env.PW_CHANNEL });

test("mapa de caminos por tema: todos los peldaños abiertos, elegir uno muestra su nombre en la práctica, y el rango se ve en Inicio", async ({
  page,
}) => {
  const email = `e2e.map.${Date.now()}@example.test`;
  const password = "clave-de-prueba-e2e-1234";

  await page.goto("/");
  await page.getByRole("button", { name: "¿No tienes cuenta? Regístrate" }).click();
  await page.getByLabel("Correo electrónico").fill(email);
  await page.getByLabel("Contraseña").fill(password);
  await page.getByRole("button", { name: "Crear cuenta" }).click();

  await page.getByRole("checkbox", { name: /doy mi consentimiento/ }).check();
  await page.getByRole("button", { name: "Continuar" }).click();

  await setupFamilyAccess(page);

  await page.getByLabel("Nombre").fill("Niño Mapa E2E");
  await page.getByRole("button", { name: "4° básico" }).click();
  await page.getByRole("button", { name: "Continuar" }).click();

  await page.getByRole("button", { name: /Zorro/ }).click();
  await page.getByRole("button", { name: "¡Listo, empezar!" }).click();
  await page.getByRole("button", { name: /Espacio/ }).click();
  await page.getByRole("button", { name: "¡Listo!" }).click();

  await page.getByRole("heading", { name: "Antes de empezar" }).waitFor();
  await page.getByRole("button", { name: "Empezar ahora" }).click();

  await page.getByRole("heading", { name: "¡Partimos con una prueba inicial!" }).waitFor();
  await page.getByRole("button", { name: "Empezar" }).click();
  // Ubicación adaptativa (specs/020): hasta 15 preguntas, con el campamento a mitad de camino.
  await finishPlacementAssessment(page);
  await page.getByRole("button", { name: "Vamos a practicar" }).click();

  // El mapa reemplaza al botón directo de practicar.
  await page.getByRole("heading", { name: "Mapa de aprendizaje" }).waitFor();
  // Caminos de reforzamiento por tema (MVP): sin cursos y sin nodos bloqueados.
  await expect(page.getByRole("heading", { name: /Multiplicación/ })).toBeVisible();
  // Los peldaños «Pronto» (cursos siguientes) se ven pero no se abren; los demás nunca se bloquean.
  await expect(page.locator("main .skill-node-upcoming").first()).toBeDisabled();
  // Cobertura completa: también el refuerzo anterior debe quedar abierto, no solo los cinco temas.
  await expect(page.locator("main .skill-node-locked")).toHaveCount(0);
  const reviewNodes = page.locator("main .skill-review .skill-node");
  for (let i = 0; i < await reviewNodes.count(); i++) {
    await expect(reviewNodes.nth(i)).toBeEnabled();
  }
  const nodes = page.locator("main .skill-topic .skill-path .skill-node:not(.skill-node-upcoming)");
  const nodeCount = await nodes.count();
  expect(nodeCount).toBeGreaterThan(1);
  for (let i = 0; i < nodeCount; i++) {
    await expect(nodes.nth(i)).toBeEnabled();
  }
  await expect(page.locator("main")).not.toContainText("básico");

  const firstSkillName = await page.locator("main .skill-topic .skill-node-label p").first().innerText();
  await nodes.first().click();

  // Check-in de caritas al empezar la práctica: opcional, se salta.
  await page.getByRole("heading", { name: "¡Hola! Antes de empezar…" }).waitFor();
  await page.getByRole("button", { name: "Saltar" }).click();
  await page.getByRole("heading", { name: "Antes de empezar" }).waitFor();
  await page.getByRole("button", { name: "Empezar ahora" }).click();

  // La práctica muestra el nombre de la habilidad elegida.
  await expect(page.getByText(firstSkillName)).toBeVisible();

  // Termina la sesión (6 preguntas) sin asumir cuáles son correctas.
  const sessionDone = page.getByRole("heading", { name: "¡Práctica terminada!" });
  const pauseDecline = page.getByRole("button", { name: "Prefiero seguir" });
  for (let i = 0; i < 20; i++) {
    if (await sessionDone.isVisible()) break;
    const option = page.locator(".option-btn:not([disabled]), .balloon:not([disabled]), .maze-sign:not([disabled])").first();
    await Promise.race([
      sessionDone.waitFor({ state: "visible" }),
      pauseDecline.waitFor({ state: "visible" }),
      option.waitFor({ state: "visible" }),
    ]);
    if (await sessionDone.isVisible()) break;
    if (await pauseDecline.isVisible()) {
      await pauseDecline.click();
      await pauseDecline.waitFor({ state: "hidden" });
      continue;
    }
    await option.click();
    const continueBtn = page.getByRole("button", { name: "Continuar" });
    await continueBtn.waitFor({ state: "visible" });
    await continueBtn.click();
  }
  await sessionDone.waitFor();
  // Reporte de fin de sesión: cuenta de correctas sobre el total.
  await expect(page.getByText(/\d\/6/)).toBeVisible();

  await page.getByRole("button", { name: "Volver al inicio" }).click();
  await expect(page.getByText(/Rango \d/)).toBeVisible();
});
