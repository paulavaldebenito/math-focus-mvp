import { test, type Page, type Response } from "@playwright/test";
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";

/**
 * Tomas del video vertical del MVP (specs/026-video-mvp/guion-vertical.md). Corre contra la base de
 * demo con `npm run demo:tomas -- --guion-vertical`: Tomás (nivel 1) elige fútbol, respira, se
 * equivoca en la posesión del balón, ve la regla en el paso a paso, compara 1/2 y 1/4 con el material
 * 3D y responde bien. Lo que la app responde lo decide el servidor real; la toma solo elige qué tocar.
 */
const PASSWORD = "demo-tomas-1234";
const pause = (page: Page, ms = 1200) => page.waitForTimeout(ms);

const pg = createRequire(new URL("../../server/package.json", import.meta.url))("pg");
const db = new pg.Pool({ connectionString: process.env.DEMO_DATABASE_URL, max: 1 });

interface Served {
  id: string;
  prompt: string;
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

async function correctIndex(served: Served): Promise<number> {
  if (served.mode === "find_step") return served.lines!.length - 1;
  if (served.mode === "spot_error") {
    const { rows } = await db.query(`SELECT e.code FROM "ExerciseOption" o JOIN "ErrorType" e ON e.id = o."errorTypeId" WHERE o.id = $1`, [served.wrongOptionId]);
    return served.explanationOptions!.indexOf(rows[0].code);
  }
  const { rows } = await db.query(`SELECT id FROM "ExerciseOption" WHERE "exerciseId" = $1 AND "isCorrect"`, [served.id]);
  return served.options!.findIndex((o) => o.id === rows[0].id);
}

/// Arrastra una pieza (desde su etiqueta) hasta el centro del entero, como lo haría un dedo.
async function dragPiece(page: Page, label: string) {
  const stage = page.locator(".f3d-stage");
  const box = (await stage.boundingBox())!;
  const tag = (await page.locator(".f3d-label", { hasText: label }).boundingBox())!;
  await page.mouse.move(tag.x + tag.width / 2, tag.y + tag.height + 14);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.55, { steps: 28 });
  await page.mouse.up();
  await pause(page, 900);
  // Respaldo: si el arrastre no la dejó sobre el entero, el botón hace lo mismo.
  const put = page.getByRole("button", { name: `Poner ${label} sobre el entero` });
  if (await put.isVisible().catch(() => false)) await put.click();
}

async function rotate(page: Page, dx: number) {
  const box = (await page.locator(".f3d-stage").boundingBox())!;
  const y = box.y + box.height * 0.2;
  await page.mouse.move(box.x + box.width * 0.5, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.5 + dx, y, { steps: 30 });
  await page.mouse.up();
}

