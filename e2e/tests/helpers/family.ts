import { expect, type Page } from "@playwright/test";

/** PIN familiar de prueba (pedido de la dueña del producto, 2026-11-30). Solo para pruebas. */
export const TEST_FAMILY_PIN = "1928";
/** Código gratuito sin tope de canjes cargado por el seed: se puede repetir sin agotar nada. */
const TEST_PROMO_CODE = "aprendeconEureka";
const API_URL = `http://localhost:${process.env.E2E_SERVER_PORT ?? 4100}`;

/**
 * Hace lo mismo que un papá real antes de pasarle el dispositivo al niño: crea el PIN familiar
 * y activa el plan Familia con un código. Va antes de guardar el perfil, así la app salta sus
 * pantallas de PIN y plan. Si el inicio vuelve a cambiar, se corrige solo aquí.
 * Falla en el paso exacto que no resulte, en vez de seguir con datos vacíos.
 */
export async function setupFamilyAccess(page: Page, password = "clave-de-prueba-e2e-1234"): Promise<void> {
  const api = page.context().request;
  const steps: Array<[string, () => ReturnType<typeof api.put>]> = [
    ["crear PIN", () => api.put(`${API_URL}/api/family/pin`, { data: { pin: TEST_FAMILY_PIN, password } })],
    ["desbloquear", () => api.post(`${API_URL}/api/family/unlock`, { data: { pin: TEST_FAMILY_PIN } })],
    ["activar plan", () => api.post(`${API_URL}/api/family/billing/code`, { data: { code: TEST_PROMO_CODE } })],
  ];
  for (const [name, run] of steps) {
    const res = await run();
    expect(res.ok(), `${name}: ${res.status()} ${await res.text()}`).toBeTruthy();
  }
}
