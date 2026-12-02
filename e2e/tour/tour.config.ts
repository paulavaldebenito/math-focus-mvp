import { defineConfig, devices } from "@playwright/test";
import base from "../playwright.config";

// Configuración del recorrido visual por los cinco temas (tour/tour.spec.ts).
// Reutiliza los servidores del config base y agrega un proyecto por formato:
//   npx playwright test -c tour/tour.config.ts --project=mobile
//   npx playwright test -c tour/tour.config.ts --project=desktop
// Con TOUR_DIR se elige dónde caen las capturas (por defecto test-results/recorrido).
// El proyecto móvil usa opciones explícitas en vez de un dispositivo de Playwright:
// los iPhone de `devices` piden WebKit, que no está instalado en este ambiente.
export default defineConfig({
  ...base,
  testDir: "./tour",
  // Carpeta propia: Playwright vacía outputDir en cada corrida, y la de por
  // omisión (test-results/) guarda las tomas de los videos.
  outputDir: "./test-results-tour",
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  // Sin estos topes, un clic que no encuentra su botón queda esperando para
  // siempre y el recorrido se detiene sin decir dónde.
  use: { ...base.use, actionTimeout: 20_000, navigationTimeout: 30_000 },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } },
    },
    {
      name: "mobile",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 3,
      },
    },
  ],
});
