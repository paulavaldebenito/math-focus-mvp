import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PlanPanel } from "./PlanPanel.js";
import { ApiError } from "../api/client.js";

const mocks = vi.hoisted(() => ({ getBilling: vi.fn(), startCheckout: vi.fn(), redeemCode: vi.fn(), cancelSubscription: vi.fn() }));
vi.mock("../api/endpoints.js", () => mocks);

const free = { plan: "gratis", subscription: null, prices: { mensual: 10000, anual: 96000 }, provider: "simulado" };

describe("PlanPanel (specs/033)", () => {
  beforeEach(() => vi.resetAllMocks());

  it("muestra los precios: mensual $10.000 y anual $96.000 con el ahorro del 20 %", async () => {
    mocks.getBilling.mockResolvedValue(free);
    render(<PlanPanel lang="es" unlocked />);
    expect(await screen.findByText("$10.000")).toBeInTheDocument();
    expect(screen.getAllByText("$96.000")[0]).toBeInTheDocument();
    expect(screen.getByText(/Ahorras 20 %: equivale a \$8.000 al mes/)).toBeInTheDocument();
    expect(screen.getByText(/Eureka nunca ve los datos de tu tarjeta/)).toBeInTheDocument();
  });

  it("sin PIN no deja pagar ni canjear: pide el PIN del adulto", async () => {
    mocks.getBilling.mockResolvedValue(free);
    const onRequestUnlock = vi.fn();
    render(<PlanPanel lang="es" unlocked={false} onRequestUnlock={onRequestUnlock} />);
    await screen.findByText("$10.000");
    expect(screen.queryByRole("button", { name: "Pagar con Mercado Pago" })).toBeNull();
    const unlockButton = screen.getAllByRole("button", { name: /Ingresar PIN para continuar/ })[0];
    if (!unlockButton) throw new Error("Missing adult authorization control");
    await userEvent.setup().click(unlockButton);
    expect(onRequestUnlock).toHaveBeenCalled();
  });

  it("paga el plan elegido en Mercado Pago (anual por defecto)", async () => {
    mocks.getBilling.mockResolvedValue(free);
    mocks.startCheckout.mockResolvedValue({ url: "https://mp.example/checkout" });
    const assign = vi.fn();
    Object.defineProperty(window, "location", { value: { ...window.location, assign }, writable: true });
    render(<PlanPanel lang="es" unlocked />);
    const user = userEvent.setup();
    await user.click(await screen.findByRole("radio", { name: /Mensual/ }));
    await user.click(screen.getByRole("button", { name: "Pagar con Mercado Pago" }));
    expect(mocks.startCheckout).toHaveBeenCalledWith("mensual");
    expect(assign).toHaveBeenCalledWith("https://mp.example/checkout");
  });

  it("activa el código y avisa si ya se usó", async () => {
    mocks.getBilling.mockResolvedValue(free);
    mocks.redeemCode.mockResolvedValueOnce({ ...free, plan: "familia", subscription: { cycle: "codigo", status: "activa", currentPeriodEnd: "2026-12-28T12:00:00Z", provider: "codigo" } });
    const onChanged = vi.fn();
    render(<PlanPanel lang="es" unlocked onChanged={onChanged} />);
    const user = userEvent.setup();
    await user.type(await screen.findByLabelText("¿Tienes un código?"), "aprendeconEureka");
    await user.click(screen.getByRole("button", { name: "Activar código" }));
    expect(mocks.redeemCode).toHaveBeenCalledWith("aprendeconEureka");
    expect(await screen.findByText(/Activo con código hasta el/)).toBeInTheDocument();
    expect(onChanged).toHaveBeenCalled();
  });

  it("un código ya usado lo explica", async () => {
    mocks.getBilling.mockResolvedValue(free);
    mocks.redeemCode.mockRejectedValue(new ApiError(409, { error: "code_used" }));
    render(<PlanPanel lang="es" unlocked />);
    const user = userEvent.setup();
    await user.type(await screen.findByLabelText("¿Tienes un código?"), "aprendeconEureka");
    await user.click(screen.getByRole("button", { name: "Activar código" }));
    expect(await screen.findByText("Tu familia ya usó ese código.")).toBeInTheDocument();
  });

  it("con el plan pagado muestra hasta cuándo y permite cancelar la renovación", async () => {
    mocks.getBilling.mockResolvedValue({ ...free, plan: "familia", subscription: { cycle: "anual", status: "activa", currentPeriodEnd: "2027-11-28T12:00:00Z", provider: "mercadopago" } });
    mocks.cancelSubscription.mockResolvedValue({ ...free, plan: "familia", subscription: { cycle: "anual", status: "cancelada", currentPeriodEnd: "2027-11-28T12:00:00Z", provider: "mercadopago" } });
    render(<PlanPanel lang="es" unlocked />);
    expect(await screen.findByText("Plan anual")).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole("button", { name: "Cancelar la renovación" }));
    expect(mocks.cancelSubscription).not.toHaveBeenCalled();
    await userEvent.setup().click(screen.getByRole("button", { name: "Confirmar cancelación" }));
    expect(await screen.findByText(/Cancelaste la renovación/)).toBeInTheDocument();
  });
  it("retries loading billing after a service failure", async () => {
    mocks.getBilling.mockRejectedValueOnce(new Error('network')).mockResolvedValueOnce(free);
    render(<PlanPanel lang="es" unlocked />);
    await userEvent.setup().click(await screen.findByRole('button', { name: 'Volver a intentar' }));
    expect(await screen.findByRole('radio', { name: /Mensual/ })).toBeInTheDocument();
    expect(mocks.getBilling).toHaveBeenCalledTimes(2);
  });
  it("never exposes payment when adult authorization is absent, even without an unlock callback", async () => {
    mocks.getBilling.mockResolvedValue(free);
    render(<PlanPanel lang="es" unlocked={false} />);
    await screen.findByRole('radio', { name: /Mensual/ });
    expect(screen.queryByRole('button', { name: 'Pagar con Mercado Pago' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Activar código' })).toBeNull();
    expect(mocks.startCheckout).not.toHaveBeenCalled();
  });
  it("does not submit duplicate checkout while an earlier request is pending", async () => {
    mocks.getBilling.mockResolvedValue(free);
    mocks.startCheckout.mockReturnValue(new Promise(() => {}));
    render(<PlanPanel lang="es" unlocked />);
    const user = userEvent.setup();
    await user.dblClick(await screen.findByRole('button', { name: 'Pagar con Mercado Pago' }));
    expect(mocks.startCheckout).toHaveBeenCalledTimes(1);
    expect(mocks.startCheckout).toHaveBeenCalledWith('anual');
    expect(screen.getByRole('radio', { name: /Mensual/ })).toBeDisabled();
  });
  it("can recover from a checkout failure without marking the plan active", async () => {
    mocks.getBilling.mockResolvedValue(free);
    mocks.startCheckout.mockRejectedValue(new ApiError(503, {}));
    render(<PlanPanel lang="es" unlocked />);
    await userEvent.setup().click(await screen.findByRole('button', { name: 'Pagar con Mercado Pago' }));
    await screen.findByRole('alert');
    expect(screen.getByRole('button', { name: 'Pagar con Mercado Pago' })).toBeEnabled();
    expect(screen.getByRole('radio', { name: /Anual/ })).toBeInTheDocument();
  });
  it("keeps the subscription unchanged when cancellation fails and permits retry", async () => {
    mocks.getBilling.mockResolvedValue({ ...free, plan: 'familia', subscription: { cycle: 'anual', status: 'activa', currentPeriodEnd: '2027-11-28T12:00:00Z', provider: 'mercadopago' } });
    mocks.cancelSubscription.mockRejectedValueOnce(new ApiError(503, {})).mockResolvedValueOnce({ ...free, plan: 'familia', subscription: { cycle: 'anual', status: 'cancelada', currentPeriodEnd: '2027-11-28T12:00:00Z', provider: 'mercadopago' } });
    render(<PlanPanel lang="es" unlocked />);
    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: 'Cancelar la renovación' }));
    await user.click(screen.getByRole('button', { name: 'Confirmar cancelación' }));
    await screen.findByRole('alert');
    expect(screen.getByText('Plan anual')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Confirmar cancelación' }));
    await screen.findByText(/Cancelaste la renovación/);
    expect(mocks.cancelSubscription).toHaveBeenCalledTimes(2);
  });
  it("keeps payments unavailable when the provider is disabled", async () => {
    mocks.getBilling.mockResolvedValue({ ...free, provider: 'desactivado' });
    render(<PlanPanel lang="es" unlocked />);
    await screen.findByRole('radio', { name: /Mensual/ });
    expect(screen.queryByRole('button', { name: 'Pagar con Mercado Pago' })).toBeNull();
    expect(mocks.startCheckout).not.toHaveBeenCalled();
  });

});
