import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { setupFamilyAccess } from "../tests/helpers/family.js";
import { test, expect, type Page } from "@playwright/test";

// Recorrido visual por los cinco temas del MVP: registro, diagnóstico, mapa y
// tres preguntas por tema, con una captura por paso y el registro de desbordes
// y errores de consola. No forma parte de `npx playwright test` (testDir es
// ./tests); se corre a propósito:
//   npx playwright test -c tour/tour.config.ts --project=mobile
// Las capturas van a TOUR_DIR (por defecto test-results/recorrido/<proyecto>).
test.setTimeout(900_000);

const OPT = ".option-btn:not([disabled]), .balloon:not([disabled]), .maze-sign:not([disabled])";

async function overflow(page: Page, tag: string, log: string[]) {
  const w = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (w > 1) log.push(`OVERFLOW ${tag}: ${w}px`);
}

test("recorrido por temas", async ({ page }, info) => {
  const dev = info.project.name;
  const dir = join(process.env.TOUR_DIR ?? join("test-results", "recorrido"), dev);
  mkdirSync(dir, { recursive: true });
  const log: string[] = [];
  const errs: string[] = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errs.push(m.text());
  });
  const shot = async (n: string) => {
    await overflow(page, n, log);
    await page.screenshot({ path: `${dir}/${n}.png`, fullPage: true });
  };

  await page.goto("/");
  await shot("01-ingreso");
  await page.getByRole("button", { name: "¿No tienes cuenta? Regístrate" }).click();
  await page.getByLabel("Correo electrónico").fill(`tour.${dev}.${Date.now()}@example.test`);
  await page.getByLabel("Contraseña").fill("clave-de-prueba-e2e-1234");
  await page.getByRole("button", { name: "Crear cuenta" }).click();
  await page.getByRole("checkbox", { name: /doy mi consentimiento/ }).check();
  await shot("02-consentimiento");
  await page.getByRole("button", { name: "Continuar" }).click();
  await setupFamilyAccess(page);
  await page.getByLabel("Nombre").fill("Sofía");
  await page.getByRole("button", { name: "6° básico" }).click();
  await shot("03-perfil");
  await page.getByRole("button", { name: "Continuar" }).click();
  await shot("04-compañero");
  await page.getByRole("button", { name: /Zorro/ }).click();
  await page.getByRole("button", { name: "¡Listo, empezar!" }).click();
  await shot("05-intereses");
  await page.getByRole("button", { name: /Animales/ }).click();
  await page.getByRole("button", { name: "¡Listo!" }).click();
  await page.getByRole("heading", { name: "Antes de empezar" }).waitFor();
  await shot("06-respiracion");
  await page.getByRole("button", { name: "Empezar ahora" }).click();
  await page.getByRole("button", { name: "Empezar" }).click();

  const done = page.getByRole("heading", { name: "¡Mapa descubierto!" });
  for (let i = 0; i < 25; i++) {
    const camp = page.getByRole("button", { name: "Seguir caminando" });
    const o = await Promise.race([
      done.waitFor().then(() => "d"),
      page.locator(OPT).first().waitFor().then(() => "o"),
      camp.waitFor().then(() => "c"),
    ]);
    if (o === "d") break;
    if (i === 0) await shot("07-diagnostico");
    if (o === "c") {
      await camp.click();
      continue;
    }
    await page.locator(OPT).first().click();
  }
  await shot("08-diagnostico-fin");
  await page.getByRole("button", { name: "Vamos a practicar" }).click();
  await page.getByRole("heading", { name: "Mapa de aprendizaje" }).waitFor();
  await shot("09-mapa");

  const topics = page.locator("main .skill-topic");
  const map = page.getByRole("heading", { name: "Mapa de aprendizaje" });
  const n = await topics.count();
  for (let t = 0; t < n; t++) {
    const topic = page.locator("main .skill-topic").nth(t);
    const name = (await topic.locator("h2, h3").first().innerText()).trim();
    const node = topic.locator(".skill-node:not([disabled])").first();
    if (!(await node.count())) {
      log.push(`SIN NODO ABIERTO: ${name}`);
      continue;
    }
    await node.click();
    // Al abrir un tema puede salir primero la pausa («¿Hacemos una pausa corta
    // antes de empezar?») y después la carita del ánimo; a veces la pausa ya
    // está hecha y la carita no vuelve. Se esperan las tres salidas posibles.
    const hola = page.getByRole("heading", { name: "¡Hola! Antes de empezar…" });
    const pausa = page.getByRole("heading", { name: "Antes de empezar", exact: true });
    const salio = await Promise.race([
      hola.waitFor().then(() => "h"),
      pausa.waitFor().then(() => "p"),
      page.locator(OPT).first().waitFor().then(() => "q"),
    ]);
    if (t === 0) await shot("10-carita");
    if (salio === "p") {
      await page.getByRole("button", { name: "Empezar ahora" }).click();
      const carita = await hola.waitFor({ timeout: 8000 }).then(() => true).catch(() => false);
      if (carita) {
        await page.getByRole("button", { name: "Saltar" }).click();
        await page.getByRole("button", { name: "Empezar ahora" }).click();
      }
    } else if (salio === "h") {
      await page.getByRole("button", { name: "Saltar" }).click();
      await page.getByRole("button", { name: "Empezar ahora" }).click();
    }
    const pre = `${11 + t}-${name.replace(/[^\p{L}\d]+/gu, "_")}`;
    for (let q = 0; q < 3; q++) {
      const pause = page.getByRole("button", { name: "Prefiero seguir" });
      const spot = page.getByText("Tu amigo resolvió este problema:");
      const o = await Promise.race([
        page.locator(OPT).first().waitFor().then(() => "o"),
        pause.waitFor().then(() => "p"),
        spot.waitFor().then(() => "s"),
      ]);
      if (o === "p") {
        await pause.click();
        q--;
        continue;
      }
      if (o === "s") {
        await page.locator(".form .option-btn").first().click({ force: true });
      } else {
        await shot(`${pre}-p${q + 1}`);
        // Las opciones tienen un movimiento suave continuo: sin `force` el clic
        // espera a que se detengan y nunca lo hace.
        await page.locator(OPT).last().click({ force: true });
      }
      await page.getByRole("button", { name: "Continuar" }).waitFor();
      await shot(`${pre}-p${q + 1}-respuesta`);
      await page.getByRole("button", { name: "Continuar" }).click();
    }
    await page.goto("/");
    // El niño vuelve al mapa directamente; el botón de practicar solo aparece
    // en la pantalla de inicio, así que se usa únicamente si el mapa no está.
    try {
      await map.waitFor({ timeout: 8000 });
    } catch {
      await page.getByRole("button", { name: /practicar|Mapa/i }).first().click();
      await map.waitFor();
    }
  }

  log.push(...errs.map((e) => "ERROR " + e));
  writeFileSync(`${dir}/notas.txt`, log.join("\n") + "\n");
  console.log("NOTAS", dev, log.join(" | "));
});
