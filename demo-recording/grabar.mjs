// Recorre Eureka con el perfil ficticio «Tomás» (4° básico) y graba cada escena del video de
// postulación como su propio MP4 vertical 1080×1920 a 30 fps, sin audio. No es una prueba ni toca el
// código de la app: maneja la app real (cliente + servidor) contra la base de demo aislada.
//
// Antes de correrlo (ver README.md): sembrar a Tomás con `--guion-vertical` y levantar servidor y
// cliente contra la base de demo. Luego:
//
//   DEMO_DATABASE_URL=postgres://… BASE_URL=http://localhost:5310 node demo-recording/grabar.mjs
//
// Lo que la app muestra lo decide el servidor real; el script solo elige qué tocar. Para que cada
// escena calce con el guion, sin cambiar la app, se fijan dos cosas: Math.random solo mientras se abre
// cada pausa (sale la respiración de abeja y el movimiento con saltos) y, en la base de demo, el
// material 3D se habilita después de la primera respuesta (ver server/prisma/demo/tomas-demo.ts).
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SceneRecorder, concatClips } from "./lib/recorder.mjs";
import { touchOverlayScript, tap, wait, scrollTo, scrollToEl, drift, drag } from "./lib/human.mjs";

const here = new URL(".", import.meta.url).pathname;
const { chromium } = createRequire(join(here, "../e2e/package.json"))("@playwright/test");
const pg = createRequire(join(here, "../server/package.json"))("pg");

const BASE_URL = process.env.BASE_URL ?? "http://localhost:5310";
const OUT = process.env.OUT_DIR ?? join(here, "clips");
const EMAIL = "demo.tomas@example.test";
const PASSWORD = "demo-tomas-1234";
if (!process.env.DEMO_DATABASE_URL) throw new Error("Falta DEMO_DATABASE_URL (la base de demo aislada, nunca la de desarrollo).");
if (process.env.DEMO_DATABASE_URL.includes(":51214/")) throw new Error("Esa es la base de desarrollo: usa la de demo.");
const db = new pg.Pool({ connectionString: process.env.DEMO_DATABASE_URL, max: 1 });

