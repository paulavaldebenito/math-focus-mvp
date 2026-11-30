import { test, type Page, type Response } from "@playwright/test";
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";

/**
 * Toma «vertical 3» del video vertical (specs/026): la pausa de movimiento de 1° básico, para la
 * escena en paralelo «La app / En la casa» junto al video de la niña saltando. Corre contra la base
 * de demo aislada con el perfil demo de 1° recién creado (`npx tsx prisma/demo/demo-1b.ts`).
 *
 * La pausa elige su actividad al azar entre las de 1°. Para que la pantalla muestre la misma
 * actividad que hace la niña en el video («Da 11 saltitos…»), la toma fija Math.random solo
 * mientras se abre la pausa y verifica el texto en pantalla.
 */
const pause = (page: Page, ms = 1200) => page.waitForTimeout(ms);
const pg = createRequire(new URL("../../server/package.json", import.meta.url))("pg");
const db = new pg.Pool({ connectionString: process.env.DEMO_DATABASE_URL, max: 1 });

async function correctIndex(served: { id: string; options?: { id: string }[] }): Promise<number> {
  const { rows } = await db.query(`SELECT id FROM "ExerciseOption" WHERE "exerciseId" = $1 AND "isCorrect"`, [served.id]);
  return served.options!.findIndex((o) => o.id === rows[0].id);
}

test.describe("Video vertical", () => {
  test.afterAll(() => db.end());

  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      document.addEventListener("DOMContentLoaded", () => {
        const style = document.createElement("style");
        style.textContent = "html { zoom: 2; }";
        document.head.appendChild(style);
      });
    });
  });

  test("vertical 3 · movimiento 1°", async ({ page }) => {
    test.setTimeout(300_000);
    const t0 = Date.now();
    const marks: Record<string, number> = {};
    const mark = (n: string) => (marks[n] = Math.round((Date.now() - t0) / 100) / 10);
    let served: { id: string; mode?: string; options?: { id: string }[] } | null = null;
    page.on("response", async (r: Response) => {
      if (r.url().includes("/next-exercise") && r.ok()) served = await r.json();
    });

    await page.goto("/");
    await page.getByLabel("Correo electrónico").fill("demo.1b@example.test");
    await page.getByLabel("Contraseña").fill("demo-1b-1234");
    await page.getByRole("button", { name: "Iniciar sesión" }).click();
    // Sin práctica previa, la app abre directo el mapa; si no, el inicio con «¡A practicar!».
    const practice = page.getByRole("button", { name: "¡A practicar!" });
    const map = page.getByRole("heading", { name: "Mapa de aprendizaje" });
    await Promise.race([practice.waitFor(), map.waitFor()]);
    if (await practice.isVisible()) await practice.evaluate((el) => (el as HTMLElement).click());
    await map.waitFor();
    await page.waitForTimeout(1000);
    // Clic directo: con el zoom de la grabación, el clic por coordenadas cae fuera del nodo del mapa.
    await page.getByRole("button", { name: /Sumar y restar hasta 20/ }).evaluate((el) => (el as HTMLElement).click());

    const checkIn = page.getByRole("heading", { name: "¡Hola! Antes de empezar…" });
    const prePause = page.getByRole("heading", { name: "Antes de empezar", exact: true });
    const firstOption = page.locator(".option-btn:not([disabled])").first();
    await Promise.race([checkIn.waitFor(), prePause.waitFor(), firstOption.waitFor()]);
    if (await checkIn.isVisible()) {
      await page.getByRole("button", { name: "Saltar" }).click();
      await Promise.race([prePause.waitFor(), firstOption.waitFor()]);
    }
    if (await prePause.isVisible()) await page.getByRole("button", { name: "Empezar ahora" }).click();

    const movement = page.getByRole("button", { name: "Movimiento" });
    const decline = page.getByRole("button", { name: "Prefiero seguir" });
    const continueBtn = page.getByRole("button", { name: "Continuar" });
    for (let i = 0; i < 20; i++) {
      const option = page.locator(".option-btn:not([disabled])").first();
      await Promise.race([movement.waitFor(), option.waitFor({ timeout: 90_000 })]);
      if (await movement.isVisible()) break;
      const ex = served!;
      // Rondas «detecta el error» / «en qué paso»: cualquier respuesta sirve para avanzar.
      const index = ex.mode === "spot_error" || ex.mode === "find_step" ? 0 : await correctIndex(ex);
      await page.locator(".option-btn").nth(index).click();
      await continueBtn.click();
      if (await decline.isVisible().catch(() => false)) break;
    }

    await movement.waitFor();
    await pause(page, 1500);
    await page.evaluate(() => {
      const w = window as unknown as { __rnd: () => number };
      w.__rnd = Math.random;
      Math.random = () => 0.01; // la primera actividad de 1°: «Da 11 saltitos…»
    });
    await movement.click();
    const instruction = page.locator(".movement-instruction");
    await instruction.waitFor();
    await page.evaluate(() => {
      Math.random = (window as unknown as { __rnd: () => number }).__rnd;
    });
    const text = await instruction.innerText();
    if (!text.startsWith("Da 11 saltitos")) throw new Error(`La pausa mostró otra actividad: «${text}»`);
    mark("movimiento");
    await pause(page, 12000);
    mark("movimiento_fin");
    writeFileSync(test.info().outputPath("marcas.json"), JSON.stringify(marks, null, 2));
  });
});
