import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FamilyEmailPanel } from "./FamilyEmailPanel.js";

const mocks = vi.hoisted(() => ({
  getNotificationPrefs: vi.fn(),
  updateNotificationPrefs: vi.fn(),
  subscribePush: vi.fn(),
  unsubscribePush: vi.fn(),
  testPush: vi.fn(),
}));
vi.mock("../api/endpoints.js", () => mocks);
const push = vi.hoisted(() => ({
  pushSupported: vi.fn(() => true),
  iosNeedsInstall: vi.fn(() => false),
  currentSubscription: vi.fn(async () => null),
  subscribeThisDevice: vi.fn(),
}));
vi.mock("../lib/push.js", () => push);

const base = { email: "familia@example.test", notifyDailyProgress: false, notifyInactivity: false, notifyByEmail: true, pushDevices: 0, provider: "archivo" };

describe("FamilyEmailPanel (specs/031 y 032)", () => {
  beforeEach(() => vi.clearAllMocks());

  it("los avisos empiezan apagados, se activan y cada uno tiene su ejemplo", async () => {
    mocks.getNotificationPrefs.mockResolvedValue({ ...base, pushPublicKey: "clave" });
    mocks.updateNotificationPrefs.mockResolvedValue({ ...base, notifyDailyProgress: true, pushPublicKey: "clave" });
    render(<FamilyEmailPanel childId="c1" lang="es" />);
    const daily = await screen.findByRole("switch", { name: /Avance del día/ });
    expect(daily).not.toBeChecked();
    await userEvent.setup().click(daily);
    expect(mocks.updateNotificationPrefs).toHaveBeenCalledWith({ notifyDailyProgress: true });
    expect(await screen.findByRole("switch", { name: /Avance del día/ })).toBeChecked();
    const previews = screen.getAllByRole("link", { name: "Ver ejemplo" });
    expect(previews[0]).toHaveAttribute("href", expect.stringContaining("preview?childId=c1&kind=progreso_diario"));
    expect(previews[1]).toHaveAttribute("href", expect.stringContaining("kind=sin_practicar"));
  });

  it("activa los avisos en este celular con permiso del teléfono y permite mandar uno de prueba", async () => {
    mocks.getNotificationPrefs.mockResolvedValue({ ...base, pushPublicKey: "clave" });
    push.subscribeThisDevice.mockResolvedValue({ result: "ok", subscription: { endpoint: "https://push.example/abc", keys: { p256dh: "p", auth: "a" } } });
    mocks.subscribePush.mockResolvedValue({ ...base, pushDevices: 1, pushPublicKey: "clave" });
    mocks.testPush.mockResolvedValue({ delivered: 1 });
    render(<FamilyEmailPanel childId="c1" lang="es" />);
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "Activar avisos en este celular" }));
    expect(push.subscribeThisDevice).toHaveBeenCalledWith("clave");
    expect(mocks.subscribePush).toHaveBeenCalledWith(expect.objectContaining({ endpoint: "https://push.example/abc" }));
    expect(await screen.findByText(/Activados en este celular/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Enviar un aviso de prueba" }));
    expect(await screen.findByText(/revisa las notificaciones del celular/)).toBeInTheDocument();
  });

  it("si el teléfono no da permiso, lo explica sin activar nada", async () => {
    mocks.getNotificationPrefs.mockResolvedValue({ ...base, pushPublicKey: "clave" });
    push.subscribeThisDevice.mockResolvedValue({ result: "denied" });
    render(<FamilyEmailPanel childId="c1" lang="es" />);
    await userEvent.setup().click(await screen.findByRole("button", { name: "Activar avisos en este celular" }));
    expect(await screen.findByText(/no dio permiso/)).toBeInTheDocument();
    expect(mocks.subscribePush).not.toHaveBeenCalled();
  });

  it("en iPhone sin instalar explica cómo agregar Eureka a la pantalla de inicio", async () => {
    mocks.getNotificationPrefs.mockResolvedValue({ ...base, pushPublicKey: "clave" });
    push.iosNeedsInstall.mockReturnValue(true);
    render(<FamilyEmailPanel childId="c1" lang="es" />);
    expect(await screen.findByText(/Agregar a inicio/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Activar avisos en este celular" })).toBeNull();
    push.iosNeedsInstall.mockReturnValue(false);
  });

  it("sin claves en el servidor, avisa que el celular se activará al publicar", async () => {
    mocks.getNotificationPrefs.mockResolvedValue({ ...base, pushPublicKey: null });
    render(<FamilyEmailPanel childId="c1" lang="es" />);
    expect(await screen.findByText(/cuando la app esté publicada/)).toBeInTheDocument();
  });
});
