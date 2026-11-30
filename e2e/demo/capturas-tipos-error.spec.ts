import { test, type Page, type Response } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

/**
 * Capturas «el motor y sus 5 tipos de error» para la postulación (specs/026). No es una prueba:
 * corre contra la base de demo aislada con Tomás recién creado (`npm run demo:tomas`).
 *
 * Tomás practica Fracciones. En cada pregunta normal, la toma busca en la base cuál alternativa
 * el banco clasifica con un tipo de error que todavía no se ha capturado (E1_OP, E2_RES, E2_CAL,
 * E3_PREG, E3_DATO), la elige y captura lo que la app le muestra de verdad: la retroalimentación
 * de esa alternativa y, si el ejercicio la tiene, el paso a paso con su error marcado. Si ninguna
 * alternativa sirve, responde bien. Al final captura el panel de familia con las áreas a reforzar.
 *
 *   CAPTURAS_DIR=~/Desktop/Eureka-capturas  (por omisión)
 */
const PASSWORD = "demo-tomas-1234";
const CODES = ["E1_OP", "E2_RES", "E2_CAL", "E3_PREG", "E3_DATO"] as const;
const OUT = process.env.CAPTURAS_DIR ?? join(process.env.HOME!, "Desktop", "Eureka-capturas");

const pg = createRequire(new URL("../../server/package.json", import.meta.url))("pg");
const db = new pg.Pool({ connectionString: process.env.DEMO_DATABASE_URL, max: 1 });

interface Served {
  id: string;
  mode?: "solve" | "spot_error" | "find_step";
  options?: { id: string }[];
  lines?: unknown[];
  wrongOptionId?: string;
  explanationOptions?: string[];
}
interface OptionRow {
  id: string;
  isCorrect: boolean;
  code: string | null;
  label: string | null;
  level: number | null;
  feedback: string | null;
  text: string;
}

async function optionRows(exerciseId: string): Promise<Map<string, OptionRow>> {
  const { rows } = await db.query(
    `SELECT o.id, o."isCorrect", o.label AS text, o.feedback, e.code, e.label, e.level
       FROM "ExerciseOption" o LEFT JOIN "ErrorType" e ON e.id = o."errorTypeId"
      WHERE o."exerciseId" = $1`,
    [exerciseId],
  );
  return new Map(rows.map((r: OptionRow) => [r.id, r]));
}

async function login(page: Page) {
  await page.goto("/");
  await page.getByLabel("Correo electrónico").fill("demo.tomas@example.test");
  await page.getByLabel("Contraseña").fill(PASSWORD);
  await page.getByRole("button", { name: "Iniciar sesión" }).click();
}

async function toHome(page: Page) {
  const home = page.getByRole("button", { name: "¡A practicar!" });
  const back = page.getByRole("button", { name: "← Inicio" });
  await Promise.race([home.waitFor(), back.waitFor()]);
  if (await back.isVisible().catch(() => false)) await back.click();
  await home.waitFor();
}