test.describe("Video vertical", () => {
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

  test("vertical 1 · la práctica", async ({ page }) => {
    test.setTimeout(420_000);
    const m = marker();
    let served: Served | null = null;
    page.on("response", async (r: Response) => {
      if (r.url().includes("/next-exercise") && r.ok()) served = (await r.json()) as Served;
    });

    await login(page);
    await toHome(page);
    await pause(page, 800);

    // Escena 2: elige lo que le gusta (toca Fútbol).
    await page.getByRole("button", { name: "Cambiar mis intereses" }).click();
    await page.getByRole("heading", { name: "¿Qué te gusta más?" }).waitFor();
    m.mark("intereses");
    await pause(page, 2000);
    await page.getByRole("button", { name: /Fútbol/ }).click();
    m.mark("toca_futbol");
    await pause(page, 2000);
    await page.getByRole("button", { name: "¡Listo!" }).click();
    await toHome(page);

    await page.getByRole("button", { name: "¡A practicar!" }).click();
    await page.getByRole("heading", { name: "Mapa de aprendizaje" }).waitFor();
    const fractions = page.getByRole("button", { name: /^Fracciones —/ });
    await fractions.scrollIntoViewIfNeeded();
    await fractions.click();

    const checkIn = page.getByRole("heading", { name: "¡Hola! Antes de empezar…" });
    const prePause = page.getByRole("heading", { name: "Antes de empezar", exact: true });
    await Promise.race([checkIn.waitFor(), prePause.waitFor()]);
    if (await checkIn.isVisible()) {
      await page.getByRole("button", { name: "Saltar" }).or(page.getByRole("button", { name: /Ahora no/ })).first().click();
    }

    // Escena 3: respiración (termina sola).
    await prePause.waitFor();
    await pause(page, 1000);
    await page.getByRole("button", { name: "Respiración" }).click();
    m.mark("respiracion");

    // Escena 4: la posesión del balón; elige «Mi equipo».
    await page.locator(".option-btn").first().waitFor({ timeout: 90_000 });
    if (!served!.prompt.includes("pelota 1/4")) throw new Error(`Primera pregunta inesperada: ${served!.prompt}. Corre demo:tomas -- --guion-vertical.`);
    m.mark("pregunta");
    await pause(page, 6000);
    await page.locator(".option-btn", { hasText: "Mi equipo" }).click();
    m.mark("error");
    const continueBtn = page.getByRole("button", { name: "Continuar" });
    await continueBtn.waitFor();
    await page.locator(".feedback-card").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "smooth" }));
    await pause(page, 6500);
    // Escena 5: la regla, con la cancha partida en 2 y en 4.
    await page.locator(".parts-figure").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "smooth" }));
    m.mark("regla");
    await pause(page, 11000);
    m.mark("regla_fin");
    // El material 3D se habilita recién ahora: así es la segunda pregunta (ver prepareVerticalBank).
    await db.query(`UPDATE "Exercise" SET retired = false WHERE prompt LIKE '%las dos piezas sobre él%'`);
    await continueBtn.click();

    // Escena 6: material 3D.
    await page.locator(".f3d-stage").waitFor({ timeout: 60_000 });
    await pause(page, 1500);
    m.mark("tres_d");
    await page.locator(".f3d-stage").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "smooth" }));
    await pause(page, 1500);
    await pause(page, 1500);
    await rotate(page, 160);
    await pause(page, 1500);
    await dragPiece(page, "1/2");
    await dragPiece(page, "1/4");
    m.mark("piezas_puestas");
    await pause(page, 1500);
    await rotate(page, -220);
    await pause(page, 2000);
    await page.getByRole("button", { name: "Ver como cubo" }).click();
    await pause(page, 1500);
    await rotate(page, 180);
    await pause(page, 2500);
    m.mark("tres_d_fin");
    await page.evaluate(() => {
      const opts = document.querySelectorAll(".option-btn");
      opts[opts.length - 1]?.scrollIntoView({ block: "end", behavior: "smooth" });
    });
    await pause(page, 1500);
    await page.locator(".option-btn").nth(await correctIndex(served!)).click();
    m.mark("acierta");
    await continueBtn.waitFor();
    await page.locator(".feedback-card").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "smooth" }));
    await pause(page, 9000);
    m.mark("acierta_fin");
    await continueBtn.click();

    // Resto de la práctica: responde bien; a mitad, pausa de movimiento.
    const done = page.getByRole("heading", { name: "¡Práctica terminada!" });
    const movement = page.getByRole("button", { name: "Movimiento" });
    for (let i = 0; i < 10; i++) {
      const option = page.locator(".option-btn:not([disabled])");
      await Promise.race([done.waitFor(), movement.waitFor(), option.first().waitFor({ timeout: 90_000 })]);
      if (await done.isVisible()) break;
      if (await movement.isVisible()) {
        await pause(page, 800);
        await movement.click();
        m.mark("movimiento");
        await pause(page, 9000);
        m.mark("movimiento_fin");
        await page.getByRole("button", { name: "Listo" }).click();
        continue;
      }
      await pause(page, 1200);
      await option.nth(await correctIndex(served!)).click();
      await continueBtn.waitFor();
      await pause(page, 1200);
      await continueBtn.click();
    }
    await done.waitFor();
    // Escena 7: resultado.
    m.mark("resultado");
    await pause(page, 3000);
    await slowScroll(page, 3, 240, 900);
    await pause(page, 1500);
    m.mark("fin");
    m.save();
  });

  test("vertical 2 · la familia", async ({ page }) => {
    const m = marker();
    await login(page);
    await toHome(page);
    await page.getByRole("button", { name: /Para la familia/ }).click();
    await page.getByRole("heading", { name: /La semana de/ }).waitFor();
    m.mark("semana");
    await pause(page, 1500);
    // Escena 8: el juego para la casa de Fracciones, con la marraqueta.
    const topic = page.locator(".dash-topic", { hasText: "Fracciones" }).first();
    await topic.evaluate((el) => el.scrollIntoView({ block: "start", behavior: "smooth" }));
    m.mark("tema");
    await pause(page, 2000);
    await topic.locator("summary").click();
    m.mark("juego");
    await pause(page, 1000);
    await topic.locator(".dash-topic-game").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "smooth" }));
    await pause(page, 7000);
    m.mark("fin");
    m.save();
  });
});
