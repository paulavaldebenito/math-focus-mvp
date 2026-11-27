import { test, type Page, type Response } from "@playwright/test";
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";

/**
 * Tomas del video del MVP «El caso de Tomás» (2 minutos, specs/026-video-mvp). Corre contra la base
 * de demo aislada con los datos de `npm run demo:tomas`; ver specs/026-video-mvp/README.md.
 *
 * Tomás actúa un guion fijo: se equivoca dos veces con un error conceptual (la alternativa que el
 * banco clasifica como tal), después acierta todo. Lo que la app hace con eso (retroalimentación,
 * bajar y subir de nivel, el registro de cada decisión) lo decide el motor real en el servidor. Para
 * saber qué alternativa elegir, la toma lee el ejercicio servido y lo busca en la base de demo.
 */
const PASSWORD = "demo-tomas-1234";
const pause = (page: Page, ms = 1200) => page.waitForTimeout(ms);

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

function marker() {
  const t0 = Date.now();
  const marks: Record<string, number> = {};
  return {
    mark: (name: string) => {
      marks[name] = Math.round((Date.now() - t0) / 100) / 10;
    },
    save: () => writeFileSync(test.info().outputPath("marcas.json"), JSON.stringify(marks, null, 2)),
  };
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

async function slowScroll(page: Page, steps: number, dy: number, wait: number) {
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, dy);
    await page.waitForTimeout(wait);
  }
}

/// Índice del botón que corresponde al guion: «conceptual» = alternativa con error de nivel 1.
async function chooseOption(served: Served, want: "ok" | "conceptual"): Promise<number> {
  const { rows } = await db.query(
    `SELECT o.id, o."isCorrect", e.level FROM "ExerciseOption" o LEFT JOIN "ErrorType" e ON e.id = o."errorTypeId" WHERE o."exerciseId" = $1`,
    [served.id],
  );
  const byId = new Map(rows.map((r: { id: string }) => [r.id, r]));
  const ids = served.options!.map((o) => o.id);
  const ok = ids.findIndex((id) => (byId.get(id) as { isCorrect: boolean }).isCorrect);
  if (want === "ok") return ok;
  const conceptual = ids.findIndex((id) => (byId.get(id) as { level: number | null }).level === 1);
  if (conceptual < 0) throw new Error(`El ejercicio ${served.id} no tiene alternativa conceptual: vuelve a grabar.`);
  return conceptual;
}

async function spotErrorCode(served: Served): Promise<number> {
  const { rows } = await db.query(
    `SELECT e.code FROM "ExerciseOption" o JOIN "ErrorType" e ON e.id = o."errorTypeId" WHERE o.id = $1`,
    [served.wrongOptionId],
  );
  return served.explanationOptions!.indexOf(rows[0].code);
}