test.describe("Capturas tipos de error", () => {
  test.afterAll(() => db.end());

  test("capturas · 5 tipos de error y su intervención", async ({ page }) => {
    test.setTimeout(1_500_000);
    mkdirSync(OUT, { recursive: true });
    const pending = new Set<string>(CODES);
    const meta: Record<string, unknown>[] = [];
    let served: Served | null = null;
    page.on("response", async (r: Response) => {
      if (r.url().includes("/next-exercise") && r.ok()) served = (await r.json()) as Served;
    });

    await login(page);
    await toHome(page);

    for (let session = 0; session < 12 && pending.size > 0; session++) {
      await page.getByRole("button", { name: "¡A practicar!" }).click();
      await page.getByRole("heading", { name: "Mapa de aprendizaje" }).waitFor();
      await page.getByRole("button", { name: /^Fracciones —/ }).click();

      const checkIn = page.getByRole("heading", { name: "¡Hola! Antes de empezar…" });
      const prePause = page.getByRole("heading", { name: "Antes de empezar", exact: true });
      const firstOption = page.locator(".option-btn:not([disabled])").first();
      await Promise.race([checkIn.waitFor(), prePause.waitFor(), firstOption.waitFor()]);
      if (await checkIn.isVisible()) {
        await page.getByRole("button", { name: "Saltar" }).click();
        await Promise.race([prePause.waitFor(), firstOption.waitFor()]);
      }
      if (await prePause.isVisible()) await page.getByRole("button", { name: "Empezar ahora" }).click();

      const done = page.getByRole("heading", { name: "¡Práctica terminada!" });
      const decline = page.getByRole("button", { name: "Prefiero seguir" });
      const continueBtn = page.getByRole("button", { name: "Continuar" });
      for (let i = 0; i < 30; i++) {
        const option = page.locator(".option-btn:not([disabled])").first();
        const outcome = await Promise.race([
          done.waitFor().then(() => "done" as const),
          decline.waitFor().then(() => "pause" as const),
          option.waitFor({ timeout: 90_000 }).then(() => "option" as const),
        ]);
        if (outcome === "done") break;
        if (outcome === "pause") {
          await decline.click();
          await decline.waitFor({ state: "hidden" });
          continue;
        }
        const ex = served!;
        let index = 0;
        let capture: OptionRow | null = null;
        if (ex.mode === "find_step") index = ex.lines!.length - 1;
        else if (ex.mode === "spot_error") {
          const rows = await optionRows(ex.id);
          index = ex.explanationOptions!.indexOf(rows.get(ex.wrongOptionId!)!.code!);
        } else {
          const rows = await optionRows(ex.id);
          const ids = ex.options!.map((o) => o.id);
          // Preferir una alternativa con retroalimentación propia; si no, la del tipo de error.
          const candidates = ids
            .map((id, k) => ({ k, row: rows.get(id)! }))
            .filter(({ row }) => row.code && pending.has(row.code))
            .sort((a, b) => Number(!!b.row.feedback) - Number(!!a.row.feedback));
          if (candidates.length && (candidates[0]!.row.feedback || session >= 6)) {
            index = candidates[0]!.k;
            capture = candidates[0]!.row;
          } else index = ids.findIndex((id) => rows.get(id)!.isCorrect);
        }
        // Tiempo de lectura realista: si no, el motor aplica (con razón) «respondiste muy rápido».
        if (capture) await page.waitForTimeout(4000);
        await page.locator(".option-btn").nth(index).click();
        await continueBtn.waitFor();
        if (capture) {
          await page.waitForTimeout(800); // animación de la tarjeta de feedback
          const n = CODES.indexOf(capture.code as (typeof CODES)[number]) + 1;
          const file = `${n}-${capture.code}.png`;
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: join(OUT, file), fullPage: true });
          meta.push({
            file,
            code: capture.code,
            level: capture.level,
            label: capture.label,
            exerciseId: ex.id,
            chosenOption: capture.text,
            optionFeedback: capture.feedback,
          });
          pending.delete(capture.code!);
        }
        await continueBtn.click();
      }
      await done.waitFor();
      // Fin de sesión: reflexión opcional («Saltar») y «Volver al inicio».
      const skip = page.getByRole("button", { name: "Saltar" });
      if (await skip.isVisible().catch(() => false)) await skip.click();
      await page.getByRole("button", { name: "Volver al inicio" }).click();
      await toHome(page);
    }

    // Lo que ve la familia: dónde practicar y qué hacer en casa, por tipo de error.
    await page.getByRole("button", { name: /Para la familia/ }).click();
    await page.getByRole("heading", { name: /La semana de/ }).waitFor();
    const errors = page.locator(".dash-errors");
    await errors.scrollIntoViewIfNeeded();
    await errors.screenshot({ path: join(OUT, "6-familia-donde-practicar.png") });
    const tips = page.locator(".dash-tips");
    if (await tips.isVisible()) await tips.screenshot({ path: join(OUT, "7-familia-en-casa.png") });

    writeFileSync(join(OUT, "capturas.json"), JSON.stringify({ missing: [...pending], captures: meta }, null, 2));
    if (pending.size) throw new Error(`Faltaron tipos: ${[...pending].join(", ")} (ver capturas.json)`);
  });
});
