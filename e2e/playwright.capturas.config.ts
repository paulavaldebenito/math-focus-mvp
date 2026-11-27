import { defineConfig } from "@playwright/test";
import base from "./playwright.config.js";

/**
 * Capturas fijas para la postulación (specs/026): ver demo/capturas-tipos-error.spec.ts.
 * Celular de 390 px a resolución doble (las capturas sí respetan deviceScaleFactor; los videos no).
 */
export default defineConfig({
  ...base,
  testDir: "./demo",
  testMatch: /capturas-.*\.spec\.ts/,
  // Carpeta propia: Playwright vacía outputDir en cada corrida, y la de por omisión (test-results/)
  // guarda las tomas de los videos (montar.py y montar-vertical.py las leen de ahí).
  outputDir: "./test-results-capturas",
  workers: 1,
  retries: 0,
  use: { ...base.use, channel: process.env.PW_CHANNEL, video: "off" },
  projects: [
    {
      name: "celular-capturas",
      use: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    },
  ],
});