test.describe("El caso de Tomás", () => {
  test.afterAll(() => db.end());

  // Celular de 390 px dibujado al doble (proyecto celular-hd): mismo diseño, video nítido.
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      document.addEventListener("DOMContentLoaded", () => {
        const style = document.createElement("style");
        style.textContent = "html { zoom: 2; }";
        document.head.appendChild(style);
      });
    });
  });

  test("tomás 1 · la práctica", async ({ page }) => {
    const m = marker();
    let served: Served | null = null;
    page.on("response", async (r: Response) => {
      if (r.url().includes("/next-exercise") && r.ok()) served = (await r.json()) as Served;
    });

    await login(page);
    await toHome(page);
    m.mark("inicio");
    await pause(page, 1500);

    // Sus intereses ya elegidos: fútbol y dinosaurios.
    await page.getByRole("button", { name: "Cambiar mis intereses" }).click();
    await page.getByRole("heading", { name: "¿Qué te gusta más?" }).waitFor();
    m.mark("intereses");
    await pause(page, 3500);
    await page.getByRole("button", { name: "¡Listo!" }).click();
    await toHome(page);

    await page.getByRole("button", { name: "¡A practicar!" }).click();
    await page.getByRole("heading", { name: "Mapa de aprendizaje" }).waitFor();
    m.mark("mapa");
    await pause(page, 1200);
    const fractions = page.getByRole("button", { name: /^Fracciones —/ });
    await fractions.scrollIntoViewIfNeeded();
    await pause(page, 1000);
    await fractions.click();

    // Cómo llega hoy: ánimo y confianza con las matemáticas (autorreporte opcional).
    const checkIn = page.getByRole("heading", { name: "¡Hola! Antes de empezar…" });
    const prePause = page.getByRole("heading", { name: "Antes de empezar", exact: true });
    await Promise.race([checkIn.waitFor(), prePause.waitFor()]);
    if (await checkIn.isVisible()) {
      m.mark("animo");
      await pause(page, 1500);
      await page.getByRole("radiogroup", { name: /Cómo te sientes hoy/ }).getByRole("radio").nth(3).evaluate((el) => (el as HTMLElement).click()); // Bien
      await pause(page, 900);
      await page.getByRole("radiogroup", { name: /con las matemáticas/ }).getByRole("radio").nth(1).evaluate((el) => (el as HTMLElement).click()); // algunos nervios
      await pause(page, 1300);
      await page.getByRole("button", { name: "Listo", exact: true }).click();
    }

    // Respiración antes de empezar (termina sola).
    await prePause.waitFor();
    m.mark("oferta_pausa");
    await pause(page, 1500);
    await page.getByRole("button", { name: "Respiración" }).click();
    m.mark("respiracion");

    const done = page.getByRole("heading", { name: "¡Práctica terminada!" });
    const movement = page.getByRole("button", { name: "Movimiento" });
    let normal = 0;
    for (let i = 0; i < 12; i++) {
      const option = page.locator(".option-btn:not([disabled])");
      await Promise.race([done.waitFor(), movement.waitFor(), option.first().waitFor({ timeout: 90_000 })]);
      if (await done.isVisible()) break;
      if (await movement.isVisible()) {
        m.mark("oferta_movimiento");
        await pause(page, 1500);
        await movement.click();
        m.mark("movimiento");
        await pause(page, 8000);
        await page.getByRole("button", { name: "Listo" }).click();
        continue;
      }
      const ex = served!;
      const round = ex.mode === "spot_error" || ex.mode === "find_step";
      const tag = round ? ex.mode! : `p${++normal}`;
      m.mark(tag);
      await pause(page, 2200);
      await page.evaluate(() => {
        const opts = document.querySelectorAll(".option-btn");
        opts[opts.length - 1]?.scrollIntoView({ block: "end", behavior: "smooth" });
      });
      await pause(page, round ? 3500 : 3000);
      let index: number;
      if (ex.mode === "find_step") index = ex.lines!.length - 1; // la línea del amigo que se desvía
      else if (ex.mode === "spot_error") index = await spotErrorCode(ex);
      else index = await chooseOption(ex, normal <= 2 ? "conceptual" : "ok");
      await page.locator(".option-btn").nth(index).click();
      m.mark(`${tag}_respuesta`);
      const continueBtn = page.getByRole("button", { name: "Continuar" });
      await continueBtn.waitFor();
      const move = page.locator(".level-move");
      if (await move.isVisible().catch(() => false)) {
        const down = (await move.getAttribute("class"))!.includes("down");
        m.mark(down ? "baja" : "sube");
        await move.scrollIntoViewIfNeeded();
      }
      await pause(page, 2500);
      await slowScroll(page, 3, 230, 1000);
      await pause(page, 1000);
      m.mark(`${tag}_fin`);
      await continueBtn.click();
    }
    await done.waitFor();
    m.mark("terminada");
    await pause(page, 2500);
    await slowScroll(page, 3, 260, 900);
    await pause(page, 1500);
    m.mark("fin");
    m.save();
  });

  test("tomás 2 · la familia", async ({ page }) => {
    const m = marker();
    await login(page);
    await toHome(page);
    await pause(page, 1000);
    m.mark("inicio");
    await page.getByRole("button", { name: /Para la familia/ }).click();
    m.mark("pin"); // el panel ya no pide PIN (2026-11-20); la marca queda para montar.py
    await page.getByRole("heading", { name: /La semana de/ }).waitFor();
    m.mark("semana");
    await pause(page, 2500);
    // Por qué cambió su práctica: las decisiones del motor, con su regla.
    const decisions = page.getByRole("heading", { name: "Cómo se ajustó su práctica y por qué" });
    await decisions.evaluate((el) => el.scrollIntoView({ block: "start", behavior: "smooth" }));
    m.mark("decisiones");
    await pause(page, 7000);
    await slowScroll(page, 3, 260, 1300);
    m.mark("decisiones_fin");
    // Evolución por tema y la confianza con las matemáticas.
    const topics = page.locator("#dash-topics-title");
    await topics.evaluate((el) => el.scrollIntoView({ block: "start", behavior: "smooth" }));
    m.mark("temas");
    await pause(page, 4000);
    await slowScroll(page, 6, 260, 1100);
    m.mark("fin");
    m.save();
  });
});