const ORDER = ["01_intereses", "02_mascota", "03_respiracion", "04_saltar", "05_error", "06_fracciones", "07_estrella", "08_panel"];
const notes = [];

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome", headless: process.env.HEADED ? false : true });
const context = await browser.newContext({
  baseURL: BASE_URL,
  viewport: { width: 360, height: 640 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  locale: "es-CL",
});
await context.addInitScript(touchOverlayScript);
const page = await context.newPage();
page.setDefaultTimeout(60_000);
const rec = new SceneRecorder(page, OUT);
await rec.init();

// Lo que sirvió y respondió el servidor, para elegir qué tocar.
let served = null;
let lastAttempt = null;
page.on("response", async (r) => {
  if (!r.ok()) return;
  const url = r.url();
  if (url.includes("/next-exercise")) served = await r.json().catch(() => null);
  else if (/\/(attempts|spot-error-attempts|find-step-attempts)$/.test(url) && r.request().method() === "POST") lastAttempt = await r.json().catch(() => null);
});

async function correctIndex(ex) {
  if (ex.mode === "find_step") return ex.lines.length - 1;
  if (ex.mode === "spot_error") {
    const { rows } = await db.query(`SELECT e.code FROM "ExerciseOption" o JOIN "ErrorType" e ON e.id = o."errorTypeId" WHERE o.id = $1`, [ex.wrongOptionId]);
    return ex.explanationOptions.indexOf(rows[0].code);
  }
  const { rows } = await db.query(`SELECT id FROM "ExerciseOption" WHERE "exerciseId" = $1 AND "isCorrect"`, [ex.id]);
  return ex.options.findIndex((o) => o.id === rows[0].id);
}

/** Toca `locator` con Math.random fijo en `value` hasta que aparece `appeared` (elige qué pausa sale). */
async function tapWithRandom(locator, value, appeared) {
  await page.evaluate((v) => {
    window.__rnd = window.__rnd ?? Math.random;
    Math.random = () => v;
  }, value);
  await tap(page, locator);
  await appeared.waitFor();
  await page.evaluate(() => (Math.random = window.__rnd));
}

const btn = (name, exact = false) => page.getByRole("button", { name, exact });
const home = btn("¡A practicar!");
const continueBtn = btn("Continuar");
const optionBtns = page.locator(".option-btn");

async function toHome() {
  const back = btn("← Inicio");
  await Promise.race([home.waitFor(), back.waitFor()]);
  if (await back.isVisible().catch(() => false)) await back.click();
  await home.waitFor();
}

// ── Entrada (no se graba) ────────────────────────────────────────────────────────────────────────
await page.goto("/");
await page.getByLabel("Correo electrónico").fill(EMAIL);
await page.getByLabel("Contraseña").fill(PASSWORD);
await btn("Iniciar sesión").click();
await toHome();

// ── 01 · Intereses ───────────────────────────────────────────────────────────────────────────────
console.log("01 · intereses");
await btn("Cambiar mis intereses").click();
await page.getByRole("heading", { name: "¿Qué te gusta más?" }).waitFor();
// Parte en blanco, para que en cámara marque los dos.
for (const card of await page.locator(".choice-card.selected").all()) await card.click();
await scrollTo(page, 0, 10);
await wait(page, 400);
await rec.start("01_intereses");
await wait(page, 500);
await tap(page, btn(/Fútbol/));
await wait(page, 900);
await tap(page, btn(/Dinosaurios/));
await wait(page, 700);
await tap(page, btn("¡Listo!"));
await home.waitFor();
await wait(page, 1300);
await rec.stop();

// ── 02 · Mascota y perfil ────────────────────────────────────────────────────────────────────────
console.log("02 · mascota");
await btn(/Cambiar mi mascota/).click();
const cards = page.locator(".choice-card");
await cards.first().waitFor();
await scrollTo(page, 0, 10);
await wait(page, 300);
await rec.start("02_mascota");
await wait(page, 500);
const count = await cards.count();
const mine = Math.max(0, await cards.evaluateAll((els) => els.findIndex((e) => e.classList.contains("selected"))));
// Recorre las otras opciones y vuelve a la suya (el zorro «Rayo»).
for (let i = 0; i < count; i++) if (i !== mine) await tap(page, cards.nth(i), { look: 1200 });
await tap(page, cards.nth(mine));
await wait(page, 600);
await tap(page, btn("¡Listo, empezar!"));
await home.waitFor();
// Su perfil: nombre, rango y estrellas.
await wait(page, 1200);
await drift(page, 70, 1500);
await wait(page, 600);
await scrollTo(page, 0, 700);
await tap(page, home);
await page.getByRole("heading", { name: "Mapa de aprendizaje" }).waitFor();
await wait(page, 1300);
await rec.stop();

// ── Al tema (no se graba) ────────────────────────────────────────────────────────────────────────
const fractions = btn(/^Fracciones —/);
await fractions.scrollIntoViewIfNeeded();
await fractions.click();
const checkIn = page.getByRole("heading", { name: "¡Hola! Antes de empezar…" });
const prePause = page.getByRole("heading", { name: "Antes de empezar", exact: true });
await Promise.race([checkIn.waitFor(), prePause.waitFor()]);
if (await checkIn.isVisible()) await btn("Saltar").first().click();
await prePause.waitFor();
await wait(page, 500);

// ── 03 · Respiración de abeja (un ciclo completo: inhala 4 s, exhala zumbando 8 s) ───────────────
console.log("03 · respiración");
await rec.start("03_respiracion");
await wait(page, 400);
const bee = page.getByRole("heading", { name: /Respiración de abeja/ });
await tapWithRandom(btn("Respiración", true), 0.9, bee); // la 5.ª de 5: abeja
await page.locator(".pause-body").waitFor({ state: "hidden", timeout: 30_000 });
await wait(page, 300);
await rec.stop();

// ── 05 · El error: «Mi equipo» en la posesión del balón ──────────────────────────────────────────
console.log("05 · error");
await optionBtns.first().waitFor({ timeout: 90_000 });
if (!served?.prompt?.includes("pelota 1/4")) throw new Error(`Primera pregunta inesperada: «${served?.prompt}». Vuelve a sembrar con --guion-vertical.`);
await wait(page, 1900); // deja pasar la celebración de la pausa
await scrollTo(page, 0, 10);
await rec.start("05_error");
await wait(page, 800);
// Lee el problema: baja despacio hasta las alternativas.
await scrollToEl(page, optionBtns.last(), "end", 2200);
await tap(page, page.locator(".option-btn", { hasText: "Mi equipo" }));
await continueBtn.waitFor();
await wait(page, 600);
await scrollToEl(page, page.locator(".feedback-card"), "start", 1400);
await wait(page, 1500);
await drift(page, 120, 2400);
// El paso a paso con su error marcado y la regla (la cancha partida en 2 y en 4).
const steps = page.locator(".parts-figure");
if (await steps.count()) {
  await scrollToEl(page, steps.first(), "center", 1800);
  await wait(page, 1500);
  await drift(page, 140, 3000);
  await wait(page, 1200);
} else notes.push("05: no apareció el paso a paso (.parts-figure) tras la respuesta.");
await scrollToEl(page, continueBtn, "end", 1200);
await wait(page, 500);
await rec.stop();

// El material 3D se habilita recién ahora: así es la segunda pregunta (ver prepareVerticalBank).
await db.query(`UPDATE "Exercise" SET retired = false WHERE prompt LIKE '%las dos piezas sobre él%'`);

// ── 06 · Fracciones con material 3D ──────────────────────────────────────────────────────────────
console.log("06 · fracciones 3D");
await tap(page, continueBtn);
const stage = page.locator(".f3d-stage");
const flat = page.locator(".f3d-flat");
await Promise.race([stage.waitFor({ timeout: 60_000 }), flat.waitFor({ timeout: 60_000 })]);
const webgl = await stage.isVisible().catch(() => false);
if (!webgl) notes.push("06: el navegador de grabación no tuvo WebGL; se grabó la vista plana del material.");
await scrollTo(page, 0, 10);
await wait(page, 600);
await rec.start("06_fracciones");
await wait(page, 900);
await scrollToEl(page, webgl ? stage : flat, "center", 1500);
const rotate = async (dx) => {
  const b = await stage.boundingBox();
  const y = b.y + b.height * 0.18;
  await drag(page, { x: b.x + b.width * 0.5 - dx / 2, y }, { x: b.x + b.width * 0.5 + dx / 2, y }, 36);
};
const putPiece = async (label) => {
  const put = btn(`Poner ${label} sobre el entero`);
  if (webgl) {
    const b = await stage.boundingBox();
    const tagEl = page.locator(".f3d-label", { hasText: label });
    if (await tagEl.count()) {
      const t = await tagEl.first().boundingBox();
      await wait(page, 1200);
      await drag(page, { x: t.x + t.width / 2, y: t.y + t.height + 14 }, { x: b.x + b.width / 2, y: b.y + b.height * 0.55 }, 34);
      await wait(page, 900);
    }
  }
  // Si el arrastre no la dejó sobre el entero (o no hay 3D), el botón hace lo mismo.
  if (await put.isVisible().catch(() => false)) {
    await tap(page, put);
    await wait(page, 800);
  }
};
if (webgl) {
  await wait(page, 1000);
  await rotate(160);
  await wait(page, 1000);
}
await putPiece("1/2");
await putPiece("1/4");
await scrollToEl(page, webgl ? stage : flat, "center", 900);
if (webgl) {
  await wait(page, 1000);
  await rotate(-220); // girar el entero con las piezas encima
  await wait(page, 1200);
  await tap(page, btn("Ver como cubo"));
  await scrollToEl(page, stage, "center", 700);
  await wait(page, 1000);
  await rotate(180);
  await wait(page, 1200);
  await tap(page, btn("↻ Girar"));
  await wait(page, 1500);
}
await scrollToEl(page, optionBtns.last(), "end", 1600);
const idx = await correctIndex(served);
await tap(page, optionBtns.nth(idx));
await continueBtn.waitFor();
await wait(page, 700);
await scrollToEl(page, page.locator(".feedback-card"), "center", 1200);
await wait(page, 1600);
await drift(page, 100, 1800);
await wait(page, 700);
await rec.stop();

// ── 07 · Estrella y 04 · Saltar: el resto de la práctica ─────────────────────────────────────────
// Responde bien; graba cada respuesta y se queda con la que da la estrella de racha (3 seguidas). A
// mitad de la práctica, la app ofrece la pausa de movimiento: se graba como 04_saltar.
console.log("07 · estrella / 04 · saltar");
const done = page.getByRole("heading", { name: "¡Práctica terminada!" });
const movement = btn("Movimiento", true);
let gotStar = false;
let gotJump = false;
await tap(page, continueBtn, { look: 600 });
for (let i = 0; i < 14; i++) {
  await Promise.race([done.waitFor(), movement.waitFor(), page.locator(".option-btn:not([disabled])").first().waitFor({ timeout: 90_000 })]);
  if (await done.isVisible()) break;
  if (await movement.isVisible()) {
    await scrollTo(page, 0, 10);
    await wait(page, 300);
    await rec.start("04_saltar");
    await wait(page, 500);
    // Entre los movimientos de 4° básico, el 1.° es «Elige la tabla del 3 o del 4… dando un salto con cada uno».
    const instruction = page.locator(".movement-instruction");
    await tapWithRandom(movement, 0.01, instruction);
    const text = await instruction.innerText();
    if (!/salt/i.test(text)) notes.push(`04: la pausa de movimiento no pidió saltar: «${text}».`);
    // La mascota salta arriba; la instrucción queda abajo: se muestra una, la otra y vuelve.
    await scrollTo(page, 0, 600);
    await wait(page, 1900);
    await scrollToEl(page, instruction, "center", 1300);
    await wait(page, 1900);
    await scrollTo(page, 0, 1300);
    await wait(page, 1600);
    await tap(page, btn("Listo", true));
    await wait(page, 1900); // estrella por completar la pausa
    await rec.stop();
    gotJump = true;
    continue;
  }
  await scrollTo(page, 0, 10);
  const recording = !gotStar;
  if (recording) {
    await rec.start("07_estrella");
    await wait(page, 500);
  }
  await scrollToEl(page, optionBtns.last(), "end", 1200);
  lastAttempt = null;
  await tap(page, optionBtns.nth(await correctIndex(served)));
  await continueBtn.waitFor();
  const bonus = lastAttempt?.bonusStarAwarded === true;
  if (recording) {
    await wait(page, 600);
    if (bonus) {
      await wait(page, 1400);
      await scrollToEl(page, page.locator(".bonus-star-badge, .feedback-card").first(), "center", 900);
      await wait(page, 1500);
      await rec.stop();
      gotStar = true;
    } else await rec.stop({ discard: true });
  }
  await tap(page, continueBtn, { look: 700 });
}
await done.waitFor({ timeout: 90_000 });
if (!gotStar) {
  // Respaldo: el cierre de la práctica con las estrellas ganadas.
  notes.push("07: no hubo estrella de racha; se grabó el cierre «¡Práctica terminada!» con sus estrellas.");
  await rec.start("07_estrella");
  await wait(page, 1500);
  await drift(page, 150, 2000);
  await wait(page, 1200);
  await rec.stop();
}
if (!gotJump) notes.push("04: la práctica terminó sin ofrecer la pausa de movimiento.");
const skip = btn("Saltar");
if (await skip.isVisible().catch(() => false)) await skip.first().click();
await btn("Volver al inicio").click();
await toHome();

// ── 08 · Panel familiar ──────────────────────────────────────────────────────────────────────────
console.log("08 · panel");
await btn(/Para la familia/).click();
await page.getByRole("heading", { name: /La semana de/ }).waitFor();
await scrollTo(page, 0, 10);
await wait(page, 800);
await rec.start("08_panel");
await wait(page, 1500);
const total = await page.evaluate(() => document.scrollingElement.scrollHeight - innerHeight);
// Baja despacio hasta el avance por tema; se detiene en «Se sintió» y abre el juego de Fracciones.
const topics = page.locator(".dash-topics");
const topicsTop = (await topics.boundingBox()).y + (await page.evaluate(() => scrollY));
let y = 0;
while (y + 260 < topicsTop) {
  y += 260;
  await scrollTo(page, y, 1500);
  await wait(page, 500);
}
const fracTopic = page.locator(".dash-topic", { hasText: "Fracciones" }).first();
await scrollToEl(page, fracTopic, "center", 1400);
await wait(page, 1500);
const felt = fracTopic.locator(".dash-topic-meta");
if (await felt.count()) {
  await felt.evaluate((el) => {
    el.style.transition = "background .4s";
    el.style.background = "rgba(245,180,0,.18)";
    el.style.borderRadius = "8px";
  });
  await wait(page, 1800);
  await felt.evaluate((el) => (el.style.background = ""));
} else notes.push("08: el tema Fracciones no mostró «Se sintió».");
await tap(page, fracTopic.locator("summary"));
await wait(page, 900);
await scrollToEl(page, fracTopic.locator(".dash-topic-game"), "start", 1500);
await wait(page, 1500);
await drift(page, 160, 2600);
await wait(page, 1200);
await drift(page, 160, 2600);
await wait(page, 1000);
// El resto del panel, hasta abajo.
const sy = await page.evaluate(() => scrollY);
const left = (await page.evaluate(() => document.scrollingElement.scrollHeight - innerHeight)) - sy;
for (let k = 0; k < Math.ceil(left / 300); k++) {
  await drift(page, 300, 1500);
  await wait(page, 450);
}
await wait(page, 1200);
await rec.stop();
void total;

// ── Unión y resumen ──────────────────────────────────────────────────────────────────────────────
const ready = ORDER.filter((s) => rec.durations[s] !== undefined);
concatClips(ready.map((s) => join(OUT, `${s}.mp4`)), join(OUT, "demo_completo.mp4"), OUT);
const summary = { duraciones_s: Object.fromEntries(ready.map((s) => [s, rec.durations[s]])), faltan: ORDER.filter((s) => !ready.includes(s)), notas: notes };
writeFileSync(join(OUT, "resumen.json"), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
await db.end();
await browser.close();
