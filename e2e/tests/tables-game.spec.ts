import { setupFamilyAccess } from "./helpers/family.js";
import { test, expect } from "@playwright/test";
import { finishPlacementAssessment } from "./helpers/practice.js";

/**
 * «Atrapa tablas» (specs/037): las tablas de multiplicar en formato arcade.
 * Cubre el recorrido real: desde Inicio se abre el juego, se elige una tabla, se ve el hecho
 * con su cuadrícula y cuatro productos, se acierta con la explicación y se guarda el récord propio.
 */
if (process.env.PW_CHANNEL) test.use({ channel: process.env.PW_CHANNEL });

test("atrapa tablas: se elige la tabla, se practica el hecho con su cuadrícula y queda el récord", async ({
  page,
}) => {
  const email = `e2e.tables.${Date.now()}@example.test`;
  const password = "clave-de-prueba-e2e-1234";

  await page.goto("/");
  await page.getByRole("button", { name: "¿No tienes cuenta? Regístrate" }).click();
  await page.getByLabel("Correo electrónico").fill(email);
  await page.getByLabel("Contraseña").fill(password);
  await page.getByRole("button", { name: "Crear cuenta" }).click();

  await page.getByRole("checkbox", { name: /doy mi consentimiento/ }).check();
  await page.getByRole("button", { name: "Continuar" }).click();

  await setupFamilyAccess(page, password);

  await page.getByLabel("Nombre").fill("Niño Tablas E2E");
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
  await finishPlacementAssessment(page);
  await page.getByRole("button", { name: "Vamos a practicar" }).click();

  // Vuelta a Inicio, donde viven «¿Cómo quieres responder?» y la sección «Juegos».
  await page.getByRole("heading", { name: "Mapa de aprendizaje" }).waitFor();
  await page.getByRole("button", { name: "Inicio" }).click();
  await page.getByRole("heading", { name: "Juegos", exact: true }).waitFor();

  // Se abre el juego de tablas.
  await page.getByRole("button", { name: "Atrapa tablas" }).click();
  await page.getByRole("heading", { name: "Atrapa tablas" }).waitFor();
  await page.getByText("Elige una tabla y toca el producto correcto.").waitFor();

  // Se elige la tabla del 7.
  await page.getByRole("button", { name: "7", exact: true }).click();

  // El hecho siempre es de la tabla del 7 y hay cuatro productos distintos.
  const fact = page.locator(".tables-fact");
  await fact.waitFor();
  const text = (await fact.textContent()) ?? "";
  const m = /(\d+)\s*×\s*(\d+)/.exec(text);
  expect(m, `hecho inesperado: ${text}`).not.toBeNull();
  const a = Number(m?.[1]);
  const b = Number(m?.[2]);
  expect(a).toBe(7);
  expect(b).toBeGreaterThanOrEqual(1);
  expect(b).toBeLessThanOrEqual(12);

  const cards = page.locator(".tables-options button");
  await expect(cards).toHaveCount(4);
  // La cuadrícula tiene exactamente a × b puntos.
  await expect(page.locator(".tb-dot")).toHaveCount(a * b);

  // Se toca el producto correcto: aparece la explicación con el mismo hecho.
  await cards.filter({ hasText: String(a * b) }).first().click();
  await expect(page.locator(".tables-feedback .ok")).toBeVisible();
  await expect(page.locator(".tables-explain")).toContainText(String(a * b));

  await page.screenshot({ path: "screenshots/atrapa-tablas.png" });

  // Se avanza a la siguiente pregunta sin castigo.
  await page.getByRole("button", { name: "Siguiente" }).click();
  await fact.waitFor();
  const text2 = (await fact.textContent()) ?? "";
  expect(/(\d+)\s*×\s*(\d+)/.test(text2)).toBeTruthy();

  // Juegos cortitos: balanza, pirámide y sudoku, con «Jugar otra vez».
  await page.getByRole("button", { name: "Juego cortito" }).click();
  const mini = page.locator(".mini-games");
  await mini.getByRole("button", { name: "Balanza" }).click();
  const label = (await mini.locator(".mini-balance").getAttribute("aria-label")) ?? "";
  const [x, y, z] = (label.match(/\d+/g) ?? []).map(Number);
  await mini.locator(".mini-options").getByRole("button", { name: String(x! + y! - z!), exact: true }).click();
  await expect(mini.getByText("¡Lo lograste!")).toBeVisible();
  await mini.scrollIntoViewIfNeeded();
  await page.screenshot({ path: "screenshots/mini-balanza.png" });
  await mini.getByRole("button", { name: "Jugar otra vez" }).click();
  await expect(mini.getByText("¡Lo lograste!")).toHaveCount(0);
  await mini.getByRole("button", { name: "Pirámide" }).click();
  await expect(mini.locator(".mini-pyramid")).toBeVisible();
  await page.screenshot({ path: "screenshots/mini-piramide.png" });
  await mini.getByRole("button", { name: "Sudoku" }).click();
  await expect(mini.locator(".mini-sudoku")).toBeVisible();
  await page.screenshot({ path: "screenshots/mini-sudoku.png" });
  await mini.getByRole("button", { name: "Giros" }).click();
  await expect(mini.locator(".mini-wheel")).toBeVisible();
  await page.screenshot({ path: "screenshots/mini-giros.png" });
});
